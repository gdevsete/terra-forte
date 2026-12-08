# Campo Forte Agro

Site de catálogo e pedidos, com Supabase PostgreSQL, Supabase Auth e Edge Functions. O projeto não usa mais PHP nem MySQL.

## Publicação

Siga o [guia de instalação e publicação](README-INSTALACAO.txt) para criar o projeto Supabase, configurar o usuário administrativo, publicar as funções e fazer deploy do site na Vercel.

O deploy estático usa a raiz deste repositório, executa `npm run build` e publica a pasta `dist`. Não publique `node_modules`, chaves privilegiadas do Supabase ou tokens da Meta.

## Verificações

```powershell
npm install
npm test
npm run build
```

O build exige `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY`. Use `.env.local` localmente ou configure essas variáveis na plataforma de hospedagem.
