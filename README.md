# EcoDrop

Plataforma integrada de reciclagem sustentável com sistema de gamificação, fidelidade ecológica (**VoucherVerde**), agendamento de entregas, missões, ranking/elos e integração com parceiros.

O ecossistema EcoDrop é composto por:
- 📱 **App Mobile Nativo (Android/APK & iOS):** React Native + Expo (Router, Google Maps, Bottom Sheets, Push Notifications).
- ⚡ **Backend Cloud API:** Python 3.12 + FastAPI + SQLAlchemy + PostgreSQL hospedado no Google Cloud Run.
- 🌐 **Simulador Web (Frontend):** Interface SPA mobile-first pronta para deploy estático na Vercel ou via Express local.
- 🤖 **Interface Totem RVM:** Sistema de validação por CPF e pesagem/leitura autônoma nos pontos de coleta física.

---

## 🚀 Arquitetura & Stack Tecnológica

```
EcoDrop--/
├── backend/          # API FastAPI + SQLAlchemy + PostgreSQL (Cloud Run)
├── frontend/         # Simulador Web SPA (Vanilla JS/CSS3 mobile-first / Vercel)
├── mobile/           # Aplicativo Mobile Nativo (Expo / React Native / TypeScript)
├── scripts/          # Utilitários (ex: geração de assets e logos multi-dimensão)
├── docs/             # Documentação técnica e especificações
└── vercel.json       # Configuração para deploy estático do simulador na Vercel
```

### 📱 Mobile (`/mobile`)
- **Framework:** React Native + Expo (SDK 52+) com Expo Router (file-based navigation)
- **Linguagem:** TypeScript
- **Gerenciamento de Estado:** Zustand + TanStack React Query (com persistência em AsyncStorage)
- **Mapas & Geolocalização:** `react-native-maps` (Google Maps) + `expo-location` + Overpass API (OpenStreetMap para pontos públicos)
- **Componentes & UI:** `@gorhom/bottom-sheet` (17 modais contextuais), `react-native-reanimated`, design tokens oficiais (Sora e Playfair Display)
- **Notificações:** `expo-notifications` (integração com Expo Push Service)
- **Segurança:** `expo-secure-store` para armazenamento criptografado de tokens JWT

### ⚡ Backend (`/backend`)
- **Linguagem & Framework:** Python 3.12 + FastAPI 0.115+
- **ORM & Migrações:** SQLAlchemy 2.0 + Alembic
- **Banco de Dados:** PostgreSQL (produção Cloud Run) / MySQL / SQLite
- **Autenticação:** JWT (stateless access token + refresh tokens em banco com revogação) + bcrypt
- **Gamificação & Ranking:** 5 níveis de usuário (XP acumulado) + 6 elos competitivos mensais (Semente a Lenda Ecológica) com leaderboard e notificações de progresso
- **Hospedagem:** Google Cloud Run (ou Docker local)

### 🌐 Simulador Web (`/frontend`)
- **Estrutura:** HTML5 / CSS3 / JavaScript Vanilla moderno
- **Design:** Mobile frame responsivo simulando dispositivo móvel
- **Hospedagem:** Compatível nativamente com **Vercel** (arquivos estáticos via `frontend/public`) ou servidor Express local

---

## 🛠️ Instalação e Execução Local

### 1. Pré-requisitos
- **Node.js 18+** & npm
- **Python 3.12+**
- **PostgreSQL 14+** ou **MySQL 8+** (ou Docker)
- **Expo CLI** (`npm install -g eas-cli`)

---

### 2. Configurando o Backend (FastAPI)

```bash
# 1. Acesse o diretório
cd backend

# 2. Crie e ative o ambiente virtual
python -m venv .venv
source .venv/bin/activate        # No Windows: .venv\Scripts\activate

# 3. Instale as dependências
pip install -r requirements.txt

# 4. Configure as variáveis de ambiente
cp ../.env.example .env          # Ajuste credenciais de DB e SECRET_KEY

# 5. Execute as migrações e popule o banco
alembic upgrade head
python -m app.seed.seed_data

# 6. Inicie a API localmente
uvicorn app.main:app --reload --port 8000
```
- Swagger Docs: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

---

### 3. Executando o App Mobile (`/mobile`)

```bash
# 1. Acesse o diretório mobile
cd mobile

# 2. Instale as dependências do Expo
npm install

# 3. Inicie o bundler Expo
npx expo start
```
- Pressione `a` para abrir no emulador Android ou leia o QR Code com o aplicativo **Expo Go** em seu celular.

#### Gerando APK para testes (Android):
```bash
eas build --platform android --profile preview
```
*O APK gerado pode ser disponibilizado via bucket (Google Cloud Storage) ou instalado diretamente no aparelho.*

---

### 4. Executando o Simulador Web (`/frontend`)

#### Modo Local (Express):
```bash
cd frontend
npm install
npm run dev
```
Acesse: `http://localhost:3001` (ou `http://localhost:3000` via Docker).

#### Deploy no Vercel:
O projeto já conta com o arquivo [vercel.json](file:///d:/Projetos/Ecodrop--/vercel.json) configurado na raiz:
1. Conecte o repositório na **Vercel**.
2. O diretório de saída é automaticamente direcionado para `frontend/public`.
3. O frontend consome por padrão a API hospedada no Google Cloud Run via [env.js](file:///d:/Projetos/Ecodrop--/frontend/public/env.js).

---

### 5. Geração e Otimização de Logos/Ícones

Para gerar todos os ícones em múltiplos tamanhos (16px a 1024px) mantendo a resolução e nitidez:
```bash
node scripts/generate-icons.js
```
Os arquivos gerados são automaticamente distribuídos entre `frontend/public/assets/icons/` e `mobile/assets/`.

---

## 📊 Endpoints da API

| Módulo | Prefixo | Descrição |
|--------|---------|-----------|
| **Auth** | `/auth` | Registro, login, refresh token e logout com revogação |
| **Usuários** | `/users` | Dados cadastrais, endereço (ViaCEP), foto (base64) e senha |
| **Vouchers & Carteira** | `/vouchers` | Consulta de saldo, extrato e resgate com bônus por nível |
| **Coletas** | `/coleta` | Pontos físicos, catálogo de materiais e agendamento de horários |
| **Entregas** | `/deliveries` | Registro de entrega pelo usuário e validação/revisão pelo operador |
| **Ranking & Elos** | `/ranking` | Leaderboard mensal (Top 50), elo atual do usuário e histórico |
| **Notificações** | `/notifications` | Registro de Expo push tokens, consulta e leitura de avisos |
| **Missões** | `/missoes` | Metas ativas de reciclagem com recompensas automáticas |
| **Parceiros** | `/parceiros` | Catálogo de estabelecimentos conveniados e benefícios |
| **Suporte** | `/support` | Abertura de tickets e chat de atendimento |
| **Totem RVM** | `/totem` | Integração com máquinas físicas via validação por CPF |
| **Admin** | `/admin` | Validação presencial e gestão administrativa |
| **Versão App** | `/app/version` | Checagem de versão mínima e URL de download do APK |

---

## 🏆 Sistema de Gamificação e Elos

- **Níveis de XP Geral:** 1 (Iniciante Verde) até 5 (Herói Amazônico), oferecendo descontos e bônus progressivos de resgate (até 20%).
- **Elos Competitivos Mensais:**
  1. 🌱 **Semente** (0 XP)
  2. 🌿 **Broto** (50 XP)
  3. 🌳 **Árvore** (150 XP)
  4. 🌲 **Floresta** (400 XP)
  5. 🦜 **Guardião da Amazônia** (800 XP)
  6. 🌍 **Lenda Ecológica** (1500+ XP)

---

## 🐳 Docker Compose

Para subir o ambiente completo localmente com banco PostgreSQL pré-configurado:
```bash
cp .env.example .env
docker-compose up -d
```

---

## 📄 Licença
Distribuído sob licença proprietária/interna para o projeto **EcoDrop**.
