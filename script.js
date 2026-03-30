/* ========================================
   PIXELFORGE STUDIO — script.js
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- NAV SCROLL ---- */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  /* ---- HAMBURGER ---- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
  }

  /* ---- REVEAL ON SCROLL ---- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
        // trigger skill bars if inside
        entry.target.querySelectorAll('.skill-fill').forEach(bar => {
          const w = bar.dataset.w;
          if (w) setTimeout(() => { bar.style.width = w + '%'; }, 400);
        });
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObserver.observe(el));

  // Also trigger skill bars for sidebar (sticky, may already be visible)
  const skillFills = document.querySelectorAll('.skill-fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const w = entry.target.dataset.w;
        if (w) entry.target.style.width = w + '%';
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  skillFills.forEach(el => skillObserver.observe(el));

  /* ---- TYPEWRITER (hero) ---- */
  const typewriter = document.getElementById('typewriter');
  if (typewriter) {
    const lines = [
      { text: '# PixelForge Studio', cls: 'comment' },
      { text: 'from django.db import models', cls: 'keyword' },
      { text: '', cls: '' },
      { text: 'class Project(models.Model):', cls: 'def' },
      { text: '    name   = CharField(max_length=200)', cls: 'str' },
      { text: '    client = ForeignKey(Client)', cls: 'str' },
      { text: '    status = CharField(default="✓ Done")', cls: 'str' },
      { text: '', cls: '' },
      { text: '    def deploy(self):', cls: 'def' },
      { text: '        return "🚀 Live!"', cls: 'keyword' },
    ];
    const colors = { comment: '#6b7280', keyword: '#a78bfa', def: '#60a5fa', str: '#34d399' };
    let li = 0, ci = 0;
    let content = '';

    function type() {
      if (li >= lines.length) { li = 0; ci = 0; content = ''; typewriter.innerHTML = ''; }
      const line = lines[li];
      if (ci < line.text.length) {
        const char = line.text[ci];
        ci++;
        const color = colors[line.cls] || '#e5e7eb';
        const escapedSoFar = lines.slice(0, li).map(l => {
          if (!l.text) return '';
          const c = colors[l.cls] || '#e5e7eb';
          return `<span style="color:${c}">${escapeHtml(l.text)}</span>`;
        }).join('<br/>');
        const current = `<span style="color:${color}">${escapeHtml(line.text.slice(0, ci))}<span class="code-cursor"></span></span>`;
        typewriter.innerHTML = (escapedSoFar ? escapedSoFar + '<br/>' : '') + current;
        setTimeout(type, 38 + Math.random() * 30);
      } else {
        ci = 0; li++;
        setTimeout(type, li < lines.length ? 120 : 1200);
      }
    }
    setTimeout(type, 600);

    function escapeHtml(s) {
      return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    }
  }

  /* ---- PARTICLES ---- */
  const particlesEl = document.getElementById('particles');
  if (particlesEl) {
    for (let i = 0; i < 22; i++) {
      const p = document.createElement('div');
      const size = 2 + Math.random() * 4;
      p.style.cssText = `
        position:absolute;
        width:${size}px; height:${size}px;
        border-radius:50%;
        background:rgba(0,0,0,${0.04 + Math.random() * 0.08});
        left:${Math.random() * 100}%;
        top:${Math.random() * 100}%;
        animation: particleFloat ${6 + Math.random() * 8}s ease-in-out infinite;
        animation-delay: ${-Math.random() * 10}s;
      `;
      particlesEl.appendChild(p);
    }
    const style = document.createElement('style');
    style.textContent = `@keyframes particleFloat { 0%,100%{transform:translate(0,0)} 25%{transform:translate(${20}px,${-20}px)} 75%{transform:translate(${-15}px,${10}px)} }`;
    document.head.appendChild(style);
  }

  /* ---- COUNTER ANIMATION ---- */
  const counters = document.querySelectorAll('.stat-num');
  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target, 10);
          const duration = 1200;
          const start = performance.now();
          function animate(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(ease * target);
            if (progress < 1) requestAnimationFrame(animate);
            else el.textContent = target;
          }
          requestAnimationFrame(animate);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => counterObserver.observe(el));
  }

  /* ---- ANALYTICS DASHBOARD ---- */
  const kpi1 = document.getElementById('kpi1');
  const kpi2 = document.getElementById('kpi2');
  const kpi3 = document.getElementById('kpi3');
  const kpi4 = document.getElementById('kpi4');
  const barChart = document.getElementById('barChart');
  const donutChart = document.getElementById('donutChart');
  const donutLegend = document.getElementById('donutLegend');

  if (kpi1) {
    const dashboardSection = document.getElementById('demo-analytics');
    const dashboardObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateKPIs();
          buildBarChart();
          buildDonut();
          dashboardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    if (dashboardSection) dashboardObserver.observe(dashboardSection);
  }

  function animateNum(el, target, prefix, suffix, duration) {
    const start = performance.now();
    function tick(now) {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      el.textContent = prefix + Math.floor(ease * target).toLocaleString() + suffix;
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function animateKPIs() {
    if (kpi1) animateNum(kpi1, 128400, '$', '', 1400);
    if (kpi2) animateNum(kpi2, 3847, '', '', 1400);
    if (kpi3) animateNum(kpi3, 4, '', '%', 1200);
    if (kpi4) animateNum(kpi4, 78, '', '%', 1200);
  }

  function buildBarChart() {
    if (!barChart) return;
    const months = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
    const values = [42,65,55,80,72,88,94,70,83,91,76,100];
    barChart.innerHTML = values.map((v, i) => {
      return `
        <div style="display:flex;flex-direction:column;align-items:center;flex:1;gap:4px">
          <div class="bar" style="width:100%;height:0;border-radius:4px 4px 0 0;background:var(--text);opacity:${0.5 + v/200};transition:height 0.8s cubic-bezier(.4,0,.2,1);transition-delay:${i*50}ms" data-h="${v}"></div>
          <span style="font-size:9px;color:var(--text3)">${months[i]}</span>
        </div>`;
    }).join('');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        barChart.querySelectorAll('.bar').forEach(bar => {
          const h = bar.dataset.h;
          bar.style.height = h + '%';
        });
      });
    });
  }

  function buildDonut() {
    if (!donutChart || !donutLegend) return;
    const segments = [
      { label: 'Orgánico', value: 40, color: '#1A1916' },
      { label: 'Social',   value: 30, color: '#6366F1' },
      { label: 'Email',    value: 20, color: '#10B981' },
      { label: 'Otros',    value: 10, color: '#F59E0B' },
    ];
    const r = 40, cx = 60, cy = 60, stroke = 18;
    let offset = 0;
    const total = segments.reduce((s, x) => s + x.value, 0);
    const circumference = 2 * Math.PI * r;
    let svgPaths = '';
    segments.forEach(seg => {
      const pct = seg.value / total;
      const dash = circumference * pct;
      const gap = circumference - dash;
      const rotate = (offset / total) * 360 - 90;
      svgPaths += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${seg.color}" stroke-width="${stroke}" stroke-dasharray="${dash} ${gap}" transform="rotate(${rotate} ${cx} ${cy})" stroke-dashoffset="0"/>`;
      offset += seg.value;
    });
    donutChart.innerHTML = svgPaths;
    donutLegend.innerHTML = segments.map(s =>
      `<div class="dl-item"><div class="dl-dot" style="background:${s.color}"></div><span>${s.label} ${s.value}%</span></div>`
    ).join('');
  }

  /* ---- CONTACT FORM ---- */
  const form = document.getElementById('contactForm');
  const success = document.getElementById('form-success');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Enviando...';
      btn.disabled = true;
      setTimeout(() => {
        btn.style.display = 'none';
        if (success) success.style.display = 'block';
        form.reset();
      }, 1200);
    });
  }

  /* ---- ACTIVE NAV LINK ON SCROLL ---- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  if (sections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(a => a.classList.remove('active'));
          const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    }, { threshold: 0.4 });
    sections.forEach(s => sectionObserver.observe(s));
  }

  /* ---- SMOOTH HOVER EFFECT on service cards ---- */
  document.querySelectorAll('.service-card, .team-card, .portfolio-item').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
      card.style.transform = `perspective(600px) rotateY(${x}deg) rotateX(${-y}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

});
