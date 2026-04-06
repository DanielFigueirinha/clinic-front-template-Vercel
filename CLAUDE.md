# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Contexto

`clinic-front-template` é a galeria de templates de site para clínicas do MedGuide. Está no subdomínio `template.medguide.com.br` (uso interno da equipe MedGuide).

Cada template em `template-XX/` é um site estático completo que renderiza dados de uma clínica via API pública.

## Stack

- Vanilla HTML + CSS + JS (sem frameworks, sem bundler, sem npm)
- Deploy via AWS Amplify (build apenas injeta `API_URL` no `env.js`)
- Sem etapa de compilação — o que está no repositório é o que é servido

## Desenvolvimento local

Abrir diretamente no navegador ou usar qualquer servidor HTTP estático:

```bash
python3 -m http.server 8080
# ou
npx serve .
```

Para testar um template com dados reais, passar o slug via query string:

```
http://localhost:8080/template-01/?clinic=<slug-da-clinica>
```

Sem query string, o template carrega dados mockados hardcoded em `site.js`.

## Estrutura

```
/
├── index.html              # Galeria de templates (cards com links demo/vazio)
├── assets/
│   └── js/
│       ├── config/
│       │   ├── env.js      # window.ENV.API_URL — injetado pelo Amplify
│       │   └── api.config.js
│       └── services/
│           └── http.service.js
└── template-01/
    ├── index.html          # HTML semântico do template
    └── assets/
        ├── js/site.js      # Toda a lógica: fetch → render → interações
        └── css/site.css    # Design system + componentes completos
```

## Como funciona um template

1. `site.js` extrai o slug da query string (`?clinic=slug`) ou subdomínio
2. Faz `GET /api/public/clinics/:slug/site` → `{ config, doctors }`
3. Aplica dinamicamente: SEO, Google Fonts, cores CSS, integrações (GA4, Meta Pixel, etc.)
4. Popula elementos via atributo `data-site="campo"` no HTML
5. Renderiza especialidades, médicos e galeria
6. Ativa interações: menu mobile, smooth scroll, lightbox, animações de scroll, formulário

**Seleção de elementos:** use `data-site="campo"` no HTML para indicar que `site.js` vai preencher aquele elemento dinamicamente.

**Temas:** cores e fontes são definidas via CSS custom properties (`--color-primary`, `--font-title`, etc.) que o JS sobrescreve no `:root`.

**Animações de scroll:** `data-animate="left|right"` + `data-delay="1-5"` em qualquer elemento ativa fade-in com IntersectionObserver.

## Adicionando um novo template

1. Criar `template-XX/` copiando `template-01/` como base
2. Customizar HTML, CSS e JS conforme o novo design
3. Adicionar card na `index.html` raiz:
   ```html
   <div class="card">
     <span class="badge">template-XX</span>
     <h2>Nome do Template</h2>
     <p>Descrição</p>
     <div class="card-links">
       <a
         href="/template-XX/?clinic=clinica-dr-carlos-presidente-prudente"
         class="btn btn-primary"
         >Ver demo</a
       >
       <a href="/template-XX/" class="btn btn-outline">Abrir vazio</a>
     </div>
   </div>
   ```

## API pública

```
GET /api/public/clinics/:slug/site
POST /api/public/clinics/:slug/agendamento
```

Os shared services em `assets/js/` (HttpService, api.config.js) existem para uso nos templates. `template-01/assets/js/site.js` atualmente faz fetch direto com a Fetch API — novos templates devem usar HttpService.

## Dados mockados

`template-01/assets/js/site.js` contém `MOCK_CLINICS` com uma clínica de demonstração (`clinica-dr-carlos-presidente-prudente`). Esse mock é usado quando não há slug na URL.

## Deploy

O `amplify.yml` injeta `window.ENV.API_URL` em `assets/js/config/env.js` durante o build. Não há mais nenhuma etapa de build — todos os arquivos são servidos como estão.

## Instruções para planejamento

- Faça o plano extremamente conciso
- Sacrifique gramática pela concisão
- No final do plano, liste questões não resolvidas para eu responder
- Se o plano envolver múltiplas etapas, liste as etapas em formato de bullet points
