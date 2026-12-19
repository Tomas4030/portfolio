'use client'
import {useEffect,useRef,useState} from 'react'
import './orbit.css'

import type {Project} from './projects'

function Portrait({projects}:{projects:Project[]}){
 return <div className="orbit-stage" aria-hidden="true">
   <img className="man" src="/orbit/man.webp" alt="" fetchPriority="high"/>
   {projects.slice(0,2).map((p,i)=><div key={p.id} className={'note '+(i?'noteR':'noteL')}>
     <img src={p.photos[0].src} alt=""/><strong>{p.title}</strong><small>{p.category}</small>
   </div>)}
 </div>
}

// Each letter starts as the erasing end of the coral line reaches it.
// The loop in the line takes extra time before the "o".
const letters = [
  ['T', .08, 'M17 63Q18 49 76 41L199 24 M107 40Q83 85 61 143L77 118'],
  ['o', .22, 'M80 111C95 106 108 80 114 87C96 77 82 138 110 112C129 88 110 84 114 96Q120 106 141 87'],
  ['m', .31, 'M141 87L126 118Q167 61 157 93L148 115Q188 68 178 98Q160 139 202 94'],
  ['á', .39, 'M222 87C205 78 173 132 203 112L225 86Q202 133 244 97 M209 74L233 54'],
  ['s', .46, 'M244 97L265 79Q237 85 253 99C280 117 221 132 250 110L314 80'],
  ['M', .54, 'M278 135L359 30L314 116L409 19Q345 146 382 111'],
  ['i', .67, 'M382 111L410 87Q382 132 432 91 M410 71L415 65'],
  ['g', .72, 'M451 85C434 77 400 136 440 104L456 84C437 119 407 183 387 158C376 143 455 116 482 83'],
  ['u', .79, 'M482 83Q448 148 503 84Q473 138 527 93'],
  ['e', .85, 'M527 93C551 69 498 90 511 109Q517 125 561 71'],
  ['l', .91, 'M561 71C600 19 577 17 548 89Q522 143 610 85']
] as const

function Signature(){
 return <svg viewBox="0 0 628 183" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
   <path className="scribble" pathLength="1" strokeWidth="8" d="M-14 98 C20 98 44 44 82 42 C122 40 136 90 98 98 C66 104 58 66 112 62 C190 56 250 106 330 92 C400 80 430 58 500 66 C556 72 588 96 616 92"/>
   {letters.map(([letter,at,d])=>
     <path key={letter} data-letter={letter} className="ink" d={d} pathLength="1" strokeWidth="7"
       style={{animationDelay:(1200+at*1800)+'ms'}}/>
   )}
   <path className="ink flourish" pathLength="1" strokeWidth="4" d="M121 151Q228 121 552 120L481 134"/>
 </svg>
}

export function Hero({projects}:{projects:Project[]}){
 const [skip,setSkip]=useState(false)
 const [run,replay]=useState(0)
 const [menu,setMenu]=useState(false)
 const root=useRef<HTMLElement>(null)
 useEffect(()=>{
   const el=root.current!
   const resize=()=>el.style.setProperty('--scale',String(Math.min(1.35,el.clientWidth/(el.clientWidth<760?745:1440))))
   resize()
   const ro=new ResizeObserver(resize);ro.observe(el)
   const finish=()=>setSkip(true)
   const checkPosition=()=>{
     if(window.scrollY>el.clientHeight*.2)finish()
   }
   if(location.hash && location.hash!=='#inicio')finish()
   checkPosition()
   const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){finish();setMenu(false)}}
   window.addEventListener('keydown',key)
   window.addEventListener('scroll',checkPosition,{passive:true})
   return ()=>{ro.disconnect();window.removeEventListener('keydown',key);window.removeEventListener('scroll',checkPosition)}
 },[run])
 function repeat(){
   window.scrollTo({top:0,behavior:'instant'})
   if(location.hash)history.replaceState(history.state,'',location.pathname+location.search)
   setMenu(false)
   setSkip(false)
   replay(n=>n+1)
 }
 return <section key={run} ref={root} className={'oh'+(skip?' skip':'')} aria-label="Apresentação">
   <button type="button" className="signature" aria-label="Tomás Miguel, repetir introdução" onClick={repeat}><Signature/></button>
   <button className="jump" onClick={()=>{setSkip(true);root.current?.querySelector<HTMLButtonElement>('.signature')?.focus({preventScroll:true})}}>Saltar introdução →</button>
   <header className="in-nav">
     <button className="mobile-nav" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?'Fechar':'Menu'}</button>
     <nav className={menu?'open':''} onClick={()=>setMenu(false)}>
       <a href="#sobre">Sobre mim</a><a href="#servicos">Serviços</a>{projects.length>0&&<a href="#projetos">Projetos</a>}<a href="#contacto">Contacto</a>
     </nav>
     <button className="app" onClick={()=>document.querySelector<HTMLDialogElement>('#pedido')?.showModal()}>Vamos falar <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M1 11 11 1M2 1h9v9"/></svg></button>
   </header>
   <div className="oh-copy">
     <h1 className="h1"><span className="l1">Design</span> <em className="l2">e código.</em></h1>
     <p className="sub">Crio sites e aplicações para negócios em Portugal, do primeiro esboço ao lançamento.</p>
     <div className="hero-actions">
       <a className="go" href={projects.length?'#projetos':'#servicos'}>{projects.length?'Ver projetos':'Ver serviços'} →</a>
     </div>
   </div>
   <Portrait projects={projects}/>
 </section>
}
