import "./globals.css"
const title="Tomás Miguel | Criação de sites e aplicações web em Portugal"
const description="Design e desenvolvimento de sites, reservas online e aplicações à medida. Explora os projetos Classic Barber, Bisito e Xatura e pede um orçamento."
import {url} from "./site"
export const metadata={metadataBase:new URL(url),title,description,alternates:{canonical:url},icons:{icon:'/favicon.svg'},openGraph:{title,description,url,locale:'pt_PT',images:[url+'/jack/portrait.webp']}}
export default function Layout({children}:{children:React.ReactNode}){
return <html lang="pt-PT"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'Person',name:'Tomás Miguel',url,jobTitle:'Designer e programador web',knowsAbout:['Web design','Desenvolvimento web','SEO']})}}/></body></html>}

