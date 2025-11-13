This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy na Vercel (helena.med.br)

- Pré‑requisitos:
  - Repositório no `GitHub`, `GitLab` ou `Bitbucket`.
  - Projeto Supabase ativo (URL + chave `anon`).
  - Acesso ao DNS do domínio `helena.med.br` (ex.: Registro.br, Cloudflare).

- Preparar repositório:
  - `git init`
  - `git add .`
  - `git commit -m "deploy"`
  - Crie o repositório remoto e `git push` para `main`.

- Checagem local:
  - `npm install` ou `npm ci`
  - `npm run build`
  - `npm run start`
  - Valide `/` e `/admin` localmente.

- Criar projeto na Vercel:
  - Em `https://vercel.com/`, “New Project” → importe o repositório.
  - Framework `Next.js` (detecção automática).
  - Comandos padrão: Build `npm run build`.

- Variáveis de ambiente (Production):
  - `NEXT_PUBLIC_SUPABASE_URL` = `https://xxxx.supabase.co`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = chave `anon`
  - Se endpoints server‑side exigirem privilégios: `SUPABASE_SERVICE_ROLE_KEY` (servidor apenas).
  - Opcional: `NEXT_PUBLIC_SITE_URL` = `https://helena.med.br`.

- Primeiro deploy e testes:
  - Vercel criará uma URL provisória (ex.: `https://seu-projeto.vercel.app`).
  - Teste `/`, `/login?redirect=/admin` e `/admin`.

- Conectar domínio `helena.med.br`:
  - Vercel: Settings → Domains → Add `helena.med.br`.
  - DNS (Registro.br/Cloudflare):
    - Apex `A` → `76.76.21.21`
    - `www` `CNAME` → `cname.vercel-dns.com`
  - Aguarde SSL e propagação (5–30 min).

- Imagens Supabase no Next.js:
  - `next.config.ts` já permite `https://**.supabase.co` em `images.remotePatterns`.
  - Storage: bucket `helena` público ou políticas RLS que permitam leitura anônima.

- Emails (magic link):
  - Se usar `signInWithOtp`, configure SMTP em Supabase: Authentication → Configuration → Email.
  - Caso contrário, use login por senha via `/login?redirect=/admin`.

- Pós‑deploy: checklist
  - `/` sem erros; carrossel com imagens ou SVGs.
  - `/admin` acessível; login funcionando.
  - Variáveis de produção corretas.
  - Logs da Vercel sem 500.

- Troubleshooting comum:
  - Imagens 403/404: políticas do bucket `helena` ou domínio em `next.config.ts`.
  - Magic link não entrega: SMTP ausente.
  - Build falha: testar `npm run build` local e checar versão do Node.
