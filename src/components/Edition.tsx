import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import {useRef,useState} from 'react'
import {Box,ArrowUpRight, ArrowLeft, ArrowRight, ArrowDown, Plus} from 'lucide-react'
import {motion, AnimatePresence} from 'motion/react'
import {PROJECTS} from '../data/projects'

const thumbnail = (src:string)=>src.startsWith('data:')?src:src+'.thumb.webp'
const dusk = '/src/assets/images/dusk.webp'
const interior = '/src/assets/images/salon.webp'
const points = [
  ['Glass wall','Full-height glazing keeps the pool in view from the sofa. Slim bronze frames line up with the edge of the terrace.',25,50],
  ['Oak ceiling','The grain runs out towards the courtyard. A recessed strip of warm light picks out the join between timber and stone.',55,23],
  ['Travertine','Light grazing the wall reveals the pores of the stone. The pale surface reflects a softer glow back into the room.',89,41],
  ['Marble table','A single dark slab anchors the low seating group without interrupting the view across the water.',58,79]
] as const
export function RoomTour(){
 const [active,set]=useState(0)
 return <section id="room-tour" className="tour">
  <div className="scene">
   <img src={interior} loading="lazy" alt="Living room at dusk facing the illuminated courtyard tree"/>
   {points.map(([label,,x,y],i)=><button key={label} aria-label={label} aria-pressed={i===active} onClick={()=>set(i)} style={{left:x+'%',top:y+'%'}}><Plus size={17}/></button>)}
  </div>
  <div className="notes">
   <div className="caps">01. Inside the courtyard house</div>
   <h2>Material <i>notes</i></h2>
   <div className="marks">{points.map(([label],i)=><button key={label} aria-label={'Show '+label} aria-pressed={active===i} onClick={()=>set(i)}>0{i+1}</button>)}</div>
   <div key={active} aria-live="polite" className="note"><h3>{points[active][0]}</h3><p>{points[active][1]}</p></div>
   <a href="#/materials">Explore the 3D pavilion <ArrowUpRight size={17}/></a>
  </div>
 </section>
}
export function Edition({reduced}:{reduced:boolean}){
 const [index,set]=useState(0)
 const p=PROJECTS[index]
 const [first,last]=p.name.replace(/^The /,'').split(' ')
 const start=useRef([0,0])
 const direction=useRef(1)
 function move(step:number){direction.current=step;set(i=>(i+step+PROJECTS.length)%PROJECTS.length)}
 return <section className="edition" aria-label="Featured projects" onKeyDown={e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}}
 onTouchStart={e=>start.current=[e.touches[0].clientX,e.touches[0].clientY]}
 onTouchEnd={e=>{const x=e.changedTouches[0].clientX-start.current[0];if(Math.abs(x)>55&&Math.abs(x)>Math.abs(e.changedTouches[0].clientY-start.current[1])*1.5)move(x<0?1:-1)}}>
 <AnimatePresence initial={false}>
 <motion.img key={index} className={index===0?"frame courtyard-frame":"frame"} alt={index?p.coverAlt:'Courtyard Residence reflected in the pool at dusk'} src={index?p.coverImage:dusk} fetchPriority="high"
 initial={{clipPath:direction.current>0?'inset(0 100% 0 0)':'inset(0 0 0 100%)',zIndex:1}} animate={{clipPath:'inset(0 0% 0 0)',zIndex:1}} exit={{zIndex:0,opacity:0.9}} transition={{duration:reduced?0:0.85,ease:[.76,0,.18,1],zIndex:{duration:0}}}/>
 </AnimatePresence>
 <div className="story" aria-live="polite" key={p.slug}>
 <div className="caps"><span/>{p.filterCategory} &nbsp; / &nbsp; Concept {p.index}</div>
 <h1 aria-label={p.name}>{first}<br/><i>{last}</i></h1>
 <div className="story-actions"><a href={'#/projects/'+p.slug}>View project <ArrowUpRight size={19}/></a>
 <button onClick={()=>{const el=document.getElementById('pavilion');el?.focus({preventScroll:true});el?.scrollIntoView()}}><Box size={18} strokeWidth={1.4}/>{index===0?'Explore 3D':'3D pavilion'}</button></div>
 </div>
 <div className="rail">
 <div className="switch"><Tooltip describeChild title="Previous project"><IconButton aria-label="Previous project" onClick={()=>move(-1)}><ArrowLeft/></IconButton></Tooltip><Tooltip describeChild title="Next project"><IconButton aria-label="Next project" onClick={()=>move(1)}><ArrowRight/></IconButton></Tooltip>
 <span>{p.index}</span><div><b style={{width:(index+1)*100/6+'%'}}/></div>06</div>
 <button className="down caps" onClick={()=>document.getElementById('room-tour')?.scrollIntoView()}>Material tour <ArrowDown size={15}/></button>
 <div className="thumbs">{PROJECTS.map((item,i)=><Tooltip describeChild title={item.name} key={item.id}><button aria-label={item.name} aria-pressed={i===index} onClick={()=>{direction.current=i-index;set(i)}}><img src={thumbnail(i?item.coverImage:dusk)} alt=""/></button></Tooltip>)}</div>
 </div>
 </section>
}
