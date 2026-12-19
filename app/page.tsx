import {Hero} from './hero'
import {Introduction,Portfolio,Contact} from './ui'

const services = [
  ['Web design','Desenho a navegação, os ecrãs e as interações. Testamos o percurso num protótipo antes de começar a programar.'],
  ['Websites','Crio sites rápidos para apresentar o teu negócio, mostrar o teu trabalho e receber pedidos de orçamento.'],
  ['Aplicações','Desenvolvo aplicações para a web e para telemóvel, desde cartões de fidelização até ferramentas de gestão financeira.'],
  ['Reservas online','Ligo a escolha de serviço, profissional e horário à agenda da equipa, para que cada vaga só possa ser reservada uma vez.'],
  ['Painéis de gestão','Crio uma área privada onde podes alterar preços, gerir horários e acompanhar os pedidos dos teus clientes.']
]
export default function Page(){
 return <main id="inicio">
   <Hero/>
   <Introduction/>
   <section id="servicos">
     <h2>Serviços</h2>
     {services.map(([name,details],i)=><div className="service" key={name}>
       <b>0{i+1}</b><div><h3>{name}</h3><p>{details}</p></div>
     </div>)}
   </section>
   <Portfolio/>
   <section id="contacto"><h2>Vamos falar?</h2><Contact/></section>
   <footer>© 2026 Tomás Miguel<a href="#inicio">Voltar ao início ↑</a></footer>
 </main>
}
