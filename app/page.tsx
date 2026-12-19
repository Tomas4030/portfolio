import {Hero} from './hero'
import {Introduction,Portfolio,Contact,ServiceStack} from './ui'
import {catalog} from './catalog'

export const dynamic='force-dynamic'
const services=[
 ['Web design','Testa a navegação e os ecrãs num protótipo antes do desenvolvimento.'],
 ['Websites','Apresenta o teu negócio e recebe pedidos de orçamento.'],
 ['Aplicações','Leva os teus serviços para o navegador e o telemóvel.'],
 ['Reservas online','Liga serviços, profissionais e horários à agenda da equipa.'],
 ['Painéis de gestão','Atualiza preços, conteúdos e pedidos num só lugar.']
]
export default function Page(){
 const {projects}=catalog()
 return <main id="inicio">
   <Hero projects={projects}/>
   <Portfolio projects={projects}/>
   <Introduction/>
   <section id="servicos">
     <h2>Serviços</h2>
     <ServiceStack services={services}/>
   </section>
   <section id="contacto"><h2>Vamos falar?</h2><Contact/></section>
   <footer>© 2026 Tomás Miguel<a href="#inicio">Voltar ao início ↑</a></footer>
 </main>
}
