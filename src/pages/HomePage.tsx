import {HomePavilion} from '../components/HomePavilion'
import {Drawing} from '../components/ScrollChoreography'
import Collapse from '@mui/material/Collapse'
import ButtonBase from '@mui/material/ButtonBase'
import {Edition,RoomTour} from '../components/Edition'
import {Reading,model,stone,covers,Title} from '../components/Chapters'
import {useState} from 'react'
import {ArrowUpRight,Maximize2} from 'lucide-react'
import {PROJECTS} from '../data/projects'
import {ProjectLightbox} from '../components/ProjectLightbox'

const steps=[
 ['The brief','Where do you spend the first hour of your day? Small routines shape the first sketch of a home.'],
 ['The model','A model lets us move walls, open views and watch the shadows change before we settle on a plan.'],
 ['The plan','We trace the walk from the front door to the most private room and decide where to pause along the way.'],
 ['The palette','We pair stone with timber and compare their surfaces in morning light and at dusk.'],
 ['The light','A rendering lets us check where a pool of light will fall when the room is in use.'],
 ['The details','We draw the joints between glass, stone and timber at a larger scale to study how the surfaces meet.']
]
const stages=[covers[5],model,covers[2],stone,'/src/assets/images/salon.webp',covers[0]]
export function HomePage({onNavigate,reducedMotion,onBrief}:{onBrief:(materials:string[])=>void,onNavigate:(s:string)=>void,reducedMotion:boolean}){
 const [zoom,setZoom]=useState<number|null>(null), [stage,select]=useState(1)
 return <div className="home">
 <Edition reduced={reducedMotion}/><HomePavilion reducedMotion={reducedMotion} onBrief={onBrief}/><RoomTour/>
 <section className="spread portfolio">
 <div className="chapter-head"><div><span className="caps">Architecture &amp; interiors</span><h2>Selected <i>works</i></h2></div><a className="line-link" href="#/projects">Filter projects <ArrowUpRight/></a></div>
 <div className="folio">{[1,2,3,5,4,0].map((index,i)=>{
 const p=PROJECTS[index]
 return <article key={p.slug}>
 <a href={'#/projects/'+p.slug}><div className="window"><img loading="lazy" src={p.coverImage} alt={p.coverAlt}/></div>
 <div className="caption"><span className="caps">0{i+1} &nbsp; / &nbsp; {p.filterCategory}</span>
 <h3><Title name={p.name}/><ArrowUpRight/></h3></div></a>
 <button className="round" aria-label={'Enlarge '+p.name} onClick={()=>setZoom(index)}><Maximize2 size={17}/></button>
 </article>})}</div></section>
 <section className="method">
 <div className="stage-photo"><img key={stage} src={stages[stage]} alt="" loading="lazy"/><Drawing/></div>
 <div className="desk"><span className="caps">Inside Forma Atelier</span><h2>In <i>practice</i></h2>
 <div className="steps">{steps.map(([title,text],i)=><div key={title}>
 <ButtonBase aria-expanded={i===stage} onClick={()=>select(i)}><small>0{i+1}</small>{title}<span>{i===stage?'−':'+'}</span></ButtonBase>
 <Collapse in={stage===i} timeout={reducedMotion?0:380} unmountOnExit><p>{text}</p></Collapse></div>)}</div>
 <a className="line-link" href="#/process">Follow the process <ArrowUpRight/></a></div></section>
 <Reading/>
 <ProjectLightbox projects={PROJECTS} activeIndex={zoom} onClose={()=>setZoom(null)} onChangeIndex={setZoom} onOpenProject={slug=>onNavigate('/projects/'+slug)} reducedMotion={reducedMotion}/>
 </div>
}
