# Portefólio de Tomás Miguel

Next.js, React e Node.js 24. A página inicial lê o catálogo em cada pedido. A API guarda os pedidos em SQLite no próprio servidor.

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


## Gestão dos projetos

1. Cria uma chave privada aleatória com `openssl rand -hex 32` ou um gestor de palavras-passe.
2. Guarda o valor no gestor e define `PORTFOLIO_ADMIN_TOKEN` como segredo de runtime no Coolify. A chave precisa de pelo menos 32 caracteres. A API de edição fica desativada sem esta variável. Não uses o prefixo NEXT_PUBLIC.
3. Confirma o volume persistente em DATA_DIR e volta a fazer deploy. A aplicação cria portfolio.sqlite nesse volume e inicializa os três projetos uma única vez.
4. Abre /admin por HTTPS e introduz a chave. O editor só mantém a chave em memória. Para substituir a chave, muda o segredo e volta a lançar a aplicação.
5. Edita projetos, ordem, nome, categoria, descrição, ligação HTTPS, demonstração e galeria. A primeira imagem serve de capa. Os dois primeiros projetos alimentam os cartões laterais da hero em computador. Publicar guarda todo o catálogo. As alterações ficam visíveis no próximo carregamento, sem novo build.

As imagens são públicas a partir do upload. Usa apenas conteúdo destinado ao site. O servidor recebe JPEG, PNG ou WebP estático até 8 MB e 40 MP, corrige a orientação e guarda em WebP sem recortar. Limites de 100 projetos, 30 imagens por projeto e 1 MB para o texto e referências do catálogo. Ao publicar, o servidor limpa ficheiros carregados há mais de sete dias que já não estejam no catálogo. Inclui portfolio.sqlite e a base dos pedidos nas cópias de segurança.
