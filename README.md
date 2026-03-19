This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Metodologia do Projeto

O desenvolvimento do Sistema de Agendamento de Consultas do Hospital Geral de Luanda segue uma abordagem estruturada para garantir que a solução atenda aos pacientes, profissionais de saúde e colaboradores administrativos. A metodologia é dividida em fases, detalhando procedimentos, ferramentas e práticas adotadas para assegurar eficiência e qualidade.

### 1. Levantamento e Análise de Requisitos
- **Objetivo:** identificar as necessidades funcionais e não funcionais do hospital.
- **Procedimentos:** entrevistas com colaboradores, observação dos processos de agendamento existentes e análise de documentos administrativos.
- **Resultado esperado:** lista de requisitos funcionais (marcação, cancelamento, notificações, relatórios) e não funcionais (segurança, acessibilidade, desempenho).

### 2. Planejamento e Modelagem do Sistema
- **Objetivo:** definir arquitetura, fluxos de informação e modelo de dados.
- **Procedimentos:** elaboração de diagramas de casos de uso, fluxogramas, modelagem de banco de dados e definição de telas/PWA.
- **Ferramentas:** Draw.io (UML), Figma/Adobe XD (prototipagem).

### 3. Desenvolvimento e Implementação
- **Objetivo:** construir a plataforma web/PWA e integrar com tótens eletrônicos do hospital.
- **Procedimentos:**
  - Interface mobile-first.
  - Back-end para gestão de consultas, usuários e notificações em tempo real.
  - Integração com banco de dados seguro para armazenamento centralizado.
- **Tecnologias atuais usadas:**
  - Next.js (App Router) + React + TypeScript
  - CSS global e `next/font` para otimização de fontes
- **Tecnologias a considerar no futuro:**
  - Tailwind CSS ou CSS Modules
  - Prisma + PostgreSQL/MySQL (RDBMS)
  - NextAuth / JWT para autenticação
  - SWR / React Query para fetch e cache de dados

### 4. Integração e Notificações
- **Objetivo:** manter usuários informados e permitir agendamento via tótens.
- **Procedimentos:**
  - Push notifications / SMS para lembretes e confirmações.
  - Integração com tótens eletrônicos do hospital.

### 5. Testes e Validação
- **Objetivo:** garantir que o sistema funcione conforme especificado, seja seguro e intuitivo.
- **Procedimentos:**
  - Testes funcionais (marcação, cancelamento, reagendamento).
  - Testes de usabilidade com pacientes e colaboradores.
  - Testes de desempenho e segurança (integridade de dados, confiabilidade de notificações).

### 6. Treinamento e Implantação
- **Objetivo:** capacitar equipe do hospital e disponibilizar tótens para utentes.
- **Procedimentos:** sessões de treinamento, manuais de uso e suporte inicial na fase de implantação.

### 7. Monitoramento e Ajustes
- **Objetivo:** acompanhar o uso do sistema, corrigir falhas e implementar melhorias contínuas.
- **Procedimentos:** coleta de feedback, análise de métricas e ajustes na interface/funcionalidades conforme necessidade.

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

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

### Banco de Dados

- ORM: **Prisma**
- Banco recomendado: **PostgreSQL**
- Para desenvolvimento local: **SQLite**
