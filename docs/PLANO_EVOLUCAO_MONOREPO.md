# 1. Requirements (Requisitos)

## 1.1 Persistência e Cache Local (Browser-like)
Para que o app carregue instantaneamente, não podemos esperar a API.

- **Dados de Sessão:** Armazenar JWT e perfil do usuário de forma segura.
- **Cache de Recursos:** Guardar localmente a lista de pontos de coleta, histórico de transações e missões.
- **Asset Caching:** Imagens de parceiros e ícones de materiais devem ser cacheados em disco após o primeiro download.

## 1.2 Sincronização Inteligente (Sync)
- **Estratégia SWR (Stale-While-Revalidate):** O app exibe os dados locais imediatamente (stale), busca os dados novos em background (revalidate) e atualiza a tela silenciosamente.
- **Background Fetch:** Sincronização automática em intervalos (ex: a cada 1 hora) ou via Silent Push Notifications quando o saldo do usuário mudar no servidor.
- **Otimização de Bateria:** A sincronização não deve ocorrer se a bateria estiver abaixo de 15% ou se o dispositivo estiver em modo de economia extrema.

## 1.3 Integração de Backend
- Uso dos endpoints FastAPI já documentados (`/totem`, `/auth`, `/vouchers`).
- **Retry Pattern:** Em caso de falha de rede, o app deve tentar reenviar requisições críticas (como agendamentos) automaticamente quando a conexão retornar.

# 2. Design (Ferramentas e Impacto)

| Ferramenta | Por que escolher? | Prós | Contras | Impacto em Performance |
| :--- | :--- | :--- | :--- | :--- |
| **React Native (Expo)** | Padrão de mercado, atualizações constantes. | Desenvolvimento rápido, hot-reload, vasta biblioteca. | Overhead do bundle JS. | **Alto:** UI fluida com 60fps. |
| **TanStack Query** | O "Cérebro" do Sync. Gerencia cache e sincronização. | Cache automático, refetch em background, lida com estados offline. | Curva de aprendizado inicial. | **Extremo:** Elimina loaders inúteis. |
| **react-native-mmkv** | Armazenamento local ultra-rápido (escrito em C++). | 30x mais rápido que o AsyncStorage comum. | Requer configuração de JSI. | **Alto:** Leitura de dados instantânea. |
| **Axios + Interceptors** | Cliente HTTP robusto. | Facilidade para injetar tokens JWT e tratar erros 401 globalmente. | Um pouco mais pesado que Fetch. | **Médio:** Facilita manutenção. |
| **Zustand** | Gerenciamento de estado global. | Extremamente leve e simples. | Menos robusto que Redux. | **Alto:** Menor consumo de RAM. |

# 3. Tasks (Plano de Execução)

### Fase 1: Setup e Arquitetura Mobile
- Criar estrutura de diretórios React Native: Organizar por `src/features`, `src/api`, `src/hooks`, `src/components` e `src/store`.
- Configurar `react-native-mmkv`: Implementar o storage engine para persistência de dados simples.
- Configurar `TanStack Query`: Definir as políticas de cache (ex: dados de pontos de coleta expiram em 5 min).

### Fase 2: Camada de Dados e Rede
- **Migrar lógica do api.js**: Adaptar a lógica para um cliente Axios com suporte a cancelamento de requisições.
- **Criar Hooks de Sincronização**:
    - `useSyncWallet()`: Hook que busca saldo e salva no cache local.
    - `useSyncPoints()`: Hook que busca pontos próximos baseados na geolocalização.
- **Implementar Interceptor de Segurança**: Função global que detecta token expirado e tenta o refresh silencioso.

### Fase 3: UI Responsiva e Offline
- Criar Componentes "**Skeleton**": Exibir placeholders enquanto o cache "Stale" é atualizado.
- **Implementar Modo Offline**: Criar um StatusBar discreto que avisa quando o app está usando dados puramente locais.
- Desenvolver Telas Mobile (Full HD/4K): Adaptar o design mobile-first para componentes nativos Flexbox.

### Fase 4: Sincronização Automática em Background
- **Implementar Expo TaskManager**: Criar uma tarefa secundária para atualizar o saldo e missões em background.
- **Implementar NetInfo**: Listener para detectar mudanças de rede e disparar re-sincronização imediata.

### Fase 5: Testes e Qualidade
- Criar Suite de Testes (**Jest**): Testar funções de cálculo de pontos e transformações de dados da API.
- **Testes de Integração**: Validar se o dado salvo no MMKV é idêntico ao retornado pela API.