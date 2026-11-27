/**
 * KEEP UP DIGITAL — Interactive Client Experience Engine
 * Funcionalidades: Terminal interactiva del Hero, Simulador de Google Ads,
 * Asistente de Diagnóstico en 3 pasos, Acordeón FAQ y Notificaciones Toast.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHeroShowcase();
  initHeroTerminal();
  initGoogleAdsSimulator();
  initDiagnosticWizard();
  initFaqAccordion();
  initClipboardHelpers();
  initConversionForm();
});

/* --------------------------------------------------------------------------
   0. HERO INTERACTIVE SHOWCASE (3 PILARES EN VIVO)
   -------------------------------------------------------------------------- */
function initHeroShowcase() {
  const tabs = document.querySelectorAll('.showcase-tab');
  const panes = document.querySelectorAll('.showcase-pane');
  const card = document.getElementById('hero-showcase');
  if (!tabs.length || !panes.length) return;

  let currentIndex = 0;
  let autoTimer = null;

  function activateTab(index) {
    currentIndex = index;
    const targetId = tabs[index].dataset.pane;

    tabs.forEach((t, i) => {
      const isActive = i === index;
      t.classList.toggle('active', isActive);
      t.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    panes.forEach(p => {
      p.classList.toggle('active', p.id === targetId);
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      activateTab(index);
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    });
  });

  autoTimer = setInterval(() => {
    activateTab((currentIndex + 1) % tabs.length);
  }, 5500);

  if (card) {
    card.addEventListener('mouseenter', () => {
      if (autoTimer) clearInterval(autoTimer);
    });
  }
}

/* --------------------------------------------------------------------------
   1. NAVBAR & MOBILE DRAWER
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const toggleBtn = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.drawer-backdrop');
  const closeBtn = document.querySelector('.drawer-close');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  function openDrawer() {
    drawer.classList.add('open');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (toggleBtn) toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

/* --------------------------------------------------------------------------
   2. HERO INTERACTIVE COMMAND TERMINAL
   -------------------------------------------------------------------------- */
function initHeroTerminal() {
  const tabs = document.querySelectorAll('.terminal-tab-btn');
  const panes = document.querySelectorAll('.terminal-view-pane');

  if (!tabs.length || !panes.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const targetId = tab.dataset.target;
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   3. GOOGLE ADS INTENT SIMULATOR (PILAR 02)
   -------------------------------------------------------------------------- */
function initGoogleAdsSimulator() {
  const chipButtons = document.querySelectorAll('.ad-sim-chip');
  const queryDisplay = document.getElementById('ad-sim-query');
  const titleDisplay = document.getElementById('ad-sim-title');
  const snippetDisplay = document.getElementById('ad-sim-desc');
  const linkDisplay = document.getElementById('ad-sim-url');

  if (!chipButtons.length) return;

  const adsData = {
    web: {
      query: 'desarrollo de paginas web corporativas de alto rendimiento',
      url: 'keepupdigital.online/desarrollo-web-empresarial',
      title: 'Páginas Web Corporativas de Carga Rápida | Keep Up Digital',
      desc: 'No pierdas clientes con webs lentas. Desarrollamos sitios optimizados para Core Web Vitals (< 1s), arquitectura SEO y conversión B2B garantizada.'
    },
    ads: {
      query: 'agencia google ads para captar clientes comerciales',
      url: 'keepupdigital.online/google-ads-performance',
      title: 'Campañas de Búsqueda Google Ads | Adquisición con ROI Real',
      desc: 'Anuncia tu negocio ante prospectos que buscan tus servicios hoy mismo. Configuración de conversiones, seguimiento de llamadas y costo por lead optimizado.'
    },
    tech: {
      query: 'sistema para administrar reservas hotel independiente',
      url: 'keepupdigital.online/tecnologia/keep-hotel',
      title: 'Keep Hotel — Plataforma de Gestión Hotelera Simplificada',
      desc: 'Controla disponibilidad de habitaciones, entradas, salidas y huéspedes en una sola pantalla. Cero comisiones a OTAs y soporte directo.'
    }
  };

  chipButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      chipButtons.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');

      const key = btn.dataset.key;
      const data = adsData[key];
      if (data) {
        if (queryDisplay) queryDisplay.textContent = data.query;
        if (titleDisplay) titleDisplay.textContent = data.title;
        if (snippetDisplay) snippetDisplay.textContent = data.desc;
        if (linkDisplay) linkDisplay.textContent = data.url;
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. DIAGNÓSTICO INTERACTIVO EN 3 PASOS
   -------------------------------------------------------------------------- */
function initDiagnosticWizard() {
  let currentStep = 1;
  const totalSteps = 3;

  const userChoices = {
    sector: '',
    sectorLabel: '',
    goal: '',
    goalLabel: '',
    timeline: '',
    timelineLabel: ''
  };

  const steps = document.querySelectorAll('.diagnostic-step');
  const stepNumberDisplay = document.getElementById('diag-step-number');
  const nextBtn = document.getElementById('diag-next-btn');
  const prevBtn = document.getElementById('diag-prev-btn');
  const restartBtn = document.getElementById('diag-restart-btn');
  const whatsappSendBtn = document.getElementById('diag-whatsapp-btn');

  if (!steps.length) return;

  const optionButtons = document.querySelectorAll('.option-select-btn');
  optionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const stepContainer = btn.closest('.diagnostic-step');
      const stepOptions = stepContainer.querySelectorAll('.option-select-btn');
      
      stepOptions.forEach(opt => opt.classList.remove('selected'));
      btn.classList.add('selected');

      const category = btn.dataset.category;
      const value = btn.dataset.value;
      const title = btn.querySelector('.option-label-main').textContent;

      if (category === 'sector') {
        userChoices.sector = value;
        userChoices.sectorLabel = title;
      } else if (category === 'goal') {
        userChoices.goal = value;
        userChoices.goalLabel = title;
      } else if (category === 'timeline') {
        userChoices.timeline = value;
        userChoices.timelineLabel = title;
      }
    });
  });

  function updateStepView() {
    steps.forEach((s, idx) => {
      if (idx + 1 === currentStep) {
        s.classList.add('active');
      } else {
        s.classList.remove('active');
      }
    });

    if (stepNumberDisplay) {
      stepNumberDisplay.textContent = `${currentStep} de ${totalSteps}`;
    }

    if (prevBtn) {
      prevBtn.style.visibility = currentStep === 1 ? 'hidden' : 'visible';
    }

    if (nextBtn) {
      if (currentStep === totalSteps) {
        nextBtn.textContent = 'Ver Solución Recomendada';
      } else {
        nextBtn.textContent = 'Continuar →';
      }
    }
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentStep === 1 && !userChoices.sector) {
        alert('Por favor selecciona el modelo de tu negocio.');
        return;
      }
      if (currentStep === 2 && !userChoices.goal) {
        alert('Por favor selecciona tu prioridad o pilar principal.');
        return;
      }
      if (currentStep === 3 && !userChoices.timeline) {
        alert('Por favor selecciona tu plazo de inicio.');
        return;
      }

      if (currentStep < totalSteps) {
        currentStep++;
        updateStepView();
      } else {
        showDiagnosticResult();
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentStep > 1) {
        currentStep--;
        updateStepView();
      }
    });
  }

  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      currentStep = 1;
      userChoices.sector = '';
      userChoices.goal = '';
      userChoices.timeline = '';
      optionButtons.forEach(b => b.classList.remove('selected'));
      document.getElementById('diag-step-result').classList.remove('active');
      document.getElementById('diag-steps-flow').style.display = 'block';
      updateStepView();
    });
  }

  function showDiagnosticResult() {
    document.getElementById('diag-steps-flow').style.display = 'none';
    const resultStep = document.getElementById('diag-step-result');
    resultStep.classList.add('active');

    let plan = 'Ecosistema Integral Keep Up';
    let pillars = 'Desarrollo Web + Adquisición Google Ads';
    let suggestion = 'Tu proyecto requiere una presencia web sólida de alta velocidad conectada a canales de adquisición de demanda.';

    if (userChoices.goal === 'software') {
      plan = 'Pilar 03 — Software & Automatización';
      pillars = 'Tecnología Propia Keep Up';
      suggestion = 'Digitalización de procesos operativos, dashboards de control e integración de APIs.';
    } else if (userChoices.goal === 'ads') {
      plan = 'Pilar 02 — Campañas de Búsqueda Google Ads';
      pillars = 'Paid Media & Captura de Demanda';
      suggestion = 'Enfocado en capturar prospectos con alta intención de compra listos para contactar.';
    } else if (userChoices.goal === 'web') {
      plan = 'Pilar 01 — Plataforma Web de Carga Rápida (WPO + SEO)';
      pillars = 'Desarrollo Web Profesional';
      suggestion = 'Arquitectura limpia, Core Web Vitals (< 0.9s), SEO técnico y diseño responsive enfocado en ventas.';
    }

    document.getElementById('result-plan-name').textContent = plan;
    document.getElementById('result-pillars-badge').textContent = pillars;
    document.getElementById('result-summary-text').textContent = suggestion;
    document.getElementById('result-user-summary').innerHTML = `
      <strong>Sector:</strong> ${userChoices.sectorLabel || 'Empresa'} &nbsp;|&nbsp; 
      <strong>Enfoque:</strong> ${userChoices.goalLabel || 'Crecimiento'} &nbsp;|&nbsp; 
      <strong>Plazo:</strong> ${userChoices.timelineLabel || 'Inmediato'}
    `;

    if (whatsappSendBtn) {
      const waMessage = encodeURIComponent(
        `¡Hola Keep Up Digital! Realicé el diagnóstico en su web:\n\n` +
        `• Modelo: ${userChoices.sectorLabel}\n` +
        `• Prioridad: ${userChoices.goalLabel}\n` +
        `• Plazo: ${userChoices.timelineLabel}\n` +
        `• Solución sugerida: ${plan}\n\n` +
        `Me gustaría recibir una orientación técnica para coordinar una reunión.`
      );
      whatsappSendBtn.href = `https://wa.me/573000000000?text=${waMessage}`;
    }
  }

  updateStepView();
}

/* --------------------------------------------------------------------------
   5. FAQ ACCORDION
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-accordion-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-toggle-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(i => i.classList.remove('open'));
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   6. CLIPBOARD & TOAST NOTIFICATIONS
   -------------------------------------------------------------------------- */
function initClipboardHelpers() {
  const copyBtns = document.querySelectorAll('.btn-copy-email');

  copyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = btn.dataset.email || 'keepupdigital1@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        showToast(`Correo copiado al portapapeles: ${email}`);
      }).catch(() => {
        showToast(email);
      });
    });
  });
}

function showToast(message) {
  let toast = document.querySelector('.toast-msg');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-msg';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand-cyan)" stroke-width="2.5">
      <path d="M20 6L9 17l-5-5"/>
    </svg>
    <span>${message}</span>
  `;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/* --------------------------------------------------------------------------
   7. FORMULARIO RÁPIDO DE CONVERSIÓN DIRECTO A WHATSAPP
   -------------------------------------------------------------------------- */
function initConversionForm() {
  const form = document.getElementById('quick-conversion-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = (document.getElementById('lead-name')?.value || '').trim();
    const business = (document.getElementById('lead-business')?.value || '').trim();
    const service = (document.getElementById('lead-service')?.value || '').trim();

    if (!name) {
      showToast('Por favor escribe tu nombre para continuar');
      return;
    }

    const parts = [
      `Hola Keep Up Digital, soy ${name}.`,
      business ? `Mi negocio es: ${business}.` : '',
      service ? `Me interesa: ${service}.` : ''
    ].filter(Boolean);

    const url = `https://wa.me/573011252661?text=${encodeURIComponent(parts.join(' '))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}
