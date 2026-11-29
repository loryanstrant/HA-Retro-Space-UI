import test from 'node:test';
import assert from 'node:assert/strict';
import {editorSchema,editorActionOptions,applyEditorValues,changeEditorKind,updateEditorMap,editEditorRows,updateLayoutCard,editorIssues,editorConfigEvent} from '../../frontend/editor.js';

// Coverage plan: schemas, domain-safe changes, explicit services, immutable nested edits,
// navigation/goal validation and the public event contract. Parent runs browser QA separately.
test('native schemas cover kinds, styles, text and domain-sensitive selectors',()=>{
  const schema=editorSchema({kind:'weather'});
  const field=name=>schema.find(row=>row.name===name);
  assert.equal(field('kind').selector.select.options.length,9);
  assert.equal(field('style').selector.select.options[0].label,'Use layout style (or dashboard theme)');
  assert.equal(field('style').selector.select.options[1].label,'Follow dashboard theme');
  assert.equal(field('style').selector.select.options.length,12);
  for(const name of ['title','serial'])assert.ok(field(name).selector.text);
  assert.equal(field('subtitle'),undefined);assert.equal(field('eyebrow'),undefined);
  for(const name of ['subtitle','eyebrow'])assert.ok(editorSchema({kind:'heading'}).find(row=>row.name===name));
  assert.deepEqual(field('entity').selector.entity,{domain:['weather']});
  assert.deepEqual(editorSchema({kind:'presence'}).find(row=>row.name==='entities').selector.entity,{domain:['person','device_tracker','binary_sensor'],multiple:true});
  assert.deepEqual(editorSchema({kind:'energy'}).find(row=>row.name==='entities').selector.entity,{domain:['sensor'],multiple:true});
  assert.equal(editorSchema({kind:'status'}).find(row=>row.name==='entities').selector.entity.multiple,true);
  assert.ok(editorSchema({kind:'goal'}).find(row=>row.name==='goal').selector.number.min>0);
});
test('kind changes clear incompatible bindings but keep metadata and compatible entities',()=>{
  const original={kind:'status',entities:['switch.one','sensor.one'],actions:{'switch.one':{service:'switch.turn_on'}},labels:{'sensor.one':'Reading'},version:7,custom:{keep:true},title:'Title'};
  const energy=changeEditorKind(original,'energy');
  assert.deepEqual(energy.entities,['sensor.one']);assert.equal(energy.actions,undefined);
  assert.deepEqual(energy.labels,{'sensor.one':'Reading'});assert.equal(energy.version,7);assert.equal(energy.custom,original.custom);
  assert.equal(changeEditorKind(original,'weather').entity,undefined);
  assert.equal(changeEditorKind({kind:'weather',entity:'weather.one'},'climate').entity,undefined);
  assert.equal(changeEditorKind({kind:'status',entities:['sensor.one']},'goal').entity,'sensor.one');
  assert.deepEqual(original.entities,['switch.one','sensor.one']);
});
test('form changes preserve hidden config, clear removed fields and keep unavailable bindings',()=>{
  const original={kind:'status',entities:['switch.one'],actions:{'switch.one':{service:'switch.turn_on',label:'Run'}},version:'1'};
  const next=applyEditorValues(original,{title:'New',entities:['switch.one'],actions:{}},editorSchema(original));
  assert.equal(next.title,'New');assert.equal(next.version,'1');assert.deepEqual(next.actions,original.actions);
  assert.equal(applyEditorValues({...original,title:'Old'},{title:undefined},editorSchema(original)).title,undefined);
});
test('action choices use model allowlist and registered services, never infer a default',()=>{
  const hass={services:{switch:{turn_on:{},toggle:{},unsafe:{}},light:{turn_on:{}},sensor:{turn_on:{}}}};
  assert.deepEqual(editorActionOptions(hass,'switch.one').map(row=>row.value),['','switch.turn_on','switch.toggle']);
  assert.deepEqual(editorActionOptions(hass,'sensor.one').map(row=>row.value),['']);
  assert.deepEqual(editorActionOptions(undefined,'switch.one',{service:'switch.turn_off'}).at(-1),{value:'switch.turn_off',label:'switch.turn_off (unavailable or unsupported; retained)'});
  assert.deepEqual(editorActionOptions(hass,'switch.one',{service:'light.turn_on'}).at(-1).value,'light.turn_on');
  assert.equal(applyEditorValues({kind:'status'},{title:'Title'},editorSchema({kind:'status'})).actions,undefined);
});
test('unrelated edits preserve omitted style inheritance and old kind bindings cannot return',()=>{
  const config={kind:'status',entities:['switch.one'],version:4};
  const next=applyEditorValues(config,{kind:'weather',entities:['switch.one'],style:'inherit',title:'Forecast'},editorSchema(config));
  assert.equal(next.entity,undefined);assert.equal(next.entities,undefined);assert.equal(next.style,undefined);assert.equal(next.version,4);
  const inherited=applyEditorValues({kind:'heading'},{style:'inherit',title:'New'},editorSchema({kind:'heading'}));
  assert.equal(inherited.style,undefined);
});
test('map edits preserve other entries and explicit action metadata',()=>{
  const original={actions:{'switch.one':{service:'switch.turn_on',label:'Run',custom:true},'switch.two':{service:'switch.toggle'}},icons:{'switch.two':'mdi:power'}};
  const next=updateEditorMap(original,'actions','switch.one',{...original.actions['switch.one'],label:'Start'});
  assert.equal(next.actions['switch.one'].custom,true);assert.deepEqual(next.actions['switch.two'],original.actions['switch.two']);
  assert.equal(original.actions['switch.one'].label,'Run');
  assert.equal(updateEditorMap(original,'actions','switch.one',undefined).actions['switch.one'],undefined);
});
test('navigation rows add, move and remove without mutating other row metadata',()=>{
  const rows=[{label:'One',path:'/one',custom:1},{label:'Two',path:'/two'}];
  assert.equal(editEditorRows(rows,'move',1,-1)[0].label,'Two');
  assert.equal(editEditorRows(rows,'remove',1)[0].custom,1);
  assert.equal(editEditorRows(rows,'add').length,3);assert.equal(rows.length,2);
  assert.deepEqual(editEditorRows(rows,'move',0,-1),rows);
});
test('layout edits preserve every sibling selected entity and action',()=>{
  const sibling={kind:'status',entities:['switch.one'],actions:{'switch.one':{service:'switch.turn_on'}}};
  const layout={cards:[{kind:'heading'},sibling],style:'tour',version:2};
  const next=updateLayoutCard(layout,0,{kind:'heading',title:'New'});
  assert.equal(next.cards[1],sibling);assert.equal(next.version,2);assert.equal(layout.cards[0].title,undefined);
});
test('invalid local paths and goals produce readable issues without data loss',()=>{
  assert.match(editorIssues({kind:'navigation',items:[{path:'https://example.com'}]}).join(' '),/local path/);
  for(const goal of [0,-1,'bad'])assert.match(editorIssues({kind:'goal',goal}).join(' '),/positive/);
  assert.deepEqual(editorIssues({kind:'navigation',items:[{path:'/home'}]}),[]);
  assert.match(editorIssues({kind:'goal',entity:'sensor.text',goal:1},{states:{'sensor.text':{state:'ready'}}}).join(' '),/numeric reading/);
  assert.match(editorIssues({kind:'status',entities:['switch.offline'],actions:{'switch.offline':{service:'switch.turn_on'}}},{states:{'switch.offline':{state:'unavailable'}},services:{}}).join(' '),/retained/);
});
test('public event is bubbling and composed, with exact config',()=>{
  class FakeEvent {constructor(type,options){this.type=type;Object.assign(this,options);}}
  const config={kind:'heading',version:3};const event=editorConfigEvent(config,FakeEvent);
  assert.equal(event.type,'config-changed');assert.equal(event.bubbles,true);assert.equal(event.composed,true);assert.equal(event.detail.config,config);
});

test('nested cards distinguish inherited layout style from explicit dashboard auto',()=>{
  const child={kind:'heading',title:'Heading'};
  const inherited=applyEditorValues(child,{style:'inherit',title:'Renamed'});
  assert.equal(Object.hasOwn(inherited,'style'),false);
  const automatic=applyEditorValues(child,{style:'auto'});
  assert.equal(automatic.style,'auto');
  const layout={style:'tour',cards:[automatic]};
  assert.equal(layout.cards[0].style || layout.style || 'auto','auto');
  const reset=applyEditorValues(automatic,{style:'inherit'});
  assert.equal(Object.hasOwn(reset,'style'),false);
  assert.equal(reset.style || layout.style || 'auto','tour');
});
