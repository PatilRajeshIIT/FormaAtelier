import {lazy,Suspense,useEffect,useRef,useState} from 'react'
import {ROOM_PRESETS,getMaterialById} from '../data/materials'
import {model} from './Chapters'

const Model = lazy(()=>import('./SpatialPavilion3D').then(m=>({default:m.SpatialPavilion3D})))

export function HomePavilion({reducedMotion,onBrief}:{reducedMotion:boolean,onBrief:(materials:string[])=>void}){
 const host=useRef<HTMLElement>(null)
 const [near,load]=useState(false)
 const [choice,choose]=useState(0)
 const palette=ROOM_PRESETS[choice]
 const finishes=[palette.wall,palette.floor,palette.millwork,palette.accent].map(getMaterialById)
 useEffect(()=>{
  if(!window.IntersectionObserver){load(true);return}
  const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){load(true);io.disconnect()}},{rootMargin:'180px'})
  io.observe(host.current!)
  return ()=>io.disconnect()
 },[])
 const placeholder=<div className="pav-loading"><img src={model} alt="Courtyard pavilion scale study"/><span>Preparing the model…</span></div>
 return <section id="pavilion" ref={host} aria-label="Courtyard pavilion interactive model" tabIndex={-1}>
  {near?<Suspense fallback={placeholder}>
   <Model reducedMotion={reducedMotion} wallHex={finishes[0].baseHex} floorHex={finishes[1].baseHex}
    millworkHex={finishes[2].baseHex} accentHex={finishes[3].baseHex}
    featured={<>
      <span className="caps">Material palette</span>
      <div className="palettes">{ROOM_PRESETS.map((p,i)=>
       <button key={p.id} aria-pressed={choice===i} onClick={()=>choose(i)}>
        <span>{[p.wall,p.floor,p.millwork,p.accent].map(id=><b key={id} style={{backgroundColor:getMaterialById(id).baseHex}}/>)}</span>{p.name}
       </button>)}</div>
      <p aria-live="polite" className="finish-list">{finishes.map(m=>m.name).join(' · ')}</p>
      <button className="line-link" onClick={()=>onBrief(finishes.map(m=>m.name))}>Use palette in my brief <span>↗</span></button>
    </>}/>
  </Suspense>:placeholder}
 </section>
}
