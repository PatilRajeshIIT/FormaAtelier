import {useLayoutEffect} from 'react'
import {motion,useScroll} from 'motion/react'

// The first matching group owns the reveal. Avoid moving entire pages or fixed dialogs.
const groups = [
 ['.scene,.chapter-head>div,.stage-photo,.filters .caps,.spec .grid>div:first-child,.narrative,.finale>div','west'],
 ['.notes,.chapter-head>a,.desk>h2,.filters .collection-tabs,.detail .narrative+div','east'],
 ['.folio article','west east north east west south'],
 ['.shelf>a,.Journal article','west south east'],
 ['.disciplines .window','west east'],
 ['.scope','east west'],
 ['.Projects article>div:first-child,.detail .group,.Studio section:not(.mast) .grid>div,.Materials section:not(.mast) .grid>div,.Process article>div','west east south'],
 ['.ContactBrief form>div>div,.ContactBrief fieldset,.ContactBrief aside>.window,.ContactBrief .mood,.ContactBrief form+div','west east south'],
 ['.steps>div,.detail .spec .grid>div,.book section:not(.mast) h2,.Journal section,.Privacy .space-y-10>div,footer>div>div:first-child>div','south'],
 ['.Materials button[aria-pressed],.scene button,.marks button','zoom'],
 ['.drawing','draw']
]
const offsets: Record<string,string> = {
 west:'calc(-1 * var(--entry-x)) 0',east:'var(--entry-x) 0',
 north:'0 -52px',south:'0 65px',zoom:'0 0'
}

export function ScrollChoreography({page,reduced}:{page:string,reduced:boolean}){
 const {scrollYProgress}=useScroll()
 useLayoutEffect(()=>{
  if(reduced||!window.IntersectionObserver||!Element.prototype.animate)return
  const registry=new Map<Element,{direction:string,delay:number}>()
  const running=new Set<Animation>()
  const play=(el:Element,frames:Keyframe[],duration:number,delay:number)=>{
   const a=el.animate(frames,{duration,delay,easing:'cubic-bezier(.16,.76,.23,1)',fill:'backwards'})
   running.add(a)
   a.oncancel=a.onfinish=()=>running.delete(a)
  }
  const seen=new WeakSet<Element>()
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries){
    const el=entry.target, meta=registry.get(el)
    if(!meta)continue
    if(!entry.isIntersecting){
     if(entry.boundingClientRect.top>innerHeight||entry.boundingClientRect.bottom<0)seen.delete(el)
     continue
    }
    if(seen.has(el))continue
    seen.add(el)
    if(el.matches(':focus-within'))continue
    const {direction,delay}=meta
    if(direction==='draw'){
     el.querySelectorAll('path').forEach((path,i)=>play(path,[{strokeDashoffset:1},{strokeDashoffset:0}],1350+(i%3)*180,180+i*80))
    }else{
     play(el,[{opacity:0,translate:offsets[direction],scale:direction==='zoom'?'0.6':'1'},{opacity:1,translate:'0 0',scale:'1'}],direction==='zoom'?580:900,delay)
    }
   }
  },{rootMargin:'0px',threshold:0})
  function register(){
   for(const el of registry.keys())if(!el.isConnected){observer.unobserve(el);registry.delete(el)}
   for(const [selector,list] of groups){
    const directions=list.split(' ')
    document.querySelectorAll(selector).forEach((el,i)=>{
     if(registry.has(el))return
     const accent=list==='draw'||list==='zoom'
     if(!accent && (el.parentElement?.closest('[data-enter]')||el.querySelector('[data-enter]')))return
     const direction=directions[i%directions.length]
     el.setAttribute('data-enter',direction)
     registry.set(el,{direction,delay:(i%3)*75})
     observer.observe(el)
    })
   }
  }
  register()
  const updates=new MutationObserver(entries=>{
   if(entries.some(r=>Array.from(r.addedNodes).some(n=>n instanceof Element && !n.closest('.MuiTouchRipple-root'))))register()
  })
  const main=document.getElementById('main-content')!
  updates.observe(main,{subtree:true,childList:true})
  const focus=(e:FocusEvent)=>{if(e.target instanceof Element) e.target.closest('[data-enter]')?.getAnimations().forEach(a=>a.finish())}
  main.addEventListener('focusin',focus)
  return ()=>{
   main.removeEventListener('focusin',focus)
   updates.disconnect();observer.disconnect()
   running.forEach(a=>a.cancel())
   registry.forEach((_,el)=>el.removeAttribute('data-enter'))
  }
 },[page,reduced])
 return reduced?null:<motion.div aria-hidden className="page-progress" style={{scaleX:scrollYProgress}}/>
}

export function Drawing(){
 const lines=[
  'M10 192H630 M40 202H555 M80 212H325',
  'M54 185V115H341V185 M65 115V185 M109 115V185 M153 115V185 M197 115V185 M241 115V185 M285 115V185',
  'M30 115V103H356V115Z M38 108H337',
  'M255 102V52H563V184 M267 103V52 M319 103V52 M371 184V52 M423 184V52 M475 184V52 M527 184V52',
  'M231 52V39H590V52Z M238 45H582',
  'M352 185V123H582V185 M342 123V116H596V123Z',
  'M386 123V184 M401 123V184 M416 123V184 M431 123V184 M446 123V184 M461 123V184 M476 123V184 M491 123V184 M506 123V184 M521 123V184 M536 123V184 M551 123V184',
  'M34 185H602 M44 189H595 M300 200H490 M325 207H560 M370 214H475',
  'M214 21H606 M234 15V28 M586 15V28 M611 33V195 M605 39H619 M605 185H619 M17 95V194 M11 103H23 M11 185H23',
  'M115 91A42 42 0 1 1 199 91 M106 91H207'
 ]
 return <svg aria-hidden="true" className="drawing" viewBox="0 0 640 228" stroke="currentColor" fill="none">{lines.map((d,i)=><path key={i} d={d} pathLength={1} strokeDasharray="1 1" strokeWidth={i===8 ? 0.6 : 1.25} opacity={i===8 ? 0.7 : 1}/>)}</svg>
}
