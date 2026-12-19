'use client'
import {useEffect,useState} from 'react'
import type {Catalog,Project,Photo} from '../projects'

function moved<T>(items:T[],i:number,by:number){
 const result=items.slice()
 result.splice(i+by,0,...result.splice(i,1))
 return result
}

export default function Editor(){
 const [token,key]=useState(''),[data,set]=useState<Catalog|null>(null)
 const [index,select]=useState(0),[busy,wait]=useState(false),[message,notify]=useState('')
 const [dirty,mark]=useState(false)
 const projects=data?.projects||[],p=projects[index]
 useEffect(()=>{
   function warn(e:BeforeUnloadEvent){e.preventDefault();e.returnValue=true}
   if(dirty)window.addEventListener('beforeunload',warn)
   return ()=>window.removeEventListener('beforeunload',warn)
 },[dirty])
 function edit(next:Project[]){
   set({...data!,projects:next});mark(true);notify('Alterações por publicar')
 }
 function patch(delta:Partial<Project>){
   edit(projects.map((item,i)=>index===i?{...item,...delta}:item))
 }
 async function request(action:string,body?:BodyInit){
   const r=await fetch('/api/catalog?action='+action,{method:'POST',headers:{Authorization:'Bearer '+token.trim()},body})
   const result=await r.json()
   if(!r.ok)throw Error(result.error||'Erro ao guardar.')
   return result
 }
 async function run(task:()=>Promise<void>){
   wait(true);notify('A processar…')
   try{await task()}catch(e){notify(e instanceof Error?e.message:'Falha de ligação.')}finally{wait(false)}
 }
 async function save(){
   for(const [i,item] of projects.entries()){
     if(!item.photos.length||[item.title,item.category,item.description,...item.photos.map(f=>f.caption)].some(s=>!s.trim())||
       (item.url&&!/^https:\/\//i.test(item.url))){
       select(i);notify('Preenche os campos, adiciona uma imagem com legenda e confirma o endereço HTTPS.');return
     }
   }
   const result=await request('save',JSON.stringify(data))
   set({...data!,version:result.version});mark(false);notify('Alterações publicadas.')
 }
 async function upload(files:File[]){
   if(p.photos.length+files.length>30)throw Error('Máximo de 30 imagens por projeto.')
   const additions:Photo[]=[]
   for(const file of files){
     if(file.size>8388608)throw Error('Cada imagem pode ter até 8 MB.')
     const {src}=await request('upload',file)
     additions.push({src,caption:file.name.replace(/\.[^.]+$/,'').slice(0,160)})
   }
   patch({photos:p.photos.concat(additions)})
 }
 function add(){
   edit([...projects,{id:crypto.randomUUID(),title:'',category:'',description:'',demo:null,url:'',photos:[]}])
   select(projects.length)
 }
 if(!data)return <form className="login" onSubmit={e=>{e.preventDefault();run(async()=>{set(await request('load'));notify('')})}}>
   <h1>Gestão de projetos</h1>
   <label>Chave de acesso<input type="password" autoComplete="current-password" required value={token} onChange={e=>key(e.target.value)}/></label>
   <button disabled={busy}>Entrar</button><p role="status">{message}</p>
 </form>
 return <fieldset disabled={busy}>
   <header><h1>Projetos</h1><a href="/" target="_blank" rel="noopener">Ver site</a>
     <button onClick={()=>{if(!dirty||confirm('Descartar alterações?')){key('');set(null);mark(false);notify('');select(0)}}}>Sair</button>
     <button className="publish" disabled={!dirty} onClick={()=>run(save)}>Publicar</button>
     <div role="status">{message}</div>
   </header>
   <div className="workspace">
     <aside>
       <button onClick={add} disabled={projects.length>=100}>+ Novo projeto</button>
       {projects.map((item,i)=><button key={item.id} aria-pressed={i===index} onClick={()=>select(i)}>{i+1}. {item.title||'Sem título'}</button>)}
       <small>Os dois primeiros projetos aparecem na abertura do site.</small>
     </aside>
     {p?<section key={p.id}>
       <div className="tools">
         <button disabled={!index} onClick={()=>{edit(moved(projects,index,-1));select(index-1)}}>↑ Subir</button>
         <button disabled={index===projects.length-1} onClick={()=>{edit(moved(projects,index,1));select(index+1)}}>↓ Descer</button>
         <button className="remove" onClick={()=>{if(confirm('Remover este projeto na próxima publicação?')){edit(projects.filter(item=>item!==p));select(0)}}}>Remover projeto</button>
       </div>
       <label>Nome<input maxLength={80} value={p.title} onChange={e=>patch({title:e.target.value})}/></label>
       <label>Categoria<input maxLength={60} value={p.category} onChange={e=>patch({category:e.target.value})}/></label>
       <label>Descrição<textarea maxLength={1000} rows={4} value={p.description} onChange={e=>patch({description:e.target.value})}/></label>
       <label>Site externo (opcional)<input type="url" placeholder="https://" value={p.url} maxLength={500} onChange={e=>patch({url:e.target.value})}/></label>
       <label>Demonstração<select value={p.demo??''} onChange={e=>patch({demo:e.target.value===''?null:Number(e.target.value)})}>
         <option value="">Sem demonstração</option><option value="0">Reserva</option><option value="1">Fidelização</option><option value="2">Despesas</option>
       </select></label>
       <label>Adicionar imagens · JPG, PNG ou WebP · 8 MB por imagem
         <input type="file" multiple accept="image/jpeg,image/png,image/webp" onChange={e=>{
           const files=Array.from(e.target.files||[]);e.target.value=''
           if(files.length)run(()=>upload(files))
         }}/>
       </label>
       <small>A primeira imagem é a capa. Cada ficheiro recebe um endereço público ao ser carregado.</small>
       {p.photos.map((f,i)=><div className="photo" key={f.src+i}>
         <img src={f.src} alt={f.caption}/>
         <div>
           <label>{i===0?'Capa · ':''}Legenda {i+1}<input value={f.caption} maxLength={160} onChange={e=>patch({photos:p.photos.map((v,j)=>j===i?{...v,caption:e.target.value}:v)})}/></label>
           <div className="tools">
             <button disabled={!i} onClick={()=>patch({photos:moved(p.photos,i,-i)})}>Usar como capa</button>
             <button aria-label="Mover imagem para cima" disabled={!i} onClick={()=>patch({photos:moved(p.photos,i,-1)})}>↑</button>
             <button aria-label="Mover imagem para baixo" disabled={i===p.photos.length-1} onClick={()=>patch({photos:moved(p.photos,i,1)})}>↓</button>
             <button className="remove" onClick={()=>patch({photos:p.photos.filter((_,j)=>j!==i)})}>Remover</button>
           </div>
         </div>
       </div>)}
     </section>:<p>Adiciona o primeiro projeto para começar.</p>}
   </div>
 </fieldset>
}
