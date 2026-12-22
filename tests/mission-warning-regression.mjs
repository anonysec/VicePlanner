import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const b=await chromium.launch({args:['--no-sandbox']});
try {
 for(const width of [320,390,1440]) {
  const p=await b.newPage({viewport:{width,height:850}});let errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(process.env.TEST_URL||'http://localhost:5177/');
  const open=async name=>{await p.getByLabel('Search missions in chapter').fill(name);let item=p.locator('.story-item').first();let toggle=item.locator('.story-mission-toggle');if(await toggle.getAttribute('aria-expanded')!=='true')await toggle.click();return item;};
  let pipe=await open('Pipework');assert.equal(await pipe.getByText('Get Shirley’s Rum',{exact:false}).count(),0);assert(await pipe.getByText('Macizo Cigars',{exact:false}).count()>0);
  let shirley=await open("Get Shirley's Rum");assert(await shirley.getByText('Get Shirley’s Rum',{exact:false}).count()>0);assert(await shirley.getByText(/SEPARATE OPPORTUNITY.*After Shirley/).count()>0);
  let day=await open('Day Release');assert(await day.getByText(/SEPARATE OPPORTUNITY.*After Day Release/).count()>=1);assert(await day.getByText(/MISSION-RELATED.*During Day Release/).count()>0);
  assert.deepEqual(errors,[]);console.log(width,'mission warning associations OK');await p.close();
 }
}finally{await b.close()}
