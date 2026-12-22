import {ChevronRight} from 'lucide-react';
import variants from '../data/weaponVariants.json';
import standard from '../data/standardWeapons.json';
import baseVehicles from '../data/baseVehicles.json';
import standouts from '../data/standoutVehicles.json';
import animals from '../data/animalsIndex.json';
import tracks from '../data/radioTracks.json';
import watches from '../data/luxuryWatches.json';
import styles from '../data/discoveredStyles.json';
import masks from '../data/maskVariants.json';
import world from '../data/worldDiscoveries.json';
import scans from '../data/wainkScans.json';
import cards from '../data/cardVariants.json';
import achievements from '../data/achievements.json';
import challenges from '../data/challengesIndex.json';
import clues from '../data/collectionDetails.json';
import {uniqueClothes} from './UniqueClothing';
import garages from '../data/garageSecrets.json';

export type SearchTarget={catalog:string;section:string;query:string;group?:string};
type Result={key:string;title:string;label:string;target:SearchTarget};
const catalog:Result[]=[
 ...garages.map(x=>({key:'garage-'+x.id,title:x.name,label:x.kind+' · '+x.area,target:{catalog:'vehicles',section:'garage',query:x.name}})),
 ...achievements.map(x=>({key:'achievement-'+x.name,title:x.name,label:'Achievement · '+x.group,target:{catalog:'achievements',section:'achievement',query:x.name}})),
 ...challenges.map(x=>({key:'challenge-'+x.id,title:x.name,label:'Challenge · '+x.group,target:{catalog:'checklist',section:'challenge',query:x.name,group:x.group}})),
 ...uniqueClothes.map(x=>({key:'outfit-'+x.id,title:x.name,label:'Unique clothing · '+x.who,target:{catalog:'styles',section:'outfit',query:x.name}})),
 ...Object.entries(clues).flatMap(([id,items])=>items.map((item,i)=>({key:'clue-'+id+'-'+i,title:item.name,label:'Collection clue',target:{catalog:id,section:'clue',query:item.name}}))),
 ...variants.map(x=>({key:'variant-'+x.id,title:x.name,label:'Weapon variant',target:{catalog:'weapons',section:'variant',query:x.name}})),
 ...standard.map(x=>({key:'standard-'+x.id,title:x.name,label:'Standard weapon',target:{catalog:'weapons',section:'standard',query:x.name}})),
 ...baseVehicles.map(x=>({key:'vehicle-'+x.id,title:x.name,label:'Base vehicle · '+x.group,target:{catalog:'vehicles',section:'base',query:x.name}})),
 ...standouts.map(x=>({key:'standout-'+x.id,title:x.name,label:'Standout vehicle · '+x.group,target:{catalog:'vehicles',section:'standout',query:x.name}})),
 ...animals.map(x=>({key:'animal-'+x.id,title:x.name,label:'Animal · '+x.group,target:{catalog:'wildlife',section:'animal',query:x.name}})),
 ...tracks.map(x=>({key:'track-'+x.id,title:x.title+' — '+x.artist,label:x.type+' · '+x.station,target:{catalog:'music',section:'music',query:x.title}})),
 ...watches.map(x=>({key:'watch-'+x.id,title:x.name,label:'Watch · '+x.character,target:{catalog:'styles',section:'watch',query:x.name}})),
 ...styles.map(x=>({key:'style-'+x.id,title:x.name,label:'Magazine style · '+x.group,target:{catalog:'styles',section:'style',query:x.name}})),
 ...masks.map(x=>({key:'mask-'+x.id,title:x.name,label:'Mask · '+x.store,target:{catalog:'styles',section:'mask',query:x.name}})),
 ...world.map(x=>({key:'world-'+x.id,title:x.name,label:x.group,target:{catalog:'collectibles',section:'world',query:x.name,group:x.group}})),
 ...scans.map(x=>({key:'waink-'+x.id,title:x.name,label:'WAiNK · '+x.group,target:{catalog:'collectibles',section:'waink',query:x.name,group:x.group}})),
 ...cards.flatMap(set=>set.cards.map((name,i)=>({key:'card-'+set.name+'-'+i,title:name,label:'Card · '+set.name,target:{catalog:'collectibles',section:'card',query:name,group:set.name}}))),
];
export default function CatalogSearch({query,onOpen}:{query:string;onOpen:(target:SearchTarget)=>void}){
 const term=query.trim().toLocaleLowerCase();if(!term)return null;
 const found=catalog.filter(x=>(x.title+' '+x.label).toLocaleLowerCase().includes(term));
 return <section className="catalog-search"><div className="catalog-search-header"><strong>Collector catalog</strong><span>{found.length} matches · first 30 shown</span></div><p>Catalog names may contain spoilers. Results reflect indexed data, not every item in the game.</p>{found.slice(0,30).map(x=><button className="jr-search-result" key={x.key} onClick={()=>onOpen(x.target)}><div><small>{x.label.toUpperCase()} · SOURCE-REPORTED</small><b>{x.title}</b></div><ChevronRight size={17}/></button>)}{!found.length&&<p className="rp-empty">No matching catalog entries yet.</p>}{found.length>30&&<p className="rp-footnote">Refine your search to see other matches.</p>}</section>
}
