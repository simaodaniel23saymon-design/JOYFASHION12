# Joyfashion v4 — Elegance Edition (Vercel + Stripe + i18n + Full Emails)

Esta versão inclui templates elegantes de e-mail (Boas-vindas, Recuperação de senha, Confirmação de subscrição e Fatura), integração SendGrid, Stripe webhooks e i18n (pt/en).

## Principais pontos
- Atualiza o .env com SENDGRID_API_KEY e EMAIL_FROM (support@joyfashiin.com)
- Migrações Prisma necessárias (npx prisma migrate dev --name init)
- Configure o webhook Stripe em: https://joyfashion.vercel.app/api/stripe/webhook

## Emails
Templates HTML elegantes em `locales/{pt,en}/*.html`.


## Verificação de Email

Ao registar-se, o utilizador recebe um e-mail de verificação com um link (válido 24h). O endpoint de verificação é:
`/api/auth/verify?token=...`

Após a verificação, o campo `emailVerified` do utilizador é preenchido com a data da confirmação.

## GitHub Actions — Deploy automático

Incluí um workflow em `.github/workflows/deploy.yml` que:
- instala dependências
- compila a aplicação
- usa `amondnet/vercel-action` para fazer deploy para a Vercel

Defina os segredos do repositório no GitHub:
- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

