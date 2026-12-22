import {ExternalLink} from 'lucide-react';
import './external-map.css';

const url='https://jeanropke.github.io/GTAVIMap/';
export default function ExternalMap(){
 return <section className="external-map" aria-label="GTAVIMap interactive map">
  <div className="external-map-bar">
   <div><strong>GTAVIMap</strong><span>Interactive map by Jean Ropke · An internet connection is required</span></div>
   <a href={url} target="_blank" rel="noopener noreferrer">Open full screen <ExternalLink size={14}/></a>
  </div>
  <details className="external-map-note"><summary>Map & progress info</summary><p>GTAVIMap requires internet and keeps progress separately from this planner. Export its own backup in GTAVIMap settings as well as your planner backup. Browser privacy settings may separate embedded and full-screen map storage. Old planner markers do not transfer. Before importing a backup or game save into GTAVIMap, export the map’s own backup: storage import replaces its map data, and game-save import may unmark supported items. Review its preview before applying. If the map does not load, use the full-screen link.</p></details>
  <iframe title="GTAVIMap interactive map" src={url} allow="fullscreen; clipboard-write; geolocation" allowFullScreen />
 </section>
}
