'use client'
import {useEffect,useRef,useState,type CSSProperties} from 'react'
import './orbit.css'

const IMG={man:'/orbit/man.webp',m:'/work/barber.webp',n:'/work/nico.webp',h:'/work/hero.webp'}
const CHAT = '<svg viewBox="0 0 12 12"><path d="M6 1.3C3.2 1.3 1.2 3.1 1.2 5.4c0 1.2.6 2.3 1.6 3l-.4 2 2.1-1.1c.5.1 1 .2 1.5.2 2.8 0 4.8-1.8 4.8-4.1S8.8 1.3 6 1.3z" fill="#fff"/></svg>';
type Panel = [number, number, number, number, string, any?];
// [angle, arc, y, height, kind, extra]
const P: Panel[] = [[-18.1,33.5,-34.3,84.2,'card',['ic-g','Design','Do esboço ao ecrã','h']],
  [-4.9,29.2,102,74.5,'card',['ic-p','Código','React e Next.js']],
  [47.3,38.9,43.6,74.1,'card',['ic-o','Reservas','Classic Barber']],
  [-41.5,29.6,86.4,89.7,'tile','m'],[44.3,29,157.6,75.6,'tile','n'],
  [-103.8,24,-30,92,'card',['ic-b','Apps','Web e mobile']],[112.6,20.8,-22,90,'drk'],[-105.2,21,90.9,73,'tile','h'],
  [-127.3,16,72.5,78,'glass'],[115.5,25,120,70,'card',['ic-k','Bisito','Fidelização']],[150,22,-30,92,'card',['ic-t','Xatura','Finanças']],
  [178,26,70,84,'tile','m'],[-150,22,-25,100,'glass'],[-175,18,150,50,'glass']];

function inner(k: string, x: any, W: string, H: number) {
  if (k === 'card') { const hz = x[3] ? 'background:linear-gradient(90deg,rgba(251,251,250,.96) 38%,rgba(251,251,250,.3)),url(' + IMG.h + ') center/cover;' : '';
    return '<div class="pn glass" style="width:' + W + 'px;height:' + H + 'px;' + hz + '"><div class="ct"><i class="' + x[0] + '">' + CHAT + '</i><b style="top:' + (H / 2 - 21) + 'px">' + x[1] + '</b><small style="top:' + (H / 2 + 4) + 'px">' + x[2] + '</small></div></div>'; }
  if (k === 'tile') return '<div class="pn tile" style="width:' + W + 'px;height:' + H + 'px;background-image:url(' + (IMG as any)[x] + ');background-position:' + (x === 'n' ? '70% 100%' : '50% 40%') + '"></div>';
  return '<div class="pn ' + k + '" style="width:' + W + 'px;height:' + H + 'px"></div>';
}


function Orbit(){
 const spinRef=useRef<HTMLDivElement>(null)
 useEffect(()=>{
    const spin=spinRef.current!,ringSeconds=46
    const R = 339, MAXSTEP = 5, SPEED = 360 / ringSeconds;
    spin.innerHTML = "";
    spin.parentNode!.querySelector(".path")?.remove();
    const path = document.createElement("div"); path.className = "path";
    path.style.cssText = "width:" + 2 * (R + 3) + "px;height:" + 2 * (R + 3) + "px;left:" + -(R + 3) + "px;top:" + -(R + 3) + "px;transform:translateY(-52px) rotateX(90deg)";
    spin.parentNode!.insertBefore(path, spin);
    const panels = P.map((p) => {
      const phi = p[0], arc = p[1], y = p[2], H = p[3], k = p[4], n = Math.ceil(arc / MAXSTEP), d = arc / n, rad = Math.PI / 180,
        W = R * arc * rad, slice = W / n, chord = 2 * R * Math.sin(d * rad / 2) + 1.2, el = document.createElement("div");
      let html = "";
      el.className = "pnl";
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + .5);
        html += '<div class="st" style="width:' + chord.toFixed(2) + 'px;height:' + H + 'px;left:' + (-chord / 2).toFixed(2) + 'px;top:' + (y - H / 2) + 'px;transform:rotateY(' + a.toFixed(3) + 'deg) translateZ(' + (R * Math.cos(d * rad / 2)).toFixed(2) + 'px)"><div style="position:absolute;top:0;left:' + (-(i * slice) - (chord - slice) / 2).toFixed(2) + 'px">' + inner(k, p[5], W.toFixed(1), H) + '</div></div>';
      }
      el.innerHTML = html; spin.appendChild(el);
      return { el, phi, back: null as boolean | null };
    });
    const place = (a: number) => {
      spin.style.transform = "rotateY(" + a.toFixed(2) + "deg)";
      panels.forEach((p) => { const b = Math.cos((p.phi + a) * Math.PI / 180) < 0.02; if (b !== p.back) { p.back = b; p.el.classList.toggle("bk", b); } });
    }
    place(0)
    const reduce=matchMedia('(prefers-reduced-motion: reduce)')
    let raf=0,visible=false,last=0,angle=0
    function tick(now:number){
      if(now-last>=33){
        angle+=Math.min(50,now-last)*SPEED/1000
        place(angle)
        last=now
      }
      raf=requestAnimationFrame(tick)
    }
    function sync(){
      cancelAnimationFrame(raf)
      if(visible&&!reduce.matches)raf=requestAnimationFrame(tick)
    }
    const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
    io.observe(spin.closest('.oh')!)
    reduce.addEventListener('change',sync)
    return ()=>{io.disconnect();reduce.removeEventListener('change',sync);cancelAnimationFrame(raf);path.remove()}
 },[])
 return <div className="orbit-stage" aria-hidden="true">
        <svg className="abs lines" viewBox="0 0 1440 981">
          <path className="guide" style={{ "--len": "240" } as CSSProperties} d="M219 446C219 520 262 598 420 612" />
          <path className="guide" style={{ "--len": "230" } as CSSProperties} d="M1216 548C1214 604 1176 646 1016 662" />
          <path className="pulse" d="M219 446C219 520 262 598 420 612" />
          <path className="pulse r" d="M1216 548C1214 604 1176 646 1016 662" />
        </svg>
        <div className="abs scene"><div className="world">
          <img className="man" src={IMG.man} alt="" />
          <div className="ringwrap"><div className="orb"><div className="spin" ref={spinRef} /></div></div>
        </div></div>
        <div className="abs badge">
          <svg className="orb" viewBox="0 0 90 90"><defs><path id="oh-circ" d="M45 45m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" /></defs>
            <text><textPath href="#oh-circ" startOffset="0" textLength="222">TOMÁS MIGUEL • PORTUGAL • WEB •</textPath></text></svg>
          <svg className="star" viewBox="-15 -15 30 30"><path d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z" fill="#141414" /></svg>
        </div>
    <div className="note noteL">
      <span className="wave"><b/><b/><b/><b/><b/></span>
      <h4>Classic Barber</h4><p>Do corte à hora,<br/>numa só reserva.</p>
    </div>
    <div className="note noteR">
      <span className="stack">{['nico','cartao','balcao'].map(img=><i key={img} style={{backgroundImage:'url(/work/'+img+'.webp)'}}/>)}</span>
      <h4>Bisito</h4><p>O cartão de cliente<br/>no telemóvel.</p>
    </div>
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

export function Hero(){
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
       <a href="#sobre">Sobre mim</a><a href="#servicos">Serviços</a><a href="#projetos">Projetos</a><a href="#contacto">Contacto</a>
     </nav>
     <button className="app" onClick={()=>document.querySelector<HTMLDialogElement>('#pedido')?.showModal()}>Vamos falar <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M1 11 11 1M2 1h9v9"/></svg></button>
   </header>
   <div className="oh-copy">
     <h1 className="h1"><span className="l1">Tomás Miguel</span> <em className="l2">Design e código.</em></h1>
     <p className="sub">Crio sites e aplicações para negócios em Portugal, do primeiro esboço ao lançamento.</p>
     <div className="hero-actions">
       <a className="go" href="#projetos">Ver projetos →</a>
       <button className="watch" onClick={()=>document.querySelector<HTMLButtonElement>('.reel')?.click()}><svg viewBox="0 0 20 20" width="21" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path fill="white" d="M8 6v8l6-4Z"/></svg>Ver vídeo</button>
     </div>
   </div>
   <Orbit/>
 </section>
}
