# clinic-front-template
**Subdomínio:** template.medguide.com.br
**Deploy:** AWS Amplify
**Acesso:** Interno — equipe MedGuide

## Estrutura
- `index.html` — galeria interna de templates
- `template-01/` — Clínica Moderna (atual)
- `template-02/` — Saúde & Bem-estar (a criar)
- `template-03/` — Especialista Premium (a criar)

## Como adicionar novo template
1. Criar pasta template-XX/
2. Copiar estrutura do template-01/ como base
3. Adaptar index.html, assets/css/site.css e assets/js/site.js
4. Adicionar card na index.html raiz

## Acesso ao backend
- Tipo: público — sem autenticação
- Endpoint principal: GET /api/public/clinics/:slug/site
- Apenas API_URL necessário (sem API_KEY)

## Variáveis de ambiente (Amplify)
| Variável | Descrição |
|---|---|
| API_URL | URL base do backend NestJS |

## Como conectar ao backend
Em template-01/assets/js/site.js, substituir _fetchClinicData():
```js
async function _fetchClinicData(slug) {
    const res = await fetch(
        window.ENV.API_URL + '/api/public/clinics/' + slug + '/site'
    );
    if (!res.ok) return null;
    return res.json();
}
```

## Como testar
template.medguide.com.br/template-01/?clinic=clinica-dr-carlos-presidente-prudente
