import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import * as model from '../../frontend/model.js';
const source=(await readFile(new URL('../../frontend/card.js',import.meta.url),'utf8')).replace(/^import .*?;\n/gm,'').replace('export class RetroSpaceCard','class RetroSpaceCard');
const registry=new Map();
const context={...model,HTMLElement:class {},CARD_CSS:'',window:{customCards:[],removeEventListener(){}},customElements:{get:name=>registry.get(name),define:(name,value)=>registry.set(name,value)},console:{info(){}},setTimeout,cancelAnimationFrame(){}};
vm.runInNewContext(source+'\nglobalThis.Card=RetroSpaceCard;',context);
const Card=context.Card;
function deferred(){let resolve;const promise=new Promise(r=>resolve=r);return {promise,resolve};}
function card(){const result=Object.create(Card.prototype);Object.assign(result,{_config:{kind:'energy',entity:'sensor.test'},_historyKey:'',_historyGeneration:0,_history:null,_actionGeneration:0,_message:'',_pending:false,_schedule(){},isConnected:true});return result;}
test('reconnecting invalidates history key and replaces discarded in-flight fetch',async()=>{
 const a=deferred(),b=deferred(),c=card();let calls=0;c._hass={callWS:()=>++calls===1?a.promise:b.promise};
 const first=c._loadHistory();assert.equal(calls,1);c.disconnectedCallback();const second=c._loadHistory();assert.equal(calls,2);
 a.resolve({'sensor.test':[{s:'1',lu:1}]});await first;assert.equal(c._history,null);
 b.resolve({'sensor.test':[{s:'2',lu:2}]});await second;assert.equal(c._history[0].value,2);
});
test('old action result is not attributed to newly configured card',async()=>{
 const a=deferred(),c=card();c._hass={callService:()=>a.promise};const pending=c._send('switch','turn_on',{entity_id:'switch.a'});
 c.setConfig({kind:'status',entities:['switch.b']});a.resolve();await pending;assert.equal(c._message,'');assert.equal(c._pending,false);
});
test('reconfigure during device-state verification suppresses stale feedback',async()=>{
 const c=card();c._hass={callService:async()=>{}};await c._send('climate','set_temperature',{},()=>{c.setConfig({kind:'climate',entity:'climate.b'});return false;});assert.equal(c._message,'');
});
test('reconfigure clears completed feedback and duplicate submits are prevented',async()=>{
 const c=card(),a=deferred();let calls=0;c._hass={callService:()=>{calls++;return a.promise;}};
 const first=c._send('switch','turn_on',{});await c._send('switch','turn_on',{});assert.equal(calls,1);a.resolve();await first;assert.match(c._message,/acknowledged/);c.setConfig({kind:'status',entities:['switch.b']});assert.equal(c._message,'');
});
test('only first card kind receives a fixed slot; duplicates auto-place',()=>{
 assert.deepEqual(model.layoutSlotKinds([{kind:'weather'},{kind:'weather'},{kind:'status'},{kind:'status'},{kind:'climate'},{kind:'climate'}]),['weather','extra','status','extra','climate','extra']);
});
test('layout observes ancestor theme changes and disconnects cleanly',async()=>{
 const source=(await readFile(new URL('../../frontend/layout.js',import.meta.url),'utf8')).replace(/^import .*?;\n/gm,'').replace('export class RetroSpaceLayout','class RetroSpaceLayout');
 let callback,disconnected=false;const styles={value:'tour'};
 const env={...model,HTMLElement:class {},customElements:{get:()=>true},MutationObserver:class{constructor(cb){callback=cb;}observe(){}disconnect(){disconnected=true;}},window:{addEventListener(){},removeEventListener(){}},getComputedStyle:()=>({getPropertyValue:()=>styles.value})};
 vm.runInNewContext(source+'\nglobalThis.Layout=RetroSpaceLayout;',env);
 const layout=Object.create(env.Layout.prototype);layout._config={style:'auto'};layout._root={dataset:{}};layout.parentNode={nodeType:1};layout.connectedCallback();assert.equal(layout._root.dataset.style,'tour');styles.value='transit';callback();assert.equal(layout._root.dataset.style,'transit');layout.disconnectedCallback();assert.equal(disconnected,true);
});

test('history retry immediately shows loading and blocks repeated retry requests',async()=>{
 const waiting=deferred(),c=card();let calls=0,schedules=0;
 c._schedule=()=>schedules++;
 c._hass={states:{'sensor.test':{state:'2',attributes:{}}},callWS:()=>{calls++;if(calls===1)return Promise.reject(Error('History denied'));return waiting.promise;}};
 await c._loadHistory();assert.equal(c._historyError,true);assert.equal(c._history.length,0);
 const before=schedules;const retry=c._retryHistory();
 assert.equal(c._history,null);assert.equal(c._historyError,false);assert.equal(schedules,before+1);
 const pending=c._status(c._config,c._hass);assert.match(pending,/Loading history/);assert.doesNotMatch(pending,/Retry history|No history available/);
 const key=c._historyKey;await c._retryHistory();assert.equal(c._historyKey,key);assert.equal(calls,2);
 waiting.resolve({'sensor.test':[{s:'2',lu:2}]});await retry;
 assert.equal(c._historyPending,false);assert.equal(c._historyError,false);assert.equal(c._history[0].value,2);
 await c._loadHistory();assert.equal(calls,2);
});
test('config change allows replacement history without old completion clearing its pending guard',async()=>{
 const first=deferred(),second=deferred(),c=card();let calls=0;
 c._hass={callWS:()=>++calls===1?first.promise:second.promise};
 const old=c._loadHistory();c.setConfig({kind:'energy',entity:'sensor.other'});const replacement=c._loadHistory();assert.equal(calls,2);
 first.resolve({'sensor.test':[{s:'1',lu:1}]});await old;assert.equal(c._history,null);assert.equal(c._historyPending,true);
 c._historyKey='';await c._loadHistory();assert.equal(calls,2);
 second.resolve({'sensor.other':[{s:'4',lu:4}]});await replacement;assert.equal(c._history[0].value,4);assert.equal(c._historyPending,false);
});
