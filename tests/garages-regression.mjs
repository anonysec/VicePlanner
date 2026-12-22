import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const b=await chromium.launch({args:['--no-sandbox']});
try{for(const width of [320,390,1440]){
 const p=await b.newPage({viewport:{width,height:850}}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(process.env.TEST_URL||'http://localhost:5177/');
 const find=async term=>{await p.getByRole('button',{name:'Search',exact:true}).click();await p.getByLabel('Search planner').fill(term);await p.locator('.catalog-search button').filter({hasText:term}).first().click()};
 await find('Del Rio Boulevard Garage');assert(await p.getByText('In Chapter 3 inspect the Bayside',{exact:false}).isVisible());await p.getByText('Show code · spoiler').click();assert(await p.getByText('Laptop: Muffins, Queen, 15. Garage: 92665.').isVisible());await p.getByRole('button',{name:'Mark Del Rio Boulevard Garage handled'}).click();await p.reload();await find('Del Rio Boulevard Garage');assert.equal(await p.getByRole('button',{name:'Mark Del Rio Boulevard Garage handled'}).getAttribute('aria-pressed'),'true');
 await find('Spiderweb Coquette');assert(await p.getByText('This location yields a vehicle',{exact:false}).isVisible());assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);assert.deepEqual(errors,[]);console.log(width,'garage checks OK');await p.close();
}}finally{await b.close()}
