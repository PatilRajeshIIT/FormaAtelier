import {ArrowUpRight,ArrowDown} from 'lucide-react'
import {PROJECTS} from '../data/projects'
import {JOURNAL_ARTICLES} from '../data/studioContent'
export const model='/src/assets/images/model.webp', stone='/src/assets/images/stone.webp'
export const covers=PROJECTS.map(p=>p.coverImage)
export const essays=[covers[2],stone,covers[4]]
export function Title({name}:{name:string}){
 const words=name.split(' '),last=words.pop()
 return <>{words.join(' ')} <i>{last}</i></>
}
export function Mast({src,title,label,summary,children}:{src:string,title:string,label:string,summary:string,children?:React.ReactNode}){
 return <section className="mast">
  <img src={src} alt="" fetchPriority="high"/>
  <div className="inscription">
   <span className="caps">{label}</span><h1><Title name={title}/></h1>
   <p>{summary}</p>{children}
  </div>
  <button aria-label="Scroll to content" className="round" onClick={e=>e.currentTarget.parentElement?.nextElementSibling?.scrollIntoView()}><ArrowDown/></button>
 </section>
}
export function Reading(){
 return <section className="reading spread">
  <div className="chapter-head"><div><span className="caps">From the studio</span><h2>Field <i>notes</i></h2></div><a className="line-link" href="#/journal">Journal <ArrowUpRight/></a></div>
  <div className="shelf">{JOURNAL_ARTICLES.map((a,i)=><a href={'#/journal/'+a.slug} key={a.slug}>
  <div className="window"><img loading="lazy" src={essays[i]} alt=""/></div>
  <span className="caps">{a.index} &nbsp; / &nbsp; {a.readTime}</span>
  <h3>{a.title}</h3></a>)}</div>
 </section>
}
export function EndScene(){
 return <section className="finale"><img src={covers[3]} alt="" loading="lazy"/><div>
 <div className="caps">The project brief</div>
 <h2>Imagine your <i>space.</i></h2>
 <a className="line-link" href="#/contact">Plan your space <ArrowUpRight/></a></div></section>
}
