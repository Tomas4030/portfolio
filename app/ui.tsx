'use client'
import {useState,useEffect,useRef} from 'react'

function Arrow(){
 return <svg width="1em" height="1em" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 13 13 3M3 3h10v10"/></svg>
}

function Talk(){
 return <button className="cta" onClick={()=>document.querySelector<HTMLDialogElement>('#pedido')?.showModal()}>Contacta-me</button>
}

const bio='Sou o Tomás Miguel, designer e programador web em Portugal. Gosto de pegar em tarefas do dia a dia, como marcar um corte de cabelo ou organizar as faturas do mês, e torná-las mais simples. Desenho os ecrãs, escrevo o código e acompanho o lançamento.'
export function Introduction(){
 const root=useRef<HTMLDivElement>(null)
 useEffect(()=>{
   const el=root.current!,text=el.querySelector('p')!
   const letters=text.querySelectorAll<HTMLSpanElement>('b span'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
   let raf=0
   function paint(){
     raf=0
     const b=text.getBoundingClientRect()
     const progress=reduce.matches?1:(.8*innerHeight-b.top)/(.6*innerHeight+b.height)
     letters.forEach((s,i)=>{
       const value=String(.2+.8*Math.min(1,Math.max(0,progress*letters.length-i)))
       if(s.style.opacity!==value)s.style.opacity=value
     })
   }
   function update(){if(!raf)raf=requestAnimationFrame(paint)}
   const io=new IntersectionObserver(([entry])=>{
     if(entry.isIntersecting){update();window.addEventListener('scroll',update,{passive:true})}
     else window.removeEventListener('scroll',update)
   })
   io.observe(el);reduce.addEventListener('change',update);window.addEventListener('resize',update)
   return ()=>{io.disconnect();window.removeEventListener('scroll',update);window.removeEventListener('resize',update);reduce.removeEventListener('change',update);cancelAnimationFrame(raf)}
 },[])
 return <div ref={root}>
   <section id="sobre">
     {[23,24,25,26].map(n=><img key={n} className={'icon i'+n} loading="lazy" alt="" src={'/jack/'+n+'.webp'}/>)}
     <h2>Sobre mim</h2>
     <p><span className="sr">{bio}</span><b aria-hidden="true">{Array.from(bio,(c,i)=><span key={i}>{c}</span>)}</b></p>
     <Talk/>
   </section>
 </div>
}
function Demo({i}:{i:number}){
const [n,change]=useState(0)
const heights=[[14,56,74,100,74,56,56],[40,48,62,70,96,30,22],[30,44,58,88,72,90,64]][n%3]
return <div className="glass"><div className="card">
<small>DEMONSTRAÇÃO</small>
{i===0?<><strong>{n===4?'Marcação simulada':'Escolhe uma hora'}</strong>
{n===4?<p>O teu corte ficou marcado.</p>:<div className="times">{['10:00','12:00','14:30'].map((h,j)=><button key={h} aria-pressed={n===j+1} onClick={()=>change(j+1)}>{h}</button>)}</div>}
<button className="action" disabled={n===0} onClick={()=>change(n===4?0:4)}>{n===4?'Recomeçar':'Simular reserva'}</button></>:i===1?<><strong>{n===4?'Oferta desbloqueada':'Cartão de fidelização'}</strong><div className="stamps">{[0,1,2,3].map(j=><i key={j} className={j<n?'full':''}>{j<n?'✓':j+1}</i>)}</div>
<button className="action" onClick={()=>change(n===4?0:n+1)}>{n===4?'Usar oferta':'Registar compra · '+n+'/4'}</button></>:<>
<strong>Gastos da semana</strong><div className="chart">{heights.map((v,j)=><div key={j}><i className={v===Math.max(...heights)?'hot':''} style={{height:v+'%',transitionDelay:j*45+'ms'}}/>{'STQQSSD'[j]}</div>)}<b>{heights.reduce((s,x)=>x+s)} €</b></div><button className="action" onClick={()=>change((n+1)%3)}>Mudar semana</button></>}
</div></div>
}
export function Contact(){
const [status,set]=useState('')
const dialog=useRef<HTMLDialogElement>(null)
return <><button className="ask" onClick={()=>dialog.current?.showModal()}>Pedir orçamento</button><dialog id="pedido" ref={dialog} aria-label="Pedir orçamento"><button className="close" onClick={()=>dialog.current?.close()}>Fechar ×</button><h2>Vamos falar?</h2>
{status==='ok'?<p role="status">Pedido recebido. Obrigado por partilhares a tua ideia! Vou responder por email.</p>:<form onSubmit={async e=>{
e.preventDefault();const body=Object.fromEntries(new FormData(e.currentTarget));set('busy')
try{const r=await fetch('/api/pedidos',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
set(r.ok&&(await r.json()).ok?'ok':r.status>=500?'Não foi possível guardar o pedido. Tenta novamente mais tarde.':r.status===429?'Espera uma hora antes de tentar novamente.':'Confirma os dados e tenta novamente.')}catch{set('Falha na ligação. Tenta novamente.')}
}}>
<label>Nome<input name="nome" required autoComplete="name" maxLength={100}/></label>
<label>Email<input name="email" type="email" required autoComplete="email" maxLength={254}/></label>
<input name="url" hidden tabIndex={-1} autoComplete="off"/>
<fieldset><legend>O que precisas?</legend>{['Website','Aplicação','Design','Outro'].map(t=><label key={t}><input type="radio" name="tipo" value={t} required/>{t}</label>)}</fieldset>
<label className="wide">Conta-me a tua ideia<textarea name="mensagem" required maxLength={2000} rows={4}/></label>
<small className="wide">Guardo estes dados para responder ao teu pedido de orçamento.</small>
<button className="cta primary" disabled={status==='busy'}>{status==='busy'?'A enviar…':'Pedir orçamento'}</button><div role="status">{status!=='busy'&&status}</div></form>}
</dialog></>}

import type {Project} from './projects'

export function Portfolio({projects}:{projects:Project[]}){
 const [active,select]=useState(0),[index,show]=useState(0)
 const viewer=useRef<HTMLDialogElement>(null),demo=useRef<HTMLDialogElement>(null)
 if(!projects.length)return null
 const project=projects[active]||projects[0]
 const photos=project.photos,shot=photos[index]||photos[0]
 const move=(step:number)=>show(i=>(i+step+photos.length)%photos.length)
 const controls=<div className="photo-controls">
   <button aria-label="Imagem anterior" onClick={()=>move(-1)}>←</button>
   <span aria-live="polite">{index+1} / {photos.length}　{shot.caption}</span>
   <button aria-label="Imagem seguinte" onClick={()=>move(1)}>→</button>
 </div>
 return <section id="projetos">
   <div className="showcase">
     <div className="selection">
       <h2>Projetos</h2>
       <div className="project-index">{projects.map((p,j)=>
         <button key={p.id} aria-pressed={active===j} onClick={()=>{select(j);show(0)}}>
           <small>{String(j+1).padStart(2,'0')}</small>{p.title}<span aria-hidden="true"><Arrow/></span>
         </button>
       )}</div>
     </div>
     <div className="gallery">
       <button className="screen" aria-label={'Ampliar '+shot.caption} onClick={()=>viewer.current?.showModal()}>
         <img key={shot.src} src={shot.src} alt={shot.caption}/><span aria-hidden="true"><Arrow/></span>
       </button>
       {controls}
       <div className="thumbs" key={project.id}>{photos.map(({src,caption},j)=>
         <button key={j} aria-label={caption} aria-pressed={index===j} onClick={()=>show(j)}>
           <img src={src} alt="" loading="lazy"/>
         </button>
       )}</div>
     </div>
     <div className="project-info" key={project.id}>
       <small>{project.category}</small>
       <p>{project.description}</p>
       <div>{project.demo!==null&&<button onClick={()=>demo.current?.showModal()}>Testar demo</button>}
       {project.url&&<a href={project.url} target="_blank" rel="noopener noreferrer">Visitar site <Arrow/></a>}</div>
     </div>
   </div>
   <dialog className="lightbox" ref={viewer} aria-label={project.title} onKeyDown={e=>{
     if(e.key==='ArrowRight')move(1)
     if(e.key==='ArrowLeft')move(-1)
   }}>
     <button className="close" onClick={()=>viewer.current?.close()}>Fechar ×</button>
     <img src={shot.src} alt={shot.caption}/>{controls}
   </dialog>
   <dialog className="sandbox" ref={demo} aria-label={'Demo de '+project.title}><button className="close" onClick={()=>demo.current?.close()}>Fechar ×</button><h2>{project.title}</h2>
     {project.demo!==null&&<Demo key={project.id} i={project.demo}/>}<small>Simulação com dados fictícios. Nenhuma operação é registada.</small>
   </dialog>
 </section>
}

export function ServiceStack({services}:{services:string[][]}){
 const ref=useRef<HTMLDivElement>(null)
 useEffect(()=>{
   const stack=ref.current!,rows=Array.from(stack.querySelectorAll<HTMLElement>('.service'))
   const still=matchMedia('(prefers-reduced-motion: reduce), (max-height:440px)')
   let raf=0
   function paint(){
     raf=0
     const rect=stack.getBoundingClientRect()
     const last=rows[rows.length-1]
     // Stop the whole stack at the same instant, leaving each heading visible.
     const bottom=rect.height-last.offsetHeight-(rows.length-1)*46
     const shift=still.matches?0:Math.min(bottom,12-rect.top)
     const offsets=rows.map((row,i)=>Math.max(0,shift+46*i-row.offsetTop))
     rows.forEach((row,i)=>row.style.transform='translateY('+offsets[i]+'px)')
   }
   function schedule(){if(!raf)raf=requestAnimationFrame(paint)}
   const observer=new IntersectionObserver(([entry])=>{
     if(entry.isIntersecting){schedule();window.addEventListener('scroll',schedule,{passive:true})}
     else window.removeEventListener('scroll',schedule)
   })
   observer.observe(stack)
   const size=new ResizeObserver(schedule)
   size.observe(stack)
   still.addEventListener('change',schedule)
   return ()=>{observer.disconnect();size.disconnect();still.removeEventListener('change',schedule);window.removeEventListener('scroll',schedule);cancelAnimationFrame(raf)}
 },[])
 return <div ref={ref} className="service-stack">{services.map(([name,details],i)=>
    <div className="service" key={name}>
      <h3><b>0{i+1}</b>{name}</h3><p>{details}</p>
    </div>
 )}</div>
}
