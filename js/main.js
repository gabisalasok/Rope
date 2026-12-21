(() => {
  'use strict';

  // 1. Ayudantes, banderas y tokens de movimiento
  const d = document;
  const html = d.documentElement;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const safe = (fn) => { try { fn(); } catch (e) { console.warn('[rope]', e); } };

  // Reemplazar con el número real de WhatsApp con código de país (solo dígitos, ej. 54911XXXXXXXX)
  const WA_NUMBER = '';

  const M = {
    ease: 'power4.out',
    easeIO: 'expo.inOut',
    pop: 'back.out(1.2)',
    dur: 0.65,
    stagger: 0.06,
    dist: 28,
    lerp: 0.12
  };

  if (!hasGSAP) html.classList.remove('js');
  else {
    gsap.registerPlugin(ScrollTrigger);
    if (window.SplitText) gsap.registerPlugin(SplitText);
    ScrollTrigger.config({ ignoreMobileResize: true });
  }

  // 2. Lenis + reloj compartido para marquesina 50-50 Grind
  let lenis = null;
  const tickers = new Set();
  safe(() => {
    if (RM || typeof window.Lenis === 'undefined' || !M.lerp) return;
    lenis = new Lenis({ lerp: M.lerp, smoothWheel: true });
    if (hasGSAP) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => {
        lenis.raf(t * 1000);
        tickers.forEach((fn) => fn(Math.min(0.05, gsap.ticker.deltaRatio() / 60)));
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      let last = performance.now();
      const loop = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        lenis.raf(now);
        tickers.forEach((fn) => fn(dt));
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  });

  if ((!lenis || !hasGSAP) && !RM) {
    let last = performance.now();
    const fallbackTick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!lenis) tickers.forEach((fn) => fn(dt));
      requestAnimationFrame(fallbackTick);
    };
    requestAnimationFrame(fallbackTick);
  }

  const scrollBoost = (cap, damp) => {
    const s = { dir: 1, boost: 0, lastY: window.scrollY };
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const diff = y - s.lastY;
      if (diff !== 0) {
        s.dir = diff > 0 ? 1 : -1;
        s.boost = Math.min(cap, s.boost + Math.abs(diff) * 0.25);
      }
      s.lastY = y;
    }, { passive: true });
    return s;
  };

  // 3. Módulos funcionales que sirven siempre (sin GSAP y con Reducir movimiento)
  const I18N = {
    es: {
      skip: 'Ir al contenido',
      menuBtn: 'Menú',
      nav1: 'Skate', nav2: 'Ropa', nav3: 'Dogs', nav4: 'Gallery', nav5: 'Quiénes somos',
      nav1f: 'Skate', nav2f: 'Ropa', nav3f: 'Dogs', nav4f: 'Gallery', nav5f: 'Quiénes somos',
      heroEye: 'ROPE · Skate & Rock',
      h1a: 'Cultura', h1b: 'antes que', h1c: 'consumo.',
      heroLead: 'Rope que chanta no muerde. Prendas urbanas nacidas del skate, el rock y la calle, pensadas para usar todos los días.',
      heroTrust: 'Prendas a $30.000 · Llevando 2 en Formosa: $50.000 · 15% para perros de la calle',
      ctaMain: 'Encargar prenda',
      ctaMainCard: 'Encargar prenda', ctaMainCard2: 'Encargar prenda', ctaMainCard3: 'Encargar prenda', ctaMainCard4: 'Encargar prenda',
      ctaMainEnd: 'Encargar prenda', ctaMob: 'Encargar prenda',
      ctaSec: 'Ver catálogo',
      ropaK: 'Nueva colección',
      ropaH2: 'Indumentaria <span class="clave">ROPE</span>',
      ropaSub: 'Cada prenda está a $30.000 con bolsa reutilizable incluida y el 15% destinado a perros de la calle.',
      pack1t: 'Retiro en Formosa: 2 por $50.000',
      pack1d: 'Te queda a $25.000 cada una en entrega local. Regla transparente, no acumulable.',
      pack2t: 'Con envío: 2 por $60.000',
      pack2d: 'Incluye envío bonificado (ref. $10.000). Aplica a cualquier combinación de 2 prendas.',
      packCta: 'Encargar 2 prendas',
      stock20: 'Stock: 20 u.',
      p1t: '01 · Remera Institucional', p1d: 'Algodón de corte urbano con estampa frontal O | ROPE y etiqueta interior.',
      p2t: '02 · Remera Tag Negra', p2d: 'Remera negra de calce cómodo con estampa tag ROPE en amarillo y naranja.',
      p3t: '03 · Remera Tag Blanca', p3d: 'Base blanca con el tag ROPE al frente en amarillo, rojo y negro.',
      p4t: '04 · Short Deportivo ROPE', p4d: 'Liviano y fresco para sesionar cómodo, con estampa O | ROPE en la pierna izquierda.',
      skateK: 'Nuestra vibra',
      skateH2: 'Hecho para la calle',
      pl1t: 'Caerse y volver a intentar', pl1d: 'Plazas, cemento y sesiones entre amigos. Disfrutar la tabla a tu ritmo, sea el truco que sea.',
      pl2t: 'Sonido propio', pl2d: 'Punk, hardcore, skate punk y bandas locales de sala de ensayo. Música, fanzines y arte por gusto.',
      pl3t: 'Buena onda real', pl3d: 'Compartir lo que sabemos, sumar gente nueva y tirar todos para adelante sin vueltas.',
      pl4t: 'Respeto por todos', pl4d: 'Espacios abiertos para disfrutar sin mala vibra, cuidando también a los animales del barrio.',
      bag1: 'Todas', bag2: 'Logo Tuerca', bag3: 'Logo Vertical',
      dogsK: 'Dogs · Impacto directo y bolsas reutilizables',
      dogsH2: 'Los animales no son un accesorio',
      dogsLead: 'Tu compra incluye nuestras bolsas de tela reutilizables ROPE y suma ayuda concreta para los perros de la calle.',
      dogsPctText: 'El 15% del total de tu compra se destina a alimento, agua limpia, abrigos y mantas para los perros de la calle.',
      dogsLi1: 'Bolsas de tela reutilizables ROPE con tu prenda para no sumar plásticos.',
      dogsLi2: 'Apoyo directo en alimento, agua, mantas y abrigos, más castración y adopción responsable.',
      dogsLi3: 'Accesorios pensados para la comodidad y seguridad real del perro en la calle.',
      galK: 'Gallery',
      galH2: 'Sesiones <span class="clave">en la calle</span>',
      prev: 'Anterior', next: 'Siguiente',
      manK: 'Quiénes somos',
      manH2: 'Qué es ROPE Skate & Rock',
      siH: 'Nuestra historia',
      si1: 'Nacimos del skate, el rock y las ganas de hacer las cosas por cuenta propia (DIY).',
      si2: 'Diseñamos y estampamos tandas chicas de 20 unidades, aprendiendo en cada tirada con artistas y talleres amigos.',
      noH: 'Cómo trabajamos',
      no1: 'Cuidamos el algodón, las estampas y el calce para que cada prenda dure y se pueda usar todos los días.',
      no2: 'Nos manejamos con trato directo, buena onda y respeto por las personas y los animales.',
      q1: '¿Cómo se destina el 15% para los perros de la calle?',
      a1: 'El 15% del total de cada compra va directo a alimento, agua, abrigos y mantas para perros en situación de calle, además de bancar bolsas reutilizables con tu pedido.',
      q2: '¿Tengo que andar en skate para usar ROPE?',
      a2: 'Para nada. Si te copa la onda y nuestras prendas, ya sos parte.',
      q3: '¿Cómo encargo y cómo funciona la regla de 2 prendas?',
      a3: 'Tocás “Encargar prenda” y te abre WhatsApp con el modelo elegido. Cada prenda sale $30.000; llevando 2 en Formosa quedan en $50.000 ($25.000 c/u) o 2 por $60.000 con envío bonificado (regla no acumulable).',
      q4: '¿Puedo sumar mi arte, fotos o banda?',
      a4: 'Sí, obvio. Escribinos directo y charlamos para armar algo juntos.',
      conK: 'Contacto directo',
      conH2: 'Escribinos sin vueltas',
      conLead: 'Consultanos por talles, stock o envíos. Te respondemos al toque con la mejor onda.',
      conCity: 'Base:',
      conCityVal: 'Formosa, Argentina',
      conNote: 'Prendas a $30.000 · Regla de 2 u.: $50.000 en Formosa o $60.000 con envío bonificado.',
      backTop: 'Volver arriba',
      footClaim: 'ROPE Skate & Rock · Cultura antes que consumo · Rope que chanta no muerde.'
    },
    en: {
      skip: 'Skip to content',
      menuBtn: 'Menu',
      nav1: 'Skate', nav2: 'Gear', nav3: 'Dogs', nav4: 'Gallery', nav5: 'About us',
      nav1f: 'Skate', nav2f: 'Gear', nav3f: 'Dogs', nav4f: 'Gallery', nav5f: 'About us',
      heroEye: 'ROPE · Skate & Rock',
      h1a: 'Culture', h1b: 'before', h1c: 'consumption.',
      heroLead: 'Rope cuts no corners. Street apparel born from skate, rock and the streets, made for everyday wear.',
      heroTrust: 'Garments $30,000 · Any 2 in Formosa: $50,000 · 15% for street dogs',
      ctaMain: 'Order gear',
      ctaMainCard: 'Order gear', ctaMainCard2: 'Order gear', ctaMainCard3: 'Order gear', ctaMainCard4: 'Order gear',
      ctaMainEnd: 'Order gear', ctaMob: 'Order gear',
      ctaSec: 'See catalog',
      ropaK: 'New drop',
      ropaH2: 'ROPE <span class="clave">Gear</span>',
      ropaSub: 'Each garment is $30,000 with a reusable ROPE tote included and 15% going to street dogs.',
      pack1t: 'Formosa pickup: 2 for $50,000',
      pack1d: '$25,000 each on local handoff. Clear single rule, non-stackable.',
      pack2t: 'With shipping: 2 for $60,000',
      pack2d: 'Shipping included (ref. $10,000). Valid for any mix of 2 pieces.',
      packCta: 'Order 2 pieces',
      stock20: 'Stock: 20 pcs',
      p1t: '01 · Institutional Tee', p1d: 'Everyday street fit in combed cotton with O | ROPE chest print and woven tag.',
      p2t: '02 · Black Tag Tee', p2d: 'Comfy black tee finished with yellow and orange ROPE tag print.',
      p3t: '03 · White Tag Tee', p3d: 'Clean white base with the yellow, red and black ROPE tag across the chest.',
      p4t: '04 · ROPE Mesh Short', p4d: 'Light and breathable to skate comfortably, finished with O | ROPE left-leg print.',
      skateK: 'Our vibe',
      skateH2: 'Built for the street',
      pl1t: 'Fall & get back up', pl1d: 'Spots, concrete and sessions with friends. Enjoying the board at your own pace.',
      pl2t: 'Our own sound', pl2d: 'Punk, hardcore, skate punk and local bands. Music, zines and art just for the love of it.',
      pl3t: 'Good energy', pl3d: 'Sharing what we know, welcoming new faces and moving forward together.',
      pl4t: 'Respect all around', pl4d: 'Open spaces with zero bad vibes, looking out for neighborhood dogs too.',
      bag1: 'All 4', bag2: 'Hex Nut', bag3: 'Vertical Logo',
      dogsK: 'Dogs · Direct impact & reusable totes',
      dogsH2: 'Animals are not an accessory',
      dogsLead: 'Your order includes our reusable ROPE cloth totes and sends real aid to street dogs.',
      dogsPctText: '15% of your total purchase goes straight to food, clean water, coats and blankets for street dogs.',
      dogsLi1: 'Reusable ROPE cloth totes included with your gear to cut out single-use bags.',
      dogsLi2: 'Direct help with food, water, blankets and coats, plus spaying and responsible adoption.',
      dogsLi3: 'Gear designed around genuine comfort and safety for dogs on the street.',
      galK: 'Gallery',
      galH2: 'Street <span class="clave">sessions</span>',
      prev: 'Prev', next: 'Next',
      manK: 'Who we are',
      manH2: 'What ROPE Skate & Rock is',
      siH: 'Our story',
      si1: 'We started from skate, rock and the drive to make things ourselves (DIY).',
      si2: 'We design and print small batches of 20 pieces, learning with independent artists and shops along the way.',
      noH: 'How we work',
      no1: 'We take care with fabric, ink and fit so every piece lasts for daily sessions.',
      no2: 'Direct, friendly communication and genuine respect for people and animals.',
      q1: 'How is the 15% for street dogs used?',
      a1: '15% of every purchase goes directly toward food, clean water, coats and blankets for stray dogs, plus reusable totes packed with your order.',
      q2: 'Do I have to skate to wear ROPE?',
      a2: 'Not at all. If you vibe with the style and clothes, you are already part of it.',
      q3: 'How do I order and how does the 2-piece rule work?',
      a3: 'Hit “Order gear” to open WhatsApp with your model. Singles are $30,000; any 2 in Formosa are $50,000 ($25,000 each) or 2 for $60,000 with shipping included (non-stackable).',
      q4: 'Can I collaborate with art, photos or music?',
      a4: 'For sure. Reach out directly and let us build something together.',
      conK: 'Direct line',
      conH2: 'Drop us a line',
      conLead: 'Ask us about sizing, stock or shipping. Happy to reply right away.',
      conCity: 'Base:',
      conCityVal: 'Formosa, Argentina',
      conNote: 'Garments $30,000 · 2-piece rule: $50,000 in Formosa or $60,000 shipped.',
      backTop: 'Back to top',
      footClaim: 'ROPE Skate & Rock · Culture before consumption · Rope cuts no corners.'
    }
  };

  const syncWhatsAppLinks = (lang) => {
    $$('[data-wa]').forEach((a) => {
      const msg = lang === 'en' ? (a.dataset.waEn || a.dataset.wa) : a.dataset.wa;
      const base = WA_NUMBER ? `https://wa.me/${WA_NUMBER}` : 'https://wa.me/';
      a.href = `${base}?text=${encodeURIComponent(msg)}`;
    });
  };
  syncWhatsAppLinks('es');

  const trazarCamino = () => {
    const svg = $('.hero__camino');
    const desde = $('.clave-hero');
    if (!svg || !desde) return null;
    const h = svg.getBoundingClientRect();
    const a = desde.getBoundingClientRect();
    const lineBox = desde.closest('.hero__line')?.getBoundingClientRect() || a;
    if (!h.width || !h.height || !a.width) return null;
    const x1 = a.left - h.left;
    const x2 = a.right - h.left;
    const y = lineBox.bottom - h.top - 2;
    svg.setAttribute('viewBox', `0 0 ${h.width} ${h.height}`);
    const path = $('path', svg);
    path.setAttribute('d', `M${x1},${y} Q${(x1 + x2) / 2},${y - 6} ${x2},${y - 2}`);
    return path;
  };
  safe(trazarCamino);

  const colocarTrazo = (titulo) => {
    const caja = titulo.parentElement;
    const clave = $$('.clave', titulo).filter((e) => e.getBoundingClientRect().width > 0).pop();
    const trazo = caja && $('.trazo--bajo', caja);
    if (!clave || !trazo) return;
    const c = caja.getBoundingClientRect();
    const r = clave.getBoundingClientRect();
    Object.assign(trazo.style, {
      left: `${r.left - c.left}px`,
      top: `${r.bottom - c.top - 4}px`,
      width: `${r.width}px`
    });
  };

  // Modo Noche / Día
  const themeBtn = $('[data-theme-toggle]');
  const langBtn = $('[data-lang-toggle]');
  const updateThemeLabel = () => {
    if (!themeBtn) return;
    const dark = html.dataset.theme === 'dark';
    const lang = html.dataset.lang || 'es';
    themeBtn.textContent = lang === 'en' ? (dark ? 'Day' : 'Night') : (dark ? 'Día' : 'Noche');
    themeBtn.setAttribute('aria-pressed', String(dark));
  };

  safe(() => {
    if (!themeBtn) return;
    themeBtn.addEventListener('click', () => {
      html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark';
      updateThemeLabel();
      if (hasGSAP && !RM) {
        gsap.fromTo('[data-kickflip]', { rotationY: 0 }, { rotationY: 360, duration: 0.45, ease: 'power3.out' });
      }
    });
  });

  // Cambio ES / EN + sincronización de Gallery y WhatsApp
  let deckIdx = 0;
  const updateGalleryCaption = () => {
    const slides = $$('[data-deck] .deck-slide');
    const cap = $('[data-deck-caption]');
    if (!slides[deckIdx] || !cap) return;
    cap.textContent = html.dataset.lang === 'en' ? slides[deckIdx].dataset.capEn : slides[deckIdx].dataset.capEs;
  };

  safe(() => {
    if (!langBtn) return;
    langBtn.addEventListener('click', () => {
      const next = html.dataset.lang === 'en' ? 'es' : 'en';
      html.dataset.lang = next;
      html.lang = next === 'en' ? 'en' : 'es-AR';
      const dict = I18N[next];
      $$('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        if (!dict[key]) return;
        if (dict[key].includes('<span')) el.innerHTML = dict[key];
        else el.textContent = dict[key];
      });
      // Traducir banda de marquesina
      const marqueeEs = $('[data-i18n="marqueeEs"]');
      const marqueeDup = $('[data-i18n="marqueeEsDup"]');
      if (marqueeEs && marqueeDup) {
        const words = next === 'en'
          ? ['Skate', 'Rock', 'Street', 'Animal welfare', 'Rope cuts no corners', '15% for street dogs']
          : ['Skate', 'Rock', 'Calle', 'Conciencia animal', 'Rope que chanta no muerde', '15% para perros de la calle'];
        const sep = '<svg class="marquee__sep" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="currentColor"/><circle cx="12" cy="12" r="3" fill="#0A0A0A"/></svg>';
        const htmlStr = words.map((w) => `<span>${w}</span>${sep}`).join('');
        marqueeEs.innerHTML = htmlStr;
        marqueeDup.innerHTML = htmlStr;
      }
      updateThemeLabel();
      updateGalleryCaption();
      syncWhatsAppLinks(next);
      setTimeout(() => {
        safe(trazarCamino);
        $$('[data-split]').forEach(colocarTrazo);
        if (hasGSAP) ScrollTrigger.refresh();
      }, 40);
    });
  });

  // Menú cajón en celular
  safe(() => {
    const btn = $('[data-menu-btn]');
    const drawer = $('#menu-movil');
    if (!btn || !drawer) return;
    const toggle = (force) => {
      const open = typeof force === 'boolean' ? force : drawer.hidden;
      drawer.hidden = !open;
      requestAnimationFrame(() => drawer.classList.toggle('is-open', open));
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', () => toggle());
    $$('[data-drawer-link]', drawer).forEach((a) => a.addEventListener('click', () => toggle(false)));
    d.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !drawer.hidden) toggle(false); });
  });

  // Selector de vistas de bolsas ecológicas
  safe(() => {
    const preview = $('#bag-preview');
    const btns = $$('[data-bag-src]');
    if (!preview || !btns.length) return;
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        preview.src = btn.dataset.bagSrc;
        if (btn.dataset.bagSrcset) preview.srcset = btn.dataset.bagSrcset;
        btns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        if (hasGSAP && !RM) {
          gsap.fromTo(preview, { y: -12, opacity: 0.7 }, { y: 0, opacity: 1, duration: 0.35, ease: M.ease });
        }
      });
    });
  });

  // Carrusel Gallery tipo Shuvit con capas de opacidad + swipe táctil
  safe(() => {
    const stage = $('[data-deck]');
    const slides = $$('[data-deck] .deck-slide');
    const counter = $('[data-deck-count]');
    if (!stage || !slides.length) return;
    const paint = (animate) => {
      slides.forEach((s, i) => {
        const diff = (i - deckIdx + slides.length) % slides.length;
        s.dataset.pos = String(diff);
      });
      if (counter) counter.textContent = `${String(deckIdx + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      updateGalleryCaption();
      if (animate && hasGSAP && !RM) {
        gsap.fromTo(slides[deckIdx], { x: 28, rotation: 4.5, scale: 0.96 }, { x: 0, rotation: 0, scale: 1, duration: 0.42, ease: 'power4.out' });
      }
    };
    const nextSlide = () => { deckIdx = (deckIdx + 1) % slides.length; paint(true); };
    const prevSlide = () => { deckIdx = (deckIdx - 1 + slides.length) % slides.length; paint(true); };
    $('[data-deck-next]')?.addEventListener('click', nextSlide);
    $('[data-deck-prev]')?.addEventListener('click', prevSlide);
    slides.forEach((s, i) => s.addEventListener('click', () => { if (i !== deckIdx) { deckIdx = i; paint(true); } }));

    let touchX = 0;
    stage.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) (dx < 0 ? nextSlide : prevSlide)();
    }, { passive: true });
    paint(false);
  });

  // Acordeón accesible
  safe(() => {
    const items = $$('.qa');
    items.forEach((qa, n) => {
      const b = $('.qa__q', qa);
      const a = $('.qa__a', qa);
      a.id = `qa-${n + 1}`;
      a.setAttribute('role', 'region');
      b.setAttribute('aria-controls', a.id);
      a.inert = true;
      b.addEventListener('click', () => {
        const open = !qa.classList.contains('is-open');
        items.forEach((o) => {
          if (o === qa || !o.classList.contains('is-open')) return;
          o.classList.remove('is-open');
          $('.qa__q', o).setAttribute('aria-expanded', 'false');
          $('.qa__a', o).inert = true;
        });
        qa.classList.toggle('is-open', open);
        b.setAttribute('aria-expanded', String(open));
        a.inert = !open;
        if (hasGSAP) setTimeout(() => ScrollTrigger.refresh(), 550);
      });
    });
    if (items[0]) {
      items[0].classList.add('is-open');
      $('.qa__q', items[0]).setAttribute('aria-expanded', 'true');
      $('.qa__a', items[0]).inert = false;
    }
    requestAnimationFrame(() => html.classList.add('qa-listo'));
  });

  // Marquesina 50-50 Grind
  safe(() => {
    const tracks = $$('[data-marquee]').map((track) => ({
      track,
      speed: +track.dataset.speed || 72,
      x: 0, w: 0, visible: true
    }));
    if (!tracks.length || RM) return;
    const measure = () => tracks.forEach((m) => { m.w = m.track.firstElementChild.getBoundingClientRect().width; });
    measure();
    window.addEventListener('resize', measure);
    d.fonts && d.fonts.ready.then(measure);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((ens) => ens.forEach((en) => {
        const m = tracks.find((t) => t.track === en.target);
        if (m) m.visible = en.isIntersecting;
      }), { rootMargin: '120px' });
      tracks.forEach((m) => io.observe(m.track));
    }
    const s = scrollBoost(50, 0.9);
    tickers.add((dt) => {
      s.boost *= 0.9;
      tracks.forEach((m) => {
        if (!m.visible || !m.w) return;
        m.x -= m.speed * (1 + s.boost / 10) * dt * s.dir;
        if (m.x <= -m.w) m.x += m.w;
        if (m.x > 0) m.x -= m.w;
        const skew = (-s.boost * 0.14 * s.dir).toFixed(2);
        m.track.style.transform = `translate3d(${m.x.toFixed(2)}px,0,0) skewX(${skew}deg)`;
      });
    });
  });

  // Barra fija en celular
  safe(() => {
    const bar = $('.mobile-cta');
    const startEl = $('[data-cta-start]') || $('.hero');
    const endEl = $('#contacto');
    if (!bar || !startEl || !('IntersectionObserver' in window)) return;
    let past = false;
    let atEnd = false;
    const update = () => {
      const on = past && !atEnd;
      bar.classList.toggle('is-visible', on);
      bar.setAttribute('aria-hidden', String(!on));
      $$('a, button', bar).forEach((el) => { el.tabIndex = on ? 0 : -1; });
    };
    new IntersectionObserver(([e]) => {
      past = !e.isIntersecting && e.boundingClientRect.top < 0;
      update();
    }).observe(startEl);
    if (endEl) new IntersectionObserver(([e]) => { atEnd = e.isIntersecting; update(); }, { threshold: 0.12 }).observe(endEl);
    update();
  });

  // Reducir movimiento o sin GSAP: todo completo y quieto
  if (!hasGSAP || RM) {
    $$('[data-split]').forEach(colocarTrazo);
    return;
  }

  // 4. Animaciones con física de trucos de skate
  gsap.set('.hero__line-in', { yPercent: 120, y: 0, rotation: -3 });

  const firmaPortada = () => {
    const camino = trazarCamino();
    const L = camino ? camino.getTotalLength() : 0;
    if (camino) gsap.set(camino, { strokeDasharray: L, strokeDashoffset: L });

    const tl = gsap.timeline({ defaults: { ease: M.ease } });
    tl.set('.hero__shutters', { display: 'grid', autoAlpha: 1 })
      .set('.shutter-mark', { autoAlpha: 1, scale: 0.8, rotationY: -180 })
      .to('.shutter-mark', { scale: 1, rotationY: 0, duration: 0.36, ease: M.pop }, 0)
      .to('.shutter--a', { yPercent: -102, duration: 0.55, ease: M.easeIO }, 0.32)
      .to('.shutter--b', { yPercent: 102, duration: 0.55, ease: M.easeIO }, 0.35)
      .to('.shutter-mark', { autoAlpha: 0, scale: 1.15, duration: 0.22 }, 0.40)
      .set('.hero__shutters', { display: 'none' }, 0.95)
      .to('.hero__line-in', { yPercent: 0, rotation: 0, duration: M.dur, stagger: M.stagger }, 0.48)
      .from('[data-hero-img]', { yPercent: 10, rotation: 1.8, scale: 1.08, duration: M.dur * 1.05 }, 0.50)
      .fromTo('[data-hero-in]', { autoAlpha: 0, y: M.dist * 0.65 },
        { autoAlpha: 1, y: 0, duration: M.dur * 0.85, stagger: M.stagger }, 0.60)
      .from('.hero__badge', { scale: 0, rotationY: 360, duration: 0.7, ease: M.pop }, 0.78);
    if (camino) tl.to(camino, { strokeDashoffset: 0, duration: 0.55, ease: M.ease }, 0.88);
    return tl;
  };

  const splitReveals = () => safe(() => {
    if (!window.SplitText) { $$('[data-split]').forEach(colocarTrazo); return; }
    $$('[data-split]').forEach((el) => {
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'linea',
        autoSplit: true,
        onSplit: (self) => {
          colocarTrazo(el);
          return gsap.from(self.lines, {
            yPercent: 125,
            rotation: -2,
            duration: M.dur,
            stagger: M.stagger,
            ease: M.ease,
            scrollTrigger: { trigger: el, start: 'top 90%', once: true }
          });
        }
      });
    });
  });

  // Kickflip seco en tarjetas de prendas
  safe(() => {
    $$('[data-reveal-kickflip]').forEach((el) => {
      gsap.from(el.children, {
        y: M.dist,
        rotationY: -18,
        opacity: 0,
        duration: M.dur,
        stagger: M.stagger,
        ease: M.ease,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });
  });

  // Ollie en bloques
  safe(() => {
    $$('[data-reveal-ollie]').forEach((el) => {
      const targets = el.children.length > 1 ? el.children : [el];
      gsap.from(targets, {
        y: M.dist,
        rotation: -1.8,
        opacity: 0,
        duration: M.dur,
        stagger: M.stagger,
        ease: M.ease,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });
  });

  // Drop-In vertical en split Dogs / Bolsas
  safe(() => {
    $$('[data-drop-in]').forEach((el, i) => {
      gsap.from(el, {
        y: -26,
        opacity: 0,
        duration: M.dur,
        delay: i * 0.08,
        ease: M.ease,
        scrollTrigger: { trigger: el, start: 'top 86%', once: true }
      });
    });
  });

  // 50-50 Grind en subrayados SVG
  safe(() => {
    $$('[data-draw]').forEach((svg) => {
      const lines = $$('path, line, polyline, circle, rect', svg);
      lines.forEach((p) => { const L = p.getTotalLength(); gsap.set(p, { strokeDasharray: L, strokeDashoffset: L }); });
      gsap.to(lines, {
        strokeDashoffset: 0,
        duration: M.dur,
        stagger: M.stagger,
        ease: M.ease,
        scrollTrigger: { trigger: svg, start: 'top 88%', once: true }
      });
    });
  });

  let ancho = window.innerWidth;
  window.addEventListener('resize', () => {
    if (window.innerWidth === ancho) return;
    ancho = window.innerWidth;
    setTimeout(() => { safe(trazarCamino); $$('[data-split]').forEach(colocarTrazo); }, 180);
  });

  Promise.race([d.fonts ? d.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 700))])
    .then(() => {
      firmaPortada();
      splitReveals();
      ScrollTrigger.refresh();
    });
})();
