import { useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, ChevronDown, ExternalLink, Info, MapPin, Search } from 'lucide-react';
import missionIndex from '../data/missionIndex.json';
import chapterOneGuides from '../data/chapterOneGuides.json';
import sideMissionGuides from '../data/sideMissionGuides.json';
import sideObjectiveOutlines from '../data/sideObjectiveOutlines.json';
import sidePracticalNotes from '../data/sidePracticalNotes.json';
import collectionDetails from '../data/collectionDetails.json';
import { entries } from './FieldGuide';

type Props={chapter:string,mission:string,setChapter:(c:string)=>void,setMission:(s:string)=>void,done:Record<string,boolean>,toggle:(id:string)=>void,saveStatus:'checking'|'saved'|'error',go:(v:'missions'|'missables'|'guide'|'map'|'checklist'|'search',id?:string)=>void};
const videoLinks:Record<string,{url:string,label:string}>={'Ring the Bell!':{url:'https://www.youtube.com/watch?v=4OwA5CAmowA',label:'Ring the Bell mission walkthrough'},'Clock Out':{url:'https://www.youtube.com/watch?v=2cAjyOXr5Vc',label:'Clock Out mission walkthrough'},'The Missing Link':{url:'https://www.youtube.com/watch?v=4DVfuFFYYqg',label:'Monty’s pistol location video'},'Headliners':{url:'https://www.youtube.com/shorts/w_wFA2qg-mM',label:'DWNPLY’s weapon location video'},'VCIA Takedown':{url:'https://www.youtube.com/watch?v=AhyCnTtUSms',label:'VCIA Takedown mission walkthrough'},'Don Gone':{url:'https://www.youtube.com/watch?v=FIaUNxeRDJM',label:'Don Gone mission walkthrough'},'Safe Word':{url:'https://www.youtube.com/watch?v=eg6GiEEMisQ',label:'Safe Word mission walkthrough (don’t participate route)'}};
const missionGuides = {...chapterOneGuides,...sideMissionGuides} as Record<string,{steps:string[],cautions?:Record<string,string>}>;
const collectionOverviews=new Set(['7462','8495','7461','6917','7473','7474']);
const alerts:Record<string,string[]>={
 'Pipework':['cigars'], "Get Shirley's Rum":['shirleyrum','scooter'], 'Steal the Scooter':['scooter'],
 'Feng Shui':['necklace'], 'Buy Lucia a Necklace':['necklace'], 'Coming Home':['necklace'], 'Down to Earth':['meditate'], 'Meditate with Lucia':['meditate'],
 'Day Release':['yacht','cal-field','clock-out'], 'Clock Out':['clock-out'], 'Ring the Bell!':['cal-field'], 'Swamped':['cal-field'],
 'Don Gone':['aviators','revolver'], 'Tourist Trap':['chapter1money'], 'Home Sweet Home':['jacket'],
 'Behind on Payments':['necklace-return'], 'Checking Out':['motel'], 'Bumper to Bumper':['yago-field'], 'Race Against Yago':['yago-field'],
 'Crosstown Traffic':['murals-1010'], 'Hidden Charges':['murals-1010'], 'Credit Check':['credit-masks'], 'Dubious Provenance':['halifax'], 'The Missing Link':['monty'], 'Safe Word':['gil'], 'The Cartel Heist':['growler','cartel-pnr'], 'Another Life':['pool'], 'Pool Day':['pool'],
 'Pick Up Shayna':['shayna-field'], 'Bad Driver!':['bad-driver'], 'Power Play':['bad-driver'], 'Headliners':['dwnply-pistol'],
 'VCIA Takedown':['francisco','gym-pnr'], 'Sunset':['sunset-pnr','dragon-furia'], 'The Last Mile: Passing the Torch':['pete-rifle'], 'No Paws Clause':['furry-weapon'],
 'Capri Cops (By Invitation Only)':['capri-shotgun'], 'Manhunt (Hyde Island)':['island-rifle'],
 'Unfinished Business':['finale-save'], 'Protective Custody':['finale-save'], 'The End of the Road':['finale-save']
};
// These are separate opportunities or preparations, not events within the linked mission.
const separateOpportunities = new Set([
 'Get Shirley\'s Rum|scooter', 'Feng Shui|necklace', 'Coming Home|necklace',
 'Down to Earth|meditate', 'Day Release|cal-field', 'Day Release|clock-out', 'Swamped|cal-field',
 'Tourist Trap|chapter1money', 'Checking Out|motel', 'Bumper to Bumper|yago-field',
 'Crosstown Traffic|murals-1010', 'Hidden Charges|murals-1010', 'The Cartel Heist|growler',
 'The Cartel Heist|cartel-pnr', 'Another Life|pool', 'Power Play|bad-driver',
 'VCIA Takedown|gym-pnr', 'Unfinished Business|finale-save', 'Protective Custody|finale-save',
 'The End of the Road|finale-save'
]);
const missionDescriptions: Record<string,string> = {
 'Prologue':'Lucia speaks with a prison counselor about her release.',
 'Gone Fishing':'Jason, Cal and Donnie head out on a smuggling run.',
 'Gear Up':'Jason visits Ammu-Nation to pick up a long gun.',
 'Unwanted Attention':'Jason and Cal head to Hamlet to recover Brian’s payment.',
 'Lab Fees':'Jason collects rent for Brian from a gift shop.',
 'Pipework':'A visit to Mandy turns into an unexpected repair job.',
 'Just a Scratch':'Jason takes his damaged Ganado in for repairs.',
 'Hey Arnold!':'Jason and Cal help Brian track down his missing broker.',
 'Island Dreams':'Jason leads a bachelor party on a shipwreck dive.',
 'Feng Shui':'Jason and Cal prepare the house for Lucia’s arrival.',
 'Coming Home':'Lucia leaves correctional and needs a ride home.',
 'Clean Up After Donnie':'Jason follows a signal to find Donnie’s lost package.',
 'Buck Me':'Jason meets Lucia at the bank to set up an account.',
 'Down to Earth':'Jason and Lucia head to the marina for Brian.',
 'Deposit Cash Into BuckMe':'Deposit cash into the checking account at an ATM.',
 'Save for the Future':'Work toward the next Family Savings goal.',
 'Day Release':'Jason and Lucia join Mattia and Kat for a day out.',
 'Clear Skies':'Jason and Donnie meet up for another job.',
 'Building a Life':'Jason and Lucia settle into their home together.',
 'Swamped':'Meet Brian at the marina before heading out.',
 'Don Gone':'Jason searches Donnie’s trailer in Key Lento.',
 'Recalibration':'Jason and Lucia try to help Cal through a difficult time.',
 'Tourist Trap':'Mattia offers Jason and Lucia a new job.',
 'Home Sweet Home':'Lucia returns to the house to gather Jason’s things.',
 'Discharge Time':'Lucia heads to Vice City Hospital.',
 "What's in the Bag?":'Wake up at the motel and examine the bag.',
 'Ambulance Chaser':'Find the ambulance before the police do.',
 'Play Nurse':'Check on Jason while he recovers at the motel.',
 'Overnight Charges':'Talk to Linda about the motel room.',
 'Just Moved In':'Buy supplies for the motel room.',
 "Girls' Trip":'Lucia asks around the motel and looks for Dunk.',
 'Pick Up a Gun':'Find a weapon at Gellhorn Outfitters.',
 'Moses':'Meet Moses and learn about vehicles.',
 'New Look':'Visit the salon for a new look.',
 'How Do I Look?':'Find Lucia a new outfit.',
 'Painkiller Supplier':'Wait to hear from Dunk about the supplier.',
 'Daily Driver':'Find a Crawler for Moses.',
 'Behind on Payments':'Settle the motel bill with Linda.',
 'Slam Dunk':'Meet Dunk for a trip to the docks.',
 'Breakfast Run':'Visit Hank’s Waffles on a morning outing.',
 'Coffee Break':'Spend time together in the motel kitchen.',
 'Thrillbillies':'Visit the mud club and meet Billy’s crew.',
 'Twist Wrist, Smash, Grab':'Join Billy for an armored van job.',
 'Hit Avery Pawn':'Rob the pawn shop and fence the goods.',
 'Hit Kingpin Bowling':'Join the robbery at the bowling compound.',
 'Impounded Vehicle':'Recover Lucia’s car from the impound.',
 'Prepare for Vice City':'Build up enough money for the move.',
 'Afternoon Delight':'Return to Delights and go backstage.',
 'Checking Out':'Leave the motel and head for Vice City.',
 'Welcome to Vice City':'Meet Dre’Quan and settle into Vice City.',
 "Dealer's Choice":'Meet Dre’Quan for a deal and a pickup.',
 'Meet the Heders':'Join Brian and search the dockyard.',
 'Dubious Provenance':'Take the statue to an antiques dealer in Capri.',
 'Mami Knows Best':'Help Mia clean up and deal with trouble.',
 'Get Your Wheels':'Find transportation around Vice City.',
 'Tyrone':'Visit Tyrone at his apartment.',
 'Here, Kitty Kitty':'Track down Charles in La Perle.',
 'Send Money to Lorena':'Send Lorena the requested funds.',
 'Car Service':'Recover a car from a chop shop.',
 'Send More Money to Lorena':'Send Lorena additional funds.',
 'Top Billing':'Find the Dimez backstage.',
 'Boobie Time':'Drive Boobie around and meet Yasmani.',
 "Yasmani's Jewelry Jobs":'Complete jewelry jobs for Yasmani.',
 'First Impressions':'Pick up Raul and evade the police.',
 'Caught Slipping':'Pursue thieves and recover the bag.',
 'Crosstown Traffic':'Follow the boats and confront the Guardia brother.',
 'Credit Check':'Join the crew on a series of bank jobs.',
 "Clonin' Keys, Makin' Gs":'Use a key cloner and deliver a car to Randy.',
 'Race Against Yago':'Meet Yago for a time-limited street race.',
 'Sinfrontera National Bank':'Survey security at the bank with the crew.',
 'Security Expert':'Find Nicole in Waning Sands.',
 'Heist Planning':'Review the bank job and its preparations.',
 'Ride or Die':'Meet Dre’Quan and retrieve a car.',
 'Company Property':'Join Brian to secure the cargo.',
 'The Missing Link':'Meet Andrea and track down Monty.',
 'Safe Word':'Help Nicole acquire a practice safe.',
 'Cooties':'Help Dre’Quan shoot a music video.',
 'South Leonida Real Estate':'Help Mia with a dangerous situation.',
 'Pick Up Shayna':'Respond to Shayna’s time-sensitive invitation.',
 'Hidden Charges':'Set up the cell tower charges.',
 'Bricked Up':'Visit Venture Apartments and escape a raid.',
 'The Cartel Heist':'Join Raul’s crew for the bank job.',
 'Ocean Beach':'Move into the Y Hotel suite.',
 'Another Life':'Experience a moment from Lucia’s past.',
 'Pool Day':'Spend the day by the pool with Lucia.',
 "Attend Eddie Acosta's Party":'Respond to Eddie’s invitation in Vice City.',
 'Company Cars':'Select cars for Jason and Lucia.',
 'Lawyer Up':'Meet Abe at his office.',
 'Party Hard':'Accompany Andrés to a party.',
 'Heavy Lifting':'Go undercover at Ajax Gym.',
 "It's a Date!":'Visit the Courtyard Bar together.',
 'Photo/Shoot':'Help Dre’Quan with a photo shoot.',
 'Bad Driver!':'Follow Andrea’s lead to find Felipe.',
 'Making Gainz':'Train with Nate at Ajax Gym.',
 'Blood Sweat and Gear':'Continue Lucia’s undercover work at the gym.',
 'Too Much Baggage':'Work a job at the airport with Omar.',
 'Watch It':'Visit the shops with Dre’Quan.',
 'Cash Injections':'Help Nate with a deal.',
 'Amateur Hour':'Join Cisco on a pickup.',
 'Dirty Work':'Meet Andrea and gather evidence.',
 'Adventures in Babysitting':'Look after Andrés at the club.',
 'Fresh Evidence':'Retrieve evidence from Dante’s mansion.',
 'Power Play':'Help Kordell’s crew prepare for a robbery.',
 "Child's Play":'Help Andrés find Rafa.',
 'Headliners':'Help Dre’Quan with the launch party.',
 'Close Surveillance':'Set up surveillance on the bodybuilders.',
 'Delivery Method':'Carry out a delivery at the airport.',
 'Team Building':'Meet Kordell at Ajax Gym.',
 'Fully Catered':'Obtain equipment for the job.',
 'VCIA Takedown':'The crew sets the airport plan in motion.',
 'Tie Up Loose Ends':'Wait for Raul and handle available tasks.',
 "That's Where the Money Is…":'Follow a security van and attempt a bank job.',
 'Sunset':'Meet Valentina and follow the next lead.',
 'Starting From Zero':'Find Andrea and meet a contact.',
 'Bird in the Hand':'Join Giorgio’s crew for a Coast Guard job.',
 'Taking Liberties':'Meet Giorgio at his office.',
 'Doggie Bag':'Board the ship and find Rocco.',
 'VC Baby':'Follow Mattia and secure a vehicle.',
 'Operation Savage Glory':'Join Vinny and the crew.',
 'Honest Abe':'Meet Abe at his office.',
 'Unfinished Business':'Decide when to move forward with Abe’s offer.',
 'Protective Custody':'Follow Jason and Lucia into the finale.',
 'The End of the Road':'Continue the final mission.',
 "Get Shirley's Rum":'Shirley asks Jason to pick up a bottle of rum.',
 'Steal the Scooter':'Shirley needs a scooter from her neighbor.',
 'Pick Up Groceries':'Buy groceries for the house before Lucia comes home.',
 'Buy Flowers':'Arrange flowers for Lucia’s homecoming.',
 'Buy Lucia a Necklace':'Shop for a custom necklace for Lucia.',
 'Get The Chop':'Get Jason ready for Lucia’s release with a fresh haircut.',
 "Get Lucia's Clothes":'Meet Andy to collect clothes for Lucia.',
 'Catch a Bigger Fish':'Take on Cal’s fishing challenge.',
 'Meditate with Lucia':'Join Lucia for a quiet moment on the balcony.',
 'Find the Lost Drugs':'Follow the signals to recover packages across the swamp.',
 'Clock Out':'Pick up Lucia after she finishes work.',
 'Ring the Bell!':'Meet Cal at the Rusty Anchor and help him get home.',
 "Donnie's Lost Drugs":'Dive for the cargo from Donnie’s sunken boat.'
};
export default function Journey({chapter,mission,setChapter,setMission,done,toggle,go,saveStatus}:Props){
 const [missionSearch,setMissionSearch]=useState('');
 const [missionFilter,setMissionFilter]=useState<'All'|'Story'|'Optional'|'Side quests'|'Missable'>('All');
 const [expandedMission,setExpandedMission]=useState<string|null>(mission||null);
 const [tipOpen,setTipOpen]=useState(false);
 const chapterMissions=missionIndex.filter(m=>m.chapter===chapter);
 const visibleMissions=chapterMissions.filter(m=>(missionFilter==='All'||(missionFilter==='Story'&&!m.optional)||(missionFilter==='Optional'&&m.optional)||(missionFilter==='Side quests'&&m.side)||(missionFilter==='Missable'&&m.missable)) && (m.title+' '+m.giver+' '+m.description+' '+(missionDescriptions[m.title]||'')).toLowerCase().includes(missionSearch.toLowerCase()));
 const selected=chapterMissions.find(m=>m.id===mission);
 return <div className="jr-journey">
 <section className="story-picker" aria-labelledby="story-picker-heading">
  <div className="story-picker-heading"><div><div className="story-label"><MapPin size={13}/> YOUR STORY POSITION <button type="button" className={'story-tooltip '+(tipOpen?'tip-open':'')} aria-label="How mission tracking works" aria-expanded={tipOpen} onClick={()=>setTipOpen(v=>!v)}><Info size={15}/><span role="tooltip">Check the box to mark a mission complete. Open the mission row to see its details; opening it does not change completion.</span></button></div><h1 id="story-picker-heading">Your story<span>.</span></h1><p>Choose a chapter, then open a mission.</p></div><span className="story-saved"><CheckCircle2 size={14}/> {saveStatus==='saved'?'Autosaved':saveStatus==='error'?'Save issue':'Checking save…'}</span></div>
  <div className="story-chapter-label">CHOOSE YOUR CHAPTER <span className="story-tooltip" tabIndex={0} aria-label="Choose a chapter to see its missions, with no pagination."><Info size={13}/><span role="tooltip">Choose a chapter to see its story and optional missions. Later chapters may contain spoilers.</span></span></div>
  <div className="story-chapters" aria-label="Choose chapter">{['Prologue','Chapter 1','Chapter 2','Chapter 3','Chapter 4','Chapter 5'].map(c=><button className={c===chapter?'active':''} aria-pressed={c===chapter} onClick={()=>{setChapter(c);setMission('');setMissionSearch('');setExpandedMission(null);setMissionFilter('All')}} key={c}>{c==='Prologue'?'Prologue':c.replace('Chapter ','Ch. ')}</button>)}</div>
  {chapter==='Chapter 3'&&<div className="rp-warning"><AlertTriangle size={19}/><div><b>Check the 1010 post early · Credit Check masks</b><p>Guides report a potentially disappearing mural opportunity and a mask choice. Exact cutoff and exclusivity are uncertain. Open Crosstown Traffic or Credit Check for details.</p></div></div>}<div className="story-list-heading"><div><h3>{chapter} <span>· {chapterMissions.length} missions</span></h3><p>Open for details · Check when complete. Side quests are grouped by when their strand can start.</p></div><label className="story-search"><Search size={15}/><input placeholder="Find a mission..." value={missionSearch} onChange={e=>setMissionSearch(e.target.value)} aria-label="Search missions in chapter"/></label></div>
  <div className="story-filters" aria-label="Filter missions">{(['All','Story','Optional','Side quests','Missable'] as const).map(f=><button type="button" key={f} className={missionFilter===f?'active':''} aria-pressed={missionFilter===f} onClick={()=>setMissionFilter(f)}>{f}</button>)}</div>
  <div className="story-grid">{visibleMissions.map((m)=>{const expanded=m.id===expandedMission;const completed=!!done['mission-'+m.id];const guide=missionGuides[m.id];const collection=(collectionDetails as Record<string,{name:string;note:string}[]>)[m.id];const outline=(sideObjectiveOutlines as Record<string,{unlockExcerpt:string,objectives:string[]}>)[m.id];const practical=(sidePracticalNotes as Record<string,string[]>)[m.id];const related=(alerts[m.title]||[]).map(id=>entries.find(e=>e.id===id)).filter((x):x is NonNullable<typeof x>=>!!x);return <article key={m.id} className={'story-item '+(expanded?'is-expanded':'')}>
   <div className="story-mission-row"><label className="story-checkbox-label" title={completed?'Mark mission incomplete':'Mark mission complete'}><input className="story-checkbox" type="checkbox" checked={completed} onChange={()=>toggle('mission-'+m.id)} aria-label={'Mark '+m.title+' complete'}/><span className="story-checkbox-visual" aria-hidden="true">{completed?'✓':''}</span></label>
   <button type="button" className="story-mission-toggle" aria-expanded={expanded} aria-controls={'details-'+m.id} onClick={()=>{setExpandedMission(expanded?null:m.id);if(!expanded)setMission(m.id)}}><span className="story-thumb"><img src={'/images/mission-thumbs/'+m.id+'-320.webp'} srcSet={'/images/mission-thumbs/'+m.id+'-320.webp 320w, /images/mission-thumbs/'+m.id+'-640.webp 640w'} sizes="(max-width: 600px) 104px, 120px" width="320" height="180" alt="" loading="lazy" decoding="async" onError={e=>{e.currentTarget.style.display='none'}}/><span className="story-image-shade"/>{completed&&<span className="story-done"><CheckCircle2 size={12}/> DONE</span>}</span><span className="story-mission-copy"><span className="story-mission-kicker">{chapter.toUpperCase()} <span>•</span> {m.side?'SIDE QUEST':m.optional?'OPTIONAL':'STORY'} {m.missable&&<em className="story-missable-label">MISSABLE</em>}</span><strong>{m.title}</strong><span className="story-description">{missionDescriptions[m.title]||m.description||(m.side?(m.giver?'Quest giver: '+m.giver+'. Open the source for how to begin.':'Open the sourced guide for how to begin.'):'Open the mission for its available guidance and walkthrough.')}</span></span><span className="story-expand-label">{expanded?'Close':'Details'}</span><ChevronDown size={17} className={'story-chevron '+(expanded?'open':'')}/></button></div>
   {expanded&&<div className="story-inline-details" id={'details-'+m.id}><div className="story-detail-title"><span>MISSION DETAILS</span><span>{completed?'COMPLETED':'NOT MARKED COMPLETE'}</span></div><a className="story-full-image" href={'/images/missions/'+m.id+'.jpg'} target="_blank" rel="noreferrer" aria-label={'Open full-size image for '+m.title}><img src={'/images/mission-thumbs/'+m.id+'-640.webp'} srcSet={'/images/mission-thumbs/'+m.id+'-320.webp 320w, /images/mission-thumbs/'+m.id+'-640.webp 640w'} sizes="(max-width: 600px) 90vw, 640px" width="640" height="360" alt={'Source image for '+m.title} loading="lazy" decoding="async"/><span>OPEN FULL-SIZE IMAGE ↗</span></a><p>{missionDescriptions[m.title]||m.description||(m.side?(m.giver?'Quest giver: '+m.giver+'.':'See the sourced guide for the starting requirements.'):'Follow the step-by-step guide below when available, or open the sourced walkthrough for full details.')}</p>{guide?<div className="story-walkthrough"><div className="story-walkthrough-head"><span>{collectionOverviews.has(m.id)?'COLLECTION GUIDE':guide.steps.length<=2?'QUICK OBJECTIVE SUMMARY':'GUIDE STEPS'}</span><small>{collectionOverviews.has(m.id)?'Named targets and location clues below':guide.steps.length<=2?'Brief notes · open the source for full details':'Sourced notes · check the walkthrough for full details'}</small></div><ol>{guide.steps.map((step,i)=><li key={i}>{guide.cautions?.[String(i)]&&<div className="story-step-caution"><AlertTriangle size={15}/><span>{guide.cautions[String(i)]}</span></div>}<div className="story-step"><span className="story-step-number">{String(i+1).padStart(2,'0')}</span><span>{step}</span></div></li>)}</ol>{collection&&<section className="collection-guide-list" aria-label="Individual collection targets"><h4>INDIVIDUAL TARGETS <small> · {collection.length} source-reported entries</small></h4><p>Locations and behavior are reported by GTABase and have not been independently verified. Check the source and in-game tracker if a spot differs.</p>{collection.map((entry,i)=><div className="collection-guide-item" key={i}><strong>{entry.name}</strong><span>{entry.note}</span></div>)}</section>}<div className="story-guide-credit">Mission imagery and guidance sourced from <a href={m.url} target="_blank" rel="noreferrer">GTABase <ExternalLink size={11}/></a>{(['Chapter 2','Chapter 3','Chapter 4'].includes(m.chapter))&&<>; some warnings also reference <a href={m.chapter==='Chapter 2'?'https://screenrant.com/gta-6-missable-collectibles-quests-items-chapter-2/':m.chapter==='Chapter 3'?'https://screenrant.com/gta-6-chapter-3-missable-items-quests-weapons/':'https://screenrant.com/gta-6-chapter-4-missable-weapons-vehicles-missions-collectibles/'} target="_blank" rel="noreferrer">Screen Rant <ExternalLink size={11}/></a></>}. Check sources for context and updates.{m.side&&' Chapter grouping indicates when the strand starts, not necessarily when this mission unlocks.'}</div></div>:outline?<div className="story-walkthrough"><div className="story-walkthrough-head"><span>SOURCE OBJECTIVE OUTLINE</span><small>Not a complete walkthrough</small></div>{outline.unlockExcerpt&&<p className="story-detail-note"><Info size={15}/><span>Starting requirement, from GTABase: “{outline.unlockExcerpt}”</span></p>}{practical&&<div className="story-detail-warnings">{practical.map((note,i)=><div className="story-detail-warning" key={i}><div><b>{/TIME-SENSITIVE|CHOICE|TIMED/.test(note)?'THINGS TO WATCH FOR':'PRACTICAL NOTES'}</b><p>{note}</p></div></div>)}</div>}<ol>{outline.objectives.map((step,i)=><li key={i}><div className="story-step"><span className="story-step-number">{String(i+1).padStart(2,'0')}</span><span>{step}</span></div></li>)}</ol><div className="story-guide-credit">Objective headings and starting requirement from <a href={m.url} target="_blank" rel="noreferrer">GTABase <ExternalLink size={11}/></a>. This is an outline, not a full in-app walkthrough; open the source for detailed directions and choices. Chapter grouping shows when the strand starts, not necessarily when this individual mission unlocks.</div></div>:<div className="story-detail-note"><Info size={15}/> Step-by-step guidance for this mission is not available in the planner yet. Use the source link below for the available information.</div>}{related.length>0?<div className="story-detail-warnings"><div className="story-detail-warning-heading"><AlertTriangle size={16}/> THINGS TO WATCH FOR</div>{related.map(w=><div className="story-detail-warning" key={w.id}><div><b>{w.title}</b><small>{separateOpportunities.has(m.title+'|'+w.id)?'SEPARATE OPPORTUNITY / PREPARATION · ':'MISSION-RELATED · '}{w.when}</small><p>{w.steps[0]}</p><p>{w.notes}</p><a href={w.source} target="_blank" rel="noreferrer">Source ↗</a></div><button onClick={()=>go(w.id==='cal-field'?'guide':'missables',w.id)}>View details <ArrowRight size={13}/></button></div>)}</div>:<div className="story-detail-note"><Info size={15}/> No separate field-guide warning is linked; check the notes above and source for potential missables.</div>}<div className="story-detail-actions">{videoLinks[m.title]&&<a href={videoLinks[m.title].url} target="_blank" rel="noreferrer">{videoLinks[m.title].label} (video) <ExternalLink size={13}/></a>}<a href={m.url} target="_blank" rel="noreferrer">{m.side?'Source and quest details':'Full walkthrough'} <ExternalLink size={13}/></a><a href={'https://www.youtube.com/results?search_query='+encodeURIComponent('GTA 6 '+m.title+' walkthrough')} target="_blank" rel="noreferrer">Search video guides <ExternalLink size={13}/></a><small>Video search and linked videos are not independently reviewed; check their relevance before following them.</small></div></div>}
  </article>})}</div>
  {visibleMissions.length===0&&<div className="story-no-results">No matching missions. Try a different search.</div>}
  <div className="story-picker-footer"><span>{selected?<><CheckCircle2 size={14}/> <b>{selected.title}</b> selected. Open the row to see its guidance.</>:<><Info size={14}/> Choose the mission you’re on or about to start.</>}</span><a href="https://www.gtabase.com/gta-6/missions/" target="_blank" rel="noreferrer">Mission thumbnails via GTABase <ExternalLink size={12}/></a></div>
 </section>
 </div>
}
