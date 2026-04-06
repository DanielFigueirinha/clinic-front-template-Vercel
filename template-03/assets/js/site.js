/**
 * site.js — Template 06 "Asymmetric Grid"
 * MedGuide — Site Público das Clínicas
 *
 * Para conectar com o backend real, substituir apenas _fetchClinicData:
 *   async function _fetchClinicData(slug) {
 *       const res = await fetch(`/api/public/clinics/${slug}/site`);
 *       if (!res.ok) return null;
 *       return res.json();
 *   }
 */

(function () {
    'use strict';

    /* ================================================================
       MOCK DATA
    ================================================================ */

    const MOCK_CLINICS = {
        '__preview__': {
            config: {
                site_name:          'Instituto Cardio Mendes',
                tagline:            'Referência em cardiologia no interior paulista',
                description:        'Especialistas em cardiologia, clínica geral e medicina preventiva em Presidente Prudente.',
                hero_title:         'Cuide do seu coração com quem mais entende',
                hero_subtitle:      'Diagnóstico preciso, tratamento humanizado e agendamento fácil. Sua saúde é nossa prioridade desde 2008.',
                hero_cta:           'Agendar Consulta',
                hero_image_url:     'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=900&q=80',
                about_text:         'O Instituto Cardio Mendes nasceu da convicção de que saúde de qualidade deve ser acessível. Fundado em 2008 pelo Dr. Carlos Eduardo Mendes, somos referência em cardiologia preventiva e diagnóstico cardiovascular no interior paulista.\n\nNosso compromisso vai além do tratamento: acompanhamos cada paciente com atenção individualizada, tecnologia de ponta e uma equipe multidisciplinar.',
                founded_year:       '2008',
                mission:            'Oferecer atendimento cardiológico de excelência com humanização, tecnologia e cuidado integral ao paciente.',
                business_hours:     'Segunda a Sexta: 7h às 19h\nSábado: 8h às 13h',
                phone:              '(18) 3901-0001',
                whatsapp:           '18991230001',
                email:              'contato@cardiomendes.com.br',
                address:            'Av. Coronel José Soares Marcondes, 1200 — Centro\nPresidente Prudente/SP, CEP 19010-080',
                maps_embed:         'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117650.85!2d-51.4583!3d-22.1208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9493a1718c000001%3A0x500ef868479b380!2sPresidente%20Prudente%2C%20SP!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr',
                instagram:          'https://instagram.com/cardiomendes',
                facebook:           'https://facebook.com/cardiomendes',
                linkedin:           '',
                youtube:            '',
                logo_url:           null,
                favicon_url:        null,
                banner_url:         'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=900&q=80',
                banner_alt:         'Equipe médica do Instituto Cardio Mendes',
                gallery:            [
                    'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80',
                    'https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=600&q=80',
                    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80',
                ],
                color_primary:      '#0d9488',
                color_secondary:    '#f0fdfa',
                color_text:         '#0f172a',
                color_background:   '#ffffff',
                seo_title:          'Template MedGuide — Prévia',
                seo_description:    'Prévia do template de site para clínicas MedGuide.',
                seo_keywords:       '',
                seo_slug:           '__preview__',
                og_title:           'Instituto Cardio Mendes',
                og_description:     'Referência em cardiologia no interior paulista.',
                og_image_url:       null,
                robots_index:       false,
                robots_follow:      false,
                google_analytics:   '',
                google_tag_manager: '',
                meta_pixel:         '',
                hotjar:             '',
                google_ads:         '',
                tiktok_pixel:       '',
                custom_css:         '',
                custom_js:          '',
                custom_head:        '',
                cnpj:               '',
            },
            doctors: [
                {
                    professional_id: 1,
                    full_name:       'Dr. Carlos Eduardo Mendes',
                    crm:             '123456',
                    crm_state:       'SP',
                    specialties:     ['Cardiologia', 'Medicina Preventiva'],
                    site_bio:        'Cardiologista com 20 anos de experiência, doutor pela USP e fellow da Sociedade Brasileira de Cardiologia. Especialista em ecocardiografia, Holter e prevenção cardiovascular.',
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
                    site_bio:        'Pediatra formada pela Unicamp com especialização em neonatologia. Mais de 12 anos dedicados ao cuidado integral de crianças e adolescentes.',
                    site_photo_url:  'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&q=80',
                    display_order:   2,
                    show_on_site:    true,
                },
            ],
        },

        'clinica-dr-carlos-presidente-prudente': {
            config: {
                site_name:          'Instituto Cardio Mendes',
                tagline:            'Referência em cardiologia no interior paulista',
                description:        'Especialistas em cardiologia, clínica geral e medicina preventiva em Presidente Prudente.',
                hero_title:         'Cuide do seu coração com quem mais entende',
                hero_subtitle:      'Diagnóstico preciso, tratamento humanizado e agendamento fácil. Sua saúde é nossa prioridade desde 2008.',
                hero_cta:           'Agendar Consulta',
                hero_image_url:     'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=900&q=80',
                about_text:         'O Instituto Cardio Mendes nasceu da convicção de que saúde de qualidade deve ser acessível. Fundado em 2008 pelo Dr. Carlos Eduardo Mendes, somos referência em cardiologia preventiva e diagnóstico cardiovascular no interior paulista.\n\nNosso compromisso vai além do tratamento: acompanhamos cada paciente com atenção individualizada, tecnologia de ponta e uma equipe multidisciplinar.',
                founded_year:       '2008',
                mission:            'Oferecer atendimento cardiológico de excelência com humanização, tecnologia e cuidado integral ao paciente.',
                business_hours:     'Segunda a Sexta: 7h às 19h\nSábado: 8h às 13h',
                phone:              '(18) 3901-0001',
                whatsapp:           '18991230001',
                email:              'contato@cardiomendes.com.br',
                address:            'Av. Coronel José Soares Marcondes, 1200 — Centro\nPresidente Prudente/SP, CEP 19010-080',
                maps_embed:         'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117650.85!2d-51.4583!3d-22.1208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9493a1718c000001%3A0x500ef868479b380!2sPresidente%20Prudente%2C%20SP!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr',
                instagram:          'https://instagram.com/cardiomendes',
                facebook:           'https://facebook.com/cardiomendes',
                linkedin:           '',
                youtube:            '',
                logo_url:           null,
                favicon_url:        null,
                banner_url:         'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=900&q=80',
                banner_alt:         'Equipe médica do Instituto Cardio Mendes',
                gallery:            [
                    'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80',
                    'https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=600&q=80',
                    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80',
                    'https://images.unsplash.com/photo-1583324113626-70df0f4deaab?w=600&q=80',
                    'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=600&q=80',
                    'https://images.unsplash.com/photo-1530026405186-ed1f139313f3?w=600&q=80',
                ],
                color_primary:      '#0d9488',
                color_secondary:    '#f0fdfa',
                color_text:         '#0f172a',
                color_background:   '#ffffff',
                seo_title:          'Instituto Cardio Mendes — Cardiologia em Presidente Prudente',
                seo_description:    'Referência em cardiologia preventiva e diagnóstico cardiovascular. Agendamento online.',
                seo_keywords:       'cardiologia, medicina preventiva, presidente prudente, cardiologista',
                seo_slug:           'clinica-dr-carlos-presidente-prudente',
                og_title:           'Instituto Cardio Mendes',
                og_description:     'Referência em cardiologia no interior paulista. Agende sua consulta online.',
                og_image_url:       null,
                robots_index:       true,
                robots_follow:      true,
                google_analytics:   '',
                google_tag_manager: '',
                meta_pixel:         '',
                hotjar:             '',
                google_ads:         '',
                tiktok_pixel:       '',
                custom_css:         '',
                custom_js:          '',
                custom_head:        '',
                cnpj:               '12.345.678/0001-90',
            },
            doctors: [
                {
                    professional_id: 1,
                    full_name:       'Dr. Carlos Eduardo Mendes',
                    crm:             '123456',
                    crm_state:       'SP',
                    specialties:     ['Cardiologia', 'Medicina Preventiva'],
                    site_bio:        'Cardiologista com 20 anos de experiência, doutor pela USP e fellow da Sociedade Brasileira de Cardiologia. Especialista em ecocardiografia, Holter e prevenção cardiovascular.',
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
                    site_bio:        'Pediatra formada pela Unicamp com especialização em neonatologia. Mais de 12 anos dedicados ao cuidado integral de crianças e adolescentes.',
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
                    site_bio:        'Clínico geral e geriatra com ampla experiência. Formado pela UNESP, com pós-graduação em Geriatria. Realiza consultas de rotina, check-up e acompanhamento de doenças crônicas.',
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
                    site_bio:        'Endocrinologista especializada em diabetes, tireoide e obesidade. Mestre pela FMUSP, com abordagem integrativa.',
                    site_photo_url:  'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&q=80',
                    display_order:   4,
                    show_on_site:    true,
                },
            ],
        },
    };

    /* ================================================================
       ESTADO
    ================================================================ */

    const _state = { slug: null, config: null, doctors: [] };

    /* ================================================================
       ÍCONES DE ESPECIALIDADES
    ================================================================ */

    const SPECIALTY_ICONS = {
        'cardiologia':       '❤️',
        'pediatria':         '👶',
        'ortopedia':         '🦴',
        'dermatologia':      '🩺',
        'neurologia':        '🧠',
        'ginecologia':       '🌸',
        'oftalmologia':      '👁️',
        'psiquiatria':       '💙',
        'endocrinologia':    '⚗️',
        'clínica geral':     '🏥',
        'gastroenterologia': '🔬',
        'urologia':          '💊',
        'reumatologia':      '💎',
        'pneumologia':       '💨',
        'oncologia':         '🎗️',
        'geriatria':         '🌿',
        'nutrologia':        '🥗',
        'default':           '🩻',
    };

    function _getSpecialtyIcon(name) {
        return SPECIALTY_ICONS[name.toLowerCase()] || SPECIALTY_ICONS['default'];
    }

    /* ================================================================
       RESOLVER SLUG
    ================================================================ */

    function _getSlug() {
        const params = new URLSearchParams(window.location.search);
        if (params.get('clinic')) return params.get('clinic');
        const host  = window.location.hostname;
        const parts = host.split('.');
        if (parts.length >= 3 && parts[1] === 'medguide') return parts[0];
        return null;
    }

    /* ================================================================
       BUSCAR DADOS
    ================================================================ */

    async function _fetchClinicData(slug) {
        // MOCK — substituir por fetch real quando backend estiver pronto
        await new Promise(r => setTimeout(r, 600));
        return MOCK_CLINICS[slug || '__preview__'] || null;
    }

    /* ================================================================
       SEO
    ================================================================ */

    function _applySEO(config) {
        if (config.seo_title) document.title = config.seo_title;

        const setMeta = (name, content, prop) => {
            if (!content) return;
            const attr = prop ? 'property' : 'name';
            let el = document.querySelector(`meta[${attr}="${name}"]`);
            if (!el) { el = document.createElement('meta'); el.setAttribute(attr, name); document.head.appendChild(el); }
            el.setAttribute('content', content);
        };

        setMeta('description', config.seo_description);
        setMeta('keywords',    config.seo_keywords);
        setMeta('robots', [
            config.robots_index  !== false ? 'index'  : 'noindex',
            config.robots_follow !== false ? 'follow' : 'nofollow',
        ].join(', '));

        setMeta('og:type',        'website',                                    true);
        setMeta('og:title',       config.og_title || config.seo_title,          true);
        setMeta('og:description', config.og_description || config.seo_description, true);
        setMeta('og:url',         window.location.href,                          true);
        if (config.og_image_url) setMeta('og:image', config.og_image_url, true);

        setMeta('twitter:card',        'summary_large_image');
        setMeta('twitter:title',       config.og_title || config.seo_title);
        setMeta('twitter:description', config.og_description || config.seo_description);

        let canon = document.querySelector('link[rel="canonical"]');
        if (!canon) { canon = document.createElement('link'); canon.rel = 'canonical'; document.head.appendChild(canon); }
        canon.href = window.location.href;

        if (config.favicon_url) {
            let fav = document.querySelector('link[rel="icon"]');
            if (!fav) { fav = document.createElement('link'); fav.rel = 'icon'; document.head.appendChild(fav); }
            fav.href = config.favicon_url;
        }
    }

    /* ================================================================
       FONTES — identidade do template-06
    ================================================================ */

    function _applyFonts(_config) {
        const link = document.createElement('link');
        link.rel  = 'stylesheet';
        link.href = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&display=swap';
        document.head.appendChild(link);
        const root = document.documentElement;
        root.style.setProperty('--font-title', "'Space Grotesk', system-ui, sans-serif");
        root.style.setProperty('--font-body',  "'DM Sans', system-ui, sans-serif");
    }

    /* ================================================================
       CORES
    ================================================================ */

    function _applyColors(config) {
        const r = document.documentElement;
        if (config.color_primary) {
            r.style.setProperty('--color-primary',      config.color_primary);
            r.style.setProperty('--color-primary-dark', _darken(config.color_primary, 0.1));
        }
        if (config.color_secondary)  r.style.setProperty('--color-secondary',  config.color_secondary);
        if (config.color_text)       r.style.setProperty('--color-text',        config.color_text);
        if (config.color_background) r.style.setProperty('--color-background',  config.color_background);
    }

    function _darken(hex, amount) {
        const num = parseInt(hex.replace('#', ''), 16);
        const r = Math.max(0, (num >> 16)         - Math.round(255 * amount));
        const g = Math.max(0, ((num >> 8) & 0xff) - Math.round(255 * amount));
        const b = Math.max(0, (num & 0xff)         - Math.round(255 * amount));
        return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
    }

    /* ================================================================
       INTEGRAÇÕES (analytics, pixels)
    ================================================================ */

    function _applyIntegrations(config) {
        if (config.google_analytics) {
            const s1 = document.createElement('script');
            s1.src = `https://www.googletagmanager.com/gtag/js?id=${config.google_analytics}`;
            s1.async = true;
            document.head.appendChild(s1);
            const s2 = document.createElement('script');
            s2.textContent = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${config.google_analytics}');`;
            document.head.appendChild(s2);
        }
        if (config.google_tag_manager) {
            const id = config.google_tag_manager;
            const s  = document.createElement('script');
            s.textContent = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`;
            document.head.appendChild(s);
        }
        if (config.meta_pixel) {
            const id = config.meta_pixel;
            const s  = document.createElement('script');
            s.textContent = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${id}');fbq('track','PageView');`;
            document.head.appendChild(s);
        }
        if (config.hotjar) {
            const id = config.hotjar;
            const s  = document.createElement('script');
            s.textContent = `(function(h,o,t,j,a,r){h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};h._hjSettings={hjid:${id},hjsv:6};a=o.getElementsByTagName('head')[0];r=o.createElement('script');r.async=1;r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;a.appendChild(r);})(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');`;
            document.head.appendChild(s);
        }
        if (config.tiktok_pixel) {
            const id = config.tiktok_pixel;
            const s  = document.createElement('script');
            s.textContent = `!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load('${id}');ttq.page();}(window,document,'ttq');`;
            document.head.appendChild(s);
        }
    }

    /* ================================================================
       CÓDIGO CUSTOMIZADO
    ================================================================ */

    function _applyCustomCode(config) {
        if (config.custom_head) {
            const div = document.createElement('div');
            div.innerHTML = config.custom_head;
            Array.from(div.childNodes).forEach(n => document.head.appendChild(n.cloneNode(true)));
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

    function _populateSite(config, doctors) {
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

            if (key === 'about_text' || key === 'business_hours' || key === 'address') {
                el.innerHTML = val.replace(/\n/g, '<br>');
            } else {
                el.textContent = val;
            }

            if (key === 'phone')  el.href = 'tel:' + val.replace(/\D/g, '');
            if (key === 'email')  el.href = 'mailto:' + val;
        });

        // WhatsApp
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
            heroImg.alt = config.site_name || '';
        }

        // Banner (sobre section)
        const bannerImg = document.getElementById('banner-img');
        if (bannerImg) {
            bannerImg.src = config.banner_url || 'assets/images/placeholder-hero.svg';
            bannerImg.alt = config.banner_alt || config.site_name || '';
        }

        // Hero accent: founded year
        const heroYear = document.getElementById('hero-founded-year');
        if (heroYear && config.founded_year) heroYear.textContent = config.founded_year;

        // Stats
        const visibleDoctors = doctors.filter(d => d.show_on_site);
        const allSpecs       = [...new Set(visibleDoctors.flatMap(d => d.specialties || []))];

        const statAno = document.getElementById('stat-ano');
        if (statAno && config.founded_year) {
            const age = new Date().getFullYear() - parseInt(config.founded_year, 10);
            statAno.textContent = age > 0 ? age + '+' : config.founded_year;
        }
        const statMed = document.getElementById('stat-medicos');
        if (statMed) statMed.textContent = visibleDoctors.length + '+';

        const statSpec = document.getElementById('stat-especialidades');
        if (statSpec) statSpec.textContent = allSpecs.length + '+';

        // Hero image stat
        const heroStatMed = document.getElementById('hero-stat-medicos');
        if (heroStatMed) heroStatMed.textContent = visibleDoctors.length + '+';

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
            if (config.maps_embed && config.maps_embed.includes('maps.google.com')) {
                const iframe = document.createElement('iframe');
                iframe.src = config.maps_embed;
                iframe.width = '100%';
                iframe.height = '400';
                iframe.style.border = '0';
                iframe.allowFullscreen = true;
                iframe.loading = 'lazy';
                iframe.referrerPolicy = 'no-referrer-when-downgrade';
                mapsContainer.appendChild(iframe);
            } else {
                mapsContainer.innerHTML = `
                    <div class="maps-placeholder">
                        <div class="maps-placeholder-icon">📍</div>
                        <p>Localização em breve</p>
                    </div>`;
            }
        }

        // Grids
        _renderEspecialidades(allSpecs);
        _renderMedicos(visibleDoctors);
        if (config.gallery && config.gallery.length > 0) _renderGaleria(config.gallery);
    }

    function _renderSocialLinks(config) {
        const container = document.getElementById('social-links');
        if (!container) return;
        container.innerHTML = '';
        const networks = [
            { key: 'instagram', label: 'Instagram', icon: '📸' },
            { key: 'facebook',  label: 'Facebook',  icon: '👍' },
            { key: 'linkedin',  label: 'LinkedIn',  icon: '💼' },
            { key: 'youtube',   label: 'YouTube',   icon: '▶️' },
        ];
        networks.forEach(({ key, label, icon }) => {
            if (!config[key]) return;
            const a = document.createElement('a');
            a.href = config[key]; a.target = '_blank'; a.rel = 'noopener noreferrer';
            a.className = 'social-link'; a.setAttribute('aria-label', label);
            a.innerHTML = `<span>${icon}</span>${label}`;
            container.appendChild(a);
        });
    }

    function _renderEspecialidades(specs) {
        const grid = document.getElementById('especialidades-grid');
        if (!grid) return;
        grid.innerHTML = '';
        specs.forEach((spec, i) => {
            const item = document.createElement('div');
            item.className = 'especialidade-item';
            item.setAttribute('role', 'listitem');
            item.setAttribute('data-animate', '');
            item.setAttribute('data-delay', Math.min(i + 1, 5).toString());
            item.innerHTML = `
                <span class="especialidade-icon" aria-hidden="true">${_getSpecialtyIcon(spec)}</span>
                <p class="especialidade-name">${spec}</p>`;
            grid.appendChild(item);
        });
    }

    function _renderMedicos(doctors) {
        const grid = document.getElementById('medicos-grid');
        if (!grid) return;
        grid.innerHTML = '';
        const sorted = [...doctors].sort((a, b) => (a.display_order || 99) - (b.display_order || 99));
        sorted.forEach((doc, i) => {
            const specs = (doc.specialties || [])
                .map(s => `<span class="spec-pill">${s}</span>`).join('');
            const card = document.createElement('div');
            card.className = 'medico-card';
            card.setAttribute('role', 'button');
            card.setAttribute('tabindex', '0');
            card.setAttribute('data-animate', '');
            card.setAttribute('data-delay', Math.min(i + 1, 5).toString());
            card.setAttribute('data-doctor-id', doc.professional_id);
            card.setAttribute('aria-label', `Ver perfil de ${doc.full_name}`);
            card.innerHTML = `
                <div class="medico-card-header">
                    <img src="${doc.site_photo_url || 'assets/images/placeholder-doctor.svg'}"
                         alt="${doc.full_name}" loading="lazy">
                </div>
                <div class="medico-card-body">
                    <p class="medico-card-name">${doc.full_name}</p>
                    ${doc.crm ? `<p class="medico-card-crm">CRM-${doc.crm_state || 'BR'} ${doc.crm}</p>` : ''}
                    <div class="medico-specs">${specs}</div>
                </div>
                <div class="medico-card-footer">
                    <div class="medico-social">
                        <a href="#" class="medico-social-link" aria-label="Instagram">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                        </a>
                        <a href="#" class="medico-social-link" aria-label="LinkedIn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                        </a>
                        <a href="#" class="medico-social-link" aria-label="WhatsApp">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                        </a>
                    </div>
                </div>`;
            card.addEventListener('click', () => _openDoctorProfile(doc.professional_id));
            card.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); _openDoctorProfile(doc.professional_id); }
            });
            grid.appendChild(card);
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
            item.setAttribute('role', 'button');
            item.setAttribute('tabindex', '0');
            item.setAttribute('aria-label', `Ver foto ${i + 1}`);
            item.setAttribute('data-animate', '');
            item.setAttribute('data-delay', Math.min(i + 1, 5).toString());
            item.innerHTML = `
                <img src="${url}" alt="Foto da clínica ${i + 1}" loading="lazy">
                <div class="galeria-item-overlay" aria-hidden="true">🔍</div>`;
            item.addEventListener('click', () => _openLightbox(url));
            item.addEventListener('keydown', e => { if (e.key === 'Enter') _openLightbox(url); });
            grid.appendChild(item);
        });
    }

    /* ================================================================
       LIGHTBOX
    ================================================================ */

    function _openLightbox(url) {
        const lb  = document.getElementById('lightbox');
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
       PERFIL DO MÉDICO (DRAWER)
    ================================================================ */

    function _openDoctorProfile(id) {
        const doctor = _state.doctors.find(d => d.professional_id === id);
        if (!doctor) return;

        const drawer   = document.getElementById('doctor-drawer');
        const backdrop = document.getElementById('doctor-drawer-backdrop');
        if (!drawer) return;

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

        drawer.classList.add('open');
        if (backdrop) { backdrop.classList.add('open'); backdrop.removeAttribute('aria-hidden'); }
        document.body.style.overflow = 'hidden';

        const closeBtn = document.getElementById('doctor-drawer-close');
        if (closeBtn) setTimeout(() => closeBtn.focus(), 50);

        const slugParam   = _state.slug ? `?clinic=${_state.slug}` : '';
        const doctorParam = `doctor=${id}`;
        history.pushState({ doctorId: id }, '', slugParam ? `${slugParam}&${doctorParam}` : `?${doctorParam}`);

        _setupDoctorForm(_state.config, doctor);
    }

    function _closeDoctorProfile(skipPushState) {
        const drawer   = document.getElementById('doctor-drawer');
        const backdrop = document.getElementById('doctor-drawer-backdrop');
        if (!drawer) return;

        drawer.classList.remove('open');
        if (backdrop) { backdrop.classList.remove('open'); backdrop.setAttribute('aria-hidden', 'true'); }
        document.body.style.overflow = '';

        if (!skipPushState) {
            const slugParam = _state.slug ? `?clinic=${_state.slug}` : '';
            history.pushState({}, '', slugParam || window.location.pathname);
        }
    }

    function _setupDoctorForm(config, doctor) {
        const formWrapper = document.querySelector('.drawer-form-wrapper');
        if (!formWrapper) return;

        const prevSuccess = formWrapper.querySelector('#doctor-form-success');
        const prevForm    = formWrapper.querySelector('#doctor-form');
        if (prevSuccess) prevSuccess.classList.add('hidden');
        if (prevForm)    { prevForm.classList.remove('hidden'); prevForm.reset(); }

        const form = formWrapper.querySelector('#doctor-form');
        if (!form) return;
        const freshForm = form.cloneNode(true);
        form.parentNode.replaceChild(freshForm, form);

        freshForm.addEventListener('submit', async e => {
            e.preventDefault();
            if (!_validateForm(freshForm)) return;

            const submitBtn    = freshForm.querySelector('.btn-submit');
            const originalHTML = submitBtn.innerHTML;
            submitBtn.disabled  = true;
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
       INTERAÇÕES
    ================================================================ */

    function _initNav() {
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

    function _initStickyHeader() {
        const header = document.getElementById('site-header');
        if (!header) return;
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 80);
        }, { passive: true });
    }

    function _initSmoothScroll() {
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

    function _initLightbox() {
        const lb    = document.getElementById('lightbox');
        const close = document.getElementById('lightbox-close');
        if (!lb) return;
        if (close) close.addEventListener('click', _closeLightbox);
        lb.addEventListener('click', e => { if (e.target === lb) _closeLightbox(); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') _closeLightbox(); });
    }

    function _initAnimations() {
        if (!('IntersectionObserver' in window)) {
            document.querySelectorAll('[data-animate]').forEach(el => el.classList.add('visible'));
            return;
        }
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
    }

    function _initDrawer() {
        const closeBtn = document.getElementById('doctor-drawer-close');
        if (closeBtn) closeBtn.addEventListener('click', () => _closeDoctorProfile());

        const backdrop = document.getElementById('doctor-drawer-backdrop');
        if (backdrop) backdrop.addEventListener('click', () => _closeDoctorProfile());

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                const drawer = document.getElementById('doctor-drawer');
                if (drawer && drawer.classList.contains('open')) _closeDoctorProfile();
            }
        });

        window.addEventListener('popstate', e => {
            const drawer = document.getElementById('doctor-drawer');
            if (e.state && e.state.doctorId) {
                _openDoctorProfile(e.state.doctorId);
            } else if (drawer && drawer.classList.contains('open')) {
                _closeDoctorProfile(true);
            }
        });
    }

    /* ================================================================
       FORMULÁRIO DE AGENDAMENTO
    ================================================================ */

    function _initForms(config, doctors) {
        const form         = document.getElementById('agendamento-form');
        const successEl    = document.getElementById('form-success');
        const selectSpec   = document.getElementById('form-specialty');
        const selectDoctor = document.getElementById('form-doctor');
        if (!form) return;

        const allSpecs = [...new Set(
            doctors.filter(d => d.show_on_site).flatMap(d => d.specialties || [])
        )];

        if (selectSpec) {
            allSpecs.forEach(spec => {
                const opt = document.createElement('option');
                opt.value = spec; opt.textContent = spec;
                selectSpec.appendChild(opt);
            });
        }
        if (selectDoctor) {
            doctors.filter(d => d.show_on_site)
                   .sort((a, b) => (a.display_order || 99) - (b.display_order || 99))
                   .forEach(doc => {
                       const opt = document.createElement('option');
                       opt.value = doc.professional_id; opt.textContent = doc.full_name;
                       selectDoctor.appendChild(opt);
                   });
        }

        form.addEventListener('submit', async e => {
            e.preventDefault();
            if (!_validateForm(form)) return;

            const submitBtn    = form.querySelector('.btn-submit');
            const originalHTML = submitBtn.innerHTML;
            submitBtn.disabled  = true;
            submitBtn.innerHTML = `<span class="btn-spinner"></span> Enviando...`;

            /* eslint-disable no-unused-vars */
            const _payload = {
                name:      form.querySelector('#form-name').value.trim(),
                phone:     form.querySelector('#form-phone').value.trim(),
                email:     form.querySelector('#form-email')?.value.trim() || '',
                specialty: selectSpec?.value || '',
                doctor_id: selectDoctor?.value || null,
                message:   form.querySelector('#form-message')?.value.trim() || '',
                source:    'site',
            };
            /* eslint-enable */
            // TODO: await fetch(`/api/public/clinics/${_getSlug()}/leads`, { method:'POST', ... })

            await new Promise(r => setTimeout(r, 1500));

            form.classList.add('hidden');
            if (successEl) successEl.classList.remove('hidden');

            setTimeout(() => {
                form.reset(); form.classList.remove('hidden');
                if (successEl) successEl.classList.add('hidden');
                submitBtn.disabled  = false;
                submitBtn.innerHTML = originalHTML;
            }, 8000);
        });
    }

    function _validateForm(form) {
        let valid = true;
        form.querySelectorAll('.field-error').forEach(e => e.remove());
        form.querySelectorAll('.form-control.error').forEach(e => e.classList.remove('error'));

        form.querySelectorAll('[required]').forEach(field => {
            if (!field.value.trim()) {
                field.classList.add('error');
                const err = document.createElement('span');
                err.className = 'field-error'; err.textContent = 'Este campo é obrigatório.';
                field.parentNode.appendChild(err);
                valid = false;
            }
        });

        const privacy = form.querySelector('[name="privacy"]');
        if (privacy && !privacy.checked) {
            const err = document.createElement('span');
            err.className = 'field-error'; err.style.display = 'block';
            err.textContent = 'Você precisa aceitar a Política de Privacidade.';
            privacy.closest('.form-check').appendChild(err);
            valid = false;
        }

        return valid;
    }

    /* ================================================================
       WHATSAPP FLOAT
    ================================================================ */

    function _initWhatsApp(config) {
        const waNumber = '55' + (config.whatsapp || '').replace(/\D/g, '');
        const waMsg    = encodeURIComponent('Olá, vim pelo site! Gostaria de agendar uma consulta.');
        const waHref   = `https://wa.me/${waNumber}?text=${waMsg}`;
        const floatBtn = document.getElementById('whatsapp-float');
        if (floatBtn) floatBtn.href = waHref;
    }

    /* ================================================================
       ERRO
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
        _state.slug    = slug;
        _state.config  = config;
        _state.doctors = doctors;

        _applySEO(config);
        _applyFonts(config);
        _applyColors(config);
        _applyIntegrations(config);
        _applyCustomCode(config);

        _populateSite(config, doctors);

        if (loading) {
            loading.style.opacity    = '0';
            loading.style.transition = 'opacity 0.3s ease';
            setTimeout(() => { loading.style.display = 'none'; }, 300);
        }
        if (content) content.classList.remove('hidden');

        _initNav();
        _initStickyHeader();
        _initSmoothScroll();
        _initLightbox();
        _initAnimations();
        _initDrawer();
        _initForms(config, doctors);
        _initWhatsApp(config);

        // Verificar doctor param na URL (link direto para perfil)
        const params = new URLSearchParams(window.location.search);
        const doctorParam = params.get('doctor');
        if (doctorParam) {
            const id = parseInt(doctorParam, 10);
            if (!isNaN(id)) setTimeout(() => _openDoctorProfile(id), 400);
        }
    }

    document.addEventListener('DOMContentLoaded', init);

    /* ================================================================
       MELHORIAS TEMPLATE-06
    ================================================================ */

    // Copiar social links para o rodapé após renderização
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => {
            const src  = document.getElementById('social-links');
            const dest = document.getElementById('social-links-footer');
            if (src && dest && src.innerHTML.trim()) {
                dest.innerHTML = src.innerHTML;
            }
        }, 800);
    });

})();
