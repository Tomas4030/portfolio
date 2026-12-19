import { DatabaseSync } from 'node:sqlite'
import { join } from 'node:path'
import { existsSync } from 'node:fs'
const file = join(process.env.DATA_DIR || 'data','portfolio.sqlite')
if (!existsSync(file)) {
  console.log('Ainda não há base de dados em', file)
  process.exit(0)
}
const db = new DatabaseSync(file,{readOnly:true})
for (const row of db.prepare('SELECT * FROM pedidos ORDER BY data DESC LIMIT 50').iterate()) {
  console.log(JSON.stringify({...row,data:new Date(Number(row.data)).toISOString()},null,2))
}
db.close()
