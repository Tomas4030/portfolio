import {Header,Portfolio,Contact,Atelier} from './ui'
export default function Page(){
return <main id="inicio">
<section className="hero tear" aria-label="Rasga o céu para descobrir o código">
<canvas suppressHydrationWarning aria-hidden="true"/><Header/>
<div className="arch" aria-hidden="true">
<svg viewBox="0 0 600 760" preserveAspectRatio="none"><path pathLength="1" d="M10 760V310a290 290 0 0 1 257-288M590 760V310A290 290 0 0 0 333 22"/><path className="outer" pathLength="1" d="M0 760V310A300 300 0 0 1 261 13M600 760V310A300 300 0 0 0 339 13"/></svg>
<b>✦</b></div>
<div className="title">
<div className="eyeline">Design &amp; Desenvolvimento Web</div>
<h1>Tomás <em>Miguel</em></h1>
<p>Crio sites e aplicações à medida do teu negócio.</p>
<a className="cta" href="#projetos">Explorar projetos</a>
</div>
<div className="horizon"><span className="hint"><svg width="20" height="22" viewBox="0 0 20 22" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 2l4 16 3-6 7-2Z M10 12l6 7"/></svg><span>Move o cursor para rasgar o céu</span></span><i/><span className="place">Portugal</span></div>
</section>
<Portfolio/>
<Atelier/>
<section id="contacto" className="night tear">
<canvas suppressHydrationWarning aria-hidden="true"/><h2>O próximo projeto<br/>pode ser <em>o teu.</em></h2><p>Conta-me o que queres criar. Respondo por email com os próximos passos.</p><Contact/></section>
<footer>© 2026 Tomás Miguel<a href="#inicio">Voltar ao início</a></footer>
<script src="/sky/effect.js" defer/>
</main>}
