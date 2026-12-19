import {getDb} from '../../../db'
import {pedidos} from '../../../db/schema'
import {and,eq,gt} from 'drizzle-orm'
export async function POST(req:Request){
 const fail=(status:number)=>Response.json({ok:false},{status})
 if(req.headers.get('sec-fetch-site')==='cross-site'||!req.headers.get('content-type')?.includes('application/json')||Number(req.headers.get('content-length'))>15000)return fail(400)
 const body=await req.json().catch(()=>null)
 const [nome,email,tipo,mensagem]=['nome','email','tipo','mensagem'].map(k=>typeof body?.[k]==='string'?body[k].trim():'')
 if(body?.url||!nome||nome.length>100||email.length>254||!/^\S+@[^@\s]+\.[^@\s]+$/.test(email)||!tipo||tipo.length>60||!mensagem||mensagem.length>2000)return fail(400)
 const db=getDb(), data=Date.now()
 const prev=await db.select({id:pedidos.id}).from(pedidos).where(and(eq(pedidos.email,email),gt(pedidos.data,data-3600000))).limit(4)
 if(prev.length>=4)return fail(429)
 await db.insert(pedidos).values({id:crypto.randomUUID(),nome,email,tipo,mensagem,data})
 return Response.json({ok:true})
}
