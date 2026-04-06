(function () {
  'use strict';

  /* ============================================================
     Template 07 — "Minimal Trust"
     Arquétipo: ultra-minimalismo centrado em sinais de confiança.
     Tipografia: Plus Jakarta Sans + Outfit
     Paleta fixa: quase monocromática — texto escuro #18181b,
                  superfície #f9fafb, borda #e5e7eb
  ============================================================ */

  // ── Mock data ───────────────────────────────────────────────
  const MOCK_CLINICS = {
    '__preview__': {
      config: {
        site_name:        'Instituto Cardio Mendes',
        tagline:          'Cardiologia de referência em São Paulo',
        description:      'Centro especializado em diagnóstico e tratamento cardiovascular. Tecnologia de ponta e equipe altamente qualificada para cuidar do seu coração.',
        hero_title:       'Seu coração merece o melhor cuidado',
        hero_subtitle:    'Diagnóstico cardiovascular preciso com tecnologia de ponta. Equipe especializada, ambiente acolhedor e atendimento personalizado para você.',
        hero_cta:         'Agendar consulta',
        hero_image_url:   'https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=800&h=1000&fit=crop&q=80',
        about_text:       'O Instituto Cardio Mendes nasceu em 2008 com a missão de oferecer cardiologia de excelência acessível e humanizada. Ao longo de 18 anos, tornamo-nos referência no diagnóstico e tratamento de doenças cardiovasculares no Estado de São Paulo. Nossa equipe combina rigor técnico com atendimento integral — cada paciente é tratado com escuta ativa, transparência e cuidado genuíno. Dispomos de ecocardiografia, teste ergométrico, holter, Mapa e hemodinâmica para diagnósticos precisos e ágeis.',
        founded_year:     '2008',
        mission:          'Ser referência em cardiologia preventiva e curativa, prolongando e melhorando a qualidade de vida de cada paciente.',
        business_hours:   'Seg–Sex 07h–18h | Sáb 08h–12h',
        phone:            '(11) 3045-7890',
        whatsapp:         '5511930457890',
        email:            'contato@institutocardio.com.br',
        address:          'Rua Cardoso de Almeida, 788 — Perdizes, São Paulo – SP',
        maps_embed:       'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1058527940777!2d-46.6540163!3d-23.5489319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1711900000000!5m2!1spt-BR!2sbr',
        instagram:        'https://instagram.com/institutocardio',
        facebook:         'https://facebook.com/institutocardio',
        linkedin:         'https://linkedin.com/company/institutocardio',
        youtube:          '',
        logo_url:         '',
        favicon_url:      '',
        banner_url:       'https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=800&h=1000&fit=crop&q=80',
        banner_alt:       'Instituto Cardio Mendes — sala de exames',
        gallery: [
          { url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop&q=80', alt: 'Recepção do instituto' },
          { url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=600&fit=crop&q=80', alt: 'Equipamentos de diagnóstico' },
          { url: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=800&h=600&fit=crop&q=80', alt: 'Sala de consulta' },
          { url: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&h=600&fit=crop&q=80', alt: 'Corredor do instituto' },
          { url: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&h=600&fit=crop&q=80', alt: 'Consulta cardiológica' },
          { url: 'https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=800&h=600&fit=crop&q=80', alt: 'Ecocardiograma' },
        ],
        color_primary:    '#2563eb',
        color_secondary:  '#eff6ff',
        color_text:       '#18181b',
        color_background: '#ffffff',
        cnpj:             '34.512.890/0001-44',
        seo_title:        'Instituto Cardio Mendes — Cardiologia em São Paulo',
        seo_description:  'Centro especializado em cardiologia em São Paulo. Diagnóstico cardiovascular completo. Agende sua consulta.',
        google_analytics: '',
        meta_pixel:       '',
        custom_css:       '',
        custom_js:        '',
        custom_head:      '',
        robots_index:     true,
      },
      doctors: [
        {
          professional_id: 1,
          full_name:       'Dr. Roberto Mendes',
          crm:             'CRM/SP 87432',
          crm_state:       'SP',
          specialties:     ['Cardiologia', 'Ecocardiografia'],
          site_bio:        'Fundador do Instituto Cardio Mendes. Graduado pela FMUSP com residência em Cardiologia no InCor. Especialista em ecocardiografia e insuficiência cardíaca com mais de 20 anos de experiência clínica. Membro titular da Sociedade Brasileira de Cardiologia (SBC).',
          site_photo_url:  'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&q=80',
          display_order:   1,
          show_on_site:    true,
        },
        {
          professional_id: 2,
          full_name:       'Dra. Fernanda Leal',
          crm:             'CRM/SP 112890',
          crm_state:       'SP',
          specialties:     ['Cardiologia', 'Medicina Preventiva'],
          site_bio:        'Cardiologista formada pela UNICAMP com especialização em prevenção cardiovascular e reabilitação cardíaca. Foco em pacientes de alto risco cardiovascular, hipertensão e dislipidemias. Membro da SBC e pesquisadora associada do InCor.',
          site_photo_url:  'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&q=80',
          display_order:   2,
          show_on_site:    true,
        },
        {
          professional_id: 3,
          full_name:       'Dr. Alexandre Torres',
          crm:             'CRM/SP 134567',
          crm_state:       'SP',
          specialties:     ['Cardiologia Intervencionista', 'Hemodinâmica'],
          site_bio:        'Especialista em cardiologia intervencionista com fellowship no Hospital do Coração (HCor). Vasta experiência em cateterismo cardíaco, angioplastia coronária e implante de stents. Formado pela EPM-UNIFESP.',
          site_photo_url:  'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&q=80',
          display_order:   3,
          show_on_site:    true,
        },
        {
          professional_id: 4,
          full_name:       'Dra. Camila Souza',
          crm:             'CRM/SP 156234',
          crm_state:       'SP',
          specialties:     ['Cardiologia', 'Arritmologia'],
          site_bio:        'Cardiologista com especialização em arritmias cardíacas e dispositivos implantáveis. Experiência em ablação por cateter, implante de marcapasso e desfibriladores. Formada pela USP Ribeirão Preto com fellowship em Arritmologia no InCor.',
          site_photo_url:  'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&q=80',
          display_order:   4,
          show_on_site:    true,
        },
      ],
    },
  };

  // Alias de demo — mesmo dado do preview
  MOCK_CLINICS['instituto-cardio-mendes'] = MOCK_CLINICS['__preview__'];

  // ── Fetch ───────────────────────────────────────────────────
  async function _fetchClinicData(slug) {
    const apiUrl = (window.ENV && window.ENV.API_URL) || '';
    const res    = await fetch(`${apiUrl}/api/public/clinics/${slug}/site`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  // ── Theme ───────────────────────────────────────────────────
  function _applyTheme(config) {
    const root = document.documentElement;

    if (config.color_primary)    root.style.setProperty('--color-primary',    config.color_primary);
    if (config.color_text)       root.style.setProperty('--color-text',       config.color_text);
    if (config.color_background) root.style.setProperty('--color-background', config.color_background);

    // Derivado escuro do primary
    const hex = config.color_primary || '#2563eb';
    root.style.setProperty('--color-primary-dark', _darken(hex, 12));
    root.style.setProperty('--color-on-primary', _isDark(hex) ? '#ffffff' : '#000000');

    // Google Fonts — identidade fixa do template
    if (!document.getElementById('gf-template07')) {
      const link  = document.createElement('link');
      link.id     = 'gf-template07';
      link.rel    = 'stylesheet';
      link.href   = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    }

    // SEO
    document.title = config.seo_title || config.site_name || 'Clínica';
    _setMeta('description', config.seo_description || config.description || '');
    if (config.robots_index === false) _setMeta('robots', 'noindex,nofollow');

    // Favicon
    if (config.favicon_url) {
      let fav = document.querySelector("link[rel='icon']");
      if (!fav) { fav = document.createElement('link'); fav.rel = 'icon'; document.head.appendChild(fav); }
      fav.href = config.favicon_url;
    }

    // Analytics
    if (config.google_analytics) _injectGA(config.google_analytics);
    if (config.meta_pixel)        _injectPixel(config.meta_pixel);
    if (config.custom_head)       document.head.insertAdjacentHTML('beforeend', config.custom_head);
    if (config.custom_css) {
      const s = document.createElement('style');
      s.textContent = config.custom_css;
      document.head.appendChild(s);
    }
  }

  // ── Populate ────────────────────────────────────────────────
  function _populateSite(config) {
    // data-site bindings
    document.querySelectorAll('[data-site]').forEach(el => {
      const key = el.getAttribute('data-site');
      const val = config[key];
      if (val === undefined || val === null || val === '') return;

      if (el.tagName === 'IMG') {
        el.src = val;
        if (config.banner_alt && key === 'banner_url') el.alt = config.banner_alt;
      } else if (el.tagName === 'A') {
        if (key === 'email') {
          el.href = `mailto:${val}`;
          el.textContent = val;
        } else if (key === 'phone') {
          el.href = `tel:${val.replace(/\D/g, '')}`;
          el.textContent = val;
        } else {
          el.href = val;
        }
      } else {
        el.textContent = val;
      }
    });

    // Logo
    const logoImg  = document.getElementById('logo-img');
    const logoText = document.getElementById('logo-text');
    if (config.logo_url) {
      logoImg.src = config.logo_url;
      logoImg.alt = config.site_name || '';
      logoImg.classList.remove('hidden');
      logoText.classList.add('hidden');
    } else {
      logoText.textContent = config.site_name || '';
    }

    // Footer year
    const fyEl = document.getElementById('footer-year');
    if (fyEl) fyEl.textContent = new Date().getFullYear();

    // Footer CNPJ
    const cnpjEl = document.getElementById('footer-cnpj');
    if (cnpjEl && config.cnpj) cnpjEl.textContent = `CNPJ ${config.cnpj}`;

    // Footer nome (col brand)
    const footerNameEl = document.getElementById('footer-name');
    if (footerNameEl) footerNameEl.textContent = config.site_name || '';

    // Footer tagline
    const footerTaglineEl = document.getElementById('footer-tagline');
    if (footerTaglineEl) footerTaglineEl.textContent = config.tagline || '';

    // Footer contato
    const footerPhoneEl = document.getElementById('footer-phone');
    if (footerPhoneEl && config.phone) {
      footerPhoneEl.href = `tel:${config.phone.replace(/\D/g, '')}`;
      footerPhoneEl.textContent = config.phone;
    }
    const footerEmailEl = document.getElementById('footer-email');
    if (footerEmailEl && config.email) {
      footerEmailEl.href = `mailto:${config.email}`;
      footerEmailEl.textContent = config.email;
    }

    // Footer redes sociais
    _renderFooterSocial(config);

    // Footer horários
    const footerHoursEl = document.getElementById('footer-hours');
    if (footerHoursEl && config.business_hours) {
      footerHoursEl.innerHTML = config.business_hours
        .split('|')
        .map(s => `<div class="footer-hours-line">${_esc(s.trim())}</div>`)
        .join('');
    }

    // Maps — validar URL antes de criar iframe
    const mapsEl = document.getElementById('maps-container');
    if (mapsEl) {
      if (config.maps_embed && config.maps_embed.startsWith('https://www.google.com/maps/embed')) {
        const iframe = document.createElement('iframe');
        iframe.src           = config.maps_embed;
        iframe.loading       = 'lazy';
        iframe.allowFullscreen = true;
        iframe.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
        mapsEl.appendChild(iframe);
      } else if (config.address) {
        const q = encodeURIComponent(config.address);
        const iframe = document.createElement('iframe');
        iframe.src     = `https://maps.google.com/maps?q=${q}&output=embed`;
        iframe.loading = 'lazy';
        mapsEl.appendChild(iframe);
      } else {
        mapsEl.innerHTML = `<div class="maps-placeholder">Mapa não disponível</div>`;
      }
    }

    // Social links (seção contato)
    const socialEl = document.getElementById('social-links');
    if (socialEl) {
      const networks = [
        { key: 'instagram', label: 'Instagram', icon: _iconInstagram() },
        { key: 'facebook',  label: 'Facebook',  icon: _iconFacebook()  },
        { key: 'linkedin',  label: 'LinkedIn',  icon: _iconLinkedin()  },
        { key: 'youtube',   label: 'YouTube',   icon: _iconYoutube()   },
      ];
      socialEl.innerHTML = '';
      networks.forEach(({ key, label, icon }) => {
        if (!config[key]) return;
        const a = document.createElement('a');
        a.href      = config[key];
        a.target    = '_blank';
        a.rel       = 'noopener noreferrer';
        a.className = 'social-link';
        a.setAttribute('aria-label', label);
        a.innerHTML = `${icon}<span>${label}</span>`;
        socialEl.appendChild(a);
      });
    }

    // Hero banner image
    const bannerImg = document.getElementById('banner-img');
    if (bannerImg && config.hero_image_url) {
      bannerImg.src = config.hero_image_url;
      bannerImg.alt = config.site_name || '';
    } else if (bannerImg && config.banner_url) {
      bannerImg.src = config.banner_url;
      bannerImg.alt = config.banner_alt || config.site_name || '';
    }

    // Hero trust cards — fundação / experiência
    const foundedEl = document.getElementById('hero-founded');
    if (foundedEl && config.founded_year) {
      const years = new Date().getFullYear() - parseInt(config.founded_year, 10);
      foundedEl.textContent = `${years} anos`;
    }

    // Stats strip — anos
    const statsYears = document.getElementById('stats-years');
    if (statsYears && config.founded_year) {
      const y = new Date().getFullYear() - parseInt(config.founded_year, 10);
      statsYears.textContent = `${y}+`;
    }

    // Topbar — primeira linha de horário
    const topbarHoursEl = document.getElementById('topbar-hours');
    if (topbarHoursEl && config.business_hours) {
      const firstLine = config.business_hours.split('|')[0].trim();
      topbarHoursEl.textContent = firstLine;
    }

    // Topbar — telefone e email
    const topbarPhoneEl = document.getElementById('topbar-phone');
    if (topbarPhoneEl && config.phone) topbarPhoneEl.textContent = config.phone;
    const topbarEmailEl = document.getElementById('topbar-email');
    if (topbarEmailEl && config.email) topbarEmailEl.textContent = config.email;

    // Hours strip (info-hours na seção contato)
    const hoursEl = document.querySelector('.info-hours');
    if (hoursEl && config.business_hours) {
      hoursEl.innerHTML = config.business_hours
        .split('|')
        .map(s => `<div class="hours-line"><span>${s.trim()}</span></div>`)
        .join('');
    }
  }

  // ── Especialidades ──────────────────────────────────────────
  function _renderEspecialidades(doctors) {
    const grid = document.getElementById('especialidades-grid');
    if (!grid) return;

    const seen = new Set();
    const specs = [];
    doctors.forEach(d => {
      if (!d.show_on_site) return;
      (d.specialties || []).forEach(s => {
        if (!seen.has(s)) { seen.add(s); specs.push(s); }
      });
    });

    grid.innerHTML = specs.length
      ? specs.map(s => `
          <div class="esp-card">
            <span class="esp-dot"></span>
            <span class="esp-name">${_esc(s)}</span>
          </div>`).join('')
      : '<p style="padding:1.5rem;color:var(--color-muted)">Em breve.</p>';

    // Popula select de especialidade no form
    const sel = document.getElementById('form-specialty');
    if (sel) {
      const opt0 = sel.querySelector('option[value=""]');
      sel.innerHTML = '';
      if (opt0) sel.appendChild(opt0);
      specs.forEach(s => {
        const o = document.createElement('option');
        o.value = s; o.textContent = s;
        sel.appendChild(o);
      });
    }
  }

  // ── Médicos ─────────────────────────────────────────────────
  function _renderMedicos(doctors) {
    const grid = document.getElementById('medicos-grid');
    if (!grid) return;

    const visible = doctors.filter(d => d.show_on_site);
    if (!visible.length) { grid.innerHTML = '<p style="padding:1.5rem;color:var(--color-muted)">Em breve.</p>'; return; }

    grid.innerHTML = visible.map(d => {
      const photo    = d.site_photo_url || 'assets/images/placeholder-doctor.svg';
      const specs    = (d.specialties || []).map(s => `<span class="spec-pill">${_esc(s)}</span>`).join('');
      const crmLabel = [d.crm, d.crm_state].filter(Boolean).join('/');

      return `
        <div class="doctor-row" data-doctor-id="${d.professional_id}" role="button" tabindex="0" aria-label="Ver perfil de ${_esc(d.full_name)}">
          <img src="${_esc(photo)}" alt="${_esc(d.full_name)}" class="doctor-row-photo"
               onerror="this.src='assets/images/placeholder-doctor.svg'">
          <div class="doctor-row-info">
            <div class="doctor-row-name">${_esc(d.full_name)}</div>
            <div class="doctor-row-crm">${_esc(crmLabel)}</div>
            <div class="doctor-row-specs">${specs}</div>
          </div>
          <div class="doctor-row-social">
            <a href="#" class="doctor-social-btn" aria-label="Instagram" onclick="return false">
              ${_iconInstagram(14)}
            </a>
            <a href="#" class="doctor-social-btn" aria-label="LinkedIn" onclick="return false">
              ${_iconLinkedin(14)}
            </a>
            <a href="#" class="doctor-social-btn" aria-label="WhatsApp" onclick="return false">
              ${_iconWhatsApp(14)}
            </a>
          </div>
          <button class="doctor-row-btn" data-doctor-id="${d.professional_id}">
            Agendar →
          </button>
        </div>`;
    }).join('');

    // Popula select de médico no form
    const sel = document.getElementById('form-doctor');
    if (sel) {
      const opt0 = sel.querySelector('option[value=""]');
      sel.innerHTML = '';
      if (opt0) sel.appendChild(opt0);
      visible.forEach(d => {
        const o = document.createElement('option');
        o.value       = d.professional_id;
        o.textContent = d.full_name;
        sel.appendChild(o);
      });
    }
  }

  // ── Galeria ─────────────────────────────────────────────────
  function _renderGaleria(gallery) {
    if (!gallery || !gallery.length) return;

    const section = document.getElementById('galeria');
    const grid    = document.getElementById('galeria-grid');
    if (!section || !grid) return;

    section.classList.remove('hidden');
    grid.innerHTML = gallery.map((item, i) => {
      const src = typeof item === 'string' ? item : (item.url || item.src || '');
      const alt = typeof item === 'object' ? (item.alt || `Foto ${i + 1}`) : `Foto ${i + 1}`;
      return `<div class="galeria-item" data-lightbox="${_esc(src)}">
        <img src="${_esc(src)}" alt="${_esc(alt)}" loading="lazy">
      </div>`;
    }).join('');
  }

  // ── Nav ─────────────────────────────────────────────────────
  function _initNav() {
    const burger   = document.getElementById('burger-btn');
    const navMob   = document.getElementById('nav-mobile');
    const header   = document.getElementById('site-header');

    if (burger && navMob) {
      burger.addEventListener('click', () => {
        navMob.classList.toggle('open');
        burger.setAttribute('aria-expanded', navMob.classList.contains('open'));
      });
      navMob.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => navMob.classList.remove('open'));
      });
    }

    // Sticky border on scroll
    if (header) {
      window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 10);
      }, { passive: true });
    }
  }

  // ── Animations ──────────────────────────────────────────────
  function _initAnimations() {
    const els = document.querySelectorAll('[data-animate]');
    if (!els.length) return;

    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    els.forEach(el => io.observe(el));
  }

  // ── Lightbox ─────────────────────────────────────────────────
  function _initLightbox() {
    const box = document.createElement('div');
    box.id        = 'lightbox';
    box.className = 'lightbox';
    box.innerHTML = `<button id="lightbox-close" class="lightbox-close" aria-label="Fechar">✕</button><img id="lightbox-img" src="" alt="">`;
    document.body.appendChild(box);

    const img   = box.querySelector('img');
    const close = box.querySelector('.lightbox-close');

    function open(src) {
      img.src = src;
      box.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeLb() {
      box.classList.remove('open');
      document.body.style.overflow = '';
    }

    document.addEventListener('click', e => {
      const item = e.target.closest('[data-lightbox]');
      if (item) open(item.dataset.lightbox);
    });
    close.addEventListener('click', closeLb);
    box.addEventListener('click', e => { if (e.target === box) closeLb(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
  }

  // ── Forms ────────────────────────────────────────────────────
  function _initForms(config) {
    const form    = document.getElementById('agendamento-form');
    const success = document.getElementById('form-success');

    if (form) {
      form.addEventListener('submit', async e => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        if (btn) { btn.disabled = true; btn.textContent = 'Enviando…'; }

        const data = Object.fromEntries(new FormData(form));
        const slug = _getSlug();

        try {
          if (slug && slug !== '__preview__') {
            const apiUrl = (window.ENV && window.ENV.API_URL) || '';
            await fetch(`${apiUrl}/api/public/clinics/${slug}/agendamento`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(data),
            });
          }
          form.classList.add('hidden');
          if (success) success.classList.remove('hidden');
        } catch {
          if (btn) { btn.disabled = false; btn.textContent = 'Enviar solicitação'; }
          alert('Erro ao enviar. Tente novamente ou entre em contato por telefone.');
        }
      });
    }

    // Drawer form
    const dForm    = document.getElementById('doctor-form');
    const dSuccess = document.getElementById('doctor-form-success');

    if (dForm) {
      dForm.addEventListener('submit', async e => {
        e.preventDefault();
        const btn = dForm.querySelector('button[type="submit"]');
        if (btn) { btn.disabled = true; btn.textContent = 'Enviando…'; }

        const data = Object.fromEntries(new FormData(dForm));
        const slug = _getSlug();

        try {
          if (slug && slug !== '__preview__') {
            const apiUrl = (window.ENV && window.ENV.API_URL) || '';
            await fetch(`${apiUrl}/api/public/clinics/${slug}/agendamento`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(data),
            });
          }
          dForm.classList.add('hidden');
          if (dSuccess) dSuccess.classList.remove('hidden');
        } catch {
          if (btn) { btn.disabled = false; btn.textContent = 'Enviar'; }
        }
      });
    }
  }

  // ── WhatsApp ─────────────────────────────────────────────────
  function _initWhatsApp(config) {
    const btn = document.getElementById('whatsapp-float');
    if (!btn || !config.whatsapp) { if (btn) btn.classList.add('hidden'); return; }
    const msg = encodeURIComponent(`Olá! Gostaria de agendar uma consulta no ${config.site_name || 'instituto'}.`);
    btn.href   = `https://wa.me/${config.whatsapp}?text=${msg}`;
    btn.target = '_blank';
    btn.rel    = 'noopener noreferrer';
  }

  // ── Drawer ───────────────────────────────────────────────────
  function _initDrawer(doctors) {
    const backdrop = document.getElementById('doctor-drawer-backdrop');
    const drawer   = document.getElementById('doctor-drawer');
    const closeBtn = drawer && drawer.querySelector('.drawer-close-btn');
    const imgEl    = document.getElementById('drawer-doctor-img');
    const nameEl   = document.getElementById('drawer-doctor-name');
    const specsEl  = document.getElementById('drawer-specs');
    const bioEl    = drawer && drawer.querySelector('.drawer-bio');

    if (!backdrop || !drawer) return;

    function open(doctorId) {
      const d = doctors.find(x => String(x.professional_id) === String(doctorId));
      if (!d) return;

      if (imgEl) {
        imgEl.src = d.site_photo_url || 'assets/images/placeholder-doctor.svg';
        imgEl.alt = d.full_name;
        imgEl.onerror = () => { imgEl.src = 'assets/images/placeholder-doctor.svg'; };
      }
      if (nameEl) nameEl.textContent = d.full_name;
      if (specsEl) {
        specsEl.innerHTML = (d.specialties || [])
          .map(s => `<span class="spec-pill">${_esc(s)}</span>`)
          .join('');
      }
      if (bioEl) bioEl.textContent = d.site_bio || '';

      // Pré-seleciona médico no form do drawer
      const drSel = document.getElementById('form-doctor');
      if (drSel) drSel.value = d.professional_id;

      backdrop.classList.add('open');
      drawer.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function close() {
      backdrop.classList.remove('open');
      drawer.classList.remove('open');
      document.body.style.overflow = '';
    }

    // Delegação de eventos nos rows e botões de médico
    document.addEventListener('click', e => {
      const row = e.target.closest('.doctor-row');
      const btn = e.target.closest('[data-doctor-id]');
      // Não abrir drawer ao clicar nos ícones sociais
      if (e.target.closest('.doctor-row-social')) return;
      const id  = btn ? btn.dataset.doctorId : (row ? row.dataset.doctorId : null);
      if (id) { e.preventDefault(); open(id); }
    });

    backdrop.addEventListener('click', close);
    if (closeBtn) closeBtn.addEventListener('click', close);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  // ── Depoimentos ─────────────────────────────────────────────
  function _renderDepoimentos() {
    const grid = document.querySelector('.depoimentos-grid');
    if (!grid) return;

    const starsSvg = `<svg width="72" height="12" viewBox="0 0 72 12" fill="var(--color-primary)" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      ${[0,1,2,3,4].map(i => `<path d="M${6+i*14} 0.5l1.2 3.6h3.8l-3.1 2.2 1.2 3.6-3.1-2.2-3.1 2.2 1.2-3.6-3.1-2.2h3.8z"/>`).join('')}
    </svg>`;

    const depos = [
      {
        text:     'Diagnóstico preciso e atendimento humanizado. O Dr. Roberto identificou minha arritmia em uma única consulta depois de meses sem diagnóstico. Gratidão enorme.',
        name:     'Maria S.',
        location: 'São Paulo, SP',
        photo:    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&q=80',
      },
      {
        text:     'A Dra. Fernanda me acompanha há 3 anos no controle da hipertensão. Explica cada detalhe com paciência e sempre está disponível para tirar dúvidas.',
        name:     'João F.',
        location: 'Perdizes, SP',
        photo:    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop&q=80',
      },
      {
        text:     'Realizei o cateterismo com o Dr. Alexandre. Profissionalismo impecável, equipe acolhedora e recuperação muito tranquila. Recomendo sem hesitar.',
        name:     'Carla M.',
        location: 'Pompéia, SP',
        photo:    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=64&h=64&fit=crop&q=80',
      },
    ];

    grid.innerHTML = depos.map(d => `
      <div class="depo-card" data-animate="" data-delay="2">
        <div class="depo-stars">${starsSvg}</div>
        <p class="depo-text">${_esc(d.text)}</p>
        <div class="depo-author">
          <div class="depo-avatar">
            <img src="${_esc(d.photo)}" alt="${_esc(d.name)}" loading="lazy"
                 onerror="this.style.display='none';this.parentElement.textContent='${_esc(d.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2))}'">
          </div>
          <div>
            <div class="depo-name">${_esc(d.name)}</div>
            <div class="depo-location">${_esc(d.location)}</div>
          </div>
        </div>
      </div>`).join('');
  }

  // ── Footer social ────────────────────────────────────────────
  function _renderFooterSocial(config) {
    const el = document.getElementById('footer-social');
    if (!el) return;
    const networks = [
      { key: 'instagram', label: 'Instagram', icon: _iconInstagram(16) },
      { key: 'facebook',  label: 'Facebook',  icon: _iconFacebook(16)  },
      { key: 'linkedin',  label: 'LinkedIn',  icon: _iconLinkedin(16)  },
    ];
    el.innerHTML = '';
    networks.forEach(({ key, label, icon }) => {
      if (!config[key]) return;
      const a = document.createElement('a');
      a.href      = config[key];
      a.target    = '_blank';
      a.rel       = 'noopener noreferrer';
      a.className = 'footer-social-btn';
      a.setAttribute('aria-label', label);
      a.innerHTML = icon;
      el.appendChild(a);
    });
  }

  // ── SVG Icons ────────────────────────────────────────────────
  function _iconInstagram(size = 16) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`;
  }
  function _iconFacebook(size = 16) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`;
  }
  function _iconLinkedin(size = 16) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`;
  }
  function _iconWhatsApp(size = 16) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;
  }
  function _iconYoutube(size = 16) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>`;
  }

  // ── Helpers ──────────────────────────────────────────────────
  function _getSlug() {
    const params = new URLSearchParams(window.location.search);
    const slug   = params.get('clinic');
    if (slug) return slug;

    const host  = window.location.hostname;
    const parts = host.split('.');
    if (parts.length >= 3 && parts[0] !== 'www' && parts[0] !== 'template') return parts[0];

    return '__preview__';
  }

  function _esc(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function _setMeta(name, content) {
    let el = document.querySelector(`meta[name="${name}"]`);
    if (!el) { el = document.createElement('meta'); el.name = name; document.head.appendChild(el); }
    el.content = content;
  }

  function _darken(hex, pct) {
    const n   = parseInt(hex.replace('#', ''), 16);
    const r   = Math.max(0, (n >> 16) - Math.round(2.55 * pct));
    const g   = Math.max(0, ((n >> 8) & 0xff) - Math.round(2.55 * pct));
    const b   = Math.max(0, (n & 0xff) - Math.round(2.55 * pct));
    return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
  }

  function _isDark(hex) {
    const n = parseInt(hex.replace('#', ''), 16);
    const r = (n >> 16) & 0xff;
    const g = (n >> 8)  & 0xff;
    const b =  n        & 0xff;
    return (0.299 * r + 0.587 * g + 0.114 * b) < 128;
  }

  function _injectGA(id) {
    if (!id || document.getElementById('ga-script')) return;
    const s = document.createElement('script');
    s.id  = 'ga-script';
    s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    s.async = true;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id);
  }

  function _injectPixel(id) {
    if (!id || document.getElementById('fbpx-script')) return;
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.id='fbpx-script';t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    window.fbq('init', id);
    window.fbq('track', 'PageView');
  }

  // ── Init ─────────────────────────────────────────────────────
  async function init() {
    const loadingEl = document.getElementById('site-loading');
    const errorEl   = document.getElementById('site-error');
    const contentEl = document.getElementById('site-content');

    const slug = _getSlug();
    let data;

    try {
      if (slug === '__preview__' || MOCK_CLINICS[slug]) {
        data = MOCK_CLINICS[slug] || MOCK_CLINICS['__preview__'];
      } else {
        data = await _fetchClinicData(slug);
      }
    } catch (err) {
      console.error('[template-07] Erro ao carregar dados:', err);
      if (loadingEl) loadingEl.classList.add('hidden');
      if (errorEl)   errorEl.classList.remove('hidden');
      return;
    }

    const { config, doctors } = data;

    try {
      _applyTheme(config);
      _populateSite(config);
      _renderEspecialidades(doctors);
      _renderMedicos(doctors);
      _renderGaleria(config.gallery || []);
      _renderDepoimentos();
      _initNav();
      _initLightbox();
      _initForms(config);
      _initWhatsApp(config);
      _initDrawer(doctors);
    } catch (err) {
      console.error('[template-07] Erro ao renderizar:', err);
    }

    if (loadingEl) loadingEl.classList.add('hidden');
    if (contentEl) contentEl.classList.remove('hidden');

    // Inicia animações após revelar o conteúdo para que o
    // IntersectionObserver detecte corretamente os elementos visíveis
    requestAnimationFrame(() => _initAnimations());

    if (config.custom_js) {
      try { new Function(config.custom_js)(); } catch {}
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
