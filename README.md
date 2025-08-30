<div align="center">
  <img src="public/logo-pjc-mt.png" alt="Polícia Judiciária Civil de Mato Grosso" width="200" height="auto">
  
  # Sistema de Pessoas Desaparecidas
  **Polícia Judiciária Civil de Mato Grosso**
  
  *OMNIS POTESTAS A LEGE*
  
  ![React](https://img.shields.io/badge/React-18.0-blue?style=for-the-badge&logo=react)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
  ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38B2AC?style=for-the-badge&logo=tailwind-css)
  ![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker)
  
  [![GitHub repo](https://img.shields.io/badge/GitHub-Repository-181717?style=flat-square&logo=github)](https://github.com/jvitor211/pessoas-desaparecidas-sistema-pleno)
  [![LinkedIn](https://img.shields.io/badge/LinkedIn-João%20Rondon-0077B5?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/joão-rondon-3453001b1/)
</div>

---

Sistema de busca e envio de informações sobre pessoas desaparecidas desenvolvido para a Polícia Judiciária Civil de Mato Grosso.

## 👨‍💻 Desenvolvedor

**João Rondon** - Desenvolvedor Full Stack  
📧 jvbarbosa211@gmail.com  
📱 (65) 992681781  


## 📋 Sobre o Projeto

Esta aplicação Single Page Application (SPA) permite aos cidadãos:

- **Consultar registros** de pessoas desaparecidas ou já localizadas
- **Enviar informações adicionais** (observações, localização, fotos) sobre pessoas desaparecidas
- **Buscar e filtrar** registros por diversos critérios
- **Visualizar detalhes completos** de cada caso

## 🚀 Tecnologias Utilizadas

- **React 18** com TypeScript
- **Tailwind CSS** para estilização
- **React Router** com lazy loading para otimização
- **React Hook Form** + Zod para formulários
- **Tanstack Query** para gerenciamento de estado
- **Lucide React** para ícones
- **Date-fns** para manipulação de datas
- **Docker** para containerização

## 📦 Instalação e Execução

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Docker (opcional, para containerização)

### 🔧 Execução Local

1. **Clone o repositório**
```bash
git clone <URL_DO_REPOSITORIO>
cd sistema-pessoas-desaparecidas
```

2. **Configure as variáveis de ambiente**
```bash
# Crie o arquivo .env baseado no template
touch .env

# Adicione as configurações necessárias:
echo "VITE_API_BASE_URL=https://your-api-domain.com/v1" >> .env
echo "VITE_API_TIMEOUT=10000" >> .env
echo "VITE_API_RETRY_ATTEMPTS=3" >> .env
echo "VITE_API_RETRY_DELAY=1000" >> .env
```

3. **Instale as dependências**
```bash
npm install --legacy-peer-deps
```

4. **Execute em modo de desenvolvimento**
```bash
npm run dev
```

5. **Acesse a aplicação**
```
➜ Local:   http://localhost:8080/
➜ Network: Use o IP da rede para acesso remoto
```

### 🐳 Execução com Docker

1. **Build da imagem Docker**
```bash
docker build -t pessoas-desaparecidas .
```

2. **Execute o container**
```bash
docker run -p 3000:80 pessoas-desaparecidas
```

3. **Ou use Docker Compose**
```bash
docker-compose up -d
```

4. **Acesse a aplicação**
```
http://localhost:3000
```

## 🛠️ Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Gera o build de produção
- `npm run build:dev` - Gera o build em modo de desenvolvimento
- `npm run preview` - Visualiza o build de produção
- `npm run lint` - Executa o linter

## 📂 Estrutura do Projeto

```
src/
├── components/           # Componentes reutilizáveis
│   ├── ui/              # Componentes de UI (shadcn)
│   ├── PersonCard.tsx   # Card de pessoa
│   ├── SearchFilters.tsx # Filtros de busca avançada
│   ├── StatusBadge.tsx  # Badge de status
│   ├── PaginationControls.tsx # Controles de paginação
│   ├── ApiErrorFallback.tsx   # Fallback para erros da API
│   └── ...
├── hooks/               # Hooks customizados
│   ├── useApi.ts       # Hook principal para requisições API
│   └── use-toast.ts    # Hook para notificações toast
├── pages/              # Páginas da aplicação
│   ├── Index.tsx       # Página inicial com estatísticas e lista
│   ├── PersonDetail.tsx # Detalhes completos da pessoa
│   ├── SubmitInfo.tsx  # Envio de informações e fotos
│   └── NotFound.tsx    # Página 404
├── types/              # Definições de tipos TypeScript
│   └── person.ts       # Tipos para Person, ApiResponse, etc.
├── lib/                # Utilitários e normalização
│   ├── utils.ts        # Funções utilitárias gerais
│   └── apiUtils.ts     # Normalização e mapeamento da API
├── config/             # Configurações
│   └── api.ts          # Configuração da API e retry logic
└── App.tsx             # Configuração de rotas e providers
```

## 🔌 Integração com API

A aplicação foi desenvolvida para consumir APIs REST de sistemas governamentais de pessoas desaparecidas, seguindo padrões modernos de integração.

### 🔧 Configuração da API

A aplicação utiliza **variáveis de ambiente** para configuração segura:

| Variável | Descrição | Padrão | Exemplo |
|----------|-----------|--------|---------|
| `VITE_API_BASE_URL` | URL base da API | `/api/v1` | `https://api.exemplo.com/v1` |
| `VITE_API_TIMEOUT` | Timeout das requisições (ms) | `10000` | `15000` |
| `VITE_API_RETRY_ATTEMPTS` | Tentativas de retry | `3` | `5` |
| `VITE_API_RETRY_DELAY` | Delay entre tentativas (ms) | `1000` | `2000` |

```bash
# .env (criar na raiz do projeto)
VITE_API_BASE_URL=https://your-api-domain.com/v1
VITE_API_TIMEOUT=10000
VITE_API_RETRY_ATTEMPTS=3
VITE_API_RETRY_DELAY=1000
```

### 🎯 Arquitetura de Endpoints:

#### Busca e Listagem
- `GET /pessoas/filtro` - Lista pessoas com filtros avançados e paginação
  - Suporte a filtros: nome, status, sexo, faixa etária
  - Parâmetros: `pagina`, `porPagina`, `direcao`, `nome`, `status`, `sexo`, `faixaIdadeInicial`, `faixaIdadeFinal`
- `GET /pessoas/{id}` - Detalhes completos de uma pessoa específica
- `GET /pessoas/dinamico` - Pessoas em destaque (com fotos, aleatório)

#### Estatísticas e Informações
- `GET /pessoas/estatistico` - Estatísticas de pessoas desaparecidas/localizadas
- `POST /informacoes` - Envio de novas informações com suporte a upload de fotos

### 📊 Parâmetros de Filtro Implementados:

- **Nome:** Busca textual por nome da pessoa
- **Status:** Estados categorizados (Desaparecido/Localizado)
- **Sexo:** Filtro por gênero
- **Faixa Etária:** Filtros de idade inicial e final
- **Ordenação:** Controle de direção (ASC/DESC)
- **Paginação:** Controle de página e itens por página

## ✨ Funcionalidades

### 🏠 Tela Inicial
- **📊 Dashboard de Estatísticas:** Cards com métricas em tempo real
  - Contadores dinâmicos de pessoas desaparecidas
  - Contadores de pessoas localizadas
  - Indicadores visuais com cores semânticas
- **🔍 Sistema de Busca Avançada:** Filtros inteligentes
  - Busca textual por nome com debounce
  - Filtros categorizados por status
  - Filtro por gênero com seleção múltipla
  - **Filtro de faixa etária** com validação de intervalo
- **📋 Listagem de Resultados:**
  - Cards responsivos com layout grid
  - Badges de status com cores semânticas
  - Paginação server-side otimizada
  - Estados de loading e empty state
- **📱 Design System Responsivo:** Mobile-first approach

### 👤 Detalhes da Pessoa
- **Layout otimizado:** Header compacto com informações essenciais
- **Seções condicionais:** Renderização baseada em disponibilidade de dados
- **Características físicas:** Exibição organizada de atributos
- **Timeline de eventos:** Histórico cronológico do caso
- **CTA inteligente:** Botão contextual para ações do usuário

### 📝 Formulário de Informações
- **Validação robusta:** Schema validation com Zod
- **Upload de arquivos:** Drag & drop com preview
- **Máscaras inteligentes:** Formatação automática de campos
- **Estados de carregamento:** Feedback visual durante submissão
- **Tratamento de erros:** Mensagens contextuais e retry automático

## 🎨 Design System

Arquitetura de design escalável e consistente:

- **Tokens semânticos:** Sistema de cores, tipografia e espaçamentos
- **Componentes atômicos:** Biblioteca shadcn/ui customizada
- **Estados visuais:** Feedback consistente para loading, erro e sucesso
- **Acessibilidade:** WCAG 2.1 AA compliance
- **Tema adaptativo:** Suporte a light/dark mode

## 🔒 Tratamento de Erros e Resiliência

### 🛡️ Error Boundaries
- **Componentes de fallback** para erros críticos não capturados
- **Error boundary** customizado com retry functionality
- **Logging estruturado** para debugging em produção

### 🔄 Retry Logic
- **Exponential backoff** para falhas de rede
- **Circuit breaker pattern** para APIs indisponíveis  
- **Timeout configurável** por endpoint

### 🎯 UX de Erros
- **Toast notifications** contextuais e actionable
- **Estados intermediários** com skeleton loading
- **Fallback states** informativos e recovery actions

## 🔄 Arquitetura de Integração

Implementação profissional de consumo de APIs REST:

### 🎯 Data Layer
- **Abstração completa** de fontes de dados
- **Normalização automática** de estruturas de API para domínio
- **Type-safe mapping** com validação de schemas
- **Cache strategy** inteligente com invalidação

### 🛡️ Resilience Engineering  
- **Retry policies** configuráveis por endpoint
- **Circuit breaker** para prevenção de cascading failures
- **Timeout management** com escalabilidade
- **Graceful degradation** em cenários de falha

### 🔧 Developer Experience
- **Environment-based configuration** com validação
- **Type safety** completa (zero `any` types)
- **Error handling patterns** consistentes
- **Debugging tools** integrados para desenvolvimento

### 📊 Advanced Features
- **Real-time statistics** com server-sent events
- **Dynamic content loading** com lazy evaluation
- **Advanced filtering** com query composition
- **File upload** com progress tracking e validação

## 🧪 Qualidade e Testes

### 🔍 Validação de Integração
```bash
# Configuração de ambiente para testes
VITE_API_BASE_URL=https://your-api-domain.com/v1

# Validação de endpoints
curl -X GET "${VITE_API_BASE_URL}/pessoas/filtro?pagina=0&porPagina=10" \
  -H "Accept: application/json"

# Verificação de health check
curl -X GET "${VITE_API_BASE_URL}/health" \
  -H "Accept: application/json"
```

### ⚡ Performance Optimizations
- **Bundle splitting** automático por rota
- **Tree shaking** para redução do bundle size
- **Lazy loading** de componentes não críticos
- **Image optimization** com lazy loading

### 🔧 Code Quality
- **ESLint** configurado com regras strict
- **TypeScript strict mode** ativado
- **Prettier** para formatação consistente
- **Husky** para pre-commit hooks

## 📱 Responsividade

- **Mobile First** approach
- Breakpoints otimizados
- Cards adaptáveis
- Navigation responsiva
- Formulários mobile-friendly

## 🔄 Otimizações

- **Lazy Loading** de rotas
- **Code Splitting** automático
- **Caching** de requisições
- **Compressão** de assets
- **SEO otimizado**

## 📈 Performance

- Lighthouse Score otimizado
- Carregamento progressivo
- Imagens otimizadas
- Bundle size minimizado

## 🧪 Testes

Para executar testes (quando disponíveis):

```bash
npm run test
```

## 🚀 Deploy

### Vercel (Recomendado)
1. Conecte o repositório no Vercel
2. As configurações são detectadas automaticamente
3. Deploy automático a cada push

### Docker Production
```bash
docker build -t pessoas-desaparecidas .
docker run -p 80:80 pessoas-desaparecidas
```

## 📄 Licença

Este projeto foi desenvolvido como demonstração técnica de competências em desenvolvimento frontend.

## 🏗️ Arquitetura da Aplicação

### 🔄 Data Flow Architecture
```
┌─────────────┐    ┌──────────────┐    ┌─────────────┐
│   Frontend  │ ←→ │  API Layer   │ ←→ │  Backend    │
│             │    │              │    │             │
│ React/TS    │    │ Custom Hook  │    │ REST API    │
│ TailwindCSS │    │ Retry Logic  │    │ Database    │
│ Zod/RHF     │    │ Error Handle │    │ Files       │
└─────────────┘    └──────────────┘    └─────────────┘
```

### 🎯 State Management Strategy
- **Server State:** Tanstack Query para cache e sincronização
- **Client State:** React hooks para estado local  
- **Form State:** React Hook Form com validação Zod
- **URL State:** React Router para navegação

## 🚀 Features Técnicas Destacadas

### 🎯 Core Implementation
- ✅ **SPA Enterprise-grade** - Roteamento com lazy loading
- ✅ **Advanced Search System** - Filtros compostos com debounce  
- ✅ **Real-time Dashboard** - Métricas dinâmicas com cache
- ✅ **File Upload System** - Drag & drop com validação
- ✅ **Responsive Architecture** - Mobile-first design system

### 🛠️ Engineering Excellence
- ✅ **Type Safety** - TypeScript strict mode, zero any types
- ✅ **Error Resilience** - Retry policies e circuit breakers
- ✅ **Performance Optimization** - Code splitting e tree shaking
- ✅ **Environment Management** - Configuração segura via env vars
- ✅ **Developer Experience** - Hot reload, debugging tools

---

## 📞 Contato do Desenvolvedor

**João Rondon** - Desenvolvedor Pleno  
📧 **jvbarbosa211@gmail.com**  
📱 **(65) 992681781**  
💼 **[LinkedIn](https://www.linkedin.com/in/joão-rondon-3453001b1/)**  

### 💼 Sobre este Projeto
Aplicação desenvolvida como projeto técnico demonstrando expertise em:
- **React/TypeScript** com arquitetura escalável
- **Integração de APIs REST** com padrões enterprise
- **Design System** responsivo e acessível
- **Performance** e otimizações avançadas

---

**Desenvolvido com excelência técnica para impacto social positivo** 🚀
