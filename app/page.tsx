import {Hero,Portfolio,Contact,Atelier} from './ui'

export default function Page(){
  return <main id="inicio">
    <Hero/>
    <Portfolio/>
    <Atelier/>
    <section id="contacto" className="night">
      <small>Contacto</small>
      <h2>O próximo projeto<br/>pode ser <em>o teu.</em></h2>
      <Contact/>
    </section>
    <footer>© 2026 Tomás Miguel<a href="#inicio">Voltar ao início ↑</a></footer>
  </main>
}
