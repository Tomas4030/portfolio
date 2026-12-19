import Editor from './editor'
import './admin.css'

export const metadata={title:'Gestão de projetos',robots:{index:false,follow:false}}
export default function Admin(){
 return <main className="admin"><Editor/></main>
}
