'use client'
import {useState,useEffect,useRef} from 'react'

function Arrow(){
 return <svg width="1em" height="1em" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 13 13 3M3 3h10v10"/></svg>
}

function Talk(){
 return <button className="cta" onClick={()=>document.querySelector<HTMLDialogElement>('#pedido')?.showModal()}>Contacta-me</button>
}

export function Hero(){
 const magnet=useRef<HTMLDivElement>(null)
 function reset(){
   const img=magnet.current!.firstElementChild as HTMLElement
   img.style.transitionDuration='600ms'
   img.style.transform=''
 }
 return <section className="hero" onPointerLeave={reset} onPointerMove={e=>{
   if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return
   const box=magnet.current!,b=box.getBoundingClientRect()
   const x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2
   if(Math.abs(x)>b.width/2+150||Math.abs(y)>b.height/2+150)return reset()
   const img=box.firstElementChild as HTMLElement
   img.style.transitionDuration='300ms'
   img.style.transform='translate3d('+x/3+'px,'+y/3+'px,0)'
 }}>
   <nav><a href="#sobre">Sobre mim</a><a href="#servicos">Serviços</a><a href="#projetos">Projetos</a><a href="#contacto">Contacto</a></nav>
   <h1>Sou o Tomás</h1>
   <div className="portrait" ref={magnet}><img src="/jack/portrait.webp" alt="" fetchPriority="high"/></div>
   <div className="base"><p>Desenho e desenvolvo sites e aplicações à medida do teu negócio.</p><Talk/></div>
 </section>
}

const bio='Sou o Tomás Miguel, designer e programador web em Portugal. Gosto de pegar em tarefas do dia a dia, como marcar um corte de cabelo ou organizar as faturas do mês, e torná-las mais simples. Desenho os ecrãs, escrevo o código e acompanho o lançamento.'
export function Introduction(){
 const root=useRef<HTMLDivElement>(null)
 useEffect(()=>{
   const el=root.current!,text=el.querySelector('p')!,ribbon=el.firstElementChild as HTMLElement
   const letters=text.querySelectorAll<HTMLSpanElement>('b span'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
   let raf=0
   function paint(){
     raf=0
     const row=ribbon.getBoundingClientRect(),b=text.getBoundingClientRect()
     const shift=reduce.matches?0:(innerHeight-row.top)*.3-200
     ribbon.style.setProperty('--shift',shift+'px')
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
   <div className="ribbon" aria-hidden="true">{[11,10].map((n,i)=><div key={i}>
    {Array.from({length:n},(_,j)=><img key={j} loading="lazy" decoding="async" alt="" src={'/jack/'+(i*11+j+2)+'.webp'}/>)}
   </div>)}</div>
   <section id="sobre">
     {[23,24,25,26].map(n=><img key={n} className={'icon i'+n} loading="lazy" alt="" src={'/jack/'+n+'.webp'}/>)}
     <h2>Sobre mim</h2>
     <p><span className="sr">{bio}</span><b aria-hidden="true">{Array.from(bio,(c,i)=><span key={i}>{c}</span>)}</b></p>
     <Talk/>
   </section>
 </div>
}
const work=[
{title:'Classic Barber',heading:'Uma marcação em poucos passos',desc:'O cliente escolhe o corte, o barbeiro e a hora no telemóvel. A equipa gere os serviços e as marcações numa agenda partilhada.',items:[['Reservas online','Escolha de dia e hora'],['Equipa','Perfil de cada barbeiro'],['Serviços','Preços e duração'],['Agenda','Gestão de horários']]},
{title:'Bisito',heading:'Um cartão que fica no telemóvel',desc:'Um programa de fidelização para o comércio local. A equipa regista cada compra no balcão e o cliente acompanha o progresso até à próxima oferta.',items:[['Cartão digital','Acesso pelo telemóvel'],['Código QR','Leitura no balcão'],['Recompensas','Ofertas personalizadas'],['Histórico','Visitas e compras']]},
{title:'Xatura',heading:'As despesas do mês num só lugar',desc:'A Xatura organiza faturas por categoria e período. Quem regista uma compra hoje pode comparar os gastos em alimentação, transportes e lazer no fim do mês.',items:[['Faturas','Registo de compras'],['Categorias','Despesas por tipo'],['Gráficos','Comparação entre meses'],['Filtros','Pesquisa por período']]}]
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
const shots=[
[['barber','Página inicial'],['servicos','Escolha do serviço'],['agenda','Agenda de reservas'],['gestao','Painel de gestão']],
[['nico','Cartão e recompensa'],['cartao','Cartão do cliente'],['balcao','Registo no balcão'],['painel','Painel do negócio']],
[['hero','Visão geral'],['tudooqueprecisas','Leitura de faturas'],['comxatra','Organização das despesas']]
]
export function Portfolio(){
 const [i,pick]=useState(0),[index,setIndex]=useState(0)
 const viewer=useRef<HTMLDialogElement>(null),demo=useRef<HTMLDialogElement>(null),film=useRef<HTMLDialogElement>(null),player=useRef<HTMLVideoElement>(null)
 const w=work[i],images=shots[i], [file,caption]=images[index]||images[0]
 function move(step:number){setIndex(n=>(n+step+images.length)%images.length)}
 const captionBar=<div className="caption"><button onClick={()=>move(-1)} aria-label="Imagem anterior">‹</button><span aria-live="polite">{index+1} / {images.length} · {caption}</span><button aria-label="Imagem seguinte" onClick={()=>move(1)}>›</button></div>
 function open(j:number,test=false){
   pick(j);setIndex(0)
   ;(test?demo:viewer).current?.showModal()
 }
 const hall=useRef<HTMLElement>(null)
 useEffect(()=>{
   const el=hall.current!,cards=Array.from(el.querySelectorAll('article'))
   const reduce=matchMedia('(prefers-reduced-motion: reduce)')
   let raf=0
   function paint(){
     raf=0
     cards.forEach((card,j)=>{
       let scale=1
       if(!reduce.matches&&getComputedStyle(card).position==='sticky'){
         for(const next of cards.slice(j+1)){
           scale-=.03*Math.min(1,Math.max(0,(innerHeight-next.getBoundingClientRect().top)/(innerHeight-84)))
         }
       }
       card.style.transform='scale('+scale+')'
     })
   }
   function update(){if(!raf)raf=requestAnimationFrame(paint)}
   window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);reduce.addEventListener('change',update);paint()
   return ()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update);reduce.removeEventListener('change',update);cancelAnimationFrame(raf)}
 },[])
 return <section id="projetos" ref={hall}>
   <h2>Projetos</h2>
   <button className="reel" onClick={()=>{film.current?.showModal();player.current?.play().catch(()=>{})}}>Ver vídeo · 00:12</button>
   {work.map((a,j)=><article key={j} style={{top:12+j*28}}>
     <div className="summary">
       <b>0{j+1}</b>
       <div><small>{['Website e reservas','Fidelização digital','Finanças pessoais'][j]}</small><h3>{a.title}</h3></div>
       <div className="actions"><button onClick={()=>open(j,true)}>Testar demo</button>
       <button className="outline" onClick={()=>open(j)}>Ver projeto <Arrow/></button></div>
     </div>
     <button className="cover" aria-label={'Abrir galeria de '+a.title} onClick={()=>open(j)}>
       {shots[j].slice(0,3).map(([name,label])=><img key={name} loading="lazy" src={'/work/'+name+'.webp'} alt={label}/>)}
     </button>
   </article>)}
<dialog className="cinema" ref={film} onClose={()=>{player.current?.pause();if(player.current)player.current.currentTime=0}}><button className="close" onClick={()=>film.current?.close()}>Fechar ×</button><video controls playsInline preload="none" ref={player} src="/reel.mp4" aria-label="Demonstração de Classic Barber, Bisito e Xatura"/><small>Protótipos interativos · 12 segundos · Sem som</small></dialog>
<dialog className="viewer" ref={viewer} aria-label={w.title} onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}}>
<button className="close" onClick={()=>viewer.current?.close()}>Fechar ×</button><strong>{w.title}</strong><p>{w.desc}</p>
{<img loading="lazy" src={'/work/'+file+'.webp'} alt={caption}/>}{captionBar}<div className="filmLinks"><small>{i===2?'Xatura':'Proposta visual · Dados ilustrativos'}</small>{i===2?<a href="https://xatura.pt/" target="_blank" rel="noopener noreferrer">Visitar Xatura <Arrow/></a>:<button onClick={()=>{viewer.current?.close();document.querySelector<HTMLDialogElement>('#pedido')?.showModal()}}>Pedir orçamento <Arrow/></button>}</div></dialog>
<dialog className="sandbox" ref={demo} aria-label={'Demo de '+w.title}><button className="close" onClick={()=>demo.current?.close()}>Fechar ×</button><h2>{w.title}</h2><Demo i={i} key={i}/><small>Simulação com dados fictícios. Nenhuma operação é registada.</small></dialog>
</section>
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
