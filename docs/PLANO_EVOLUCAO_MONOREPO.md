# EcoDrop — Plano de Implementação Mobile + Cloud + Vercel

## Visão Geral

Transformar o EcoDrop em uma plataforma completa com três frentes:

1. **📱 App Mobile Nativo (APK Android)** — React Native (Expo), distribuição via bucket de armazenamento
2. **☁️ API na Nuvem** — FastAPI já hospedado no **Google Cloud Run**
3. **🌐 Simulador Web na Vercel** — Frontend atual (HTML/CSS/JS) hospedado como está

```mermaid
graph TB
    subgraph "Dispositivos"
        A["📱 App Android APK"]
        C["🌐 Simulador Vercel"]
    end

    subgraph "Google Cloud"
        D["⚡ FastAPI (Cloud Run)"]
        E["🐘 PostgreSQL"]
        G["📦 Cloud Storage (APK)"]
    end

    subgraph "Dispositivo Local"
        F["💾 SQLite / React Query Cache"]
        H["🔐 Secure Store (Tokens)"]
    end

    subgraph "Vercel"
        C
    end

    A -->|HTTPS| D
    C -->|HTTPS| D
    D --> E
    A --> F
    A --> H
    G -->|download APK| A
```

---

## Decisões Confirmadas

| Item | Decisão |
|------|---------|
| Backend | **Google Cloud Run** (já hospedado) |
| Build mobile | **APK Android** para testes; futuro: distribuir via **bucket de armazenamento** (sem Google Play) |
| iOS | Adiado para o futuro |
| Push Notifications | ✅ Sim, com **sistema de ranking/elo competitivo** |
| Mapas | **Google Maps real** + busca de pontos via **Overpass API (OpenStreetMap)** gratuita; fallback para seed próprio |
| Scanner QR/Código | ❌ **Fica no Totem**, não no app mobile |
| Simulador Vercel | Frontend atual (vanilla JS) como está; **refactor com framework no futuro** |
| Estilização mobile | **Fidelidade total** ao design do simulador web (cores, fontes, componentes) |
| Logo | **Vetorização SVG** + geração multi-tamanho sem perda de qualidade |

---

## Proposed Changes

A implementação está organizada em **6 fases** sequenciais:

---

### Fase 1: Logo Multi-Dimensão e Assets

#### Problema Atual
A logo `Logo.png` (77KB, ~600×400px) é um único arquivo PNG. Ao redimensionar para ícones menores (32px, 48px) ou maiores (512px), perde qualidade.

#### Solução

1. **Vetorizar a logo PNG → SVG** usando ferramenta de trace automático (potrace/Inkscape CLI)
2. A partir do SVG vetorial, **gerar automaticamente** todos os tamanhos necessários:

| Arquivo | Dimensão | Uso |
|---------|----------|-----|
| `logo.svg` | Vetorial (escalável) | Web, componentes mobile |
| `icon-16.png` | 16×16 | Favicon |
| `icon-32.png` | 32×32 | Favicon |
| `icon-48.png` | 48×48 | Android mdpi |
| `icon-72.png` | 72×72 | Android hdpi |
| `icon-96.png` | 96×96 | Android xhdpi |
| `icon-144.png` | 144×144 | Android xxhdpi |
| `icon-192.png` | 192×192 | PWA, Android xxxhdpi |
| `icon-512.png` | 512×512 | PWA splash, Play Store |
| `adaptive-icon.png` | 1024×1024 | Android Adaptive Icon |

3. **Script de geração** usando `sharp` (Node.js) para converter SVG → PNG em todos os tamanhos
4. Atualizar `manifest.json`, `app.json` (Expo) e HTML com os novos assets

---

### Fase 2: Projeto Mobile React Native (Expo)

#### [NEW] `mobile/` — Estrutura Completa

```
EcoDrop--/
├── backend/              # Existente (Google Cloud Run)
├── frontend/             # Existente (Simulador → Vercel)
├── mobile/               # ← NOVO
│   ├── app/                        # Expo Router (file-based routing)
│   │   ├── (auth)/                 # Rotas de autenticação
│   │   │   ├── _layout.tsx
│   │   │   ├── splash.tsx          # Splash screen animada
│   │   │   ├── login.tsx           # Login com email/senha
│   │   │   └── register.tsx        # Cadastro com máscara CPF
│   │   ├── (tabs)/                 # Bottom Tab Navigator
│   │   │   ├── _layout.tsx         # Config das 5 tabs
│   │   │   ├── index.tsx           # 🏠 Home/Dashboard
│   │   │   ├── map.tsx             # 🗺️ Mapa Google Maps real
│   │   │   ├── wallet.tsx          # 💰 Carteira
│   │   │   ├── partners.tsx        # 🏪 Parceiros
│   │   │   └── services.tsx        # 🎧 Atendimento
│   │   ├── profile/
│   │   │   └── index.tsx           # 👤 Perfil completo
│   │   ├── ranking/
│   │   │   └── index.tsx           # 🏆 Ranking/Leaderboard
│   │   ├── _layout.tsx             # Root layout
│   │   └── +not-found.tsx
│   ├── components/
│   │   ├── ui/                     # Botões, Cards, Badges, ProgressBar
│   │   │   ├── Button.tsx          # btn-primary, btn-sec, btn-ghost
│   │   │   ├── Card.tsx            # Cards estilo .mc, .pc, .parc-c
│   │   │   ├── VoucherCard.tsx     # Cartão gradiente de saldo
│   │   │   ├── Badge.tsx           # Status/prioridade badges
│   │   │   ├── LevelBar.tsx        # Barra de progresso nível/XP
│   │   │   ├── MissionCard.tsx     # Card de missão com progresso
│   │   │   └── RankingCard.tsx     # Card do ranking/elo
│   │   ├── forms/
│   │   │   ├── MaskedInput.tsx     # CPF, telefone, CEP
│   │   │   └── FormGroup.tsx       # Wrapper .fg com label
│   │   ├── sheets/                 # Bottom Sheets (@gorhom)
│   │   │   ├── EditProfileSheet.tsx
│   │   │   ├── ChangePasswordSheet.tsx
│   │   │   ├── AddressSheet.tsx    # + integração ViaCEP
│   │   │   ├── PhoneSheet.tsx
│   │   │   ├── TermsSheet.tsx
│   │   │   ├── BenefitsSheet.tsx
│   │   │   ├── SupportListSheet.tsx
│   │   │   ├── SupportFormSheet.tsx
│   │   │   ├── SupportChatSheet.tsx
│   │   │   ├── DeliveriesSheet.tsx
│   │   │   ├── NewDeliverySheet.tsx
│   │   │   ├── OperatorSheet.tsx
│   │   │   ├── ReviewSheet.tsx
│   │   │   ├── MissionDetailSheet.tsx
│   │   │   ├── PointDetailSheet.tsx
│   │   │   ├── ScheduleSheet.tsx
│   │   │   └── AppointmentsSheet.tsx
│   │   └── common/
│   │       ├── BottomNav.tsx       # Tab bar customizada (estilo web)
│   │       ├── Header.tsx
│   │       ├── OfflineBanner.tsx   # Banner "Sem conexão"
│   │       └── EcoDropLogo.tsx     # Logo SVG escalável
│   ├── services/                   # Camada de API
│   │   ├── api.ts                  # Axios + interceptor refresh JWT
│   │   ├── auth.ts
│   │   ├── users.ts
│   │   ├── vouchers.ts
│   │   ├── coleta.ts
│   │   ├── deliveries.ts
│   │   ├── missions.ts
│   │   ├── partners.ts
│   │   ├── support.ts
│   │   ├── ranking.ts             # ← NOVO: Leaderboard
│   │   └── notifications.ts       # ← NOVO: Push tokens
│   ├── stores/                     # Zustand
│   │   ├── authStore.ts
│   │   └── userStore.ts
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useRefreshToken.ts     # Interceptor de 401
│   │   └── useNetworkStatus.ts    # Online/offline
│   ├── constants/
│   │   ├── theme.ts               # Design tokens (cores, fontes)
│   │   ├── levels.ts              # Tabela de níveis/XP
│   │   └── ranks.ts               # ← NOVO: Tabela de elos
│   ├── utils/
│   │   ├── masks.ts               # CPF, tel, CEP
│   │   ├── format.ts              # Datas, moeda
│   │   └── validators.ts
│   ├── assets/
│   │   ├── logo.svg               # Logo vetorial
│   │   ├── adaptive-icon.png      # 1024×1024
│   │   ├── icon.png               # 512×512
│   │   ├── splash.png             # Splash screen
│   │   └── fonts/                 # Sora + Playfair Display
│   ├── app.json
│   ├── eas.json
│   ├── package.json
│   └── tsconfig.json
```

#### Design Tokens — Fidelidade Total ao Simulador

```typescript
// mobile/constants/theme.ts
export const Colors = {
  // Extraídos EXATAMENTE do :root do style.css
  g1: '#0a2e1f',       // Verde escuro floresta (fundo desktop, títulos)
  g2: '#145c3a',       // Verde médio (cabeçalhos)
  g3: '#1e8c58',       // Verde esmeralda (links, destaques)
  gv: '#27c97a',       // Verde vibrante (cor primária, botões, barras)
  gl: '#b7f0d4',       // Verde claro / menta (subtítulos)
  azul: '#1976a8',     // Azul oceano
  terra: '#a0522d',    // Terra / marrom
  bg: '#f7f4ef',       // Fundo do app (bege claro)
  branco: '#ffffff',   // Superfície de cards/modais
  cinza: '#6b7280',    // Textos secundários
  erro: '#e53e3e',     // Validações, débitos
  sombra: 'rgba(10, 46, 31, 0.13)', // Sombra com tom verde
} as const;

export const Fonts = {
  sora: {
    light: 'Sora_300Light',
    regular: 'Sora_400Regular',
    medium: 'Sora_500Medium',
    semiBold: 'Sora_600SemiBold',
    bold: 'Sora_700Bold',
    extraBold: 'Sora_800ExtraBold',
  },
  playfair: {
    bold: 'PlayfairDisplay_700Bold',
    black: 'PlayfairDisplay_900Black',
  },
} as const;

export const Spacing = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32,
} as const;

export const Radius = {
  sm: 10, md: 13, lg: 16, xl: 18, pill: 50, card: 18,
} as const;
```

#### Dependências Mobile

| Pacote | Propósito |
|--------|-----------|
| `expo` ~52 | Framework base |
| `expo-router` | Navegação file-based |
| `expo-secure-store` | Tokens JWT criptografados |
| `expo-image-picker` | Câmera/galeria (foto perfil) |
| `expo-location` | GPS para proximidade de pontos |
| `expo-notifications` | Push notifications |
| `expo-font` | Carregar Sora + Playfair Display |
| `expo-splash-screen` | Splash screen nativa |
| `expo-network` | Detecção online/offline |
| `react-native-maps` | Google Maps nativo |
| `@gorhom/bottom-sheet` | Bottom sheets nativos (17 modais) |
| `axios` | HTTP com interceptors |
| `zustand` | Estado global leve |
| `@tanstack/react-query` | Cache de dados + refetch + persistência |
| `react-native-mask-text` | Máscaras CPF, tel, CEP |
| `react-native-reanimated` | Animações fluidas |
| `react-native-svg` | Logo SVG escalável |
| `@react-native-async-storage/async-storage` | Cache persistente para React Query |

> [!NOTE]
> **Removido:** `expo-barcode-scanner` — o scanner é do **totem**, não do app mobile.

---

### Fase 3: Sistema de Ranking/Elo Competitivo

#### Conceito

Sistema de **ranking mensal** inspirado em jogos competitivos. Usuários sobem de elo conforme reciclam, com **leaderboard público** e prêmios futuros para o top 10/top 1 (definidos com parceiros/investidores).

#### Elos do EcoDrop (Progressão)

| Elo | Nome | XP Mensal Mínimo | Ícone | Cor |
|-----|------|-------------------|-------|-----|
| 1 | Semente | 0 | 🌱 | `#a3d977` |
| 2 | Broto | 50 | 🌿 | `#66bb6a` |
| 3 | Árvore | 150 | 🌳 | `#43a047` |
| 4 | Floresta | 400 | 🌲 | `#2e7d32` |
| 5 | Guardião da Amazônia | 800 | 🦜 | `#1b5e20` |
| 6 | Lenda Ecológica | 1500 | 🌍 | `#ffd700` |

#### Novas Tabelas no Backend

##### [NEW] Tabela `rankings`

```python
class Ranking(CreatedAtMixin, Base):
    __tablename__ = "rankings"
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    usuario_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)
    mes_referencia = Column(String(7), nullable=False)  # "2026-09"
    xp_mensal = Column(Integer, default=0)
    pontos_mensal = Column(Decimal(10, 2), default=0)
    entregas_mensal = Column(Integer, default=0)
    elo = Column(Integer, default=1)  # 1-6
    posicao = Column(Integer, nullable=True)  # Calculado
    
    __table_args__ = (UniqueConstraint('usuario_id', 'mes_referencia'),)
    
    usuario = relationship("User", backref="rankings")
```

##### [NEW] Tabela `push_tokens`

```python
class PushToken(CreatedAtMixin, Base):
    __tablename__ = "push_tokens"
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    usuario_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)
    expo_token = Column(String(255), unique=True, nullable=False)
    device_type = Column(String(20), default="android")  # android/ios
    ativo = Column(Boolean, default=True)
    
    usuario = relationship("User", backref="push_tokens")
```

##### [NEW] Tabela `notifications`

```python
class Notification(CreatedAtMixin, Base):
    __tablename__ = "notifications"
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    usuario_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)
    titulo = Column(String(150), nullable=False)
    mensagem = Column(String(500), nullable=False)
    tipo = Column(String(50))  # entrega_aprovada, missao_concluida, ranking_subiu, novo_elo
    lida = Column(Boolean, default=False)
    dados_extras = Column(JSON, nullable=True)  # Deep link info
    
    usuario = relationship("User", backref="notifications")
```

#### Novos Endpoints no Backend

##### [NEW] Router `/ranking`

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/ranking/leaderboard` | Top 50 do mês atual (posição, nome, elo, XP, entregas) |
| `GET` | `/ranking/me` | Posição e elo do usuário logado no mês |
| `GET` | `/ranking/historico` | Histórico mensal de elos do usuário |

##### [NEW] Router `/notifications`

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `POST` | `/notifications/push-token` | Registrar token Expo Push do dispositivo |
| `GET` | `/notifications` | Listar notificações do usuário |
| `PATCH` | `/notifications/{id}/lida` | Marcar como lida |
| `PATCH` | `/notifications/ler-todas` | Marcar todas como lidas |

#### Lógica de Atualização do Ranking

Quando uma entrega é **confirmada** (no fluxo existente de `revisar_entrega`):
1. Credita pontos + XP (já existe)
2. **NOVO:** Atualiza `rankings` do mês atual → incrementa `xp_mensal`, `pontos_mensal`, `entregas_mensal`
3. **NOVO:** Recalcula `elo` baseado na tabela de elos
4. **NOVO:** Se subiu de elo → cria `Notification` + envia push via Expo Push Service
5. **NOVO:** Se entrou no top 10 → notificação especial

#### Notificações Push — Gatilhos

| Evento | Título | Mensagem |
|--------|--------|----------|
| Entrega aprovada | "✅ Entrega confirmada!" | "Você ganhou X EcoPoints pela entrega ECO-..." |
| Missão concluída | "🎯 Missão completa!" | "Parabéns! Você completou '{título}' e ganhou X pts" |
| Subiu de elo | "🏆 Novo elo desbloqueado!" | "Você subiu para {nome_elo}! Continue reciclando!" |
| Entrou no top 10 | "🔥 Você está no Top 10!" | "Sua posição atual: #{posição} no ranking de {mês}" |
| Nova missão disponível | "🌿 Nova missão!" | "Uma nova missão está disponível: '{título}'" |

---

### Fase 4: Mapas Reais — Google Maps + Overpass API

#### Estratégia de Dados de Pontos de Coleta

Três camadas de dados, combinadas no mapa:

```mermaid
graph LR
    subgraph "Camada 1: Dados Próprios"
        A["Seed do EcoDrop<br/>(5 pontos em Manaus)"]
    end
    
    subgraph "Camada 2: OpenStreetMap"
        B["Overpass API<br/>(pontos públicos gratuitos)"]
    end
    
    subgraph "Camada 3: Google Maps"
        C["Places API Text Search<br/>(reciclagem, ecoponto)"]
    end
    
    A --> D["🗺️ Mapa Unificado"]
    B --> D
    C --> D
```

#### Camada 1 — Dados Próprios (Seed)
Os 5 pontos de coleta já cadastrados (`GET /coleta/pontos`) aparecem como **pins verdes destacados** no mapa, com funcionalidade completa (agendar, ver materiais, etc.).

#### Camada 2 — Overpass API (OpenStreetMap) — Gratuita
```
// Query Overpass API para pontos de reciclagem em Manaus
[out:json];
node["amenity"="recycling"](around:10000,-3.1190,-60.0217);
out body;
```
- **Custo:** Gratuito, sem API key
- Pontos aparecem como **pins cinzas informativos** (só visualização, sem agendamento)

#### Camada 3 — Google Maps Places API (Opcional)
- Busca por "ponto de coleta reciclagem" ou "ecoponto" via Text Search
- **Custo:** US\$32 por 1.000 requisições (pode ser caro em escala)
- Recomendação: usar apenas como **fallback** se Overpass retornar poucos resultados

#### Implementação no Mobile

```typescript
// mobile/app/(tabs)/map.tsx — Conceito
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';

// 1. GPS do usuário
const { coords } = await Location.getCurrentPositionAsync();

// 2. Pontos próprios do EcoDrop (API)
const pontosEcoDrop = await api.get('/coleta/pontos');

// 3. Pontos públicos do OpenStreetMap (Overpass)  
const pontosOSM = await fetchOverpassRecycling(coords.latitude, coords.longitude);

// 4. Renderizar no mapa com pins diferenciados
<MapView initialRegion={...}>
  {/* Pins verdes = EcoDrop (clicáveis, com agendamento) */}
  {pontosEcoDrop.map(p => <Marker pinColor="green" ... />)}
  
  {/* Pins cinzas = Públicos (só informativo) */}
  {pontosOSM.map(p => <Marker pinColor="gray" ... />)}
</MapView>
```

---

### Fase 5: Simulador Web na Vercel

#### [NEW] `vercel.json` (na raiz do projeto)

```json
{
  "outputDirectory": "frontend/public",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "no-cache" }
      ]
    }
  ]
}
```

#### [NEW] `frontend/public/env.js` — Configuração Estática para Vercel

Substituir a rota dinâmica `/env.js` do Express por um arquivo estático que aponte para a API no Cloud Run:

```javascript
window.CONFIG = {
  API_URL: "https://ecodrop-api-659491706929.southamerica-east1.run.app"
};
```

> [!NOTE]
> **Futuro refactor:** Esta versão será migrada para um framework (Next.js ou similar) para otimização, controle de rotas SSR, e melhor performance. Mas a versão atual vanilla JS funciona perfeitamente na Vercel como ponto de partida.

#### Checklist do Deploy Vercel
1. Conectar repositório GitHub na Vercel
2. Configurar Root Directory: `frontend/public` (ou usar `vercel.json` na raiz)
3. Sem build command (arquivos estáticos puros)
4. Configurar variável de ambiente `API_BASE` para o Cloud Run URL
5. Deploy automático a cada push na branch main

---

### Fase 6: Ajustes no Backend (Google Cloud Run)

#### [MODIFY] [main.py](file:///d:/Projetos/Ecodrop--/backend/app/main.py) — CORS + Novos Routers

```python
# Adicionar origens do app mobile e Vercel
ALLOWED_ORIGINS = [
    "https://ecodrop.vercel.app",       # Simulador Vercel
    "https://ecodrop-*.vercel.app",     # Preview deploys
    "exp://",                            # Expo Dev Client
    "http://localhost:8081",             # Expo local
]

# Registrar novos routers
app.include_router(ranking_router, prefix="/ranking", tags=["Ranking"])
app.include_router(notifications_router, prefix="/notifications", tags=["Notificações"])
```

#### [NEW] `backend/app/routers/ranking.py`
#### [NEW] `backend/app/routers/notifications.py`
#### [NEW] `backend/app/services/ranking_service.py`
#### [NEW] `backend/app/services/notification_service.py`
#### [NEW] `backend/app/models/ranking.py`
#### [NEW] `backend/app/models/push_token.py`
#### [NEW] `backend/app/models/notification.py`
#### [NEW] `backend/app/schemas/ranking.py`
#### [NEW] `backend/app/schemas/notification.py`

#### [MODIFY] [deliveries.py](file:///d:/Projetos/Ecodrop--/backend/app/routers/deliveries.py)

Ao confirmar entrega, **adicionar chamada** para `ranking_service.atualizar_ranking()` e `notification_service.enviar_push()`.

#### [NEW] Endpoint de versão do app

```python
@app.get("/app/version")
def app_version():
    return {
        "min_version": "1.0.0",
        "latest_version": "1.0.0",
        "force_update": False,
        "apk_url": "https://storage.googleapis.com/ecodrop-releases/ecodrop-latest.apk"
    }
```

---

## Resumo da Arquitetura Final

```mermaid
graph TB
    subgraph "Build"
        EAS["🔧 EAS Build<br/>(Expo)"]
    end

    subgraph "Distribuição"
        GCS["📦 Google Cloud Storage<br/>(APK download)"]
        VCL["🌐 Vercel<br/>(Simulador Web)"]
    end

    subgraph "Usuários"
        APK["📱 App Android"]
        SIM["🖥️ Simulador Browser"]
    end

    subgraph "Google Cloud"
        API["⚡ FastAPI<br/>(Cloud Run)"]
        PG["🐘 PostgreSQL"]
        PUSH["📨 Expo Push Service"]
    end

    subgraph "Dados Externos"
        OSM["🗺️ Overpass API<br/>(OpenStreetMap)"]
        VCEP["📮 ViaCEP"]
    end

    subgraph "Device"
        RQ["💾 React Query Cache<br/>(AsyncStorage)"]
        SS["🔐 Secure Store"]
    end

    EAS -->|gera .apk| GCS
    GCS -->|download| APK
    VCL -->|hospeda| SIM

    APK -->|HTTPS| API
    SIM -->|HTTPS| API
    API --> PG
    API -->|push| PUSH
    PUSH -->|notifica| APK

    APK --> RQ
    APK --> SS
    APK -->|pontos públicos| OSM
    APK -->|endereço| VCEP
```

---

## Verification Plan

### Automated Tests
```bash
# Backend existente
cd backend && pytest tests/

# Novos testes backend (ranking, notifications)
cd backend && pytest tests/test_ranking.py tests/test_notifications.py

# Mobile type check
cd mobile && npx tsc --noEmit

# Mobile unit tests
cd mobile && npx jest
```

### Manual Verification
1. **APK:** Build com `eas build --platform android --profile preview`, instalar no celular
2. **Todas as 9 telas:** Verificar fidelidade visual com o simulador web
3. **17 Bottom Sheets:** Testar abertura, interação e fechamento
4. **Auth flow:** Login → expiração 30min → refresh automático → logout
5. **Mapa real:** Google Maps com GPS + pins dos pontos de coleta + Overpass API
6. **Push:** Confirmar entrega no painel operador → notificação chega no celular
7. **Ranking:** Fazer entregas → verificar subida de elo e posição no leaderboard
8. **Offline:** Modo avião → dados em cache visíveis → banner "Sem conexão"
9. **Simulador Vercel:** Acessar URL → todas as funcionalidades funcionando
10. **Logo:** Verificar nitidez em todos os tamanhos gerados

### Ordem de Execução

| Ordem | Fase | Estimativa | Descrição |
|-------|------|------------|-----------|
| 1️⃣ | Fase 1 | ~1 dia | Logo SVG + multi-tamanho |
| 2️⃣ | Fase 5 | ~1 dia | Deploy do simulador na Vercel |
| 3️⃣ | Fase 2 | ~2 semanas | Projeto mobile completo (9 telas + 17 sheets) |
| 4️⃣ | Fase 6 | ~3 dias | Ajustes backend (novos endpoints) |
| 5️⃣ | Fase 3 | ~4 dias | Sistema de ranking/elo + push notifications |
| 6️⃣ | Fase 4 | ~2 dias | Integração Google Maps + Overpass API |

**Total estimado:** ~3-4 semanas
