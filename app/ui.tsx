'use client'
import {useState,useEffect,useRef} from 'react'
function Arrow(){
 return <svg width="1em" height="1em" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 13 13 3M3 3h10v10"/></svg>
}

function Retro(){
 return <div className="retro" aria-hidden="true">
   <div className="window">
     <div className="winbar">Tomás Miguel - Internet Explorer <b>_ □ ×</b></div>
     <div className="tools">Ficheiro　Editar　Ver　Favoritos　Ajuda</div>
     <div className="address">Endereço　<span>http://www.miguell.me/</span></div>
     <div className="oldpage">
       <strong>Bem-vindo à minha homepage!</strong>
       <hr/>
       <div className="oldnav">Início　 |　 Projetos　 |　 Contacto</div>
       <div className="oldname">Tomás Miguel</div>
       <b>Criação de sites e aplicações</b>
       <p>Esta página está em construção</p>
       <div className="counter">000042</div>
       <div>Contador de visitas</div>
     </div>
     <div className="status">Concluído</div>
   </div>
 </div>
}

export function Hero(){
 const [old,toggle]=useState(false)
 const hero=useRef<HTMLElement>(null)
 const path=useRef<SVGPathElement>(null)
 useEffect(()=>{
   const el=hero.current!,shape=path.current!
   const reduce=matchMedia('(prefers-reduced-motion: reduce)')
   let raf=0,held=false
   let marks:{x:number,y:number,t:number}[]=[]
   function draw(now:number){
     raf=0
     const radius=Math.min(190,el.clientHeight*.21,el.clientWidth*.29)
     marks=marks.filter((m,i)=>now-m.t<900||(held&&i===marks.length-1))
     let d=''
     marks.forEach(({x,y,t},i)=>{
       const age=Math.max(0,now-t)
       const growth=1-(1-Math.min(1,age/180))**3
       const scale=held&&i===marks.length-1?1:Math.max(0,1-(age/900)**2)
       for(let j=0;j<112;j++){
         const a=j*Math.PI/56
         const r=radius*growth*scale*(1+.07*Math.sin(a*5)+.045*Math.cos(a*9)+.033*Math.sin(a*23)+.019*Math.cos(a*51))
         d+=(j?'L':'M')+Math.round(x+Math.cos(a)*r*1.14)+' '+Math.round(y+Math.sin(a)*r)
       }
       d+='Z'
     })
     shape.setAttribute('d',d||'M0 0')
     if(marks.length>1||marks.length&&(!held||now-marks[0].t<180))raf=requestAnimationFrame(draw)
   }
   function schedule(){if(!raf)raf=requestAnimationFrame(draw)}
   function leave(){
     if(held&&marks.length)marks[marks.length-1].t=performance.now()-180
     held=false;schedule()
   }
   function move(e:PointerEvent){
     if(old||reduce.matches||e.clientX<8||e.clientY<8||e.clientX>innerWidth-8||(e.target as Element).closest('a,button,header'))return leave()
     const b=el.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top
     const last=marks[marks.length-1],t=performance.now()
     held=true
     if(last&&Math.hypot(last.x-x,last.y-y)<32){last.x=x;last.y=y}
     else{
       if(last)last.t=t-180
       marks.push({x,y,t:marks.length?t-180:t})
       if(marks.length>10)marks.shift()
     }
     schedule()
   }
   function reset(){marks=[];held=false;shape.setAttribute('d','M0 0')}
   window.addEventListener('resize',reset)
   reduce.addEventListener('change',reset)
   function up(e:PointerEvent){if(e.pointerType!=='mouse')leave()}
   el.addEventListener('pointermove',move)
   el.addEventListener('pointerdown',move)
   el.addEventListener('pointerup',up)
   el.addEventListener('pointerleave',leave)
   el.addEventListener('pointercancel',leave)
   return ()=>{
     window.removeEventListener('resize',reset)
     reduce.removeEventListener('change',reset)
     cancelAnimationFrame(raf);shape.setAttribute('d','M0 0')
     el.removeEventListener('pointermove',move)
     el.removeEventListener('pointerdown',move)
     el.removeEventListener('pointerup',up)
     el.removeEventListener('pointerleave',leave)
     el.removeEventListener('pointercancel',leave)
   }
 },[old])
 return <section ref={hero} className={'hero'+(old?' preview':'')} onKeyDown={e=>{if(e.key==='Escape')toggle(false)}}>
   <header>
     <a className="logo" href="#inicio" aria-label="Tomás Miguel">T<em>M</em></a>
     <nav><a href="#projetos">Projetos</a><a href="#sobre">Sobre mim</a></nav>
     <a href="#contacto">Contacto <Arrow/></a>
   </header>
   <div className="title" inert={old}>
     <small>Design &amp; desenvolvimento web</small>
     <h1>Tomás <em>Miguel</em></h1>
     <p>Crio sites e aplicações à medida do teu negócio.</p>
     <a className="cta" href="#projetos">Explorar projetos <span>↓</span></a>
   </div>
   <svg className="mask" aria-hidden="true"><defs><clipPath id="rip"><path id="cut" ref={path} d="M0 0"/></clipPath></defs><use href="#cut" stroke="#f3eefb" strokeWidth="9" strokeLinejoin="round" fill="none"/></svg>
   <Retro/>
   <div className="base">
     <span className="hint"><svg width="20" height="22" viewBox="0 0 20 22" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 2l4 16 3-6 7-2Z M10 12l6 7"/></svg>Move o cursor para revelar o passado</span>
     <button aria-pressed={old} onClick={()=>toggle(!old)}>{old?'Voltar ao presente':'Ver versão retro'} <span>↔</span></button>
   </div>
 </section>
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
function Ribbon(){
 const root=useRef<HTMLDivElement>(null)
 useEffect(()=>{
   const el=root.current!,reduce=matchMedia('(prefers-reduced-motion: reduce)')
   let frame=0
   function paint(){
     frame=0
     const b=el.getBoundingClientRect()
     if(b.bottom>=0&&b.top<innerHeight)el.style.setProperty('--shift',reduce.matches?'0px':(innerHeight/2-b.top-b.height/2)*.24+'px')
   }
   function update(){if(!frame)frame=requestAnimationFrame(paint)}
   paint();window.addEventListener('scroll',update,{passive:true});reduce.addEventListener('change',update)
   return ()=>{window.removeEventListener('scroll',update);reduce.removeEventListener('change',update);cancelAnimationFrame(frame)}
 },[])
 return <div ref={root} className="ribbon" aria-hidden="true">{[[0,5,8,2,7,9],[6,10,1,4,3,8]].map((row,i)=><div key={i}>{row.map(n=><img key={n} alt="" loading="lazy" src={'/work/'+shots.flat()[n][0]+'.webp'}/>)}</div>)}</div>
}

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
 return <>
 <Ribbon/>
 <section id="projetos" className="hall">
   <div className="hallbar"><h2>Projetos</h2>
   <button onClick={()=>{film.current?.showModal();player.current?.play().catch(()=>{})}}>Ver vídeo · 00:12</button></div>
   {work.map((a,j)=><article key={j} className={'project p'+j} style={{top:16+j*22}}>
     <div className="summary">
       <small>0{j+1}　 /　 {['Website e reservas','Fidelização digital','Finanças pessoais'][j]}</small>
       <h3>{a.title}</h3>
       <p>{a.desc}</p>
       <div className="actions"><button className="cta" onClick={()=>open(j)}>Ver projeto <Arrow/></button>
       <button onClick={()=>open(j,true)}>Testar demo</button></div>
     </div>
     <button className="cover" aria-label={'Abrir galeria de '+a.title} onClick={()=>open(j)}><img src={'/work/'+shots[j][0][0]+'.webp'} loading="lazy" alt={shots[j][0][1]}/></button>
   </article>)}
<dialog className="cinema" ref={film} onClose={()=>{player.current?.pause();if(player.current)player.current.currentTime=0}}><button className="close" onClick={()=>film.current?.close()}>Fechar ×</button><video controls playsInline preload="none" ref={player} src="/reel.mp4" aria-label="Demonstração de Classic Barber, Bisito e Xatura"/><small>Protótipos interativos · 12 segundos · Sem som</small></dialog>
<dialog className="viewer" ref={viewer} aria-label={w.title} onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}}>
<button className="close" onClick={()=>viewer.current?.close()}>Fechar ×</button><strong>{w.title}</strong><p>{w.desc}</p>
{<img loading="lazy" src={'/work/'+file+'.webp'} alt={caption}/>}{captionBar}<div className="filmLinks"><small>{i===2?'Xatura':'Proposta visual · Dados ilustrativos'}</small>{i===2?<a href="https://xatura.pt/" target="_blank" rel="noopener noreferrer">Visitar Xatura <Arrow/></a>:<button onClick={()=>{viewer.current?.close();document.querySelector<HTMLDialogElement>('#pedido')?.showModal()}}>Pedir orçamento <Arrow/></button>}</div></dialog>
<dialog className="sandbox" ref={demo} aria-label={'Demo de '+w.title}><button className="close" onClick={()=>demo.current?.close()}>Fechar ×</button><h2>{w.title}</h2><Demo i={i} key={i}/><small>Simulação com dados fictícios. Nenhuma operação é registada.</small></dialog>
</section></>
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
 ['Movimento','Uso movimento para mostrar o que mudou. No Bisito, cada compra preenche o cartão até revelar a oferta. Aqui, o cursor abre uma janela para a web de outros tempos.','CSS · Canvas · WebGL']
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
 <div className="sculpt"><svg ref={art} viewBox="0 0 500 500" aria-hidden="true"><defs><linearGradient id="thread" x2="95%" y2="90%"><stop stopColor="#161421"/><stop offset=".48" stopColor="#b600a8"/><stop offset="1" stopColor="#6225d2"/></linearGradient></defs>
 <g fill="none" stroke="url(#thread)" strokeWidth=".94">{Array.from({length:94},(_,k)=><ellipse key={k} rx="90" ry="90" transform="translate(250 250)"/>)}</g></svg>
 </div>
 <div className="bio"><small>Sobre mim &nbsp; / &nbsp; Portugal</small>
 <h2>Sou o <em>Tomás.</em></h2><p>Desenho e programo sites e aplicações. Trabalho contigo desde o primeiro esboço até ao lançamento.</p>
 <div className="craft">{craft.map(([title],j)=><button key={title} aria-pressed={j===step} onClick={()=>select(j)}>{title}</button>)}</div>
 <div key={step} aria-live="polite"><p>{craft[step][1]}</p><small>{craft[step][2]}</small></div>
 </div></section>
}

