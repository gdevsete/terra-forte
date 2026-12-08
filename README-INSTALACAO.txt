# Campo Forte Agro — publicação com Supabase

Este projeto é um site estático construído com Vite. Os pedidos e o painel usam PostgreSQL, Supabase Auth e Edge Functions. Publique o site pela Vercel (ou outro host estático) e use o Supabase para banco e APIs. O PHP e MySQL não são mais necessários.

## 1. Configurar o Supabase

Use Node.js 20.19 ou superior e npm.

1. Crie um projeto no Supabase e anote o Project Reference.
2. No Supabase, copie a Project URL e a chave publicável (publishable key).
3. Crie `.env.local` a partir do exemplo:
   ```powershell
   Copy-Item .env.example .env.local
   ```
4. Preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` em `.env.local`. Essa chave publicável pode ficar no navegador; **nunca** use a `service_role` ou uma secret key em variáveis `VITE_`.
5. Instale e aplique o esquema e o catálogo:
   ```powershell
   npm install
   npx supabase login
   npx supabase link --project-ref SEU_PROJECT_REF
   npx supabase db push
   ```

A migration cria a tabela de pedidos, os 23 produtos com seus preços atuais e Row Level Security sem políticas públicas. As funções usam a chave privilegiada somente no servidor.

## 2. Criar o administrador e configurar as funções

1. No Supabase, crie um usuário administrador em **Authentication > Users** e defina uma senha forte. Desative o cadastro público de usuários; o painel não tem fluxo de registro.
2. Copie o UUID desse usuário.
3. Publique o site na Vercel primeiro para obter o domínio final.
4. Em **Supabase > Edge Functions > Secrets**, configure:
   - `SITE_URL`: domínio exato do site, por exemplo `https://seu-site.vercel.app` (sem `/` no final).
   - `ADMIN_USER_ID`: UUID do usuário administrador criado acima.
   - `META_PIXEL_ID`: ID do Pixel, se for usar a Conversions API.
   - `META_CAPI_ACCESS_TOKEN`: token novo da Meta, se for usar a Conversions API.
   - `ADDITIONAL_ALLOWED_ORIGINS`: opcional; origens adicionais separadas por vírgula, como domínio próprio ou endereço local de desenvolvimento.

`SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` e a chave privilegiada (`SUPABASE_SECRET_KEY`/`SUPABASE_SERVICE_ROLE_KEY`) são fornecidas ao ambiente das Edge Functions pelo Supabase. Nunca coloque a chave privilegiada no site, no GitHub ou em variáveis `VITE_`.

5. Publique as APIs:
   ```powershell
   npx supabase functions deploy create-order
   npx supabase functions deploy admin-orders
   ```

O preço e o nome do item são consultados no banco pelo servidor; o navegador não pode definir o valor do pedido. As tabelas não aceitam acesso direto do público. A função administrativa valida o usuário autenticado e seu UUID antes de ler ou atualizar pedidos.

## 3. Publicar o site na Vercel

1. Importe `gdevsete/terra-forte` na Vercel, mantendo a raiz do projeto na pasta principal do repositório.
2. Use o comando de build `npm run build` e a pasta de saída `dist`.
3. Configure estas variáveis no projeto Vercel, em Development/Preview/Production conforme necessário:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
4. Faça o deploy. Depois, confirme que o valor de `SITE_URL` no Supabase corresponde ao domínio publicado.
5. Teste um pedido e o painel em `/admin/`.

## Verificações locais

```powershell
npm install
npm test
npm run build
```

`npm test` compara os IDs e preços carregados na loja com o catálogo semeado na migration. Execute-o quando alterar preços ou produtos. O Meta Pixel do navegador continua funcionando sem configurar a Conversions API; o envio server-side é opcional.

## Segurança e operação

- As informações de clientes são gravadas apenas pelo Edge Function; não crie políticas públicas de leitura/escrita para `pedidos`.
- A chave publishable/anon é pública por definição. A chave privilegiada e o token da Meta são secretos e pertencem apenas às Edge Function Secrets.
- Credenciais antigas de banco, administrador ou Meta encontradas na versão PHP anterior devem ser revogadas e substituídas; não as reutilize.
- O diretório `agrotech_admin/` é uma cópia antiga do site. A implantação deve ser feita a partir do projeto principal e da saída `dist`, não dessa pasta.

## Crédito da imagem

A imagem `assets/campo-forte-soja.jpg` é de Tiago Fioreze, [PlantacaodeSoja.JPG](https://commons.wikimedia.org/wiki/File:PlantacaodeSoja.JPG), Wikimedia Commons, licença [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
