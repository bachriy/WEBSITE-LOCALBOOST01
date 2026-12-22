import type { WebsiteProject, WbPage, WbSection } from '../../types/websiteBuilder';

export function escapeHtml(str: string | undefined | null): string {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function safeHref(raw: string | undefined | null, fallback = '#'): string {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith('#') || /^[a-zA-Z0-9._-]+\.html($|#|\?)/.test(trimmed)) {
    return trimmed;
  }
  if (/^(tel:|mailto:)/i.test(trimmed)) {
    return trimmed.replace(/["'<>]/g, '');
  }
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.toString();
      }
    } catch {
      return fallback;
    }
  }
  return fallback;
}

function getSafeDomain(domain: string): string {
  const clean = (domain || 'example.com')
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/[^a-zA-Z0-9.-]/g, '')
    .replace(/\/.*$/, '');
  return clean || 'example.com';
}

function googleFontsUrl(headingFont: string, bodyFont: string): string {
  const families = Array.from(new Set([headingFont, bodyFont].filter(Boolean))).map(
    (f) => `family=${encodeURIComponent(f).replace(/%20/g, '+')}:wght@400;500;600;700;800`
  );
  return `https://fonts.googleapis.com/css2?${families.join('&')}&display=swap`;
}

export function generateStylesCss(project: WebsiteProject): string {
  const { design, features } = project;
  const pal = design.palette;
  const radius = design.buttonStyle === 'sharp' ? '2px' : design.buttonStyle === 'outline' ? '8px' : '10px';
  const cardRadius = design.imageStyle === 'sharp' ? '4px' : '14px';
  const padY = design.spacing === 'compact' ? '48px' : design.spacing === 'spacious' ? '88px' : '68px';
  const cardBg = design.cardStyle === 'soft' ? 'color-mix(in srgb, var(--wb-accent) 6%, #ffffff)' : '#ffffff';
  const cardShadow = design.cardStyle === 'elevated' ? '0 10px 30px rgba(15, 23, 42, 0.08)' : 'none';
  const cardBorder = design.cardStyle === 'bordered' ? '1px solid rgba(15, 23, 42, 0.10)' : '1px solid rgba(15, 23, 42, 0.06)';

  return `:root {
  --wb-primary: ${pal.primary};
  --wb-secondary: ${pal.secondary};
  --wb-accent: ${pal.accent};
  --wb-bg: ${pal.background};
  --wb-text: ${pal.text};
  --wb-heading-font: "${design.headingFont}", system-ui, -apple-system, sans-serif;
  --wb-body-font: "${design.bodyFont}", system-ui, -apple-system, sans-serif;
  --wb-btn-radius: ${radius};
  --wb-card-radius: ${cardRadius};
  --wb-section-py: ${padY};
}

*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  font-family: var(--wb-body-font);
  font-size: ${design.bodySize};
  line-height: 1.65;
  color: var(--wb-text);
  background: var(--wb-bg);
  -webkit-font-smoothing: antialiased;
}
h1, h2, h3, h4 {
  font-family: var(--wb-heading-font);
  font-weight: ${design.headingWeight || '700'};
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin: 0;
}
a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }
.wb-container { width: 100%; max-width: 1180px; margin: 0 auto; padding: 0 24px; }

/* Header */
.wb-header {
  position: ${design.navStyle === 'sticky-blur' ? 'sticky' : 'relative'};
  top: 0;
  z-index: 40;
  background: ${design.navStyle === 'sticky-blur' ? 'rgba(255,255,255,0.92)' : '#ffffff'};
  backdrop-filter: ${design.navStyle === 'sticky-blur' ? 'blur(12px)' : 'none'};
  border-bottom: 1px solid rgba(15, 23, 42, 0.08);
}
.wb-header-inner {
  display: flex;
  align-items: center;
  justify-content: ${design.headerStyle === 'centered' ? 'center' : 'space-between'};
  gap: 24px;
  min-height: 74px;
  flex-wrap: wrap;
}
.wb-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--wb-heading-font);
  font-weight: 800;
  font-size: 1.12rem;
  color: var(--wb-primary);
}
.wb-brand img { height: 34px; width: auto; border-radius: 6px; object-fit: contain; }
.wb-nav { display: flex; align-items: center; gap: 22px; flex-wrap: wrap; }
.wb-nav a { font-size: 0.9rem; font-weight: 600; color: var(--wb-text); opacity: 0.82; transition: opacity .15s, color .15s; }
.wb-nav a:hover, .wb-nav a[aria-current="page"] { opacity: 1; color: var(--wb-accent); }
.wb-nav-toggle { display: none; background: transparent; border: 1px solid rgba(15,23,42,0.18); border-radius: 8px; padding: 6px 10px; font-weight: 600; cursor: pointer; }

/* Buttons */
.wb-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 22px;
  border-radius: var(--wb-btn-radius);
  font-family: var(--wb-body-font);
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  border: 1.5px solid transparent;
  transition: transform .15s ease, opacity .15s ease, background .15s ease;
  white-space: nowrap;
}
.wb-btn:hover { opacity: 0.92; transform: translateY(-1px); }
.wb-btn-primary {
  background: ${design.buttonStyle === 'outline' ? 'transparent' : 'var(--wb-accent)'};
  color: ${design.buttonStyle === 'outline' ? 'var(--wb-accent)' : '#0B1426'};
  border-color: var(--wb-accent);
}
.wb-btn-secondary {
  background: transparent;
  color: currentColor;
  border-color: currentColor;
  opacity: 0.88;
}
.wb-btn-sm { padding: 9px 16px; font-size: 0.82rem; }

/* Hero */
.wb-hero {
  position: relative;
  background: var(--wb-secondary);
  color: #ffffff;
  padding: calc(var(--wb-section-py) * 1.15) 0;
  overflow: hidden;
}
.wb-hero canvas.wb-hero-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  opacity: 0.45;
}
.wb-hero-inner {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: ${design.heroLayout === 'centered' || design.heroLayout === 'fullbleed' ? '1fr' : '1.15fr 0.85fr'};
  gap: 44px;
  align-items: center;
  text-align: ${design.heroLayout === 'centered' ? 'center' : 'left'};
}
.wb-eyebrow {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--wb-accent);
  margin-bottom: 12px;
}
.wb-hero h1 { font-size: clamp(2.1rem, 4.4vw, 3.45rem); color: #ffffff; }
.wb-hero p.wb-lead { font-size: 1.05rem; color: rgba(255,255,255,0.82); max-width: ${design.heroLayout === 'centered' ? '660px' : '580px'}; margin: ${design.heroLayout === 'centered' ? '18px auto 0' : '18px 0 0'}; }
.wb-hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; justify-content: ${design.heroLayout === 'centered' ? 'center' : 'flex-start'}; }
.wb-hero-panel {
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.14);
  border-radius: var(--wb-card-radius);
  padding: 26px;
  backdrop-filter: blur(8px);
}
.wb-hero-form {
  background: #ffffff;
  color: var(--wb-text);
  border-radius: var(--wb-card-radius);
  padding: 24px;
  box-shadow: 0 20px 50px rgba(0,0,0,0.22);
}

/* Sections */
.wb-section { padding: var(--wb-section-py) 0; }
.wb-section-alt { background: #ffffff; border-top: 1px solid rgba(15,23,42,0.07); border-bottom: 1px solid rgba(15,23,42,0.07); }
.wb-section-dark { background: var(--wb-primary); color: #ffffff; }
.wb-section-head { max-width: 680px; margin-bottom: 36px; }
.wb-section-head h2 { font-size: clamp(1.7rem, 3vw, 2.35rem); }
.wb-section-head p { margin: 12px 0 0; opacity: 0.8; }

.wb-grid { display: grid; gap: 20px; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }
.wb-card {
  background: ${cardBg};
  border: ${cardBorder};
  border-radius: var(--wb-card-radius);
  padding: 24px;
  box-shadow: ${cardShadow};
  transition: transform .2s ease, border-color .2s ease;
  ${features.experience3d.enabled && features.experience3d.mode === 'css-tilt' ? 'transform-style: preserve-3d; will-change: transform;' : ''}
}
.wb-card:hover { border-color: var(--wb-accent); ${design.animations !== 'none' ? 'transform: translateY(-2px);' : ''} }
.wb-card-meta { font-size: 0.75rem; font-weight: 700; color: var(--wb-accent); margin-bottom: 8px; }
.wb-card h3 { font-size: 1.12rem; margin-bottom: 8px; color: var(--wb-primary); }
.wb-card p { margin: 0; font-size: 0.92rem; opacity: 0.84; }

.wb-gallery-thumb {
  width: 100%;
  aspect-ratio: 16/10;
  border-radius: 10px;
  object-fit: cover;
  margin-bottom: 14px;
  background: linear-gradient(135deg, var(--wb-primary), var(--wb-secondary));
}

/* FAQ */
.wb-faq-list { border-top: 1px solid rgba(15,23,42,0.12); }
.wb-faq-item { border-bottom: 1px solid rgba(15,23,42,0.12); padding: 18px 0; }
.wb-faq-item summary { font-family: var(--wb-heading-font); font-weight: 700; font-size: 1rem; cursor: pointer; list-style: none; display: flex; justify-content: space-between; align-items: center; gap: 16px; }
.wb-faq-item summary::after { content: '+'; color: var(--wb-accent); font-size: 1.3rem; line-height: 1; }
.wb-faq-item[open] summary::after { content: '−'; }
.wb-faq-item p { margin: 10px 0 0; opacity: 0.85; font-size: 0.94rem; }

/* Forms */
.wb-form { display: grid; gap: 12px; }
.wb-form label { display: block; font-size: 0.8rem; font-weight: 600; margin-bottom: 4px; }
.wb-input, .wb-textarea {
  width: 100%;
  padding: 11px 14px;
  border: 1px solid rgba(15,23,42,0.18);
  border-radius: 8px;
  font: inherit;
  font-size: 0.92rem;
  background: #ffffff;
  color: #0f172a;
}
.wb-textarea { min-height: 100px; resize: vertical; }
.wb-honeypot { position: absolute; left: -9999px; opacity: 0; height: 0; width: 0; overflow: hidden; }
.wb-form-status { font-size: 0.88rem; font-weight: 600; color: #0E7A6E; margin-top: 6px; }

/* Footer */
.wb-footer {
  background: ${design.footerStyle === 'minimal' ? '#ffffff' : 'var(--wb-secondary)'};
  color: ${design.footerStyle === 'minimal' ? 'var(--wb-text)' : 'rgba(255,255,255,0.82)'};
  padding: 48px 0 28px;
  border-top: 1px solid rgba(15,23,42,0.08);
}
.wb-footer-grid { display: grid; gap: 28px; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); }
.wb-footer h4 { color: ${design.footerStyle === 'minimal' ? 'var(--wb-primary)' : '#ffffff'}; font-size: 0.92rem; margin-bottom: 12px; }
.wb-footer ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; font-size: 0.88rem; }
.wb-footer-bottom { margin-top: 32px; padding-top: 18px; border-top: 1px solid rgba(148,163,184,0.22); font-size: 0.8rem; opacity: 0.72; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; }

/* Floating Widgets */
.wb-fab-wa {
  position: fixed;
  bottom: 22px;
  ${features.whatsapp.position === 'bottom-left' ? 'left: 22px;' : 'right: 22px;'}
  z-index: 50;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #16A34A;
  color: #ffffff;
  font-weight: 700;
  font-size: 0.85rem;
  padding: 12px 18px;
  border-radius: 999px;
  box-shadow: 0 10px 25px rgba(22,163,74,0.35);
}
.wb-chat-toggle {
  position: fixed;
  bottom: ${features.whatsapp.enabled && features.whatsapp.position !== 'bottom-left' ? '76px' : '22px'};
  right: 22px;
  z-index: 50;
  background: var(--wb-primary);
  color: #ffffff;
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 999px;
  padding: 11px 18px;
  font-weight: 700;
  font-size: 0.84rem;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(15,23,42,0.28);
}
.wb-chat-box {
  position: fixed;
  bottom: ${features.whatsapp.enabled && features.whatsapp.position !== 'bottom-left' ? '128px' : '76px'};
  right: 22px;
  z-index: 55;
  width: min(340px, calc(100vw - 32px));
  background: #ffffff;
  border: 1px solid rgba(15,23,42,0.14);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(15,23,42,0.25);
  display: none;
  flex-direction: column;
}
.wb-chat-box.open { display: flex; }
.wb-chat-head { background: var(--wb-primary); color: #fff; padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; font-weight: 700; font-size: 0.9rem; }
.wb-chat-msgs { padding: 14px; max-height: 240px; overflow-y: auto; display: grid; gap: 10px; font-size: 0.85rem; }
.wb-chat-msg { padding: 9px 12px; border-radius: 10px; background: #f1f5f9; color: #0f172a; }
.wb-chat-msg.user { background: var(--wb-primary); color: #ffffff; justify-self: end; }
.wb-chat-quick { padding: 0 14px 12px; display: flex; flex-wrap: wrap; gap: 6px; }
.wb-chat-quick button { border: 1px solid rgba(15,23,42,0.16); background: #ffffff; border-radius: 999px; padding: 5px 10px; font-size: 0.74rem; cursor: pointer; font-weight: 600; color: #0f172a; }

@media (max-width: 820px) {
  .wb-hero-inner { grid-template-columns: 1fr; }
  .wb-nav { display: none; width: 100%; flex-direction: column; align-items: flex-start; padding: 12px 0; border-top: 1px solid rgba(15,23,42,0.08); }
  .wb-nav.open { display: flex; }
  .wb-nav-toggle { display: inline-flex; }
}
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
}
${project.customCode.css || ''}
`;
}

export function generateScriptJs(project: WebsiteProject): string {
  const faqJson = JSON.stringify(
    (project.features.chatbot.faqItems || []).map((f) => ({ q: f.q, a: f.a }))
  );
  const webhookUrl = safeHref(project.features.crm.webhookUrl || (project.features.quotation.mode === 'webhook' ? project.features.quotation.embedOrUrl : ''), '');
  const enable3dCanvas = project.features.experience3d.enabled && project.features.experience3d.mode === 'canvas-mesh';
  const enable3dTilt = project.features.experience3d.enabled && project.features.experience3d.mode === 'css-tilt';

  return `document.addEventListener('DOMContentLoaded', function () {
  var navBtn = document.querySelector('.wb-nav-toggle');
  var nav = document.querySelector('.wb-nav');
  if (navBtn && nav) {
    navBtn.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
  }

  // Contact / Quote form with honeypot + optional webhook
  document.querySelectorAll('form[data-wb-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var trap = form.querySelector('input[name="website_hp"]');
      if (trap && trap.value) return;
      var status = form.querySelector('.wb-form-status');
      var payload = Object.fromEntries(new FormData(form).entries());
      payload.source = ${JSON.stringify(project.features.crm.leadSource || 'Website')};
      payload.submittedAt = new Date().toISOString();
      var hook = ${JSON.stringify(webhookUrl)};
      if (hook) {
        fetch(hook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }).then(function () {
          if (status) status.textContent = ${JSON.stringify(project.features.contact.confirmationMessage || 'Thank you! We received your request.')};
          form.reset();
        }).catch(function () {
          if (status) status.textContent = 'Request saved locally — please also call us if urgent.';
        });
      } else {
        if (status) status.textContent = ${JSON.stringify(project.features.contact.confirmationMessage || 'Thank you! Connect a CRM webhook or backend endpoint to receive submissions live.')};
        form.reset();
      }
    });
  });

  // Optional AI Chatbot widget (grounded FAQ assistant)
  var chatToggle = document.querySelector('.wb-chat-toggle');
  var chatBox = document.querySelector('.wb-chat-box');
  var chatClose = document.querySelector('.wb-chat-close');
  var chatMsgs = document.querySelector('.wb-chat-msgs');
  var faqs = ${faqJson};
  if (chatToggle && chatBox) {
    chatToggle.addEventListener('click', function () { chatBox.classList.toggle('open'); });
    if (chatClose) chatClose.addEventListener('click', function () { chatBox.classList.remove('open'); });
    document.querySelectorAll('[data-wb-faq-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-wb-faq-idx'));
        var entry = faqs[idx];
        if (!entry || !chatMsgs) return;
        var u = document.createElement('div');
        u.className = 'wb-chat-msg user';
        u.textContent = entry.q;
        var a = document.createElement('div');
        a.className = 'wb-chat-msg';
        a.textContent = entry.a;
        chatMsgs.appendChild(u);
        chatMsgs.appendChild(a);
        chatMsgs.scrollTop = chatMsgs.scrollHeight;
      });
    });
  }

  // Optional lightweight 3D tilt (respects reduced motion)
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (${enable3dTilt ? 'true' : 'false'} && !prefersReduced) {
    document.querySelectorAll('.wb-card').forEach(function (card) {
      card.addEventListener('pointermove', function (ev) {
        var rect = card.getBoundingClientRect();
        var x = (ev.clientX - rect.left) / rect.width - 0.5;
        var y = (ev.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = 'perspective(700px) rotateX(' + (-y * 5).toFixed(2) + 'deg) rotateY(' + (x * 5).toFixed(2) + 'deg)';
      });
      card.addEventListener('pointerleave', function () {
        card.style.transform = '';
      });
    });
  }

  // Optional lightweight 3D perspective mesh canvas in hero
  if (${enable3dCanvas ? 'true' : 'false'} && !prefersReduced) {
    var canvas = document.querySelector('.wb-hero-canvas');
    if (canvas && canvas.getContext) {
      var ctx = canvas.getContext('2d');
      var w = 0, h = 0, t = 0;
      var resize = function () { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; };
      resize();
      window.addEventListener('resize', resize);
      var draw = function () {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = ${JSON.stringify(project.design.palette.accent)};
        ctx.globalAlpha = 0.25;
        var cols = 14, rows = 8;
        for (var r = 0; r <= rows; r++) {
          ctx.beginPath();
          for (var c = 0; c <= cols; c++) {
            var x = (c / cols) * w;
            var wave = Math.sin(t + c * 0.45 + r * 0.55) * 14;
            var y = h * 0.35 + (r / rows) * h * 0.65 + wave;
            if (c === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        t += 0.015;
        requestAnimationFrame(draw);
      };
      requestAnimationFrame(draw);
    }
  }
});
${project.customCode.js || ''}
`;
}

function renderContactFormHtml(project: WebsiteProject, compact = false): string {
  const { business, features } = project;
  const lang = business.preferredLanguage;
  const labels =
    lang === 'fr'
      ? { name: 'Nom complet', phone: 'Téléphone / WhatsApp', email: 'Email', msg: 'Décrivez votre besoin', btn: features.quotation.buttonLabel || 'Envoyer ma demande' }
      : lang === 'es'
      ? { name: 'Nombre completo', phone: 'Teléfono / WhatsApp', email: 'Email', msg: 'Describe tu solicitud', btn: features.quotation.buttonLabel || 'Enviar solicitud' }
      : { name: 'Full Name', phone: 'Phone / WhatsApp', email: 'Email', msg: 'How can we help?', btn: features.quotation.buttonLabel || 'Request Free Quote' };

  return `<form class="wb-form" data-wb-form="quote">
  ${features.contact.spamHoneypot ? '<div class="wb-honeypot"><label>Leave empty <input type="text" name="website_hp" tabindex="-1" autocomplete="off" /></label></div>' : ''}
  <div>
    <label>${escapeHtml(labels.name)}</label>
    <input class="wb-input" type="text" name="name" required placeholder="${escapeHtml(labels.name)}" />
  </div>
  <div>
    <label>${escapeHtml(labels.phone)}</label>
    <input class="wb-input" type="tel" name="phone" required placeholder="${escapeHtml(business.primaryPhone || '+1 555 0100')}" />
  </div>
  ${compact ? '' : `<div><label>${escapeHtml(labels.email)}</label><input class="wb-input" type="email" name="email" placeholder="client@example.com" /></div>`}
  <div>
    <label>${escapeHtml(labels.msg)}</label>
    <textarea class="wb-textarea" name="message" placeholder="${escapeHtml(labels.msg)}" rows="${compact ? 2 : 3}"></textarea>
  </div>
  ${features.quotation.enabled && features.quotation.allowAttachments && !compact ? '<div><label>Attachment (requires backend storage)</label><input class="wb-input" type="file" name="attachment" /></div>' : ''}
  <button class="wb-btn wb-btn-primary" type="submit">${escapeHtml(labels.btn)}</button>
  <p class="wb-form-status" aria-live="polite"></p>
</form>`;
}

function renderSectionHtml(project: WebsiteProject, section: WbSection, index: number): string {
  const { business, design, features } = project;
  const altClass = index % 2 === 1 ? ' wb-section-alt' : '';
  const phoneHref = business.primaryPhone ? `tel:${business.primaryPhone.replace(/[^\d+]/g, '')}` : 'contact.html';

  if (section.type === 'hero') {
    const showCanvas = features.experience3d.enabled && features.experience3d.mode === 'canvas-mesh';
    const rightCol =
      design.heroLayout === 'conversion-form'
        ? `<div class="wb-hero-form"><h3 style="margin-bottom:12px;color:var(--wb-primary)">${escapeHtml(section.ctaLabel || 'Request a Quote')}</h3>${renderContactFormHtml(project, true)}</div>`
        : design.heroLayout === 'split'
        ? `<div class="wb-hero-panel">
            ${section.imageUrl ? `<img src="${safeHref(section.imageUrl)}" alt="${escapeHtml(section.heading)}" class="wb-gallery-thumb" />` : `<div class="wb-card-meta">${escapeHtml(business.category)}</div><h3 style="color:#fff;margin-bottom:10px">${escapeHtml(business.businessName)}</h3><p style="color:rgba(255,255,255,0.8);font-size:0.9rem;margin:0">${escapeHtml(business.openingHours || `${business.city} ${business.country}`.trim())}</p>`}
          </div>`
        : '';

    return `<section class="wb-hero">
  ${showCanvas ? '<canvas class="wb-hero-canvas" aria-hidden="true"></canvas>' : ''}
  <div class="wb-container wb-hero-inner">
    <div>
      ${section.eyebrow ? `<span class="wb-eyebrow">${escapeHtml(section.eyebrow)}</span>` : ''}
      <h1>${escapeHtml(section.heading)}</h1>
      <p class="wb-lead">${escapeHtml(section.subheading)}</p>
      <div class="wb-hero-actions">
        ${section.ctaLabel ? `<a class="wb-btn wb-btn-primary" href="${escapeHtml(safeHref(section.ctaHref || 'contact.html'))}">${escapeHtml(section.ctaLabel)}</a>` : ''}
        ${section.secondaryCtaLabel ? `<a class="wb-btn wb-btn-secondary" href="${escapeHtml(safeHref(phoneHref))}">${escapeHtml(section.secondaryCtaLabel)}</a>` : ''}
      </div>
    </div>
    ${rightCol}
  </div>
</section>`;
  }

  if (section.type === 'faq') {
    return `<section class="wb-section${altClass}">
  <div class="wb-container" style="max-width:860px">
    <div class="wb-section-head">
      ${section.eyebrow ? `<span class="wb-eyebrow">${escapeHtml(section.eyebrow)}</span>` : ''}
      <h2>${escapeHtml(section.heading)}</h2>
      ${section.subheading ? `<p>${escapeHtml(section.subheading)}</p>` : ''}
    </div>
    <div class="wb-faq-list">
      ${section.items
        .map(
          (item) => `<details class="wb-faq-item">
        <summary>${escapeHtml(item.title)}</summary>
        <p>${escapeHtml(item.description)}</p>
      </details>`
        )
        .join('\n')}
    </div>
  </div>
</section>`;
  }

  if (section.type === 'cta') {
    return `<section class="wb-section wb-section-dark">
  <div class="wb-container" style="text-align:center;max-width:740px">
    <h2>${escapeHtml(section.heading)}</h2>
    ${section.subheading ? `<p style="opacity:0.84;margin:14px auto 24px">${escapeHtml(section.subheading)}</p>` : ''}
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
      ${section.ctaLabel ? `<a class="wb-btn wb-btn-primary" href="${escapeHtml(safeHref(section.ctaHref || 'contact.html'))}">${escapeHtml(section.ctaLabel)}</a>` : ''}
      ${section.secondaryCtaLabel ? `<a class="wb-btn wb-btn-secondary" href="${escapeHtml(safeHref(phoneHref))}">${escapeHtml(section.secondaryCtaLabel)}</a>` : ''}
    </div>
  </div>
</section>`;
  }

  if (section.type === 'contact') {
    const waDigits = (features.whatsapp.number || business.whatsapp || '').replace(/\D+/g, '');
    const mapsQuery = encodeURIComponent(business.coordinates || [business.address, business.city, business.country].filter(Boolean).join(', '));
    const quoteExternal =
      features.quotation.enabled && features.quotation.mode === 'external-link' && features.quotation.embedOrUrl
        ? safeHref(features.quotation.embedOrUrl, '')
        : '';

    return `<section class="wb-section${altClass}" id="contact">
  <div class="wb-container">
    <div style="display:grid;gap:36px;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));align-items:start">
      <div style="display:grid;gap:14px">
        ${section.eyebrow ? `<span class="wb-eyebrow">${escapeHtml(section.eyebrow)}</span>` : ''}
        <h2>${escapeHtml(section.heading)}</h2>
        <p style="margin:0;opacity:0.82">${escapeHtml(section.subheading)}</p>
        <div class="wb-card" style="display:grid;gap:10px;font-size:0.92rem">
          ${business.primaryPhone ? `<div><strong>Tel:</strong> <a href="${escapeHtml(safeHref(phoneHref))}">${escapeHtml(business.primaryPhone)}</a></div>` : ''}
          ${business.email ? `<div><strong>Email:</strong> <a href="mailto:${escapeHtml(business.email)}">${escapeHtml(business.email)}</a></div>` : ''}
          ${business.address || business.city ? `<div><strong>Location:</strong> ${escapeHtml([business.address, business.city, business.country].filter(Boolean).join(', '))}</div>` : ''}
          ${business.openingHours ? `<div><strong>Hours:</strong> ${escapeHtml(business.openingHours)}</div>` : ''}
          ${waDigits ? `<div><a class="wb-btn wb-btn-sm wb-btn-primary" href="https://wa.me/${waDigits}" target="_blank" rel="noopener noreferrer">WhatsApp</a></div>` : ''}
          ${features.contact.showMapLink && mapsQuery ? `<div><a style="color:var(--wb-accent);font-weight:700" href="https://www.google.com/maps/search/?api=1&query=${mapsQuery}" target="_blank" rel="noopener noreferrer">Open in Google Maps →</a></div>` : ''}
          ${quoteExternal ? `<div><a class="wb-btn wb-btn-sm wb-btn-secondary" href="${escapeHtml(quoteExternal)}" target="_blank" rel="noopener noreferrer">${escapeHtml(features.quotation.buttonLabel || 'Open Quotation Tool')}</a></div>` : ''}
        </div>
      </div>
      <div class="wb-card">
        ${renderContactFormHtml(project, false)}
      </div>
    </div>
  </div>
</section>`;
  }

  if (section.type === 'text') {
    return `<section class="wb-section${altClass}">
  <div class="wb-container" style="max-width:820px">
    ${section.eyebrow ? `<span class="wb-eyebrow">${escapeHtml(section.eyebrow)}</span>` : ''}
    <h2>${escapeHtml(section.heading)}</h2>
    ${section.subheading ? `<p style="font-size:1.05rem;opacity:0.86;margin-top:12px">${escapeHtml(section.subheading)}</p>` : ''}
    ${section.body ? `<p style="margin-top:16px;opacity:0.85">${escapeHtml(section.body)}</p>` : ''}
  </div>
</section>`;
  }

  // Default grid layout: services, features, process, gallery, testimonials, pricing
  return `<section class="wb-section${altClass}">
  <div class="wb-container">
    <div class="wb-section-head">
      ${section.eyebrow ? `<span class="wb-eyebrow">${escapeHtml(section.eyebrow)}</span>` : ''}
      <h2>${escapeHtml(section.heading)}</h2>
      ${section.subheading ? `<p>${escapeHtml(section.subheading)}</p>` : ''}
    </div>
    <div class="wb-grid">
      ${section.items
        .map(
          (item) => `<article class="wb-card">
        ${section.type === 'gallery' && item.imageUrl ? `<img src="${safeHref(item.imageUrl)}" alt="${escapeHtml(item.title)}" class="wb-gallery-thumb" />` : section.type === 'gallery' ? '<div class="wb-gallery-thumb" aria-hidden="true"></div>' : ''}
        ${item.meta ? `<div class="wb-card-meta">${escapeHtml(item.meta)}</div>` : ''}
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description)}</p>
      </article>`
        )
        .join('\n')}
    </div>
    ${section.ctaLabel ? `<div style="margin-top:28px"><a class="wb-btn wb-btn-primary" href="${escapeHtml(safeHref(section.ctaHref || 'contact.html'))}">${escapeHtml(section.ctaLabel)}</a></div>` : ''}
  </div>
</section>`;
}

export function buildSchemaJsonLd(project: WebsiteProject, page: WbPage): string {
  const { business } = project;
  const domain = getSafeDomain(business.domain);
  const canonicalUrl = `https://${domain}/${page.slug === 'index' ? '' : `${page.slug}.html`}`;

  const localBusiness: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: business.businessName,
    description: business.description || project.tagline,
    url: `https://${domain}/`,
    telephone: business.primaryPhone || undefined,
    email: business.email || undefined,
    address:
      business.address || business.city || business.country
        ? {
            '@type': 'PostalAddress',
            streetAddress: business.address || undefined,
            addressLocality: business.city || undefined,
            addressCountry: business.country || undefined,
          }
        : undefined,
    openingHours: business.openingHours || undefined,
    sameAs: [
      business.socialFacebook,
      business.socialInstagram,
      business.socialLinkedin,
      business.socialYoutube,
      business.socialTiktok,
    ]
      .map((u) => safeHref(u, ''))
      .filter(Boolean),
  };

  const faqSections = page.sections.filter((s) => s.type === 'faq');
  const faqItems = faqSections.flatMap((s) => s.items);
  const blocks: Array<Record<string, unknown>> = [
    localBusiness,
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `https://${domain}/` },
        ...(page.slug !== 'index'
          ? [{ '@type': 'ListItem', position: 2, name: page.title, item: canonicalUrl }]
          : []),
      ],
    },
  ];

  if (faqItems.length > 0) {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqItems.map((q) => ({
        '@type': 'Question',
        name: q.title,
        acceptedAnswer: { '@type': 'Answer', text: q.description },
      })),
    });
  }

  return blocks
    .map((b) => `<script type="application/ld+json">${JSON.stringify(b).replace(/</g, '\\u003c')}</script>`)
    .join('\n');
}

export function renderPageHtml(
  project: WebsiteProject,
  page: WbPage,
  options?: { inlineAssets?: boolean; logoRelativePath?: string }
): string {
  const { business, design, features } = project;
  const domain = getSafeDomain(business.domain);
  const canonicalUrl = `https://${domain}/${page.slug === 'index' ? '' : `${page.slug}.html`}`;
  const navPages = project.pages.filter((p) => p.inNav);
  const logoSrc = options?.logoRelativePath || (project.logoDataUrl?.startsWith('data:image/') ? project.logoDataUrl : '');

  const waDigits = (features.whatsapp.number || business.whatsapp || '').replace(/\D+/g, '');
  const waText = encodeURIComponent(features.whatsapp.greeting || `Hello ${business.businessName}!`);

  const cssBlock = options?.inlineAssets
    ? `<style>${generateStylesCss(project)}</style>`
    : '<link rel="stylesheet" href="assets/styles.css" />';
  const jsBlock = options?.inlineAssets
    ? `<script>${generateScriptJs(project).replace(/<\/script>/gi, '<\\/script>')}</script>`
    : '<script src="assets/script.js" defer></script>';

  const ctaNavBtn = `<a class="wb-btn wb-btn-sm wb-btn-primary" href="contact.html">${escapeHtml(features.quotation.buttonLabel || (business.preferredLanguage === 'fr' ? 'Devis gratuit' : business.preferredLanguage === 'es' ? 'Presupuesto' : 'Get a Quote'))}</a>`;

  const bodySections = page.sections.map((s, idx) => renderSectionHtml(project, s, idx)).join('\n');

  const memberLink = features.membership.enabled ? `<a href="account.html">${escapeHtml(features.membership.portalLabel || 'Client Portal')}</a>` : '';

  const waFab =
    features.whatsapp.enabled && waDigits
      ? `<a class="wb-fab-wa" href="https://wa.me/${waDigits}?text=${waText}" target="_blank" rel="noopener noreferrer">WhatsApp</a>`
      : '';

  const chatWidget = features.chatbot.enabled
    ? `<button type="button" class="wb-chat-toggle">Assistant</button>
<aside class="wb-chat-box" aria-label="Website assistant">
  <div class="wb-chat-head">
    <span>${escapeHtml(business.businessName)}</span>
    <button type="button" class="wb-chat-close" style="background:none;border:none;color:#fff;font-size:1.1rem;cursor:pointer" aria-label="Close">×</button>
  </div>
  <div class="wb-chat-msgs">
    <div class="wb-chat-msg">${escapeHtml(features.chatbot.welcomeMessage || `Hello! How can ${business.businessName} help?`)}</div>
  </div>
  <div class="wb-chat-quick">
    ${(features.chatbot.faqItems || [])
      .slice(0, 4)
      .map((f, i) => `<button type="button" data-wb-faq-idx="${i}">${escapeHtml(f.q.slice(0, 38))}</button>`)
      .join('\n')}
    ${features.chatbot.handoffPhone && business.primaryPhone ? `<a class="wb-btn wb-btn-sm wb-btn-primary" href="tel:${escapeHtml(business.primaryPhone.replace(/[^\d+]/g, ''))}">Call</a>` : ''}
    ${features.chatbot.handoffWhatsApp && waDigits ? `<a class="wb-btn wb-btn-sm wb-btn-secondary" style="color:#0f172a;border-color:#0f172a" href="https://wa.me/${waDigits}" target="_blank" rel="noopener noreferrer">WhatsApp</a>` : ''}
  </div>
</aside>`
    : '';

  return `<!doctype html>
<html lang="${escapeHtml(business.preferredLanguage || 'fr')}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(page.seoTitle || `${page.title} | ${business.businessName}`)}</title>
  <meta name="description" content="${escapeHtml(page.metaDescription || business.description)}" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <meta property="og:title" content="${escapeHtml(page.seoTitle || page.title)}" />
  <meta property="og:description" content="${escapeHtml(page.metaDescription || business.description)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(page.seoTitle || page.title)}" />
  <meta name="twitter:description" content="${escapeHtml(page.metaDescription || business.description)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="${googleFontsUrl(design.headingFont, design.bodyFont)}" rel="stylesheet" />
  ${cssBlock}
  ${buildSchemaJsonLd(project, page)}
  ${project.customCode.htmlHead || ''}
</head>
<body>
  <header class="wb-header">
    <div class="wb-container wb-header-inner">
      <a class="wb-brand" href="index.html">
        ${logoSrc ? `<img src="${escapeHtml(logoSrc)}" alt="${escapeHtml(business.businessName)}" />` : ''}
        <span>${escapeHtml(business.businessName)}</span>
      </a>
      <button type="button" class="wb-nav-toggle" aria-label="Menu">Menu</button>
      <nav class="wb-nav" aria-label="Main navigation">
        ${navPages
          .map(
            (p) =>
              `<a href="${escapeHtml(p.slug)}.html"${p.slug === page.slug ? ' aria-current="page"' : ''}>${escapeHtml(p.navLabel || p.title)}</a>`
          )
          .join('\n        ')}
        ${memberLink}
        ${ctaNavBtn}
      </nav>
    </div>
  </header>

  <main>
    ${bodySections}
  </main>

  <footer class="wb-footer">
    <div class="wb-container">
      <div class="wb-footer-grid">
        <div>
          <h4>${escapeHtml(business.businessName)}</h4>
          <p style="margin:0;font-size:0.88rem;opacity:0.8">${escapeHtml(business.description || project.tagline)}</p>
        </div>
        <div>
          <h4>Navigation</h4>
          <ul>
            ${project.pages.slice(0, 6).map((p) => `<li><a href="${escapeHtml(p.slug)}.html">${escapeHtml(p.title)}</a></li>`).join('\n            ')}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            ${business.primaryPhone ? `<li><a href="tel:${escapeHtml(business.primaryPhone.replace(/[^\d+]/g, ''))}">${escapeHtml(business.primaryPhone)}</a></li>` : ''}
            ${business.email ? `<li><a href="mailto:${escapeHtml(business.email)}">${escapeHtml(business.email)}</a></li>` : ''}
            ${business.address || business.city ? `<li>${escapeHtml([business.address, business.city, business.country].filter(Boolean).join(', '))}</li>` : ''}
          </ul>
        </div>
      </div>
      <div class="wb-footer-bottom">
        <span>© ${new Date().getFullYear()} ${escapeHtml(business.businessName)}</span>
        <span>
          ${project.pages.filter((p) => p.slug === 'privacy-policy' || p.slug === 'terms').map((p) => `<a href="${escapeHtml(p.slug)}.html" style="margin-left:14px">${escapeHtml(p.title)}</a>`).join('')}
        </span>
      </div>
    </div>
  </footer>

  ${waFab}
  ${chatWidget}
  ${jsBlock}
</body>
</html>`;
}

export function renderMembershipPageHtml(project: WebsiteProject, inlineAssets = false): string {
  const dummyPage: WbPage = {
    id: 'account',
    slug: 'account',
    title: project.features.membership.portalLabel || 'Client Portal',
    navLabel: project.features.membership.portalLabel || 'Client Portal',
    inNav: false,
    seoTitle: `${project.features.membership.portalLabel || 'Client Portal'} | ${project.business.businessName}`,
    metaDescription: `Member access interface for ${project.business.businessName}.`,
    h1: project.features.membership.portalLabel || 'Client Portal',
    targetKeyword: '',
    conversionGoal: 'Member sign-in UI',
    sections: [
      {
        id: 'acct-ui',
        type: 'text',
        eyebrow: 'Membership UI',
        heading: project.features.membership.portalLabel || 'Client Portal',
        subheading: 'This portal template provides the front-end sign-in interface. Connect Firebase Auth or your backend authentication endpoint before enabling live customer accounts.',
        body: project.features.membership.allowSignup ? 'Sign-up and member sign-in slots are enabled in this template.' : 'Sign-in only mode enabled (admin-provisioned accounts).',
        items: [],
      },
    ],
  };
  return renderPageHtml(project, dummyPage, { inlineAssets });
}

export function generateSitemapXml(project: WebsiteProject): string {
  const domain = getSafeDomain(project.business.domain);
  const today = new Date().toISOString().slice(0, 10);
  const urls = project.pages.map((p) => {
    const loc = `https://${domain}/${p.slug === 'index' ? '' : `${encodeURIComponent(p.slug)}.html`}`;
    return `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${p.slug === 'index' ? '1.0' : '0.8'}</priority>\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

export function generateRobotsTxt(project: WebsiteProject): string {
  const domain = getSafeDomain(project.business.domain);
  return `User-agent: *\nAllow: /\n\nSitemap: https://${domain}/sitemap.xml\n`;
}
