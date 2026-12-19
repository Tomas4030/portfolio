import {DatabaseSync} from 'node:sqlite'
import {mkdirSync} from 'node:fs'
import {join} from 'node:path'
import {initial} from './seed'
import type {Catalog,Project} from './projects'

let storage: DatabaseSync | undefined
export function database(){
 if(storage)return storage
 const dir=process.env.DATA_DIR||join(process.cwd(),'data')
 mkdirSync(dir,{recursive:true})
 const db=new DatabaseSync(join(dir,'portfolio.sqlite'))
 db.exec(`PRAGMA busy_timeout=3000;
 CREATE TABLE IF NOT EXISTS catalog (id INTEGER PRIMARY KEY, version INTEGER, projects TEXT);
 CREATE TABLE IF NOT EXISTS photos (id TEXT PRIMARY KEY, bytes BLOB NOT NULL, created INTEGER NOT NULL);`)
 db.prepare('INSERT OR IGNORE INTO catalog VALUES(1,0,?)').run(JSON.stringify(initial))
 storage=db
 return db
}
export function catalog():Catalog{
 const row=database().prepare('SELECT version,projects FROM catalog WHERE id=1').get()!
 return {version:Number(row.version),projects:JSON.parse(String(row.projects))}
}
const original=new Set(initial.flatMap(p=>p.photos.map(photo=>photo.src)))
function validPhoto(src:string){
 if(original.has(src))return true
 const match=/^\/api\/photos\/([a-f0-9-]{36})$/.exec(src)
 return !!match&&!!database().prepare('SELECT 1 FROM photos WHERE id=?').get(match[1])
}
function field(s:unknown,max:number,optional=false){
 return typeof s==='string'&&s.length<=max&&(optional||!!s.trim())
}
function link(url:string){
 if(url==='')return true
 try{return new URL(url).protocol==='https:'}catch{return false}
}
export function valid(projects:Project[]){
 if(!Array.isArray(projects)||projects.length>100)return false
 const ids=new Set<string>()
 return projects.every(p=>{
   if(!p||!field(p.id,60)||ids.has(p.id))return false
   ids.add(p.id)
   return field(p.title,80)&&field(p.category,60)&&field(p.description,1000)&&field(p.url,500,true)&&link(p.url)
    &&[null,0,1,2].includes(p.demo)&&Array.isArray(p.photos)&&p.photos.length>0&&p.photos.length<=30
    &&p.photos.every(img=>img&&field(img.src,100)&&validPhoto(img.src)&&field(img.caption,160))
 })
}
