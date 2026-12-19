import {database} from '../../../catalog'
export async function GET(_req:Request,{params}:{params:Promise<{id:string}>}){
 const {id}=await params
 const row=database().prepare('SELECT bytes FROM photos WHERE id=?').get(id)
 if(!row)return new Response(null,{status:404})
 return new Response(new Uint8Array(row.bytes as Uint8Array),{headers:{
   'Content-Type':'image/webp','X-Content-Type-Options':'nosniff','Cache-Control':'public,max-age=86400'
 }})
}
