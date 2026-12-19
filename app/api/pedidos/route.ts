import { DatabaseSync } from 'node:sqlite'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'

export const runtime = 'nodejs'

async function readForm(req: Request) {
  const reader = req.body?.getReader()
  if (!reader) return null
  const chunks = []
  let length = 0
  while (true) {
    const {value, done} = await reader.read()
    if (done) break
    length += value.length
    if (length > 15000) {
      await reader.cancel()
      return null
    }
    chunks.push(value)
  }
  return JSON.parse(Buffer.concat(chunks).toString())
}

export async function POST(req: Request) {
  const fail = (status: number) => Response.json({ok:false}, {status})
  if (req.headers.get('sec-fetch-site') === 'cross-site' ||
      req.headers.get('content-type')?.split(';')[0] !== 'application/json' ||
      Number(req.headers.get('content-length')) > 15000) return fail(400)
  const body = await readForm(req).catch(() => null)
  const [nome, mail, tipo, mensagem] = ['nome','email','tipo','mensagem'].map(
    k => typeof body?.[k] === 'string' ? body[k].trim() : ''
  )
  const email = mail.toLowerCase()
  if (body?.url || !nome || nome.length > 100 || email.length > 254 ||
      !/^\S+@[^@\s]+\.[^@\s]+$/.test(email) ||
      !['Website','Aplicação','Design','Outro'].includes(tipo) ||
      !mensagem || mensagem.length > 2000) return fail(400)

  const dir = process.env.DATA_DIR || join(process.cwd(), 'data')
  let db: DatabaseSync | undefined
  try {
    mkdirSync(dir, {recursive:true, mode:0o700})
    db = new DatabaseSync(join(dir,'portfolio.sqlite'))
    db.exec(`
      PRAGMA busy_timeout=3000;
      CREATE TABLE IF NOT EXISTS pedidos (
        id TEXT PRIMARY KEY, nome TEXT NOT NULL, email TEXT NOT NULL,
        tipo TEXT NOT NULL, mensagem TEXT NOT NULL, data INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS por_email ON pedidos(email,data);
    `)
    const now = Date.now()
    const result = db.prepare(`
      INSERT INTO pedidos (id,nome,email,tipo,mensagem,data)
      SELECT ?,?,?,?,?,? WHERE
      (SELECT count(*) FROM pedidos WHERE email=? AND data>?) < 4
    `).run(randomUUID(),nome,email,tipo,mensagem,now,email,now-3600000)
    return result.changes ? Response.json({ok:true}) : fail(429)
  } catch (error) {
    console.error('Falha ao guardar pedido', (error as NodeJS.ErrnoException).code)
    return fail(503)
  } finally {
    db?.close()
  }
}
