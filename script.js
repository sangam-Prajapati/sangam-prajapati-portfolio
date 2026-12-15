(function () {
  const PROJECTS = [
    {
      id: 'sangamflow',
      category: 'ai-mcp',
      badge: 'MCP + Chrome Extension',
      title: 'SangamFlow Connector',
      summary: 'Chrome extension and local Model Context Protocol (MCP) server connecting compatible AI clients directly to Google Flow for automated creative workflows.',
      workflow: 'AI Client (Antigravity / Claude / Gemini) → Local MCP Server (Node.js) → Chrome Extension Bridge → Google Flow Studio execution without manual tab-switching.',
      tags: ['JavaScript', 'MCP Server', 'Chrome Extension', 'Google Flow', 'AI Tools'],
      primaryUrl: 'https://github.com/sangam-Prajapati/antigravity-flow-connector',
      primaryLabel: 'GitHub Repo'
    },
    {
      id: 'ai-video-ads',
      category: 'media',
      badge: 'AI Video Ads',
      title: 'AI Video Ads & Commercial Reels',
      summary: 'High-impact short-form AI commercials, product showcase reels, and brand hooks produced with Google Flow, Whisk, Higgsfield, and ElevenLabs.',
      workflow: 'Ad Hook & Script → Visual Style Lock (Whisk / Muse AI) → Dynamic Camera Shots (Google Flow / Higgsfield) → Voiceover & Pacing (ElevenLabs / Cartesia).',
      tags: ['Google Flow', 'Whisk', 'Higgsfield', 'ElevenLabs', 'AI Ads'],
      primaryUrl: 'https://drive.google.com/drive/folders/1Wsq0i7WYHZWXCtsd6CU3BMaRDqttOLho?usp=drive_link',
      primaryLabel: 'Watch Video Ads'
    },
    {
      id: 'ai-long-video',
      category: 'media',
      badge: 'Long-Form AI Video',
      title: 'Long-Form AI Videos & Storytelling',
      summary: 'Full-length AI narrative and explainer videos featuring multi-scene character continuity, storyboarding, and voice-cloned narration.',
      workflow: 'Long-Form Script & Storyboard → Scene Continuity (Whisk / Muse AI) → Multi-Shot Generation (Google Flow) → Cloned Narration & Audio Mix (Cartesia / ElevenLabs).',
      tags: ['Muse AI', 'Google Flow', 'Cartesia', 'Voice Cloning', 'Long-Form'],
      primaryUrl: 'https://drive.google.com/drive/folders/1dqTHmzMXxMc1CVLEfI2O7VwvFdntV8o-?usp=drive_link',
      primaryLabel: 'Watch Long Videos'
    },
    {
      id: 'luma-loop',
      category: 'web-data',
      badge: 'AI-Assisted Android Game',
      title: 'Luma Loop',
      summary: 'Designed and built by me with AI assistance, Luma Loop is an offline-first Android tile-rotation puzzle made with Kotlin and Jetpack Compose. Rotate glowing circuits to connect paths or switch to Break mode to disconnect them, solve Daily Zen puzzles, collect silhouettes, and enjoy pentatonic chimes and haptic feedback.',
      workflow: 'AI-assisted concept and implementation → Kotlin and Jetpack Compose Android game → procedural Connect, Break, and Daily Zen puzzles → local progress, collectible silhouettes, pentatonic audio, and haptic feedback.',
      tags: ['Android', 'Kotlin', 'Jetpack Compose', 'AI-Assisted', 'Tile Puzzle', 'Daily Zen'],
      primaryUrl: 'https://github.com/sangam-Prajapati/Luma-Loop',
      primaryLabel: 'GitHub Repo'
    },
    {
      id: 'ember-clay',
      category: 'web-data',
      badge: 'Live Web Build',
      title: 'Ember & Clay Restaurant Website',
      summary: 'Responsive multi-page restaurant website built from concept to live deployment with clean semantic HTML, CSS, and interactive JavaScript.',
      workflow: 'Visual Architecture → Responsive Layout & Navigation → Deployed live via GitHub Pages with clean asset structure.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design', 'GitHub Pages'],
      primaryUrl: 'https://sangam-prajapati.github.io/ember-and-clay-website/',
      primaryLabel: 'Live Demo',
      secondaryUrl: 'https://github.com/sangam-Prajapati/ember-and-clay-website',
      secondaryLabel: 'Source Code'
    },
    {
      id: 'powerbi-sales',
      category: 'web-data',
      badge: 'Business Intelligence',
      title: 'Power BI Mobile Sales Dashboard',
      summary: 'Interactive Power BI mobile-sales analytics dashboard tracking regional revenue, product mix, and payment method KPIs.',
      workflow: 'Raw Sales Dataset → Data Modeling & DAX Measures → Executive KPI Views for Regional, Product & Payment Performance.',
      tags: ['Power BI', 'DAX', 'Data Analytics', 'Visualization'],
      primaryUrl: 'https://github.com/sangam-Prajapati/PowerBI-Mobile-Sales-Dashboard',
      primaryLabel: 'View Project'
    },
    {
      id: 'voice-vox',
      category: 'media',
      badge: 'Voice & Audio AI',
      title: 'VoiceVox Free AI Voice Setup',
      summary: 'Accessible open-source AI voice generation workflow for rapid narration prototyping alongside ElevenLabs, Cartesia, and voice cloning pipelines.',
      workflow: 'Script Preparation → Local / Open-Source TTS Synthesis → Audio Export & Integration into Video Pipelines.',
      tags: ['AI Voice', 'Voice Cloning', 'TTS Workflow', 'Audio AI'],
      primaryUrl: 'https://github.com/sangam-Prajapati/voice-vox-for-free-',
      primaryLabel: 'GitHub Repo'
    }
  ];

  const PIPELINES = {
    video: [
      { num: '01', title: 'Concept & Script', tool: 'Claude · Gemini', desc: 'Break topic into tight visual beats, camera cues, and narration pacing.' },
      { num: '02', title: 'Style & Character Lock', tool: 'Whisk · Muse AI', desc: 'Establish consistent subject references, palette, and scene continuity.' },
      { num: '03', title: 'Motion & Direction', tool: 'Google Flow · Higgsfield', desc: 'Generate controlled cinematic shots with repeatable framing and transitions.' },
      { num: '04', title: 'Voice & Mastering', tool: 'ElevenLabs · Cartesia', desc: 'Layer cloned or studio AI narration, pacing sync, and final export.' }
    ],
    mcp: [
      { num: '01', title: 'Agent Command', tool: 'Antigravity · Claude', desc: 'AI client triggers structured tool calls for creative or browser actions.' },
      { num: '02', title: 'Local MCP Server', tool: 'Node.js · MCP', desc: 'Validates parameters and routes requests securely over local transport.' },
      { num: '03', title: 'Extension Bridge', tool: 'Chrome Extension', desc: 'Relays instructions directly into active Google Flow browser sessions.' },
      { num: '04', title: 'Automated Output', tool: 'Google Flow', desc: 'Executes repeatable generation steps without manual tab switching.' }
    ],
    skills: [
      { num: '01', title: 'Domain Audit', tool: 'Google AI Studio', desc: 'Capture exact constraints, edge cases, and target quality standards.' },
      { num: '02', title: 'SKILL.md Spec', tool: 'Markdown Playbook', desc: 'Encode step-by-step instructions, guardrails, and output contracts.' },
      { num: '03', title: 'Tool Wiring', tool: 'Antigravity · Gemini', desc: 'Connect scripts, templates, and verification checks into one flow.' },
      { num: '04', title: 'Repeatable Delivery', tool: 'Production Ready', desc: 'Turn multi-hour manual tasks into consistent, reusable runs.' }
    ]
  };

  const grid = document.getElementById('projectsGrid');
  const modal = document.getElementById('projectModal');
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  const pipeGrid = document.getElementById('pipelineStepsGrid');
  let toastTimer = null;
  let pipeTimer = null;
  let activePipeKey = 'video';
  let activePipeStep = 0;

  function showToast(msg) {
    toastText.textContent = msg;
    toast.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 3200);
  }

  function renderProjects(filter) {
    const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
    grid.innerHTML = list.map((p) => `
      <article class="card-editorial rounded-2xl p-6 flex flex-col justify-between gap-5">
        <div class="space-y-3">
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-[11px] uppercase tracking-wider text-ochre-600 font-semibold">${p.badge}</span>
            <button type="button" data-open-proj="${p.id}" class="open-proj-btn text-xs font-medium text-ink-500 hover:text-pine-900 underline underline-offset-4 transition">Details</button>
          </div>
          <h3 class="font-editorial text-2xl font-medium text-pine-950 leading-snug">${p.title}</h3>
          <p class="text-sm text-ink-600 leading-relaxed">${p.summary}</p>
        </div>
        <div class="space-y-4">
          <div class="flex flex-wrap gap-1.5">
            ${p.tags.slice(0, 4).map((t) => `<span class="px-2 py-0.5 rounded bg-paper-50 border border-paper-200 font-mono text-[11px] text-ink-800">${t}</span>`).join('')}
          </div>
          <div class="flex items-center gap-2 pt-3 border-t border-paper-200">
            <a href="${p.primaryUrl}" target="_blank" rel="noopener noreferrer" class="flex-1 py-2 px-3 rounded-lg bg-pine-50 hover:bg-pine-900 text-pine-900 hover:text-paper-50 border border-pine-700/15 text-xs font-semibold text-center transition">
              ${p.primaryLabel} ↗
            </a>
            ${p.secondaryUrl ? `<a href="${p.secondaryUrl}" target="_blank" rel="noopener noreferrer" class="py-2 px-3 rounded-lg border border-paper-300 hover:border-pine-900 text-ink-800 text-xs font-medium transition">${p.secondaryLabel}</a>` : ''}
          </div>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('.open-proj-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const proj = PROJECTS.find((item) => item.id === btn.dataset.openProj);
        if (!proj) return;
        document.getElementById('modalCategory').textContent = proj.badge;
        document.getElementById('modalTitle').textContent = proj.title;
        document.getElementById('modalSummary').textContent = proj.summary;
        document.getElementById('modalWorkflow').textContent = proj.workflow;
        document.getElementById('modalTags').innerHTML = proj.tags
          .map((t) => `<span class="px-2.5 py-1 rounded-md bg-paper-50 border border-paper-200 font-mono text-xs text-ink-800">${t}</span>`)
          .join('');
        document.getElementById('modalActions').innerHTML = `
          <a href="${proj.primaryUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 rounded-xl bg-pine-900 hover:bg-pine-800 text-paper-50 text-xs font-semibold transition">${proj.primaryLabel} ↗</a>
          ${proj.secondaryUrl ? `<a href="${proj.secondaryUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 rounded-xl bg-paper-50 hover:bg-paper-100 border border-paper-300 text-pine-900 text-xs font-semibold transition">${proj.secondaryLabel} ↗</a>` : ''}
        `;
        modal.classList.remove('hidden');
      });
    });
  }

  function renderPipeline(key) {
    activePipeKey = key;
    activePipeStep = 0;
    const steps = PIPELINES[key];
    pipeGrid.innerHTML = steps.map((s, idx) => `
      <button type="button" data-step-idx="${idx}" class="pipe-step-card text-left bg-white border border-paper-200 rounded-2xl p-5 space-y-3 transition-all duration-300 ${idx === 0 ? 'step-active' : ''}">
        <div class="flex items-center justify-between">
          <span class="step-num w-8 h-8 rounded-full bg-paper-100 text-pine-900 font-mono text-xs font-semibold flex items-center justify-center transition-colors">${s.num}</span>
          <span class="font-mono text-[11px] text-ochre-600 font-medium">${s.tool}</span>
        </div>
        <div>
          <h3 class="font-editorial text-xl font-medium text-pine-950">${s.title}</h3>
          <p class="text-xs text-ink-600 leading-relaxed mt-1">${s.desc}</p>
        </div>
      </button>
    `).join('');

    pipeGrid.querySelectorAll('.pipe-step-card').forEach((card) => {
      card.addEventListener('click', () => {
        highlightPipeStep(Number(card.dataset.stepIdx));
        restartPipeCycle();
      });
    });
    restartPipeCycle();
  }

  function highlightPipeStep(idx) {
    activePipeStep = idx;
    pipeGrid.querySelectorAll('.pipe-step-card').forEach((card, i) => {
      card.classList.toggle('step-active', i === idx);
    });
  }

  function restartPipeCycle() {
    if (pipeTimer) clearInterval(pipeTimer);
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    pipeTimer = setInterval(() => {
      highlightPipeStep((activePipeStep + 1) % 4);
    }, 2800);
  }

  document.querySelectorAll('.proj-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.proj-filter-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('filter-active', active);
        b.classList.toggle('filter-inactive', !active);
      });
      renderProjects(btn.dataset.filter);
    });
  });

  document.querySelectorAll('.pipe-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pipe-tab-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('filter-active', active);
        b.classList.toggle('filter-inactive', !active);
      });
      renderPipeline(btn.dataset.pipe);
    });
  });

  document.getElementById('closeProjectModal').addEventListener('click', () => modal.classList.add('hidden'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });

  // Mobile menu
  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    const menu = document.getElementById('mobileMenu');
    const hidden = menu.classList.toggle('hidden');
    document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', String(!hidden));
  });
  document.querySelectorAll('.mobile-link').forEach((a) => {
    a.addEventListener('click', () => document.getElementById('mobileMenu').classList.add('hidden'));
  });

  // Copy email
  document.getElementById('copyEmailHeroBtn').addEventListener('click', () => {
    const email = 'sangamprajapati534@gmail.com';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => showToast('Email copied: ' + email)).catch(() => showToast(email));
    } else {
      const ta = document.createElement('textarea');
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('Email copied: ' + email);
    }
  });

  // Drive inline folder preview
  const previewPanel = document.getElementById('drivePreviewPanel');
  const previewIframe = document.getElementById('drivePreviewIframe');
  const previewTitle = document.getElementById('drivePreviewTitle');
  const previewExt = document.getElementById('drivePreviewExternal');

  document.querySelectorAll('.embed-drive-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const fid = btn.dataset.embedFolder;
      previewTitle.textContent = btn.dataset.embedTitle;
      previewExt.href = `https://drive.google.com/drive/folders/${fid}?usp=drive_link`;
      previewIframe.src = `https://drive.google.com/embeddedfolderview?id=${fid}#grid`;
      previewPanel.classList.remove('hidden');
      previewPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  document.getElementById('closeDrivePreview').addEventListener('click', () => {
    previewPanel.classList.add('hidden');
    previewIframe.src = 'about:blank';
  });

  // Contact form
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const role = document.getElementById('roleType').value;
    const msg = document.getElementById('senderMessage').value.trim();
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${role} — ${name}`);
    const body = encodeURIComponent(`Hi Sangam,\n\n${msg}\n\nBest,\n${name}`);
    window.location.href = `mailto:sangamprajapati534@gmail.com?subject=${subject}&body=${body}`;
    showToast('Inquiry ready — opening your email client.');
    e.target.reset();
  });

  // Scroll progress bar & subtle scroll reveal
  const progressBar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
    progressBar.style.width = pct + '%';
  }, { passive: true });

  if ('IntersectionObserver' in window && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    document.documentElement.classList.add('js-animate');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }

  renderProjects('all');
  renderPipeline('video');
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
})();
