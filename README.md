# Workout App 💪

Uma aplicação completa de treino com IA, monitoramento de saúde e sistema de assinatura. Construída com **React Native (Expo)**, **Node.js/Express**, **PostgreSQL** e **Prisma**.

---

## 🚀 Início Rápido

### Pré-requisitos

- **Node.js** 18+ (download: https://nodejs.org)
- **Docker** e **Docker Compose** (download: https://docker.com)
- **Git** (download: https://git-scm.com)
- Conta **Stripe** (gratuita para testes: https://stripe.com)
- Chave de API **Google Gemini** (gratuita: https://aistudio.google.com)

### 1. Clonar o Repositório

```bash
git clone https://github.com/rhom09/appworkout.git
cd appworkout
```

### 2. Configurar Variáveis de Ambiente

```bash
cp .env.example .env
```

Edite o arquivo `.env` e preencha as variáveis:

```env
# Database
DATABASE_URL=postgresql://workout:secret@localhost:5432/workout_db

# JWT
JWT_SECRET=seu_secret_super_seguro_com_minimo_32_caracteres
JWT_EXPIRES_IN=30d

# Google Gemini AI (Planner)
GEMINI_API_KEY=sua_chave_do_aistudio_google_com

# Stripe (Monetização)
STRIPE_SECRET_KEY=sk_test_seu_secret_key
STRIPE_WEBHOOK_SECRET=whsec_seu_webhook_secret
STRIPE_PRICE_MONTHLY=price_seu_price_id_mensal
STRIPE_PRICE_ANNUAL=price_seu_price_id_anual
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_seu_public_key

# Frontend
EXPO_PUBLIC_API_URL=http://localhost:3000
```

### 3. Subir a Infraestrutura com Docker

```bash
docker-compose up -d
```

Isso vai iniciar:
- **PostgreSQL** na porta `5432`
- **API** na porta `3000`
- **Adminer** (GUI do banco) na porta `8080`

### 4. Configurar o Banco de Dados

```bash
# Executar migrations
npm run migrate

# Popular com dados iniciais (seed)
npm run seed
```

### 5. Rodar o Frontend (Expo Web)

```bash
# Em outro terminal
npx expo start --web
```

O app estará disponível em `http://localhost:19006`

---

## 📁 Estrutura do Projeto

```
appworkout/
├── src/
│   ├── index.ts              # Entrada da API (Express)
│   ├── routes/               # Rotas da API
│   ├── controllers/          # Lógica de negócio
│   ├── services/             # Serviços (Stripe, Gemini, etc)
│   ├── middleware/           # Autenticação, validação
│   ├── screens/              # Telas React Native
│   │   ├── auth/             # Login, Signup
│   │   └── app/              # Telas do app (Home, Treinos, Perfil, etc)
│   ├── contexts/             # Context API (Auth, etc)
│   ├── services/             # Serviços (API, Storage)
│   └── theme/                # Design System (Cores, Tipografia)
├── prisma/
│   ├── schema.prisma         # Definição do banco de dados
│   └── seed.ts               # Dados iniciais
├── docker-compose.yml        # Orquestração de containers
├── Dockerfile                # Imagem da API
├── .env.example              # Template de variáveis
└── package.json              # Dependências
```

---

## 🔧 Configuração Avançada

### Stripe Webhooks (Desenvolvimento Local)

Para testar webhooks do Stripe localmente:

```bash
# 1. Instalar Stripe CLI
# https://stripe.com/docs/stripe-cli

# 2. Fazer login
stripe login

# 3. Escutar eventos e encaminhar para localhost
stripe listen --forward-to localhost:3000/webhooks/stripe
```

### Adminer (GUI do Banco)

Acesse `http://localhost:8080` para gerenciar o banco visualmente.

- **Servidor:** `db`
- **Usuário:** `workout`
- **Senha:** `secret`
- **Banco:** `workout_db`

---

## 📱 Funcionalidades Principais

### ✅ Autenticação
- Login/Signup com JWT
- Recuperação de senha
- Refresh tokens

### 💪 Treinos
- Execução de treinos com timer
- Histórico de cargas
- Feedback pós-treino (PSE)

### 🤖 IA Planner
- Geração de planos personalizados com Google Gemini
- Questionário inteligente
- Revisão e edição de planos

### 📊 Saúde & Progresso
- Monitoramento de hidratação (copos gamificados)
- Medidas corporais (antropometria)
- Gráficos de evolução

### 💳 Monetização
- Planos Free e Pro
- Integração Stripe
- Pagamento mensal/anual

### 📅 Agendamento
- Cronograma semanal
- Planejamento de treinos

---

## 🛠️ Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev              # Rodar API em modo desenvolvimento
npm run build           # Build para produção
npm run start           # Rodar API em produção

# Banco de Dados
npm run migrate         # Executar migrations
npm run migrate:prod    # Migrations em produção
npm run seed            # Popular com dados iniciais
npm run prisma:generate # Gerar Prisma Client

# Testes
npm test                # Rodar testes (não implementado)
```

---

## 🚨 Troubleshooting

### Erro: "Conexão recusada na porta 5432"
```bash
# Verificar se o container do DB está rodando
docker ps

# Reiniciar os containers
docker-compose restart db
```

### Erro: "JWT_SECRET muito curto"
Certifique-se de que `JWT_SECRET` tem **no mínimo 32 caracteres**.

### Erro: "GEMINI_API_KEY inválida"
Gere uma nova chave em https://aistudio.google.com

### Erro: "Stripe webhook não funciona"
Verifique se o `STRIPE_WEBHOOK_SECRET` está correto e o `stripe listen` está ativo.

---

## 📚 Documentação Adicional

- **Prisma:** https://www.prisma.io/docs
- **Express:** https://expressjs.com
- **React Native:** https://reactnative.dev
- **Expo:** https://docs.expo.dev
- **Stripe:** https://stripe.com/docs
- **Google Gemini:** https://ai.google.dev

---

## 📝 Licença

ISC

---

## 👨‍💻 Autor

Desenvolvido com ❤️ para treinar melhor.

---

## 🤝 Suporte

Encontrou um problema? Abra uma issue no GitHub ou entre em contato.

**GitHub:** https://github.com/rhom09/appworkout
