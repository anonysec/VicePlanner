import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const b=await chromium.launch({args:['--no-sandbox']});
try{for(const width of [320,390,1440]){
 const p=await b.newPage({viewport:{width,height:850}}), errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.env.TEST_URL||'http://localhost:5177/');
 const search=async text=>{await p.getByRole('button',{name:'Search',exact:true}).click();await p.getByLabel('Search planner').fill(text)};
 await search('Dragon Gate Furia');
 assert.equal(await p.getByRole('button',{name:/COLLECTIBLE · FIELD GUIDE · CHAPTER 4.*Dragon Gate Furia/i}).count(),0,'later chapter hidden by default');
 await p.getByLabel(/Search story and field guide in all chapters/).check();
 await p.getByRole('button',{name:/COLLECTIBLE · FIELD GUIDE · CHAPTER 4.*Dragon Gate Furia/i}).click();
 assert(await p.getByText('Watch for a supercar arriving',{exact:false}).isVisible());
 await search('Headliners'); await p.getByRole('button',{name:/STORY MISSION · CHAPTER 4.*Headliners/i}).first().click();
 assert(await p.getByRole('button',{name:'Ch. 4',exact:true}).getAttribute('aria-pressed')==='true');
 assert(await p.locator('.story-item.is-expanded').filter({hasText:'Headliners'}).count()===1);
 await search('Donnie’s H&L'); await p.locator('.catalog-search button').filter({hasText:'Donnie’s H&L'}).first().click();
 assert(await p.getByText('Don Gone: open Donnie’s car trunk',{exact:false}).isVisible());
 let mark=p.getByRole('button',{name:/Mark Donnie’s H&L.*found/}).first();await mark.click();assert.equal(await mark.getAttribute('aria-pressed'),'true');
 await p.reload();await search('Donnie’s H&L');await p.locator('.catalog-search button').filter({hasText:'Donnie’s H&L'}).first().click();assert.equal(await p.getByRole('button',{name:/Mark Donnie’s H&L.*found/}).first().getAttribute('aria-pressed'),'true');
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);assert.deepEqual(errors,[]);console.log(width,'OK');await p.close();
}} finally{await b.close()}
