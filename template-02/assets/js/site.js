/**
 * site.js — MedGuide Site Público das Clínicas
 * Carrega dados da clínica, aplica identidade visual e renderiza o conteúdo.
 *
 * Para conectar com o backend real, substituir apenas a função _fetchClinicData:
 *   async function _fetchClinicData(slug) {
 *       const res = await fetch(`/api/public/clinics/${slug}/site`);
 *       if (!res.ok) return null;
 *       return res.json();
 *   }
 *
 * Tudo o mais permanece idêntico — sem refatoração de template.
 */

(function () {
    'use strict';

    /* ================================================================
       MOCK DATA
       Remover quando backend estiver pronto — substituir por fetch real.
    ================================================================ */

    const MOCK_CLINICS = {
        /* ── Preview: carregado ao abrir o template sem slug ──────── */
        '__preview__': {
            config: {
                site_name:       'Sua Clínica Médica',
                tagline:         'Atendimento com excelência e humanização',
                description:     'Descrição da sua clínica médica aparece aqui.',
                hero_title:      'Saúde de qualidade para você e sua família',
                hero_subtitle:   'Equipe especializada, agendamento online 24h e atendimento personalizado. Agende sua consulta hoje.',
                hero_cta:        'Agendar Consulta',
                hero_image_url:  'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=900&q=80',
                about_text:      'Nossa clínica oferece atendimento médico de excelência com uma equipe multidisciplinar dedicada ao seu bem-estar. Com estrutura moderna e tecnologia avançada, garantimos diagnóstico preciso e tratamento humanizado.\n\nAcreditamos que cada paciente é único e merece atenção individualizada. Por isso, nos dedicamos a entender suas necessidades e oferecer o melhor cuidado possível.',
                founded_year:    '2015',
                mission:         'Promover saúde e qualidade de vida com atendimento humanizado e tecnologia de ponta.',
                business_hours:  'Segunda a Sexta: 8h às 18h\nSábado: 8h às 12h',
                phone:           '(00) 0000-0000',
                whatsapp:        '00000000000',
                email:           'contato@suaclinica.com.br',
                address:         'Rua da Sua Clínica, 000 — Bairro\nCidade/UF, CEP 00000-000',
                maps_embed:      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117650.85!2d-51.4583!3d-22.1208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9493a1718c000001%3A0x500ef868479b380!2sPresidente%20Prudente%2C%20SP!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr',
                instagram:       '',
                facebook:        '',
                linkedin:        '',
                youtube:         '',
                logo_url:        null,
                favicon_url:     null,
                banner_url:      'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=900&q=80',
                banner_alt:      'Equipe médica da clínica',
                gallery:         [
                    { url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80', alt: 'Recepção' },
                    { url: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=600&q=80', alt: 'Consultório' },
                    { url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80', alt: 'Equipamentos' },
                ],
                seo_title:       'Template MedGuide — Prévia',
                seo_description: 'Prévia do template de site para clínicas MedGuide.',
                seo_keywords:    '',
                seo_slug:        '__preview__',
                og_title:        'Template MedGuide',
                og_description:  'Prévia do template.',
                og_image_url:    null,
                robots_index:    false,
                robots_follow:   false,
                google_analytics:'',
                google_tag_manager: '',
                meta_pixel:      '',
                hotjar:          '',
                google_ads:      '',
                tiktok_pixel:    '',
                custom_css:      '',
                custom_js:       '',
                custom_head:     '',
                cnpj:            '',
            },
            doctors: [
                {
                    professional_id: 1,
                    full_name:       'Dr. Carlos Eduardo Mendes',
                    crm:             '123456',
                    crm_state:       'SP',
                    specialties:     ['Cardiologia', 'Medicina Preventiva'],
                    site_bio:        'Cardiologista com 20 anos de experiência, doutor pela USP e fellow da Sociedade Brasileira de Cardiologia. Especialista em ecocardiografia, Holter e prevenção cardiovascular. Atende adultos a partir de 18 anos com foco em qualidade de vida.',
                    site_photo_url:  'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&q=80',
                    display_order:   1,
                    show_on_site:    true,
                },
                {
                    professional_id: 2,
                    full_name:       'Dra. Ana Paula Ferreira',
                    crm:             '78901',
                    crm_state:       'SP',
                    specialties:     ['Pediatria', 'Neonatologia'],
                    site_bio:        'Pediatra formada pela Unicamp com especialização em neonatologia pelo Hospital das Clínicas. Mais de 12 anos dedicados ao cuidado integral de crianças e adolescentes, com abordagem acolhedora e baseada em evidências.',
                    site_photo_url:  'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&q=80',
                    display_order:   2,
                    show_on_site:    true,
                },
            ],
        },
        'clinica-dr-carlos-presidente-prudente': {
            config: {
                site_name:       'Instituto Cardio Mendes',
                tagline:         'Referência em cardiologia no interior paulista',
                description:     'Especialistas em cardiologia, clínica geral e medicina preventiva. Mais de 15 anos cuidando da saúde da sua família em Presidente Prudente.',
                hero_title:      'Cuide do seu coração com quem mais entende',
                hero_subtitle:   'Diagnóstico preciso, tratamento humanizado e agendamento fácil. Sua saúde é nossa prioridade desde 2008.',
                hero_cta:        'Agendar Consulta',
                hero_image_url:  'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=900&q=80',
                about_text:      'O Instituto Cardio Mendes nasceu da convicção de que saúde de qualidade deve ser acessível. Fundado em 2008 pelo Dr. Carlos Eduardo Mendes, somos referência em cardiologia preventiva e diagnóstico cardiovascular no interior paulista.\n\nNosso compromisso vai além do tratamento: acompanhamos cada paciente com atenção individualizada, tecnologia de ponta e uma equipe multidisciplinar que cuida de você como um todo.',
                founded_year:    '2008',
                mission:         'Oferecer atendimento cardiológico de excelência com humanização, tecnologia e cuidado integral ao paciente.',
                business_hours:  'Segunda a Sexta: 7h às 19h\nSábado: 8h às 13h',
                phone:           '(18) 3901-0001',
                whatsapp:        '18991230001',
                email:           'contato@cardiomendes.com.br',
                address:         'Av. Coronel José Soares Marcondes, 1200 — Centro\nPresidente Prudente/SP, CEP 19010-080',
                maps_embed:      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3689.123!2d-51.3889!3d-22.1208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDA3JzE0LjkiUyA1McKwMjMnMjAuMSJX!5e0!3m2!1spt!2sbr!4v1234567890',
                instagram:       'https://instagram.com/cardiomendes',
                facebook:        'https://facebook.com/cardiomendes',
                linkedin:        '',
                youtube:         '',
                logo_url:        null,
                favicon_url:     null,
                banner_url:      'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=900&q=80',
                banner_alt:      'Equipe médica do Instituto Cardio Mendes',
                gallery:         [
                    { url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80', alt: 'Recepção da clínica' },
                    { url: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=600&q=80', alt: 'Sala de consulta' },
                    { url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80', alt: 'Equipamentos modernos' },
                    { url: 'https://images.unsplash.com/photo-1583324113626-70df0f4deaab?w=600&q=80', alt: 'Área de espera' },
                    { url: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=600&q=80', alt: 'Laboratório' },
                    { url: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f3?w=600&q=80', alt: 'Corredor da clínica' },
                ],
                seo_title:       'Instituto Cardio Mendes — Cardiologia em Presidente Prudente',
                seo_description: 'Especialistas em cardiologia, clínica geral e medicina preventiva. Agendamento online, atendimento humanizado.',
                seo_keywords:    'cardiologia, clínica geral, presidente prudente, médico, medicina preventiva',
                seo_slug:        'clinica-dr-carlos-presidente-prudente',
                og_title:        'Instituto Cardio Mendes',
                og_description:  'Referência em cardiologia no interior paulista. Agende sua consulta online.',
                og_image_url:    null,
                robots_index:    true,
                robots_follow:   true,
                google_analytics:'',
                google_tag_manager: '',
                meta_pixel:      '',
                hotjar:          '',
                google_ads:      '',
                tiktok_pixel:    '',
                custom_css:      '',
                custom_js:       '',
                custom_head:     '',
                cnpj:            '12.345.678/0001-90',
            },
            doctors: [
                {
                    professional_id: 1,
                    full_name:       'Dr. Carlos Eduardo Mendes',
                    crm:             '123456',
                    crm_state:       'SP',
                    specialties:     ['Cardiologia', 'Medicina Preventiva'],
                    site_bio:        'Cardiologista com 20 anos de experiência, doutor pela USP e fellow da Sociedade Brasileira de Cardiologia. Especialista em ecocardiografia, Holter e prevenção cardiovascular. Atende adultos a partir de 18 anos com foco em qualidade de vida.',
                    site_photo_url:  'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&q=80',
                    display_order:   1,
                    show_on_site:    true,
                },
                {
                    professional_id: 2,
                    full_name:       'Dra. Ana Paula Ferreira',
                    crm:             '78901',
                    crm_state:       'SP',
                    specialties:     ['Pediatria', 'Neonatologia'],
                    site_bio:        'Pediatra formada pela Unicamp com especialização em neonatologia pelo Hospital das Clínicas. Mais de 12 anos dedicados ao cuidado integral de crianças e adolescentes, com abordagem acolhedora e baseada em evidências.',
                    site_photo_url:  'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&q=80',
                    display_order:   2,
                    show_on_site:    true,
                },
                {
                    professional_id: 3,
                    full_name:       'Dr. Roberto Alves Lima',
                    crm:             '234567',
                    crm_state:       'SP',
                    specialties:     ['Clínica Geral', 'Geriatria'],
                    site_bio:        'Clínico geral e geriatra com ampla experiência no cuidado de adultos e idosos. Formado pela UNESP, com pós-graduação em Geriatria. Realiza consultas de rotina, check-up completo e acompanhamento de doenças crônicas.',
                    site_photo_url:  'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&q=80',
                    display_order:   3,
                    show_on_site:    true,
                },
                {
                    professional_id: 4,
                    full_name:       'Dra. Mariana Costa',
                    crm:             '345678',
                    crm_state:       'SP',
                    specialties:     ['Endocrinologia', 'Nutrologia'],
                    site_bio:        'Endocrinologista especializada em diabetes, tireoide e obesidade. Mestre pela FMUSP, com abordagem integrativa aliando medicina e nutrição. Atende adolescentes e adultos com foco em saúde metabólica e qualidade de vida.',
                    site_photo_url:  'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&q=80',
                    display_order:   4,
                    show_on_site:    true,
                },
            ],
        },
    };

    /* ================================================================
       ESTADO DO MÓDULO
       Armazena slug, config e doctors após init para uso nas funções
       de perfil de médico sem necessidade de re-fetch.
    ================================================================ */

    const _state = { slug: null, config: null, doctors: [] };

    /* ================================================================
       ÍCONES PARA ESPECIALIDADES
    ================================================================ */
    const SPECIALTY_ICONS = {
        'cardiologia':          '❤️',
        'pediatria':            '👶',
        'ortopedia':            '🦴',
        'dermatologia':         '🩺',
        'neurologia':           '🧠',
        'ginecologia':          '🌸',
        'oftalmologia':         '👁️',
        'psiquiatria':          '💙',
        'endocrinologia':       '⚗️',
        'clínica geral':        '🏥',
        'gastroenterologia':    '🔬',
        'urologia':             '💊',
        'reumatologia':         '💎',
        'pneumologia':          '💨',
        'oncologia':            '🎗️',
        'geriatria':            '🌿',
        'nutrologia':           '🥗',
        'default':              '🩻',
    };

    function _getSpecialtyIcon(name) {
        const key = name.toLowerCase();
        return SPECIALTY_ICONS[key] || SPECIALTY_ICONS['default'];
    }

    /* ================================================================
       RESOLVER SLUG
    ================================================================ */

    /**
     * Resolve o identificador da clínica a partir da URL.
     * Suporta dois modos:
     *   1. Query param: /site/index.html?clinic=slug (simulação/dev)
     *   2. Subdomínio: slug.medguide.com.br (produção)
     */
    function _getSlug() {
        // 1. Query param
        const params = new URLSearchParams(window.location.search);
        if (params.get('clinic')) return params.get('clinic');

        // 2. Subdomínio
        const host = window.location.hostname;
        const parts = host.split('.');
        if (parts.length >= 3 && parts[1] === 'medguide') return parts[0];

        // 3. Sem slug → modo preview
        return null;
    }

    /* ================================================================
       BUSCAR DADOS
    ================================================================ */

    /**
     * Busca os dados da clínica.
     * Endpoint público planejado: GET /api/public/clinics/:slug/site
     * Retorna: { config: {...}, doctors: [...] }
     * Não requer autenticação.
     *
     * Para conectar com backend real, substituir o corpo desta função por:
     *   const res = await fetch(`/api/public/clinics/${slug}/site`);
     *   if (!res.ok) return null;
     *   return res.json();
     *
     * @param {string} slug - Identificador único da clínica
     * @returns {Promise<{config: object, doctors: Array}|null>}
     */
    async function _fetchClinicData(slug) {
        // MOCK — remover quando backend estiver pronto
        await new Promise(r => setTimeout(r, 600)); // simula latência
        return MOCK_CLINICS[slug || '__preview__'] || null;
    }

    /* ================================================================
       APLICAR SEO
    ================================================================ */

    /**
     * Define title, meta tags, Open Graph, Twitter Card, canonical e favicon.
     * @param {object} config
     */
    function _applySEO(config) {
        // Title
        if (config.seo_title) document.title = config.seo_title;

        const setMeta = (name, content, prop) => {
            if (!content) return;
            const attr = prop ? 'property' : 'name';
            let el = document.querySelector(`meta[${attr}="${name}"]`);
            if (!el) {
                el = document.createElement('meta');
                el.setAttribute(attr, name);
                document.head.appendChild(el);
            }
            el.setAttribute('content', content);
        };

        // Standard
        setMeta('description', config.seo_description);
        setMeta('keywords', config.seo_keywords);
        setMeta('robots', [
            config.robots_index !== false ? 'index' : 'noindex',
            config.robots_follow !== false ? 'follow' : 'nofollow',
        ].join(', '));

        // Open Graph
        setMeta('og:type',        'website',               true);
        setMeta('og:title',       config.og_title || config.seo_title, true);
        setMeta('og:description', config.og_description || config.seo_description, true);
        setMeta('og:url',         window.location.href,    true);
        if (config.og_image_url) setMeta('og:image', config.og_image_url, true);

        // Twitter Card
        setMeta('twitter:card',        'summary_large_image');
        setMeta('twitter:title',       config.og_title || config.seo_title);
        setMeta('twitter:description', config.og_description || config.seo_description);

        // Canonical
        let canon = document.querySelector('link[rel="canonical"]');
        if (!canon) {
            canon = document.createElement('link');
            canon.rel = 'canonical';
            document.head.appendChild(canon);
        }
        canon.href = window.location.href;

        // Favicon
        if (config.favicon_url) {
            let fav = document.querySelector('link[rel="icon"]');
            if (!fav) { fav = document.createElement('link'); fav.rel = 'icon'; document.head.appendChild(fav); }
            fav.href = config.favicon_url;
        }
    }

    /* ================================================================
       APLICAR FONTES
    ================================================================ */

    /**
     * Carrega as fontes via Google Fonts e define as CSS vars de tipografia.
     * @param {object} config
     */
    // Fontes são identidade do template-02 (Playfair Display + Source Sans 3)
    // e estão carregadas no HTML — não são sobrescritas pela configuração da clínica.
    function _applyFonts(_config) { /* no-op intencional */ }

    /* ================================================================
       APLICAR CORES
    ================================================================ */

    /**
     * Define as CSS custom properties de cores no :root.
     * A cor primária escurecida é calculada em JS.
     * @param {object} config
     */
    function _applyColors(config) {
        const r = document.documentElement;
        if (config.color_primary) {
            const dark = _darken(config.color_primary, 0.1);
            r.style.setProperty('--color-primary',      config.color_primary);
            r.style.setProperty('--color-primary-dark', dark);
            r.style.setProperty('--color-accent',       config.color_primary);
            r.style.setProperty('--color-accent-dark',  dark);
            // Texto sobre fundo primary: branco para cores escuras/médias, escuro para cores claras
            const onPrimary = _getLuminance(config.color_primary) > 0.22 ? '#0f172a' : '#ffffff';
            const onPrimaryMuted = onPrimary === '#ffffff'
                ? 'rgba(255,255,255,0.72)'
                : 'rgba(15,23,42,0.62)';
            r.style.setProperty('--color-on-primary',       onPrimary);
            r.style.setProperty('--color-on-primary-muted', onPrimaryMuted);
        }
        if (config.color_background) r.style.setProperty('--color-background', config.color_background);
        if (config.color_text)       r.style.setProperty('--color-text',        config.color_text);
    }

    /** Luminância relativa WCAG de uma cor hex (0 = preto, 1 = branco). */
    function _getLuminance(hex) {
        const num = parseInt(hex.replace('#', ''), 16);
        const toLinear = c => {
            const s = c / 255;
            return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
        };
        return 0.2126 * toLinear(num >> 16)
             + 0.7152 * toLinear((num >> 8) & 0xff)
             + 0.0722 * toLinear(num & 0xff);
    }

    /** Escurece uma cor hex em `amount` (0–1). */
    function _darken(hex, amount) {
        const num = parseInt(hex.replace('#', ''), 16);
        const r = Math.max(0, (num >> 16) - Math.round(255 * amount));
        const g = Math.max(0, ((num >> 8) & 0xff) - Math.round(255 * amount));
        const b = Math.max(0, (num & 0xff) - Math.round(255 * amount));
        return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
    }

    /* ================================================================
       APLICAR INTEGRAÇÕES
    ================================================================ */

    /**
     * Injeta os scripts de analytics/pixel para as integrações configuradas.
     * Cada script é injetado apenas se o campo correspondente não estiver vazio.
     * @param {object} config
     */
    function _applyIntegrations(config) {
        // Google Analytics 4
        if (config.google_analytics) {
            const s1 = document.createElement('script');
            s1.src   = `https://www.googletagmanager.com/gtag/js?id=${config.google_analytics}`;
            s1.async = true;
            document.head.appendChild(s1);
            const s2 = document.createElement('script');
            s2.textContent = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${config.google_analytics}');`;
            document.head.appendChild(s2);
        }

        // Google Tag Manager
        if (config.google_tag_manager) {
            const id = config.google_tag_manager;
            const s = document.createElement('script');
            s.textContent = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`;
            document.head.appendChild(s);
        }

        // Meta Pixel
        if (config.meta_pixel) {
            const id = config.meta_pixel;
            const s = document.createElement('script');
            s.textContent = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${id}');fbq('track','PageView');`;
            document.head.appendChild(s);
        }

        // Hotjar
        if (config.hotjar) {
            const id = config.hotjar;
            const s = document.createElement('script');
            s.textContent = `(function(h,o,t,j,a,r){h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};h._hjSettings={hjid:${id},hjsv:6};a=o.getElementsByTagName('head')[0];r=o.createElement('script');r.async=1;r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;a.appendChild(r);})(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');`;
            document.head.appendChild(s);
        }

        // Google Ads
        if (config.google_ads) {
            const s = document.createElement('script');
            s.textContent = `gtag('config','${config.google_ads}');`;
            document.head.appendChild(s);
        }

        // TikTok Pixel
        if (config.tiktok_pixel) {
            const id = config.tiktok_pixel;
            const s = document.createElement('script');
            s.textContent = `!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load('${id}');ttq.page();}(window,document,'ttq');`;
            document.head.appendChild(s);
        }
    }

    /* ================================================================
       APLICAR CÓDIGO CUSTOMIZADO
    ================================================================ */

    /**
     * Injeta custom_head, custom_css e custom_js configurados pelo admin.
     * @param {object} config
     */
    function _applyCustomCode(config) {
        if (config.custom_head) {
            const div = document.createElement('div');
            div.innerHTML = config.custom_head;
            Array.from(div.childNodes).forEach(node => document.head.appendChild(node.cloneNode(true)));
        }
        if (config.custom_css) {
            const style = document.createElement('style');
            style.textContent = config.custom_css;
            document.head.appendChild(style);
        }
        if (config.custom_js) {
            const script = document.createElement('script');
            script.textContent = config.custom_js;
            document.body.appendChild(script);
        }
    }

    /* ================================================================
       RENDERIZAR PÁGINA
    ================================================================ */

    /**
     * Preenche todos os elementos do DOM com os dados da clínica.
     * Usa atributo data-site="campo" para identificar os alvos.
     * @param {object} config
     * @param {Array}  doctors
     */
    function _renderPage(config, doctors) {
        // data-site simples
        const fields = {
            site_name:      config.site_name,
            tagline:        config.tagline,
            hero_title:     config.hero_title,
            hero_subtitle:  config.hero_subtitle,
            hero_cta:       config.hero_cta,
            about_text:     config.about_text,
            business_hours: config.business_hours,
            founded_year:   config.founded_year,
            mission:        config.mission,
            address:        config.address,
            phone:          config.phone,
            email:          config.email,
        };

        document.querySelectorAll('[data-site]').forEach(el => {
            const key = el.getAttribute('data-site');
            const val = fields[key];
            if (val === undefined) return;

            // Campos com \n → <br>
            if (key === 'about_text' || key === 'business_hours' || key === 'address') {
                el.innerHTML = val.replace(/\n/g, '<br>');
            } else {
                el.textContent = val;
            }

            // Atributos especiais
            if (key === 'phone') {
                el.href = 'tel:' + val.replace(/\D/g, '');
            }
            if (key === 'email') {
                el.href = 'mailto:' + val;
            }
        });

        // WhatsApp links
        const waNumber = '55' + (config.whatsapp || '').replace(/\D/g, '');
        const waMsg    = encodeURIComponent('Olá, vim pelo site! Gostaria de agendar uma consulta.');
        const waHref   = `https://wa.me/${waNumber}?text=${waMsg}`;
        document.querySelectorAll('[data-site="whatsapp"]').forEach(el => { el.href = waHref; });
        const floatBtn = document.getElementById('whatsapp-float');
        if (floatBtn) floatBtn.href = waHref;
        const waLink = document.getElementById('whatsapp-link');
        if (waLink) waLink.href = waHref;

        // Logo
        const logoImg  = document.getElementById('logo-img');
        const logoText = document.getElementById('logo-text');
        if (config.logo_url) {
            if (logoImg)  { logoImg.src = config.logo_url; logoImg.alt = config.site_name; logoImg.classList.remove('hidden'); }
            if (logoText) logoText.classList.add('hidden');
        } else {
            if (logoImg)  logoImg.classList.add('hidden');
            if (logoText) logoText.textContent = config.site_name;
        }

        // Hero image
        const heroImg = document.getElementById('hero-img');
        if (heroImg) {
            heroImg.src = config.hero_image_url || 'assets/images/placeholder-hero.svg';
            heroImg.alt = config.site_name;
        }

        // Banner (sobre)
        const bannerImg = document.getElementById('banner-img');
        if (bannerImg) {
            bannerImg.src = config.banner_url || 'assets/images/placeholder-hero.svg';
            bannerImg.alt = config.banner_alt || config.site_name;
        }

        // Stats bar
        const yearEl = document.getElementById('stat-ano');
        if (yearEl && config.founded_year) {
            const age = new Date().getFullYear() - parseInt(config.founded_year, 10);
            yearEl.textContent = age > 0 ? age + '+' : config.founded_year;
        }
        const visibleDoctors = doctors.filter(d => d.show_on_site);
        const statMed = document.getElementById('stat-medicos');
        if (statMed) statMed.textContent = visibleDoctors.length + '+';

        const allSpecs = [...new Set(visibleDoctors.flatMap(d => d.specialties || []))];
        const statSpec = document.getElementById('stat-especialidades');
        if (statSpec) statSpec.textContent = allSpecs.length + '+';

        // Footer
        const footerYear = document.getElementById('footer-year');
        if (footerYear) footerYear.textContent = new Date().getFullYear();
        const footerCnpj = document.getElementById('footer-cnpj');
        if (footerCnpj && config.cnpj) footerCnpj.textContent = 'CNPJ: ' + config.cnpj;

        // Redes sociais
        _renderSocialLinks(config);

        // Google Maps
        const mapsContainer = document.getElementById('maps-container');
        if (mapsContainer) {
            if (config.maps_embed && typeof config.maps_embed === 'string' && config.maps_embed.includes('maps.google.com')) {
                const iframe = document.createElement('iframe');
                iframe.src = config.maps_embed;
                iframe.width = '100%';
                iframe.height = '400';
                iframe.style.border = '0';
                iframe.loading = 'lazy';
                iframe.referrerPolicy = 'no-referrer-when-downgrade';
                iframe.setAttribute('allowfullscreen', '');
                iframe.setAttribute('aria-label', 'Mapa da clínica');
                mapsContainer.innerHTML = '';
                mapsContainer.appendChild(iframe);
            } else {
                mapsContainer.innerHTML = `
                    <div class="maps-placeholder">
                        <div class="maps-placeholder-icon">📍</div>
                        <p>${config.address || 'Endereço não informado'}</p>
                    </div>`;
            }
        }

        // Especialidades grid
        _renderEspecialidades(allSpecs);

        // Médicos grid
        _renderMedicos(visibleDoctors);

        // Galeria
        if (config.gallery && config.gallery.length > 0) {
            _renderGaleria(config.gallery);
        }
    }

    function _renderSocialLinks(config) {
        const container = document.getElementById('social-links');
        if (!container) return;
        container.innerHTML = '';
        const networks = [
            { key: 'instagram', label: 'Instagram', icon: '📸' },
            { key: 'facebook',  label: 'Facebook',  icon: '👍' },
            { key: 'linkedin',  label: 'LinkedIn',   icon: '💼' },
            { key: 'youtube',   label: 'YouTube',    icon: '▶️' },
        ];
        networks.forEach(({ key, label, icon }) => {
            if (!config[key]) return;
            const a = document.createElement('a');
            a.href   = config[key];
            a.target = '_blank';
            a.rel    = 'noopener noreferrer';
            a.className = 'social-link';
            a.innerHTML = `<span>${icon}</span>${label}`;
            a.setAttribute('aria-label', label);
            container.appendChild(a);
        });
    }

    function _renderEspecialidades(specs) {
        const strip = document.getElementById('especialidades-strip');
        if (!strip) return;
        strip.innerHTML = '';
        specs.forEach(spec => {
            const pill = document.createElement('div');
            pill.className = 'especialidade-pill';
            pill.setAttribute('role', 'listitem');
            pill.innerHTML = `
                <span class="especialidade-pill-icon" aria-hidden="true">${_getSpecialtyIcon(spec)}</span>
                <span>${spec}</span>`;
            strip.appendChild(pill);
        });
    }

    function _renderMedicos(doctors) {
        const list = document.getElementById('medicos-list');
        if (!list) return;
        list.innerHTML = '';
        const sorted = [...doctors].sort((a, b) => (a.display_order || 99) - (b.display_order || 99));
        sorted.forEach((doc, i) => {
            const specs = (doc.specialties || []).map(s => `<span class="medico-spec-tag">${s}</span>`).join('');
            const isEven = i % 2 === 1;
            const ordinal = String(i + 1).padStart(2, '0');
            const card = document.createElement('div');
            card.className = `medico-card-h${isEven ? ' even' : ''}`;
            card.setAttribute('role', 'listitem');
            card.setAttribute('data-animate', '');
            card.setAttribute('data-doctor-id', doc.professional_id);
            card.setAttribute('data-order', ordinal);
            card.setAttribute('tabindex', '0');
            card.setAttribute('aria-label', `Ver perfil de ${doc.full_name}`);

            const photoHtml = `
                <div class="medico-h-photo">
                    <img src="${doc.site_photo_url || 'assets/images/placeholder-doctor.svg'}"
                         alt="${doc.full_name}" loading="lazy">
                </div>`;
            const infoHtml = `
                <div class="medico-h-info">
                    <div class="medico-h-specs">${specs}</div>
                    <p class="medico-h-name">${doc.full_name}</p>
                    ${doc.crm ? `<p class="medico-h-crm">CRM-${doc.crm_state || 'BR'} ${doc.crm}</p>` : ''}
                    ${doc.site_bio ? `<p class="medico-h-bio">${doc.site_bio}</p>` : ''}
                    <div class="medico-h-footer">
                        <button class="medico-h-cta" aria-label="Agendar com ${doc.full_name}">
                            Agendar consulta
                        </button>
                        <div class="medico-h-social">
                            <a href="#" title="Instagram" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.057-1.645.069-4.849.069-3.204 0-3.584-.012-4.849-.069-3.259-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z"/></svg></a>
                            <a href="#" title="LinkedIn" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.39v-1.2h-2.84v8.37h2.84v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.84M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg></a>
                            <a href="#" title="WhatsApp" aria-label="WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a>
                        </div>
                    </div>
                </div>`;

            card.innerHTML = isEven ? infoHtml + photoHtml : photoHtml + infoHtml;
            card.addEventListener('click', () => _openDoctorProfile(doc.professional_id));
            card.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    _openDoctorProfile(doc.professional_id);
                }
            });
            list.appendChild(card);
        });
    }

    function _renderGaleria(gallery) {
        const section = document.getElementById('galeria');
        const grid    = document.getElementById('galeria-grid');
        if (!section || !grid) return;
        section.classList.remove('hidden');
        grid.innerHTML = '';
        gallery.forEach((url, i) => {
            const item = document.createElement('div');
            item.className = 'galeria-item';
            item.setAttribute('data-animate', '');
            item.setAttribute('data-delay', Math.min(i + 1, 5).toString());
            item.setAttribute('role', 'button');
            item.setAttribute('aria-label', `Ver foto ${i + 1}`);
            item.setAttribute('tabindex', '0');
            item.innerHTML = `
                <img src="${url}" alt="Foto da clínica ${i + 1}" loading="lazy">
                <div class="galeria-item-overlay">🔍</div>`;
            item.addEventListener('click', () => _openLightbox(url));
            item.addEventListener('keydown', e => { if (e.key === 'Enter') _openLightbox(url); });
            grid.appendChild(item);
        });
    }

    /* ================================================================
       LIGHTBOX
    ================================================================ */

    function _openLightbox(url) {
        const lb = document.getElementById('lightbox');
        const img = document.getElementById('lightbox-img');
        if (!lb || !img) return;
        img.src = url;
        lb.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function _closeLightbox() {
        const lb = document.getElementById('lightbox');
        if (lb) lb.classList.add('hidden');
        document.body.style.overflow = '';
    }

    /* ================================================================
       PERFIL DO MÉDICO
    ================================================================ */

    function _openDoctorProfile(id) {
        const doctor = _state.doctors.find(d => d.professional_id === id);
        if (!doctor) return;

        const drawer   = document.getElementById('doctor-drawer');
        const backdrop = document.getElementById('doctor-drawer-backdrop');
        if (!drawer) return;

        // Preencher dados do médico
        drawer.querySelectorAll('[data-doctor="name"]').forEach(el => { el.textContent = doctor.full_name; });
        drawer.querySelectorAll('[data-doctor="crm"]').forEach(el => {
            el.textContent = doctor.crm ? `CRM-${doctor.crm_state || 'BR'} ${doctor.crm}` : '';
        });
        drawer.querySelectorAll('[data-doctor="bio"]').forEach(el => { el.textContent = doctor.site_bio || ''; });

        const specsEl = document.getElementById('drawer-specs');
        if (specsEl) {
            specsEl.innerHTML = (doctor.specialties || [])
                .map(s => `<span class="medico-spec-tag">${s}</span>`).join('');
        }

        const imgEl = document.getElementById('drawer-doctor-img');
        if (imgEl) {
            imgEl.src = doctor.site_photo_url || 'assets/images/placeholder-doctor.svg';
            imgEl.alt = doctor.full_name;
        }

        // Abrir drawer
        drawer.classList.add('open');
        if (backdrop) {
            backdrop.classList.add('open');
            backdrop.removeAttribute('aria-hidden');
        }
        document.body.style.overflow = 'hidden';

        // Focar no botão fechar para acessibilidade
        const closeBtn = document.getElementById('doctor-drawer-close');
        if (closeBtn) setTimeout(() => closeBtn.focus(), 50);

        // Atualizar URL
        const slugParam   = _state.slug ? `?clinic=${_state.slug}` : '';
        const doctorParam = `doctor=${id}`;
        history.pushState(
            { doctorId: id },
            '',
            slugParam ? `${slugParam}&${doctorParam}` : `?${doctorParam}`
        );

        // Configurar formulário
        _setupDoctorForm(_state.config, doctor);
    }

    function _closeDoctorProfile(skipPushState) {
        const drawer   = document.getElementById('doctor-drawer');
        const backdrop = document.getElementById('doctor-drawer-backdrop');
        if (!drawer) return;

        drawer.classList.remove('open');
        if (backdrop) {
            backdrop.classList.remove('open');
            backdrop.setAttribute('aria-hidden', 'true');
        }
        document.body.style.overflow = '';

        if (!skipPushState) {
            const slugParam = _state.slug ? `?clinic=${_state.slug}` : '';
            history.pushState({}, '', slugParam || window.location.pathname);
        }
    }

    function _setupDoctorForm(config, doctor) {
        const formWrapper = document.querySelector('.drawer-form-wrapper');
        if (!formWrapper) return;

        // Reset estado anterior
        const prevSuccess = formWrapper.querySelector('#doctor-form-success');
        const prevForm    = formWrapper.querySelector('#doctor-form');
        if (prevSuccess) prevSuccess.classList.add('hidden');
        if (prevForm) {
            prevForm.classList.remove('hidden');
            prevForm.reset();
        }

        // Clonar form para remover listeners antigos
        const form = formWrapper.querySelector('#doctor-form');
        if (!form) return;
        const freshForm = form.cloneNode(true);
        form.parentNode.replaceChild(freshForm, form);

        freshForm.addEventListener('submit', async e => {
            e.preventDefault();
            if (!_validateForm(freshForm)) return;

            const submitBtn    = freshForm.querySelector('.btn-submit');
            const originalHTML = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span class="btn-spinner"></span> Enviando...`;

            /* eslint-disable no-unused-vars */
            const _payload = {
                name:      freshForm.querySelector('#doctor-form-name').value.trim(),
                phone:     freshForm.querySelector('#doctor-form-phone').value.trim(),
                email:     freshForm.querySelector('#doctor-form-email')?.value.trim() || '',
                message:   freshForm.querySelector('#doctor-form-message')?.value.trim() || '',
                doctor_id: doctor.professional_id,
                specialty: (doctor.specialties || [])[0] || '',
                source:    'site_doctor_profile',
            };
            /* eslint-enable */
            // TODO: await fetch(`/api/public/clinics/${_state.slug}/leads`, { method:'POST', ... })

            await new Promise(r => setTimeout(r, 1500));

            freshForm.classList.add('hidden');
            const successEl = formWrapper.querySelector('#doctor-form-success');
            if (successEl) successEl.classList.remove('hidden');

            setTimeout(() => {
                freshForm.reset();
                freshForm.classList.remove('hidden');
                const s = formWrapper.querySelector('#doctor-form-success');
                if (s) s.classList.add('hidden');
                submitBtn.disabled  = false;
                submitBtn.innerHTML = originalHTML;
            }, 8000);
        });
    }

    /* ================================================================
       CONFIGURAR INTERAÇÕES
    ================================================================ */

    /**
     * Configura todas as interações do usuário:
     * menu mobile, scroll suave, header sticky, formulário.
     * @param {object} config
     * @param {Array}  doctors
     */
    function _setupInteractions(config, doctors) {
        _setupMobileMenu();
        _setupStickyHeader();
        _setupSmoothScroll();
        _setupLightbox();
        _setupScrollAnimations();
        _setupAgendamentoForm(config, doctors);

        // Botão fechar do drawer
        const closeBtn = document.getElementById('doctor-drawer-close');
        if (closeBtn) closeBtn.addEventListener('click', () => _closeDoctorProfile());

        // Backdrop fecha o drawer ao clicar
        const backdrop = document.getElementById('doctor-drawer-backdrop');
        if (backdrop) backdrop.addEventListener('click', () => _closeDoctorProfile());

        // Tecla Escape fecha o drawer
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                const drawer = document.getElementById('doctor-drawer');
                if (drawer && drawer.classList.contains('open')) _closeDoctorProfile();
            }
        });

        // Navegação pelo histórico do browser (back/forward)
        window.addEventListener('popstate', e => {
            const drawer = document.getElementById('doctor-drawer');
            if (e.state && e.state.doctorId) {
                _openDoctorProfile(e.state.doctorId);
            } else if (drawer && drawer.classList.contains('open')) {
                _closeDoctorProfile(true);
            }
        });
    }

    function _setupMobileMenu() {
        const hamburger = document.querySelector('.nav-hamburger');
        const mobileNav = document.querySelector('.nav-mobile');
        if (!hamburger || !mobileNav) return;

        hamburger.addEventListener('click', () => {
            const open = mobileNav.classList.toggle('open');
            hamburger.classList.toggle('open', open);
            hamburger.setAttribute('aria-expanded', String(open));
            document.body.style.overflow = open ? 'hidden' : '';
        });

        mobileNav.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                mobileNav.classList.remove('open');
                hamburger.classList.remove('open');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    function _setupStickyHeader() {
        const header = document.getElementById('site-header');
        if (!header) return;
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 80);
        }, { passive: true });
    }

    function _setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(a => {
            a.addEventListener('click', e => {
                const target = document.querySelector(a.getAttribute('href'));
                if (!target) return;
                e.preventDefault();
                const top = target.getBoundingClientRect().top + window.scrollY - 80;
                window.scrollTo({ top, behavior: 'smooth' });
            });
        });
    }

    function _setupLightbox() {
        const lb    = document.getElementById('lightbox');
        const close = document.getElementById('lightbox-close');
        if (!lb) return;
        if (close) close.addEventListener('click', _closeLightbox);
        lb.addEventListener('click', e => { if (e.target === lb) _closeLightbox(); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') _closeLightbox(); });
    }

    /* ================================================================
       ANIMAÇÕES DE SCROLL (IntersectionObserver)
    ================================================================ */

    function _setupScrollAnimations() {
        if (!('IntersectionObserver' in window)) {
            // Fallback: tornar tudo visível
            document.querySelectorAll('[data-animate]').forEach(el => el.classList.add('visible'));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
    }

    /* ================================================================
       FORMULÁRIO DE AGENDAMENTO
    ================================================================ */

    /**
     * Configura o formulário de agendamento com validação e mock de envio.
     * Endpoint planejado para backend real:
     *   POST /api/public/clinics/:slug/leads
     *   Body: { name, phone, email, specialty, doctor_id, message, source: 'site' }
     *   Sem autenticação — qualquer visitante pode enviar.
     *   O lead deve aparecer na tela de Leads (sis/leads.html).
     *
     * @param {object} config
     * @param {Array}  doctors
     */
    function _setupAgendamentoForm(config, doctors) {
        const form         = document.getElementById('agendamento-form');
        const successEl    = document.getElementById('form-success');
        const selectSpec   = document.getElementById('form-specialty');
        const selectDoctor = document.getElementById('form-doctor');
        if (!form) return;

        // Popular especialidades
        const allSpecs = [...new Set(
            doctors.filter(d => d.show_on_site)
                   .flatMap(d => d.specialties || [])
        )];
        if (selectSpec) {
            allSpecs.forEach(spec => {
                const opt = document.createElement('option');
                opt.value = spec;
                opt.textContent = spec;
                selectSpec.appendChild(opt);
            });
        }

        // Popular médicos
        if (selectDoctor) {
            doctors.filter(d => d.show_on_site)
                   .sort((a, b) => (a.display_order || 99) - (b.display_order || 99))
                   .forEach(doc => {
                       const opt = document.createElement('option');
                       opt.value = doc.professional_id;
                       opt.textContent = doc.full_name;
                       selectDoctor.appendChild(opt);
                   });
        }

        // Envio
        form.addEventListener('submit', async e => {
            e.preventDefault();
            if (!_validateForm(form)) return;

            const submitBtn = form.querySelector('.btn-submit');
            const originalHTML = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span class="btn-spinner"></span> Enviando...`;

            // Dados para envio (backend real: POST /api/public/clinics/:slug/leads)
            const _payload = {
                name:       form.querySelector('#form-name').value.trim(),
                phone:      form.querySelector('#form-phone').value.trim(),
                email:      form.querySelector('#form-email')?.value.trim() || '',
                specialty:  selectSpec?.value || '',
                doctor_id:  selectDoctor?.value || null,
                message:    form.querySelector('#form-message')?.value.trim() || '',
                source:     'site',
            };
            // TODO: await fetch(`/api/public/clinics/${_getSlug()}/leads`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(_payload) });

            await new Promise(r => setTimeout(r, 1500)); // simula API

            // Sucesso
            form.classList.add('hidden');
            if (successEl) successEl.classList.remove('hidden');

            // Resetar após 8s (opcional)
            setTimeout(() => {
                form.reset();
                form.classList.remove('hidden');
                if (successEl) successEl.classList.add('hidden');
                submitBtn.disabled  = false;
                submitBtn.innerHTML = originalHTML;
            }, 8000);
        });
    }

    function _validateForm(form) {
        let valid = true;
        // Limpar erros anteriores
        form.querySelectorAll('.field-error').forEach(e => e.remove());
        form.querySelectorAll('.form-control.error').forEach(e => e.classList.remove('error'));

        const required = form.querySelectorAll('[required]');
        required.forEach(field => {
            if (!field.value.trim()) {
                field.classList.add('error');
                const err = document.createElement('span');
                err.className = 'field-error';
                err.textContent = 'Este campo é obrigatório.';
                field.parentNode.appendChild(err);
                valid = false;
            }
        });

        // Checkbox de privacidade
        const privacy = form.querySelector('#form-privacy');
        if (privacy && !privacy.checked) {
            const err = document.createElement('span');
            err.className = 'field-error';
            err.style.display = 'block';
            err.textContent = 'Você precisa aceitar a Política de Privacidade.';
            privacy.closest('.form-check').appendChild(err);
            valid = false;
        }

        return valid;
    }

    /* ================================================================
       MOSTRAR ERRO
    ================================================================ */

    function _showError(msg) {
        const loading = document.getElementById('site-loading');
        const error   = document.getElementById('site-error');
        const errMsg  = document.getElementById('error-message');
        if (loading) loading.style.display = 'none';
        if (errMsg)  errMsg.textContent = msg;
        if (error)   error.classList.remove('hidden');
    }

    /* ================================================================
       INICIALIZAÇÃO
    ================================================================ */

    async function init() {
        const slug = _getSlug();
        const data = await _fetchClinicData(slug);

        const loading = document.getElementById('site-loading');
        const content = document.getElementById('site-content');

        if (!data) {
            _showError('Clínica não encontrada. Verifique o endereço digitado.');
            return;
        }

        const { config, doctors } = data;

        // Armazenar estado para funções de perfil de médico
        _state.slug    = slug;
        _state.config  = config;
        _state.doctors = doctors;

        // Aplicar antes de mostrar conteúdo
        _applySEO(config);
        _applyFonts(config);
        _applyColors(config);
        _applyIntegrations(config);
        _applyCustomCode(config);

        // Renderizar conteúdo
        _renderPage(config, doctors);

        // Ocultar loading, mostrar conteúdo
        if (loading) {
            loading.style.opacity = '0';
            loading.style.transition = 'opacity 0.3s ease';
            setTimeout(() => { loading.style.display = 'none'; }, 300);
        }
        if (content) content.classList.remove('hidden');

        // Configurar interações (após DOM visível)
        _setupInteractions(config, doctors);

        // Verificar se deve abrir perfil de médico (link direto com ?doctor=id)
        const params   = new URLSearchParams(window.location.search);
        const doctorId = params.get('doctor');
        if (doctorId) {
            // eslint-disable-next-line eqeqeq
            const doctor = doctors.find(d => d.professional_id == doctorId);
            if (doctor) _openDoctorProfile(doctor.professional_id);
        }

        // ── Melhorias template-02 ──
        // Duplicar social-links para footer
        setTimeout(() => {
            const sourceLinks = document.getElementById('social-links');
            const footerLinks = document.getElementById('social-links-footer');
            if (sourceLinks && footerLinks && sourceLinks.innerHTML) {
                footerLinks.innerHTML = sourceLinks.innerHTML;
            }
        }, 100);

        // Preencher imagem da seção "Por que nos escolher"
        const bannerImgPorQue = document.getElementById('banner-img-por-que');
        if (bannerImgPorQue && config.banner_url) {
            bannerImgPorQue.src = config.banner_url;
        }
    }

    // Aguardar DOM
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
