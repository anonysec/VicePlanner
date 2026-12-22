export const MAP_FOUND_KEY='vice-planner-open-map-found-v1';
export const MAP_PINS_KEY='vice-planner-custom-map-v1';
export type PlannerProgress={counts:Record<string,number>;done:Record<string,boolean>};
export type MapPin={id:string;name:string;category:string;lat:number;lng:number;found:boolean;note:string};
export type PlannerBackup={version:1|2;data:PlannerProgress;chapter?:string;mission?:string;map?:{found:Record<string,boolean>;pins:MapPin[]}};
const chapters=['Prologue','Chapter 1','Chapter 2','Chapter 3','Chapter 4','Chapter 5'];
const pinCategories=['Collectibles','Missions','Activities','Weapons','Places','Other'];
const isRecord=(x:unknown):x is Record<string,unknown>=>typeof x==='object'&&x!==null&&!Array.isArray(x);
function validateBooleanMap(x:unknown):Record<string,boolean>{if(!isRecord(x)||!Object.values(x).every(v=>typeof v==='boolean'))throw new Error('Invalid saved checkmarks.');return x as Record<string,boolean>}
function validateCounts(x:unknown):Record<string,number>{if(!isRecord(x)||!Object.values(x).every(v=>typeof v==='number'&&Number.isFinite(v)&&v>=0))throw new Error('Invalid checklist counts.');return x as Record<string,number>}
function validatePins(x:unknown):MapPin[]{
 if(!Array.isArray(x)||x.length>50000)throw new Error('Invalid personal markers.');
 const ids=new Set<string>();
 return x.map(p=>{
  if(!isRecord(p)||typeof p.id!=='string'||!p.id.trim()||p.id.length>160||ids.has(p.id)||typeof p.name!=='string'||!p.name.trim()||p.name.length>500||typeof p.category!=='string'||!pinCategories.includes(p.category)||typeof p.lat!=='number'||!Number.isFinite(p.lat)||typeof p.lng!=='number'||!Number.isFinite(p.lng)||typeof p.found!=='boolean'||typeof p.note!=='string'||p.note.length>5000)throw new Error('Invalid personal marker.');
  ids.add(p.id);return {id:p.id,name:p.name,category:p.category,lat:p.lat,lng:p.lng,found:p.found,note:p.note};
 });
}
export function parsePlannerBackup(input:unknown):PlannerBackup{
 if(!isRecord(input)||(input.version!==1&&input.version!==2)||!isRecord(input.data))throw new Error('Unsupported or invalid backup.');
 const data={counts:validateCounts(input.data.counts),done:validateBooleanMap(input.data.done)};
 if(input.chapter!==undefined&&(typeof input.chapter!=='string'||!chapters.includes(input.chapter)))throw new Error('Invalid chapter.');
 if(input.mission!==undefined&&(typeof input.mission!=='string'||input.mission.length>500))throw new Error('Invalid mission.');
 const result:PlannerBackup={version:input.version,data,chapter:input.chapter as string|undefined,mission:input.mission as string|undefined};
 if(input.version===2){if(!isRecord(input.map))throw new Error('Map data is missing.');result.map={found:validateBooleanMap(input.map.found),pins:validatePins(input.map.pins)}}
 return result;
}
export function makePlannerBackup(data:PlannerProgress,chapter:string,mission:string,storage:Storage):PlannerBackup{
 const read=(key:string,fallback:unknown)=>{const v=storage.getItem(key);return v===null?fallback:JSON.parse(v)};
 return parsePlannerBackup({version:2,data,chapter,mission,map:{found:read(MAP_FOUND_KEY,{}),pins:read(MAP_PINS_KEY,[])}});
}
export function restoreMapBackup(map:NonNullable<PlannerBackup['map']>,storage:Storage):void{
 const oldFound=storage.getItem(MAP_FOUND_KEY),oldPins=storage.getItem(MAP_PINS_KEY);
 try{storage.setItem(MAP_FOUND_KEY,JSON.stringify(map.found));storage.setItem(MAP_PINS_KEY,JSON.stringify(map.pins))}
 catch(error){try{if(oldFound===null)storage.removeItem(MAP_FOUND_KEY);else storage.setItem(MAP_FOUND_KEY,oldFound);if(oldPins===null)storage.removeItem(MAP_PINS_KEY);else storage.setItem(MAP_PINS_KEY,oldPins)}catch{/* Browser storage failed; rollback is best-effort. */}throw error}
}
