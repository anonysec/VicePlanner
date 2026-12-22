import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const b=await chromium.launch({args:['--no-sandbox']});
try{for(const width of [320,390,1440]){
 const p=await b.newPage({viewport:{width,height:850},acceptDownloads:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.env.TEST_URL||'http://localhost:5177/');await p.locator(width<=900?'.rp-mobile-nav':'.rp-sidebar nav').getByRole('button',{name:'Explore'}).click();await p.getByRole('button',{name:'Role-play'}).click();
 assert(await p.getByRole('heading',{name:'Life after the story.'}).isVisible());let card=p.locator('details.hobby-card').filter({hasText:'Abandoned car restorer'});await card.locator('summary').click();assert(await card.getByRole('link',{name:'Watch inspiration'}).isVisible());await card.getByRole('button',{name:'Mark as tried'}).click();await p.reload();await p.locator(width<=900?'.rp-mobile-nav':'.rp-sidebar nav').getByRole('button',{name:'Explore'}).click();await p.getByRole('button',{name:'Role-play'}).click();card=p.locator('details.hobby-card').filter({hasText:'Abandoned car restorer'});await card.locator('summary').click();assert.equal(await card.getByRole('button',{name:'✓ Tried it'}).getAttribute('aria-pressed'),'true');
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await p.locator(width<=900?'.rp-mobile-nav':'.rp-sidebar nav').getByRole('button',{name:'My plan'}).click();await p.getByRole('button',{name:/In-game 100% & backup/}).click();let [dl]=await Promise.all([p.waitForEvent('download'),p.getByRole('button',{name:'Export backup'}).click()]);let backup=JSON.parse(fs.readFileSync(await dl.path()));assert.equal(backup.data.done['hobby-tried-restorer'],true);assert.deepEqual(errors,[]);console.log(width,'role-play OK');await p.close();
}}finally{await b.close()}
