import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
const load=name=>JSON.parse(readFileSync(`src/data/${name}.json`,'utf8'));
for(const name of readdirSync('src/data').filter(x=>x.endsWith('.json'))){
 const data=JSON.parse(readFileSync(`src/data/${name}`,'utf8'));
 if(Array.isArray(data)&&data.every(x=>x&&typeof x==='object'&&'id' in x)){
  const seen=new Set();for(const item of data){const id=String(item.id);assert(!seen.has(id),`${name}: duplicate id ${id}`);seen.add(id)}
 }
}
const missions=load('missionIndex'),story=load('chapterOneGuides'),side=load('sideMissionGuides');
const ids=new Set(missions.map(m=>String(m.id)));
for(const id of Object.keys(story))assert(!(id in side),`Duplicate guide ${id}`);
for(const [id,guide] of Object.entries({...story,...side})){
 assert(ids.has(id),`Orphan guide ${id}`);assert(Array.isArray(guide.steps)&&guide.steps.length>0,`Empty guide ${id}`);
 for(const step of guide.steps)assert(typeof step==='string'&&step.trim(),`Invalid step ${id}`);
 for(const index of Object.keys(guide.cautions||{}))assert(/^(0|[1-9]\d*)$/.test(index)&&Number(index)<guide.steps.length,`Invalid caution index ${id}:${index}`);
}
for(const m of missions)assert(story[m.id]||side[m.id],`No guide for ${m.title}`);
console.log(`Data integrity OK: ${missions.length} missions, unique IDs and valid guide cautions. This does not verify content accuracy.`);
