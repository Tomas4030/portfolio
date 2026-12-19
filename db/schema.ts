import {sqliteTable,text,integer} from 'drizzle-orm/sqlite-core'
export const pedidos=sqliteTable('pedidos',{id:text().primaryKey(),nome:text().notNull(),email:text().notNull(),tipo:text().notNull(),mensagem:text().notNull(),data:integer().notNull()})
