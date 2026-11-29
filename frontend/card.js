import {CARD_VERSION,STYLES,entityState,displayName,validateConfig,safePath,finite,goalReading,climateControl,nextTemperature,explicitAction,historySamples} from './model.js';
import {CARD_CSS} from './style-source.js';
const esc=value=>String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=name=>`<ha-icon icon="${esc(name)}" aria-hidden="true"></ha-icon>`;
const art=`<svg class="art" viewBox="0 0 240 150" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="120" cy="75" rx="108" ry="37" transform="rotate(-28 120 75)"/><circle cx="120" cy="75" r="54"/><circle cx="120" cy="75" r="37"/><path d="M5 75h230M120 5v140M16 14l9 9m-9 0 9-9M210 117v18m-9-9h18"/></g></svg>`;
function words(state){return state.available ? `● ${state.label}` : `${state.label==='Loading...'?'◐':'○'} ${state.label}`;}
function stateText(hass,id){const state=entityState(hass,id);return state.available && typeof hass.formatEntityState==='function' ? hass.formatEntityState(state.entity) : state.label;}
function listIds(config){return config.entities || (config.entity ? [config.entity] : []);}
export class RetroSpaceCard extends HTMLElement {
  constructor(){
    super();this.attachShadow({mode:'open'});const style=document.createElement('style');style.textContent=CARD_CSS;this.shadowRoot.append(style);
    this._body=document.createElement('div');this.shadowRoot.append(this._body);this._pending=false;this._message='';this._history=null;this._historyKey='';this._historyPending=false;this._historyGeneration=0;this._actionGeneration=0;
    this._schedule=()=>{if(this._frame || !this.isConnected)return;this._frame=requestAnimationFrame(()=>{this._frame=0;this._render();});};
  }
  static getConfigElement(){return document.createElement('retro-space-card-editor');}
  static getStubConfig(){return {kind:'heading',title:'Retro Space UI',subtitle:'Choose a style and add your home controls.',style:'auto'};}
  setConfig(config){this._config=validateConfig(config);this._actionGeneration++;this._message='';this._historyKey='';this._history=null;this._historyPending=false;this._historyGeneration++;this._schedule();}
  set hass(hass){this._hass=hass;this._schedule();}
  get hass(){return this._hass;}
  getCardSize(){return this._config?.kind==='climate'?6:3;}
  getGridOptions(){return {columns:this._config?.kind==='heading'?12:6,rows:'auto',min_columns:3};}
  connectedCallback(){
    this._observer=new MutationObserver(this._schedule);
    let node=this.parentNode;while(node){if(node.nodeType===1)this._observer.observe(node,{attributes:true,attributeFilter:['style','class']});node=node.parentNode || node.host;}
    window.addEventListener('location-changed',this._schedule);window.addEventListener('popstate',this._schedule);this._schedule();
  }
  disconnectedCallback(){this._observer?.disconnect();cancelAnimationFrame(this._frame);this._frame=0;this._historyGeneration++;this._historyKey='';this._historyPending=false;window.removeEventListener('location-changed',this._schedule);window.removeEventListener('popstate',this._schedule);}
  _style(){const selected=this._config.style;if(selected!=='auto')return selected;const inherited=getComputedStyle(this).getPropertyValue('--retro-space-style').trim().replace(/["']/g,'');return STYLES[inherited]?inherited:'neutral';}
  _empty(label='Not configured'){return `<p class="empty" role="status">○ ${esc(label)}</p><p class="sub">Edit this card to choose what to show.</p>`;}
  _render(){
    if(!this._config)return;const c=this._config,h=this._hass,kind=c.kind;
    const titles={heading:'Retro Space UI',navigation:'Navigation',shortcuts:'Shortcuts',weather:'Weather',presence:'People at home',climate:'Climate control',status:'Status readings',goal:'Goal',energy:'Energy'};
    let content='';
    if(kind==='heading') content=`<div class="hero"><div><p class="eyebrow">${esc(c.eyebrow || 'Retro Space UI')}</p><h1>${esc(c.title || titles[kind])}</h1><p class="subtitle">${esc(c.subtitle || '')}</p></div>${art}</div>`;
    else {
      if(kind==='navigation'||kind==='shortcuts')content=this._navigation(c);
      else if(!h)content='<p role="status"><span class="spinner" aria-hidden="true"></span> ◐ Loading...</p>';
      else if(kind==='weather')content=this._weather(c,h);
      else if(kind==='presence')content=this._presence(c,h);
      else if(kind==='climate')content=this._climate(c,h);
      else if(kind==='goal')content=this._goal(c,h);
      else content=this._status(c,h);
      content=`<section class="panel ${kind} ${kind==='presence'?'family':''} ${c.section==='appliances'?'appliances':kind==='status'?'chores':''}"><div class="panel-head"><h2>${esc(c.title || titles[kind])}</h2><span class="serial">${esc(c.serial || '')}</span></div>${content}</section>`;
    }
    const focused=this.shadowRoot.activeElement?.dataset?.focus;
    this._body.innerHTML=`<div class="rs-root" data-style="${this._style()}">${content}<p class="feedback" role="status" aria-live="polite">${this._pending?'<span class="spinner" aria-hidden="true"></span> ◐ Sending action...':esc(this._message)}</p></div>`;
    this._body.querySelectorAll('[data-nav]').forEach(a=>a.addEventListener('click',event=>{if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey)return;event.preventDefault();history.pushState(null,'',a.getAttribute('href'));window.dispatchEvent(new Event('location-changed'));this._schedule();}));
    this._body.querySelectorAll('[data-temp]').forEach(b=>b.addEventListener('click',()=>this._temperature(Number(b.dataset.temp))));
    this._body.querySelector('[data-mode]')?.addEventListener('change',event=>this._mode(event.target.value));
    this._body.querySelectorAll('[data-action]').forEach(b=>b.addEventListener('click',()=>this._action(b.dataset.action)));
    this._body.querySelector('[data-retry]')?.addEventListener('click',()=>this._retryHistory());
    if(focused){const target=[...this._body.querySelectorAll('[data-focus]')].find(el=>el.dataset.focus===focused);target?.focus({preventScroll:true});}
    if(kind==='energy')this._loadHistory();
  }
  _navigation(c){
    if(!c.items?.length)return this._empty('Not configured');
    return `<nav aria-label="${esc(c.title || 'Navigation')}" class="${c.kind==='shortcuts'?'shortcuts':'nav'}">${c.items.map((item,index)=>{
      const path=safePath(item.path);if(!path)return `<span class="sub">○ ${esc(item.label || 'Shortcut')}: configure a local destination.</span>`;
      const active=location.pathname===path;
      return `<a data-focus="nav-${index}" data-nav href="${esc(path)}" ${active?'class="active" aria-current="page"':''}>${item.icon?icon(item.icon):''}<span>${active?'● Current: ':''}${esc(item.label || 'Open view')}</span></a>`;
    }).join('')}</nav>`;
  }
  _weather(c,h){
    const state=entityState(h,c.entity);if(!state.available)return this._empty(state.label);
    if(!c.entity.startsWith('weather.'))return this._empty('Choose a weather entity');
    const a=state.entity.attributes,temperature=finite(a.temperature);
    return `<div class="weather-face"><div><div class="reading">${temperature===null?'Unknown':esc(temperature)}<span class="unit"> ${esc(a.temperature_unit || '')}</span></div><p class="sub">● ${esc(stateText(h,c.entity))}</p></div>${icon(a.icon || 'mdi:weather-partly-cloudy')}</div><p class="sub">${a.humidity!==undefined?`Humidity ${esc(a.humidity)}%`:''}${a.wind_speed!==undefined?` · Wind ${esc(a.wind_speed)} ${esc(a.wind_speed_unit || '')}`:''}</p>`;
  }
  _presence(c,h){
    const ids=listIds(c);if(!ids.length)return this._empty();
    return `<div class="people">${ids.map(id=>{const s=entityState(h,id),name=displayName(s.entity,id),initials=c.initials?.[id] || name.split(/\s+/).slice(0,2).map(w=>w[0]).join('');return `<div class="person"><div class="avatar" aria-hidden="true">${c.icons?.[id]?icon(c.icons[id]):esc(initials)}</div><span class="name">${esc(name)}</span><span class="state">${s.available?'●':'○'} ${esc(stateText(h,id))}</span></div>`;}).join('')}</div>`;
  }
  _climate(c,h){
    const s=climateControl(h,c.entity);if(!s.available)return this._empty(s.label);
    if(!c.entity.startsWith('climate.'))return this._empty('Choose a climate control');
    const a=s.entity.attributes,down=nextTemperature(s,-1),up=nextTemperature(s,1);
    const controls=s.canSet?`<div class="temp-actions"><button data-focus="decrease" data-temp="-1" aria-label="Decrease target temperature" ${this._pending||down===null?'disabled':''}>−</button><button data-focus="increase" data-temp="1" aria-label="Increase target temperature" ${this._pending||up===null?'disabled':''}>+</button></div>`:'<p class="sub">○ Single target adjustment not supported by this device.</p>';
    return `<p class="state">● ${esc(stateText(h,c.entity))}${a.hvac_action?` · ${esc(a.hvac_action)}`:''}</p><div class="gauge"><div class="gauge-core"><span class="value">${s.target===null?'Unknown':esc(s.target)}</span><span class="unit">Target ${esc(s.unit)}</span></div></div><p class="sub">Current: ${finite(a.current_temperature)===null?'Unknown':esc(a.current_temperature)} ${esc(s.unit)}</p>${controls}${s.modes.length?`<label class="mode-label">Mode<select data-focus="mode" data-mode ${this._pending?'disabled':''}>${s.modes.map(mode=>`<option value="${esc(mode)}" ${mode===s.entity.state?'selected':''}>${esc(mode)}</option>`).join('')}</select></label>`:''}`;
  }
  _goal(c,h){
    const s=entityState(h,c.entity);if(!s.available)return this._empty(s.label);const reading=goalReading(s.entity,c.goal);if(!reading)return this._empty('A numeric reading and positive goal are required');
    return `<p class="reading">${esc(reading.value)} <span class="unit">${esc(s.entity.attributes.unit_of_measurement || '')}</span></p><p class="sub">Goal ${esc(reading.target)} · ${esc(Math.round(reading.value/reading.target*100))}% of goal</p><div class="meter" role="meter" aria-label="Goal progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${reading.percent}" aria-valuetext="${esc(reading.value)} of ${esc(reading.target)}"><i style="width:${reading.percent}%"></i></div>`;
  }
  _status(c,h){
    const ids=listIds(c);if(!ids.length)return this._empty();
    let content=ids.map(id=>{const s=entityState(h,id),action=explicitAction(h,id,c.actions?.[id]);
      return `<div class="row">${icon(c.icons?.[id] || s.entity?.attributes?.icon || 'mdi:circle-outline')}<span class="name">${esc(c.labels?.[id] || displayName(s.entity,id))}</span><span class="state">${s.available?'●':'○'} ${esc(stateText(h,id))}</span>${action?`<button class="action" data-focus="${esc(id)}" data-action="${esc(id)}" ${this._pending?'disabled':''}>${esc(c.actions[id].label || 'Run action')}</button>`:c.actions?.[id]?'<span class="sub">○ Action not supported</span>':''}</div>`;}).join('');
    if(c.kind==='energy'){
      if(this._history===null) content+='<p class="sub" role="status"><span class="spinner" aria-hidden="true"></span> ◐ Loading history...</p>';
      else if(!this._history.length)content+=`<p class="sub">○ No history available${this._historyError?': history request failed.':''}</p>${this._historyError?'<button data-retry>Retry history</button>':''}`;
      else {const max=Math.max(...this._history.map(r=>Math.abs(r.value)),1),unit=h.states[ids[0]]?.attributes?.unit_of_measurement || '';content+=`<div class="bars" role="img" aria-label="${esc(displayName(h.states[ids[0]],ids[0]))} recorded readings for the last 24 hours in ${esc(unit)}">${this._history.map(row=>`<i style="height:${Math.abs(row.value)/max*100}%" title="${esc(new Date(row.time*1000).toLocaleString())}: ${esc(row.value)} ${esc(unit)}"></i>`).join('')}</div><p class="sub">Recorded readings · last 24 hours · ${esc(unit)}</p>`;}
    }
    return content;
  }
  _retryHistory(){if(this._historyPending)return;this._historyKey='';return this._loadHistory();}
  async _loadHistory(){
    if(!this.isConnected || !this._hass || this._historyPending)return;const id=listIds(this._config)[0];if(!id){this._history=[];return;}
    const key=id+':'+Math.floor(Date.now()/300000);if(this._historyKey===key)return;this._historyKey=key;const generation=++this._historyGeneration;this._historyPending=true;this._history=null;this._historyError=false;this._schedule();
    try {const result=await this._hass.callWS({type:'history/history_during_period',start_time:new Date(Date.now()-86400000).toISOString(),end_time:new Date().toISOString(),entity_ids:[id],minimal_response:true,no_attributes:true,significant_changes_only:false});if(generation!==this._historyGeneration)return;this._history=historySamples(result,id).slice(-48);}
    catch{if(generation!==this._historyGeneration)return;this._history=[];this._historyError=true;}
    this._historyPending=false;this._schedule();
  }
  async _send(domain,service,data,verify){
    if(this._pending)return;const generation=this._actionGeneration;this._pending=true;this._message='';this._schedule();
    try {
      await this._hass.callService(domain,service,data);
      if(generation!==this._actionGeneration)return;
      if(verify){let acknowledged=false;for(let i=0;i<20;i++){if(generation!==this._actionGeneration)return;if(verify(this._hass)){acknowledged=true;break;}await new Promise(resolve=>setTimeout(resolve,250));}if(generation!==this._actionGeneration)return;this._message=acknowledged?'● State updated.':'◐ Request accepted; device state has not confirmed the change.';}
      else this._message='● Home Assistant acknowledged the action.';
    }catch{if(generation===this._actionGeneration)this._message='○ Action failed. Check your permission and device state before retrying.';}
    finally{this._pending=false;this._schedule();}
  }
  _temperature(direction){const id=this._config.entity,s=climateControl(this._hass,id),value=nextTemperature(s,direction);if(value===null)return;return this._send('climate','set_temperature',{entity_id:id,temperature:value},h=>Math.abs((finite(h.states[id]?.attributes.temperature)??Infinity)-value)<0.0001);}
  _mode(mode){const id=this._config.entity,s=climateControl(this._hass,id);if(!s.modes.includes(mode))return;return this._send('climate','set_hvac_mode',{entity_id:id,hvac_mode:mode},h=>h.states[id]?.state===mode);}
  _action(id){const action=explicitAction(this._hass,id,this._config.actions?.[id]);if(action)return this._send(action.domain,action.service,action.data);}
}
if(!customElements.get('retro-space-card'))customElements.define('retro-space-card',RetroSpaceCard);
window.customCards=window.customCards || [];
if(!window.customCards.some(card=>card.type==='retro-space-card'))window.customCards.push({type:'retro-space-card',name:'Retro Space UI',description:'Picture-free retro-space home controls',preview:true});
console.info(`Retro Space UI ${CARD_VERSION}`);
