import {STYLES,KINDS,safePath,finite,explicitAction} from './model.js';

const EDITOR_DOMAINS={weather:['weather'],climate:['climate'],presence:['person','device_tracker','binary_sensor'],goal:['sensor','number','input_number','counter'],energy:['sensor']};
const EDITOR_LABELS={kind:'Card type',style:'Style',title:'Title',subtitle:'Subtitle',eyebrow:'Eyebrow',serial:'Serial',entity:'Entity',entities:'Entities',goal:'Goal target',label:'Label',path:'Local destination path',icon:'Icon',initials:'Initials',service:'Explicit action',actionLabel:'Action button label'};
const editorText=name=>({name,selector:{text:{}}});
const editorStyleField=(inherit=false)=>({name:'style',selector:{select:{mode:'dropdown',options:[...(inherit?[{value:'inherit',label:'Use layout style (or dashboard theme)'}]:[]),{value:'auto',label:'Follow dashboard theme'},...Object.entries(STYLES).map(([value,label])=>({value,label}))]}}});
export function editorSchema(config={}) {
  const kind=config.kind || 'status';
  const schema=[{name:'kind',selector:{select:{mode:'dropdown',options:KINDS.map(value=>({value,label:value[0].toUpperCase()+value.slice(1)}))}}},editorStyleField(true),...['title',...(kind==='heading'?['subtitle','eyebrow']:['serial'])].map(editorText)];
  if(['weather','climate','goal','presence','status','energy'].includes(kind)){
    const multiple=['presence','status','energy'].includes(kind);
    const entity={...(EDITOR_DOMAINS[kind]?{domain:EDITOR_DOMAINS[kind]}:{}),...(multiple?{multiple:true}:{})};
    schema.push({name:multiple?'entities':'entity',label:({weather:'Weather',climate:'Climate control',presence:'People at home',status:'Status readings',goal:'Goal reading',energy:'Energy readings'})[kind],selector:{entity}});
  }
  if(kind==='goal')schema.push({name:'goal',selector:{number:{min:0.000001,step:'any',mode:'box'}}});
  return schema;
}
export function editorIds(config) {
  return Array.isArray(config.entities)?config.entities.filter(id=>typeof id==='string'):typeof config.entity==='string'&&config.entity?[config.entity]:[];
}
export function changeEditorKind(config,kind) {
  if(!KINDS.includes(kind))return {...config};
  if((config.kind || 'status')===kind)return {...config,kind};
  const next={...config,kind};
  const ids=editorIds(config).filter(id=>!EDITOR_DOMAINS[kind] || EDITOR_DOMAINS[kind].includes(id.split('.')[0]));
  delete next.entity;delete next.entities;
  if(['weather','climate','goal'].includes(kind)){if(ids.length)next.entity=ids[0];}
  else if(['presence','status','energy'].includes(kind))next.entities=ids;
  const selected=new Set(editorIds(next));
  for(const field of ['initials','icons','labels','actions']){
    const supported=field==='initials'?kind==='presence':field==='actions'?kind==='status':field==='icons'?['presence','status','energy'].includes(kind):['status','energy'].includes(kind);
    delete next[field];
    if(supported && config[field])next[field]=Object.fromEntries(Object.entries(config[field]).filter(([id])=>selected.has(id)));
  }
  if(!['navigation','shortcuts'].includes(kind))delete next.items;
  if(kind!=='goal')delete next.goal;
  return next;
}
export function applyEditorValues(config,values,schema=editorSchema(config)) {
  const changedKind=values.kind && values.kind!==(config.kind || 'status');
  const next=changedKind?changeEditorKind(config,values.kind):{...config};
  for(const {name} of schema){
    if(!Object.prototype.hasOwnProperty.call(values,name))continue;
    // A kind change must not reapply bindings from the previous kind's form.
    if(changedKind && ['entity','entities','goal'].includes(name))continue;
    // Inherit is an editor-only choice; auto explicitly follows the dashboard theme.
    if(name==='style' && values.style==='inherit'){delete next.style;continue;}
    if(values[name]===undefined)delete next[name];
    else next[name]=Array.isArray(values[name])?[...values[name]]:values[name];
  }
  return next;
}
export function editorActionOptions(hass,id,configured) {
  const options=[{value:'',label:'No action (read only)'}];
  const domain=id.split('.')[0];
  // Ask the model's allowlist, without hiding choices when an entity is offline.
  const capabilities={states:{[id]:{state:'on'}},services:hass?.services};
  for(const service of Object.keys(hass?.services?.[domain] || {})){
    const value=domain+'.'+service;
    if(explicitAction(capabilities,id,{service:value}))options.push({value,label:value});
  }
  if(configured?.service && !options.some(option=>option.value===configured.service))options.push({value:configured.service,label:configured.service+' (unavailable or unsupported; retained)'});
  return options;
}
export function updateEditorMap(config,field,id,value) {
  const map={...config[field]};
  if(value===undefined || value==='')delete map[id];else map[id]=value;
  return {...config,[field]:map};
}
export function editEditorRows(rows,operation,index,direction) {
  const next=[...rows];
  if(operation==='add')next.push({label:'',path:'',icon:''});
  if(operation==='remove' && index>=0 && index<next.length)next.splice(index,1);
  if(operation==='move' && index>=0 && index<next.length && index+direction>=0 && index+direction<next.length)[next[index],next[index+direction]]=[next[index+direction],next[index]];
  return next;
}
export function updateLayoutCard(config,index,card) {
  const cards=[...(config.cards || [])];cards[index]=card;return {...config,cards};
}
export function editorIssues(config,hass) {
  const issues=[];const kind=config.kind || 'status';
  if(!KINDS.includes(kind))issues.push('Choose a supported card type.');
  if(config.style && config.style!=='auto' && !STYLES[config.style])issues.push('Choose a supported Style.');
  if(kind==='goal' && (finite(config.goal)===null || finite(config.goal)<=0))issues.push('Goal target must be a positive number.');
  if(['navigation','shortcuts'].includes(kind)){
    if(config.items && !Array.isArray(config.items))issues.push('Navigation items must be a list. Remove or replace the invalid list to continue.');
    else for(const [index,item] of (config.items || []).entries())if(!safePath(item?.path))issues.push('Destination '+(index+1)+': enter a local path starting with one slash, without spaces or backslashes.');
  }
  if(hass)for(const id of editorIds(config)){
    const state=hass.states?.[id];
    if(!state)issues.push(id+': entity not found; selection retained.');
    else if(['unavailable','unknown'].includes(state.state))issues.push(id+': '+state.state+'; selection retained.');
    if(EDITOR_DOMAINS[kind] && !EDITOR_DOMAINS[kind].includes(id.split('.')[0]))issues.push(id+': this entity domain is not supported by this card type.');
    if(kind==='goal' && state && !['unavailable','unknown'].includes(state.state) && finite(state.state)===null)issues.push(id+': the selected entity does not currently have a numeric reading.');
    const action=config.actions?.[id];
    if(action?.service && !editorActionOptions(hass,id).some(option=>option.value===action.service))issues.push(id+': configured action '+action.service+' is unavailable or unsupported; retained until you change it.');
    else if(action && !action.service)issues.push(id+': configured action has no service; retained until you change it.');
  }
  return issues;
}
export function editorConfigEvent(config,EventClass=globalThis.CustomEvent) {
  return new EventClass('config-changed',{detail:{config},bubbles:true,composed:true});
}

let editorFormPromise;
export function ensureEditorForm() {
  if(customElements.get('ha-form'))return Promise.resolve();
  if(editorFormPromise)return editorFormPromise;
  editorFormPromise=new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error('Home Assistant did not load its native form. Reopen the editor or retry.')),8000);
    const load=async()=>{
      if(typeof window.loadCardHelpers!=='function')throw Error('Home Assistant card helpers are not ready. Wait for the dashboard to load, then retry.');
      const helpers=await window.loadCardHelpers();
      await helpers.createCardElement({type:'button'});
      await customElements.whenDefined('hui-button-card');
      const Button=customElements.get('hui-button-card');
      if(typeof Button.getConfigElement!=='function')throw Error('This Home Assistant version cannot load the native button editor.');
      await Button.getConfigElement();
      await customElements.whenDefined('ha-form');
    };
    load().then(()=>{clearTimeout(timer);resolve();},error=>{clearTimeout(timer);reject(error);});
  }).catch(error=>{editorFormPromise=undefined;throw error;});
  return editorFormPromise;
}

const EDITOR_CSS=`
:host{display:block;min-width:0;max-height:80vh;overflow-y:auto;overscroll-behavior:contain;padding:3px;color:var(--primary-text-color);font-family:var(--paper-font-body1_-_font-family,inherit)}
*{box-sizing:border-box}.content{display:grid;gap:16px;min-width:0;max-width:100%;overflow-wrap:anywhere}
ha-form{display:block;min-width:0;max-width:100%}fieldset,details{min-width:0;margin:0;border:1px solid var(--divider-color,#888);border-radius:8px;padding:12px}
legend{padding:0 6px;overflow-wrap:anywhere}summary{min-height:44px;cursor:pointer;padding:10px 0;font-weight:600}
.actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}button{min-height:44px;min-width:44px;padding:8px 14px;border:1px solid var(--divider-color,#888);border-radius:6px;color:var(--primary-text-color);background:var(--card-background-color,transparent);font:inherit;cursor:pointer;white-space:normal}
button:disabled{opacity:.5;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:3px}
p{margin:4px 0;white-space:pre-line;overflow-wrap:anywhere}.message:empty{display:none}.message{margin:8px 0}.error{color:var(--error-color,#b71c1c)}.nested{display:grid;gap:12px;padding-top:12px;min-width:0}
@media(max-width:400px){fieldset,details{padding:8px}.actions button{flex:1 1 88px}.content{gap:12px}}
`;
const EditorHTMLElement=globalThis.HTMLElement || class {};
class RetroSpaceEditorBase extends EditorHTMLElement {
  constructor(){
    super();this.attachShadow({mode:'open'});
    const style=document.createElement('style');style.textContent=EDITOR_CSS;
    this._message=document.createElement('p');this._message.className='message';this._message.setAttribute('role','status');this._message.setAttribute('aria-live','polite');
    this._content=document.createElement('div');this._content.className='content';
    this.shadowRoot.append(style,this._message,this._content);
    this._ready=Boolean(customElements.get('ha-form'));this._loading=false;
  }
  connectedCallback(){this._load();this._render();}
  async _load(){
    if(this._ready || this._loading)return;
    this._loading=true;this._loadError='';this._render();
    try{await ensureEditorForm();this._ready=true;}catch(error){this._loadError=error.message || 'Native form failed to load. Retry the editor.';}
    finally{this._loading=false;this._render();}
  }
  setConfig(config){
    const next={...config};
    if(JSON.stringify(this._config)===JSON.stringify(next))return;
    this._localError='';this._config=next;this._render();
  }
  set hass(hass){
    const signature=JSON.stringify(Object.entries(hass?.services || {}).map(([domain,services])=>[domain,Object.keys(services)]));
    const changed=this._serviceSignature!==signature;this._serviceSignature=signature;this._hass=hass;
    if(this._ready && this._config && !this._loadError)this._message.textContent=hass?'':'Loading Home Assistant entities and services...';
    if(changed)this._render();
    else{
      for(const form of this._content.querySelectorAll('ha-form'))form.hass=hass;
      for(const child of this._content.querySelectorAll('retro-space-card-editor'))child.hass=hass;
      this._updateIssues();
    }
  }
  get hass(){return this._hass;}
  _start(){
    this._content.replaceChildren();this._issues=null;
    this._message.classList.toggle('error',Boolean(this._loadError));
    this._message.textContent=this._loadError || (!this._ready?'◐ Loading Home Assistant native editor...':!this._config?'No configuration supplied.':!this._hass?'Loading Home Assistant entities and services...':'');
    if(this._loadError)this._button(this._content,'Retry native editor',()=>this._load());
    return Boolean(this._ready && this._config);
  }
  _paragraph(parent,text){const p=document.createElement('p');p.textContent=text;parent.append(p);return p;}
  _button(parent,label,callback,disabled=false){
    const button=document.createElement('button');button.type='button';button.textContent=label;button.disabled=disabled;
    button.addEventListener('click',event=>{
      event.stopPropagation();callback();
      if(!button.isConnected){
        const buttons=[...this._content.querySelectorAll('button')];
        (buttons.find(candidate=>candidate.textContent===label && !candidate.disabled) || buttons.at(-1))?.focus();
      }
    });parent.append(button);return button;
  }
  _actions(parent){const div=document.createElement('div');div.className='actions';parent.append(div);return div;}
  _group(parent,label){const fieldset=document.createElement('fieldset');const legend=document.createElement('legend');legend.textContent=label;fieldset.append(legend);parent.append(fieldset);return fieldset;}
  _form(parent,data,schema,changed){
    const form=document.createElement('ha-form');form.hass=this._hass;form.data={...data};form.schema=schema;
    form.computeLabel=field=>field.label || EDITOR_LABELS[field.name] || field.name;
    form.addEventListener('value-changed',event=>{
      event.stopPropagation();if(!event.detail?.value)return;
      try{
        this._localError='';
        // ha-form is controlled: feed back edits before the next field change.
        form.data={...form.data,...event.detail.value};changed(event.detail.value);
      }catch(error){this._localError=error.message || 'This change could not be saved.';this._updateIssues();}
    });parent.append(form);return form;
  }
  _commit(config,redraw=false){
    this._config=config;if(redraw)this._render();else this._updateIssues();
    this.dispatchEvent(editorConfigEvent(config));
  }
  _finish(){this._issues=this._paragraph(this._content,'');this._issues.setAttribute('role','status');this._issues.setAttribute('aria-live','polite');this._updateIssues();}
  _updateIssues(){if(this._issues)this._issues.textContent=this._localError || '';}
}

export class RetroSpaceCardEditor extends RetroSpaceEditorBase {
  _render(){
    if(!this._start())return;
    const config=this._config,kind=config.kind || 'status',schema=editorSchema(config);
    this._form(this._content,{...config,kind,style:config.style ?? 'inherit',...(['presence','status','energy'].includes(kind)?{entities:editorIds(config)}:{})},schema,values=>{
      const before=this._config;
      const next=applyEditorValues(before,values,schema);
      const redraw=before.kind!==next.kind || before.entity!==next.entity || JSON.stringify(before.entities)!==JSON.stringify(next.entities);
      this._commit(next,redraw);
    });
    if(['navigation','shortcuts'].includes(kind))this._navigation();
    else if(['presence','status','energy'].includes(kind))this._entityRows(kind);
    else if(['weather','climate','goal'].includes(kind) && !config.entity)this._paragraph(this._content,'Not configured. Choose an entity above.');
    if(kind==='goal')this._paragraph(this._content,'Choose a numeric sensor, number, input number or counter and enter a positive goal target.');
    this._finish();
  }
  _navigation(){
    const items=this._config.items;
    if(items && !Array.isArray(items)){
      this._paragraph(this._content,'Navigation items are not a list. They have been retained. Replace the invalid list to start editing.');
      this._button(this._content,'Replace invalid navigation list',()=>this._commit({...this._config,items:[]},true));return;
    }
    if(!items?.length)this._paragraph(this._content,'No destinations configured. Add a destination to create a working navigation link.');
    (items || []).forEach((item,index)=>{
      const group=this._group(this._content,'Destination '+(index+1));
      this._form(group,item || {},[editorText('label'),editorText('path'),{name:'icon',selector:{icon:{}}}],values=>{
        const rows=[...this._config.items];rows[index]=applyEditorValues(rows[index] || {},values,[{name:'label'},{name:'path'},{name:'icon'}]);
        this._commit({...this._config,items:rows});
      });
      const actions=this._actions(group);
      this._button(actions,'Move destination '+(index+1)+' up',()=>this._commit({...this._config,items:editEditorRows(this._config.items,'move',index,-1)},true),index===0);
      this._button(actions,'Move destination '+(index+1)+' down',()=>this._commit({...this._config,items:editEditorRows(this._config.items,'move',index,1)},true),index===items.length-1);
      this._button(actions,'Remove destination '+(index+1),()=>this._commit({...this._config,items:editEditorRows(this._config.items,'remove',index)},true));
    });
    this._button(this._content,'Add destination',()=>this._commit({...this._config,items:editEditorRows(this._config.items || [],'add')},true));
  }
  _entityRows(kind){
    const ids=editorIds(this._config);
    if(!ids.length)this._paragraph(this._content,'Not configured. Choose entities above to customise their display'+(kind==='status'?' and optional explicit actions.':'.'));
    for(const id of ids){
      const group=this._group(this._content,id);
      const schema=[...(kind==='presence'?[editorText('initials')]:[editorText('label')]),{name:'icon',selector:{icon:{}}}];
      const data={initials:this._config.initials?.[id] || '',label:this._config.labels?.[id] || '',icon:this._config.icons?.[id] || ''};
      this._form(group,data,schema,values=>{
        let next=this._config;
        for(const {name} of schema)if(Object.prototype.hasOwnProperty.call(values,name))next=updateEditorMap(next,{initials:'initials',label:'labels',icon:'icons'}[name],id,values[name]);
        this._commit(next);
      });
      if(kind==='status')this._actionForm(group,id);
    }
    if(kind==='status')this._paragraph(this._content,'Rows are read only unless you explicitly select a supported action. Services are limited to those registered by Home Assistant for the selected entity domain.');
  }
  _actionForm(group,id){
    const configured=this._config.actions?.[id];
    const options=editorActionOptions(this._hass,id,configured);
    this._form(group,{service:configured?.service || '',actionLabel:configured?.label || ''},[{name:'service',selector:{select:{mode:'dropdown',options}}},editorText('actionLabel')],values=>{
      const previous=this._config.actions?.[id];
      const selected=Object.prototype.hasOwnProperty.call(values,'service')?values.service:previous?.service || '';
      let next=this._config;
      if(!selected){
        // Clearing is an explicit choice; unrelated label edits must not discard a retained binding.
        if(previous?.service)next=updateEditorMap(next,'actions',id,undefined);
      }else{
        const action={...previous,service:selected};
        if(Object.prototype.hasOwnProperty.call(values,'actionLabel'))action.label=values.actionLabel || '';
        next=updateEditorMap(next,'actions',id,action);
      }
      this._commit(next,previous?.service!==selected);
    });
  }
  _updateIssues(){
    if(!this._issues)return;
    this._issues.textContent=[this._localError,...editorIssues(this._config,this._hass)].filter(Boolean).join('\n');
  }
}

export class RetroSpaceLayoutEditor extends RetroSpaceEditorBase {
  _render(){
    if(!this._start())return;
    this._form(this._content,{style:this._config.style || 'auto'},[editorStyleField()],values=>this._commit(applyEditorValues(this._config,values,[editorStyleField()])));
    if(this._config.cards!==undefined && !Array.isArray(this._config.cards)){
      this._paragraph(this._content,'The cards configuration is not a list and has been retained. Replace the invalid list to edit cards.');
      this._button(this._content,'Replace invalid card list',()=>this._commit({...this._config,cards:[]},true));this._finish();return;
    }
    const cards=this._config.cards || [];
    if(!cards.length)this._paragraph(this._content,'No cards configured. Add a card, choose its type, then select entities.');
    cards.forEach((config,index)=>{
      const details=document.createElement('details');details.open=this._openRows?.has(index) || false;
      const summary=document.createElement('summary');summary.textContent='Card '+(index+1)+': '+(config?.title || config?.kind || 'Status');details.append(summary);
      details.addEventListener('toggle',()=>{this._openRows ||= new Set();if(details.open)this._openRows.add(index);else this._openRows.delete(index);});
      const nested=document.createElement('div');nested.className='nested';details.append(nested);
      if(config && typeof config==='object' && !Array.isArray(config)){
        const child=document.createElement('retro-space-card-editor');child.setConfig(config);child.hass=this._hass;
        child.addEventListener('config-changed',event=>{
          event.stopPropagation();if(!event.detail?.config)return;
          const next=event.detail.config;
          summary.textContent='Card '+(index+1)+': '+(next.title || next.kind || 'Status');
          this._commit(updateLayoutCard(this._config,index,next));
        });nested.append(child);
      }else this._paragraph(nested,'This card entry is not a configuration object. It has been retained; remove it and add a new card to replace it.');
      const actions=this._actions(nested);
      this._button(actions,'Move card '+(index+1)+' up',()=>this._move(index,-1),index===0);
      this._button(actions,'Move card '+(index+1)+' down',()=>this._move(index,1),index===cards.length-1);
      this._button(actions,'Remove card '+(index+1),()=>{const next=[...this._config.cards];next.splice(index,1);this._openRows=new Set();this._commit({...this._config,cards:next},true);});
      this._content.append(details);
    });
    this._button(this._content,'Add card',()=>{
      const cards=[...(this._config.cards || []),{type:'custom:retro-space-card',kind:'heading'}];
      this._openRows=new Set([cards.length-1]);this._commit({...this._config,cards},true);
    });this._finish();
  }
  _move(index,direction){
    const cards=[...this._config.cards];[cards[index],cards[index+direction]]=[cards[index+direction],cards[index]];
    this._openRows=new Set([index+direction]);this._commit({...this._config,cards},true);
  }
}
if(globalThis.customElements){
  if(!customElements.get('retro-space-card-editor'))customElements.define('retro-space-card-editor',RetroSpaceCardEditor);
  if(!customElements.get('retro-space-layout-editor'))customElements.define('retro-space-layout-editor',RetroSpaceLayoutEditor);
}
