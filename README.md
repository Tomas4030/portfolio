# Portefólio de Tomás Miguel

Next.js, React e Node.js 24. A página inicial é pré-renderizada. A API guarda os pedidos em SQLite no próprio servidor.

## Coolify

- Branch `master`, Railpack, Web application, diretório `/`, porta interna `3000`.
- Instalação `npm ci --include=dev`, build `npm run build`, arranque `npm start`.
- Configura `PORT=3000` e `DATA_DIR=/app/data` em runtime. Monta um volume persistente de leitura e escrita em `/app/data` antes de receber pedidos. Usa uma réplica e inclui o volume nos backups.
- O domínio predefinido é `https://miguell.me`. Para outro domínio, define `SITE_URL` no build e em runtime e volta a compilar.
- Health check HTTP GET `/api/health` na porta 3000. Verifica a escrita com um pedido de teste após montar o volume.

## Pedidos

No terminal privado da aplicação, usa `npm run pedidos` para ler os últimos 50 pedidos. O ficheiro `portfolio.sqlite` é criado no primeiro pedido válido. Não há envio automático de emails. A base de dados começa vazia e não importa pedidos da instância Cloudflare.

## Desenvolvimento

Com Node 24, executa `npm ci` e `npm run dev`. Sem DATA_DIR, a pasta de dados é `./data`.
