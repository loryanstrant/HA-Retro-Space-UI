export const CARD_VERSION = '0.1.3';
export const STYLES = {tour:'Grand Tour',mars:'Mars Modern',console:'Mission Control',atomic:'Atomic Home',transit:'Lunar Transit',deep:'Deep Space',disco:'Solar Disco',blueprint:'Orbital Blueprint',streamline:'Cosmic Streamline',terminal:'Space Terminal'};
export const KINDS = ['heading','navigation','shortcuts','weather','presence','climate','status','goal','energy'];
export function finite(value) {
  if (value === null || value === undefined || value === '' || typeof value === 'boolean') return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}
export function entityState(hass, id) {
  if (!id) return {label:'Not configured',available:false,entity:null};
  if (!hass) return {label:'Loading...',available:false,entity:null};
  const entity = hass.states?.[id];
  if (!entity) return {label:'Entity not found',available:false,entity:null};
  if (entity.state === 'unavailable') return {label:'Unavailable',available:false,entity};
  if (entity.state === 'unknown' || entity.state === '' || entity.state === null) return {label:'Unknown',available:false,entity};
  return {label:entity.state,available:true,entity};
}
export function displayName(entity, fallback='Not configured') {
  return entity?.attributes?.friendly_name || entity?.entity_id || fallback;
}
export function validateConfig(config) {
  if (!config || typeof config!=='object' || Array.isArray(config) || !KINDS.includes(config.kind || 'status')) throw Error('Choose a supported card type.');
  if (config.style && config.style !== 'auto' && !STYLES[config.style]) throw Error('Choose a supported Style.');
  if (config.kind === 'goal' && (finite(config.goal) === null || finite(config.goal) <= 0)) throw Error('Goal target must be a positive number.');
  const validEntity=id=>typeof id==='string' && /^[a-z_]+\.[a-z0-9_]+$/.test(id);
  if (config.entity!==undefined && !validEntity(config.entity)) throw Error('Choose a valid entity.');
  if (config.entities!==undefined && (!Array.isArray(config.entities) || config.entities.some(id=>!validEntity(id)))) throw Error('Choose valid entities.');
  if (config.items!==undefined && (!Array.isArray(config.items) || config.items.some(item=>!item || typeof item!=='object' || Array.isArray(item) || (item.path!==undefined && typeof item.path!=='string') || ['label','icon'].some(key=>item[key]!==undefined && typeof item[key]!=='string')))) throw Error('Configure navigation items as labelled destination objects.');
  return {...config,kind:config.kind || 'status',style:config.style || 'auto'};
}
export function safePath(path) {
  return typeof path === 'string' && /^\/(?!\/)[^\s\\]*$/.test(path) ? path : null;
}
export function goalReading(entity, goal) {
  const value = finite(entity?.state), target = finite(goal);
  return value === null || target === null || target <= 0 ? null : {value,target,percent:Math.max(0,Math.min(100,value/target*100))};
}
export function climateControl(hass, id) {
  const state = entityState(hass,id), a = state.entity?.attributes || {};
  const target=finite(a.temperature), min=finite(a.min_temp), max=finite(a.max_temp), step=finite(a.target_temp_step) ?? (hass?.config?.unit_system?.temperature === '°F' ? 1 : 0.5);
  const features = Number(a.supported_features || 0);
  return {...state,target,min,max,step,unit:a.temperature_unit || hass?.config?.unit_system?.temperature || '',
    canSet:state.available && id?.startsWith('climate.') && (features & 1)!==0 && target!==null && min!==null && max!==null && min<=max && step>0,
    modes:state.available && id?.startsWith('climate.') && Array.isArray(a.hvac_modes) ? a.hvac_modes.filter(v=>typeof v==='string') : []};
}
export function nextTemperature(control, direction) {
  if (!control.canSet || ![-1,1].includes(direction)) return null;
  const value=Math.round((control.target + direction*control.step)*10000)/10000;
  return value < control.min || value > control.max ? null : value;
}
export function explicitAction(hass, entityId, action) {
  if (!action || !entityState(hass,entityId).available) return null;
  const domain=entityId.split('.')[0];
  // Sensor state never implies a write. Only an explicit, domain-matched binding is accepted.
  const allowed={light:['turn_on','turn_off','toggle'],switch:['turn_on','turn_off','toggle'],input_boolean:['turn_on','turn_off','toggle'],button:['press'],input_button:['press'],script:['turn_on'],scene:['turn_on']};
  const [serviceDomain,service]=String(action.service || '').split('.');
  if (domain!==serviceDomain || !allowed[domain]?.includes(service) || !hass.services?.[domain]?.[service]) return null;
  return {domain,service,data:{entity_id:entityId}};
}
export function historySamples(result, id) {
  const values = Array.isArray(result?.[id]) ? result[id] : [];
  return values.map(row=>({value:finite(row.s ?? row.state),time:finite(row.lu ?? row.last_updated)}))
    .filter(row=>row.value!==null && row.time!==null);
}

export function layoutSlotKinds(cards) {
  const seen=new Set();
  return cards.map(card=>{const kind=card.kind || 'status';const slot=seen.has(kind)?'extra':kind;seen.add(kind);return slot;});
}
