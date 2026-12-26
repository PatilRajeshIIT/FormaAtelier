import {Mast,model,stone,covers,Title} from '../components/Chapters'
import {SERVICES} from '../data/studioContent'
import {ArrowUpRight} from 'lucide-react'

export function ServicesPage({onNavigate}:{onNavigate:(path:string)=>void}){
 return <div className="book Services">
 <Mast src={covers[4]} title="Studio services" label="Architecture & interiors" summary="Six design disciplines, illustrated by a fictional practice. No licensed services are offered."/>
 <section className="disciplines">
 {SERVICES.map((s,i)=><article key={s.id}>
 <div className="window"><img loading="lazy" alt="" src={[covers[0],covers[4],covers[5],covers[2],model,stone][i]}/></div>
 <div className="scope">
 <span className="caps">Discipline {s.index} / 06</span>
 <h2><Title name={s.title}/></h2><p>{s.subtitle}</p>
 <details><summary>Who it helps</summary><p>{s.clientNeed}</p></details>
 <details><summary>Design approach</summary><p>{s.conceptualScope}</p></details>
 <details><summary>What you receive</summary><ul>{s.deliverables.map(v=><li key={v}>{v}</li>)}</ul></details>
 <button className="line-link" onClick={()=>onNavigate('/contact')}>Start a brief <ArrowUpRight/></button>
 </div></article>)}
 </section>
 <a href="#/process" className="method-link">Explore the design <i>process</i> ↗</a>
 </div>
}
