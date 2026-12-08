# 🎨 Arte na Rede

> **Sua arte merece ser vista.** Guia interativo e gratuito de divulgação digital para artistas, bandas, grupos e artesãos que não têm intimidade com tecnologia.

Projeto da disciplina **Projeto de Extensão I — Bacharelado em Engenharia de Software**
· Programa de Ação e Difusão Cultural · ODS 8.3, 9.c e 11.4.

- 100% front-end, **sem cadastro, sem login e sem servidor**
- Pensado **primeiro para o celular**, com linguagem do dia a dia
- Progresso e textos salvos apenas no aparelho (`localStorage`)

## ▶️ Como rodar

Requisito: [Node.js](https://nodejs.org) 22 ou mais recente.

```bash
npm install      # instala as dependências
npm run dev      # abre em http://localhost:5173
npm run build    # confere os tipos (TypeScript) e gera a produção em /dist
npm run typecheck # só confere os tipos
npm run lint     # procura problemas no código (oxlint)
npm run preview  # testa a versão de produção localmente
```

## 🚀 Como publicar (grátis)

O site usa URLs limpas (ex.: `/trilha`, `/ferramentas/bio`). Como é uma aplicação de página única, a hospedagem precisa devolver o `index.html` para qualquer endereço. **O projeto já vem configurado para a Netlify:**

| Plataforma | Como fazer |
|---|---|
| **Netlify** | "Add new site" › importe o repositório. Build: `npm run build`. Publish: `dist`. (Ou arraste a pasta `dist` em app.netlify.com/drop.) As rotas são resolvidas pelo `public/_redirects`. |

## 🗺️ Telas

| Rota | Tela | Para quê |
|---|---|---|
| `/` | Início | Boas-vindas, escolha do tipo de arte e "continuar de onde parou" |
| `/trilha` | Trilha da divulgação | Mapa visual com os 6 passos e o progresso |
| `/trilha/:id` | Passo | Explicação guiada: por quê, como fazer, exemplo real, dica, erros comuns |
| `/ferramentas` | Ferramentas | Lista das ferramentas práticas |
| `/ferramentas/bio` | Criador de bio | Gera 3 opções de bio com prévia no "celular" |
| `/ferramentas/convite` | Convite de evento | Mensagem de WhatsApp + legenda do Instagram com hashtags |
| `/ferramentas/plano` | Plano da semana | Calendário de postagens com legendas sugeridas |
| `/sobre` | Sobre / ODS | Propósito, ODS, privacidade e opção de apagar os dados |

## 📋 Especificação (resumo)

**Problema:** artistas independentes, bandas, grupos de teatro e artesãos têm dificuldade para divulgar o próprio trabalho na internet. Faltam orientações simples, gratuitas e sem jargão.

**Público:** pessoas com pouca familiaridade com tecnologia, que usam principalmente o celular.

**Requisitos funcionais**
- Escolher o tipo de arte (música, artesanato, artes cênicas, artes visuais) para personalizar os exemplos.
- Trilha com 6 passos: por que importa, como fazer, exemplo real, dica e erros comuns. Cada passo pode ser marcado como feito, com celebração e "continuar de onde parou".
- Ferramentas que geram textos prontos para copiar: bio (3 versões, limite de 150 caracteres), convite de evento (WhatsApp e Instagram) e plano semanal de postagens.
- Progresso e formulários salvos no aparelho, com opção de apagar na página Sobre.

**Requisitos não funcionais:** linguagem simples e botões grandes (≥ 44px) · mobile first · acessibilidade WCAG 2.1 AA (teclado, foco visível, "Letra maior", menos animações) · sem cadastro e sem coleta de dados · custo zero (site estático) · telas carregadas sob demanda · texto digitado escapado antes de virar HTML (prevenção de XSS).

**Roteiro de testes (manual)**

| Cenário | Resultado esperado |
|---|---|
| Abrir no celular (360px) e no computador | Layout se adapta, sem rolagem lateral |
| Marcar um passo como feito e reabrir o navegador | Progresso, tipo de arte e formulários continuam salvos |
| Digitar `<script>` no nome do evento | O texto aparece literalmente, sem ser executado |
| Tocar em "Copiar" / "Enviar pelo WhatsApp" | Texto copiado / WhatsApp abre com a mensagem pronta |
| Acessar `/trilha/inexistente` e `/qualquer` | Volta para a trilha / mostra a página "saiu de cena" |
| Navegar só com o teclado e ativar "Letra maior" | Todos os controles alcançáveis; texto aumenta e a preferência fica salva |
| "Apagar meus dados" na página Sobre | Progresso e formulários são zerados |

## 📁 Estrutura

Projeto **React 19 + TypeScript + React Router + Vite + Tailwind CSS**, no padrão do template oficial `npm create vite -- --template react-ts`.

```
src/
├── main.tsx                # ponto de entrada (StrictMode + estilos)
├── App.tsx                 # provedor de estado + roteador
├── routes/index.tsx        # todas as rotas, títulos das abas e carregamento sob demanda
├── types/index.ts          # tipos do domínio (Profile, Step, PostIdea, Ods…)
├── index.css               # Tailwind CSS: tokens de design (cores, raios, animações) e regras de base
├── context/                # estado compartilhado (React Context)
│   ├── AppContext.ts       #   o contexto e o tipo AppState
│   └── AppProvider.tsx     #   tipo de arte, passos concluídos e letra maior
├── hooks/                  # hooks customizados
│   ├── useAppContext.ts    #   lê o contexto (com erro claro se faltar o provider)
│   ├── useLocalStorage.ts  #   useState que se salva sozinho no navegador
│   ├── useSavedForm.ts     #   formulário salvo + field('name') para ligar nos inputs
│   ├── useProfile.ts       #   tipo de arte escolhido
│   ├── useProgress.ts      #   passos concluídos
│   ├── useCopy.ts          #   copiar para a área de transferência
│   └── useAccessibility.ts #   preferência de "letra maior"
├── data/                   # TODO o conteúdo (textos do guia, perfis, ODS, menus)
│   ├── steps.ts            #   os 6 passos da trilha
│   ├── profiles.ts         #   tipos de arte e vocabulário de cada um
│   ├── postIdeas.ts        #   banco de ideias do plano da semana
│   ├── ods.ts              #   ODS atendidos
│   └── navigation.ts       #   itens do menu e lista de ferramentas
├── utils/text.ts           # funções puras (datas, hashtags, formatação WhatsApp, cx)
├── utils/styles.ts         # combinações de classes Tailwind reaproveitadas (botão, cartão, campo…)
├── components/
│   ├── layout/             #   Layout, AppHeader, AppBottomNav, AppFooter, Loading
│   ├── ui/                 #   CopyButton, FormField, ProgressBar, PhoneFrame, PageHeader, HighlightBox
│   ├── guide/              #   GuideBubble, HowToList, RealExample, TrailStop, Celebration
│   ├── tools/              #   ProfilePreview, WhatsAppPreview
│   └── ProfileSelector.tsx
└── pages/                  # uma página por rota
    ├── HomePage.tsx, TrailPage.tsx, StepPage.tsx, ToolsPage.tsx, AboutPage.tsx, NotFoundPage.tsx
    └── tools/              #   BioPage, InvitePage, PlanPage
```

- **Estilos:** [Tailwind CSS](https://tailwindcss.com) v4, com classes utilitárias direto nos componentes. As cores e medidas do projeto ficam em `@theme` no `src/index.css` (ex.: `bg-primaria`, `text-texto-suave`, `rounded-grande`), e as combinações repetidas (botões, cartões, campos) ficam em `src/utils/styles.ts`.
- **Tipos:** TypeScript em modo `strict` (`tsconfig.app.json` para o app, `tsconfig.node.json` para o `vite.config.ts`). O build falha se houver erro de tipo.
- **Lint:** `npm run lint` (oxlint, configurado em `.oxlintrc.json`, como no template do Vite).

**Para editar o conteúdo, não é preciso mexer em componentes:** basta alterar os arquivos de `src/data/`. Um passo novo em `steps.ts` aparece sozinho na trilha, e o TypeScript avisa se faltar algum campo (por exemplo, o exemplo de um dos tipos de arte).

## 📄 Licença

[MIT](LICENSE): uso, adaptação e redistribuição livres, mantendo o crédito ao autor.
