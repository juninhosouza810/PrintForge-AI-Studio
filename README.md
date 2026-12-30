# PrintForge AI

Estúdio web paramétrico para impressão 3D com assistente de IA, **Next.js (App Router)**, **Vercel** e **Cloudflare R2**.

## Como rodar localmente

```bash
npm install
cp .env.example .env.local
# Preencha suas chaves no .env.local
npm run dev
```

Acesse `http://localhost:3000`.

## Deploy na Vercel + Cloudflare R2

1. **Cloudflare R2**
   - Crie o bucket `printforge-files`.
   - Gere um API Token (Read & Write).
   - Configure o CORS do bucket liberando `PUT` e `GET` para `http://localhost:3000` e seu domínio da Vercel.

2. **Vercel**
   - Importe o repositório.
   - Adicione as variáveis do `.env.example` em *Settings → Environment Variables*.
   - Faça o deploy (região `gru1` já configurada em `vercel.json`).
