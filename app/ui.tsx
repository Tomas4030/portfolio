'use client'
import {useState,useEffect,useRef} from 'react'
export function Header(){
const [open,menu]=useState(false)
const [mode,change]=useState(false)
function toggle(){document.documentElement.classList.toggle('code-mode',!mode);change(!mode);window.dispatchEvent(new Event('sky-mode'))}
return <><header onKeyDown={e=>{if(e.key==='Escape')menu(false)}}>
<a className="monogram" href="#inicio" aria-label="Tomás Miguel, início">T<em>M</em></a>
<nav className={open?'show':''} onClick={()=>menu(false)}><a href="#projetos">Projetos</a><a href="#sobre">Sobre mim</a><a href="#contacto">Contacto</a></nav>
<button className="cta" onClick={()=>{menu(false);document.querySelector<HTMLDialogElement>('#pedido')?.showModal()}}>Vamos falar</button>
<button className="mobileMenu" aria-label="Menu" aria-expanded={open} onClick={()=>menu(!open)}>{open?'×':'☰'}</button>
</header>{mode&&<a className="sourceLink" href="/sky/effect.js" target="_blank" rel="noopener">effect.js ↗</a>}<button aria-pressed={mode} className="switch" onClick={toggle}><span aria-hidden="true">{mode?'✦':'</>'}</span>{mode?'Ver pintura':'Ver código'}</button></>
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
const viewer=useRef<HTMLDialogElement>(null),demo=useRef<HTMLDialogElement>(null)
const w=work[i],images=shots[i], [file,caption]=images[index]||images[0]
function move(step:number){setIndex((index+step+images.length)%images.length)}
const captionBar=<div className="caption"><button onClick={()=>move(-1)} aria-label="Imagem anterior">‹</button><span aria-live="polite">{index+1} / {images.length} · {caption}</span><button aria-label="Imagem seguinte" onClick={()=>move(1)}>›</button></div>
const hall=useRef<HTMLElement>(null),stage=useRef<HTMLDivElement>(null),film=useRef<HTMLDialogElement>(null),player=useRef<HTMLVideoElement>(null)
const drag=useRef<number|null>(null)
function choose(j:number){
 const n=(j+3)%3,el=hall.current!,span=el.offsetHeight-stage.current!.offsetHeight
 pick(n);setIndex(0)
 if(span>0)window.scrollTo({top:window.scrollY+el.getBoundingClientRect().top+span*n/2,behavior:'instant'})
}
useEffect(()=>{
 const el=hall.current!,panel=stage.current!
 let frame=0
 function read(){
 frame=0
 const span=el.offsetHeight-panel.offsetHeight
 if(span<1||el.querySelector('dialog[open]'))return
 const p=Math.min(1,Math.max(0,-el.getBoundingClientRect().top/span))

 const n=Math.round(p*2)
 pick(n)
 }
 function onScroll(){if(!frame)frame=requestAnimationFrame(read)}
 const io=new IntersectionObserver(([entry])=>{
 if(entry.isIntersecting){onScroll();window.addEventListener('scroll',onScroll,{passive:true})}
 else window.removeEventListener('scroll',onScroll)
 })
 io.observe(el);window.addEventListener('resize',onScroll)
 return ()=>{io.disconnect();window.removeEventListener('resize',onScroll);window.removeEventListener('scroll',onScroll);cancelAnimationFrame(frame)}
},[])
function openProject(){setIndex(0);viewer.current?.showModal()}
return <section id="projetos" ref={hall} aria-label="Projetos selecionados" className="hall">
<div className={'theatre scene'+i} ref={stage} onKeyDown={e=>{if(e.key==='ArrowRight')choose(i+1);if(e.key==='ArrowLeft')choose(i-1)}}>
<div className="hallbar"><h2>Projetos <em>selecionados</em></h2>
<button className="reelBtn" onClick={()=>{film.current?.showModal();player.current?.play().catch(()=>{})}}><span>▶</span> Ver showreel <i>00:12</i></button></div>
<div className="tunnel" onTouchStart={e=>drag.current=e.touches[0].clientX} onTouchEnd={e=>{if(drag.current===null)return;const d=drag.current-e.changedTouches[0].clientX;if(Math.abs(d)>45){choose(i+Math.sign(d));e.preventDefault()}drag.current=null}}>
{work.map((a,j)=>{
 const side=(j-i+4)%3-1
 return <button key={j} className={'slide s'+j+' '+(side===0?'center':side===1?'right':'left')} aria-label={(side?'Mostrar ':'Abrir ')+a.title} onClick={()=>side?choose(j):openProject()}>
 <img src={'/work/'+shots[j][0][0]+'.webp'} loading="lazy" alt={a.title+' · '+shots[j][0][1]} draggable={false}/>
 {side===0&&<span aria-hidden="true">↗</span>}</button>
})}</div>
<div className="filmTitle"><button aria-label="Projeto anterior" onClick={()=>choose(i-1)}>←</button>
<div key={i} aria-live="polite"><small>0{i+1} &nbsp; / &nbsp; 03 &nbsp; ✦ &nbsp; {['Website e reservas','Fidelização digital','Aplicação de finanças'][i]}</small>
<h3>{w.title}</h3></div><button aria-label="Projeto seguinte" onClick={()=>choose(i+1)}>→</button></div>
<div className="hallActions"><button onClick={openProject}>Ver projeto ↗</button><button onClick={()=>demo.current?.showModal()}>Testar demo</button></div>
<div className="ticks">{work.map((a,j)=><button key={j} aria-label={a.title} aria-pressed={i===j} onClick={()=>choose(j)}/>)}</div>
</div>
<dialog className="cinema" ref={film} onClose={()=>{player.current?.pause();if(player.current)player.current.currentTime=0}}><button className="close" onClick={()=>film.current?.close()}>Fechar ×</button><video controls playsInline preload="none" ref={player} src="/reel.mp4" aria-label="Demonstração de Classic Barber, Bisito e Xatura"/><small>Protótipos interativos · 12 segundos · Sem som</small></dialog>
<dialog className="viewer" ref={viewer} aria-label={w.title} onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}}>
<button className="close" onClick={()=>viewer.current?.close()}>Fechar ×</button><strong>{w.title}</strong><p>{w.desc}</p>
{<img loading="lazy" src={'/work/'+file+'.webp'} alt={caption}/>}{captionBar}<div className="filmLinks"><small>{i===2?'Xatura':'Proposta visual · Dados ilustrativos'}</small>{i===2?<a href="https://xatura.pt/" target="_blank" rel="noopener noreferrer">Visitar Xatura ↗</a>:<button onClick={()=>{viewer.current?.close();document.querySelector<HTMLDialogElement>('#pedido')?.showModal()}}>Pedir orçamento ↗</button>}</div></dialog>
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
const craft=[
 ['Design','Começo pela ação mais importante para o teu negócio. Numa barbearia, por exemplo, desenho primeiro o percurso entre escolher o corte e confirmar a hora.','Figma · Protótipos · Interfaces'],
 ['Código','Ligo o que o cliente vê ao que a equipa gere. Quando alguém reserva uma hora, a agenda muda e essa vaga deixa de aparecer para os outros clientes.','React · TypeScript · PHP · Node.js'],
 ['Movimento','Uso movimento para mostrar o que mudou. No Bisito, cada compra preenche o cartão até revelar a oferta. Neste site, é o teu gesto que revela o código.','CSS · Canvas · WebGL']
]
export function Atelier(){
 const [step,select]=useState(0)
 const art=useRef<SVGSVGElement>(null)
 useEffect(()=>{
 const svg=art.current!,paths=svg.querySelectorAll('ellipse')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let raf=0,last=0,start=0
 function paint(now:number){
 if(!start)start=now
 const t=Math.min(1,(now-start)/1050),u=motion.matches?1:1-(1-t)**4
 if(now-last>30||u===1){
 paths.forEach((p,k)=>{
 const a=k/paths.length*Math.PI*2,b=a*(step+2)
 const x=[85,100,75][step]*Math.cos(a),y=[85*Math.sin(a),57*Math.sin(2*a),75*Math.sin(a)][step]
 p.setAttribute('transform','translate('+(250+x*u)+' '+(250+y*u)+') rotate('+(a*180/Math.PI+u*(step===0?36*Math.sin(3*a):step===1?90*Math.sin(a):120*Math.cos(b)))+')')
 p.setAttribute('rx',String(90+u*(18+22*Math.cos(b))))
 p.setAttribute('ry',String(90+u*(-32+29*Math.sin(b))))
 })
 last=now}
 if(u<1)raf=requestAnimationFrame(paint)
 }
 const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){io.disconnect();raf=requestAnimationFrame(paint)}})
 io.observe(svg);return ()=>{io.disconnect();cancelAnimationFrame(raf)}
 },[step])
 return <section id="sobre" className="atelier">
 <div className="sculpt"><svg ref={art} viewBox="0 0 500 500" aria-hidden="true"><defs><linearGradient id="thread" x2="95%" y2="90%"><stop stopColor="#ffdc8d"/><stop offset=".48" stopColor="#fff5ce"/><stop offset="1" stopColor="#ca7736"/></linearGradient></defs>
 <g fill="none" stroke="url(#thread)" strokeWidth=".94">{Array.from({length:94},(_,k)=><ellipse key={k} rx="90" ry="90" transform="translate(250 250)"/>)}</g></svg>
 <span>✦</span></div>
 <div className="bio"><small>Sobre mim &nbsp; / &nbsp; Portugal</small>
 <h2>Sou o <em>Tomás.</em></h2><p>Desenho e programo sites e aplicações. Trabalho contigo desde o primeiro esboço até ao lançamento.</p>
 <div className="craft">{craft.map(([title],j)=><button key={title} aria-pressed={j===step} onClick={()=>select(j)}>{title}</button>)}</div>
 <div key={step} aria-live="polite"><p>{craft[step][1]}</p><small>{craft[step][2]}</small></div>
 </div></section>
}
