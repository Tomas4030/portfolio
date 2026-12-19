import {createHash,timingSafeEqual,randomUUID} from 'node:crypto'
import sharp from 'sharp'
import {catalog,database,valid} from '../../catalog'

const fail=(error:string,status:number)=>Response.json({error},{status})
const digest=(s:string)=>createHash('sha256').update(s).digest()
export async function POST(req:Request){
 const key=process.env.PORTFOLIO_ADMIN_TOKEN
 if(!key||key.length<32)return fail('Define PORTFOLIO_ADMIN_TOKEN no servidor com pelo menos 32 caracteres.',503)
 if(req.headers.get('sec-fetch-site')==='cross-site'||!timingSafeEqual(digest(req.headers.get('authorization')||''),digest('Bearer '+key)))return fail('Chave inválida.',401)
 const action=new URL(req.url).searchParams.get('action')
 if(action==='load')return Response.json(catalog())
 const limit=action==='upload'?8*1024*1024:1024*1024
 const reader=req.body?.getReader()
 if(!reader)return fail('Pedido vazio.',400)
 const chunks:Uint8Array[]=[]
 let size=0
 while(true){
   const {done,value}=await reader.read()
   if(done)break
   size+=value.length
   if(size>limit){await reader.cancel();return fail('Ficheiro ou catálogo demasiado grande.',413)}
   chunks.push(value)
 }
 const body=Buffer.concat(chunks)
 if(action==='upload'){
   let bytes:Buffer
   try{
     const input=sharp(body,{limitInputPixels:40000000})
     const meta=await input.metadata()
     if(!['jpeg','png','webp'].includes(meta.format)||(meta.pages||1)>1)throw Error()
     bytes=await input.rotate().resize(2560,3200,{fit:'inside',withoutEnlargement:true}).webp({quality:90}).toBuffer()
   }catch{return fail('Usa uma imagem JPG, PNG ou WebP estática, até 40 megapíxeis.',422)}
   const id=randomUUID()
   database().prepare('INSERT INTO photos VALUES(?,?,?)').run(id,bytes,Date.now())
   return Response.json({src:'/api/photos/'+id})
 }
 if(action!=='save')return fail('Operação inválida.',400)
 let data
 try{data=JSON.parse(body.toString())}catch{return fail('Dados inválidos.',400)}
 if(!Number.isSafeInteger(data?.version)||!valid(data.projects))return fail('Verifica os campos, os endereços HTTPS e as imagens de cada projeto.',422)
 const db=database()
 const result=db.prepare('UPDATE catalog SET projects=?,version=version+1 WHERE id=1 AND version=?').run(JSON.stringify(data.projects),data.version)
 if(!result.changes)return fail('Outro editor publicou alterações. Reabre o painel antes de editar.',409)
 db.prepare(`DELETE FROM photos WHERE created < ? AND NOT EXISTS (
   SELECT 1 FROM catalog WHERE instr(projects, '/api/photos/' || photos.id)>0
 )`).run(Date.now()-7*86400000)
 return Response.json({version:data.version+1})
}
