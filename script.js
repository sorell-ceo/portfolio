(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  let effectsEnabled = !prefersReducedMotion;

  const yearNode = document.getElementById('year');
  if (yearNode) yearNode.textContent = new Date().getFullYear();

  /* ---- Toast Helper ---- */
  const toastContainer = document.getElementById('toast-container');
  const showToast = (message) => {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      setTimeout(() => toast.remove(), 260);
    }, 2400);
  };

  /* ---- Live Chandigarh (IST) Clock ---- */
  const liveClock = document.getElementById('live-clock');
  const aboutClock = document.getElementById('about-clock');
  const updateClock = () => {
    try {
      const now = new Date();
      const full = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).format(now);
      if (liveClock) liveClock.textContent = full;
      if (aboutClock) aboutClock.textContent = full.slice(0, 5);
    } catch {
      if (liveClock) liveClock.textContent = 'IST';
    }
  };
  updateClock();
  setInterval(updateClock, 1000);

  /* ---- Mobile Menu ---- */
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const closeMenu = () => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
  };
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      mobileMenu.classList.toggle('open', !isOpen);
      mobileMenu.setAttribute('aria-hidden', String(isOpen));
    });
    mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  }

  /* ---- Smooth Scroll Helper (works with or without Lenis) ---- */
  let lenisInstance = null;
  const scrollToTarget = (selectorOrEl) => {
    const target = typeof selectorOrEl === 'string' ? document.querySelector(selectorOrEl) : selectorOrEl;
    if (!target) return;
    if (lenisInstance) {
      lenisInstance.scrollTo(target, { offset: -16, duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  /* ---- Hero Focus Pills & Live Dock Cycler ---- */
  const focusTopics = [
    'E-commerce AI support flows & n8n',
    'Shipping practical MVP interfaces fast',
    'Campus community feeds & Supabase',
    'Testing digital service models via Sorell'
  ];
  const focusPills = document.querySelectorAll('.focus-pill');
  const dockFocusText = document.getElementById('dock-focus-text');
  const dockFocusBtn = document.getElementById('dock-focus-btn');
  let activeFocus = 0;

  const setFocus = (index) => {
    activeFocus = (index + focusTopics.length) % focusTopics.length;
    focusPills.forEach((pill, i) => pill.classList.toggle('is-active', i === activeFocus));
    if (dockFocusText) {
      dockFocusText.style.opacity = '0.2';
      setTimeout(() => {
        dockFocusText.textContent = focusTopics[activeFocus];
        dockFocusText.style.opacity = '1';
      }, 130);
    }
  };
  if (dockFocusText) dockFocusText.style.transition = 'opacity 0.2s ease';
  focusPills.forEach(pill => pill.addEventListener('click', () => setFocus(Number(pill.dataset.focus))));
  if (dockFocusBtn) dockFocusBtn.addEventListener('click', () => setFocus(activeFocus + 1));

  /* ---- Data: Projects (honest facts preserved) ---- */
  const projectData = {
    chatbot: {
      id: 'chatbot',
      category: 'AI AUTOMATION / SAAS',
      status: 'MVP DEVELOPED',
      statusClass: 'status-built',
      title: 'E-commerce AI assistant',
      subtitle: 'An AI-powered support experience designed around real store workflows — FAQs, guided discovery, lead capture, and order lookups.',
      highlights: [
        { label: 'BUILD TIME', value: '~28 hours (initial MVP)' },
        { label: 'ROLE', value: 'Product, UI, Backend & Flows' },
        { label: 'CORE FLOW', value: 'Intent → n8n / Gemini → Reply' },
        { label: 'DEPLOYMENT', value: 'Vercel + Render' }
      ],
      overview: 'Built to solve the repetitive gap in e-commerce customer support: shoppers often abandon carts or wait for answers about products, returns, and order tracking. The assistant connects a clean chat interface to structured backend logic and automated workflows.',
      bullets: [
        'Conversational storefront assistant supporting FAQs, product guidance, and lead capture.',
        'Order-status card presentation inside the chat stream for quick readability.',
        'Full-stack integration across React frontend, Node.js/Express API, n8n workflows, and Google Gemini.',
        'Deployed live using Vercel for the client interface and Render for backend services.'
      ],
      honest: 'This represents a working initial MVP built in roughly 28 hours to validate the workflow end-to-end — not yet a scaled multi-tenant SaaS product.',
      tags: ['React', 'Node.js', 'Express', 'n8n', 'Gemini', 'Vercel', 'Render']
    },
    univerce: {
      id: 'univerce',
      category: 'MOBILE / COMMUNITY',
      status: 'IN DEVELOPMENT',
      statusClass: 'status-progress',
      title: 'Univerce',
      subtitle: 'A college-exclusive social space connecting verified students through profiles, posts, category feeds, likes, and real-time messaging.',
      highlights: [
        { label: 'EARLY STAGE', value: '09 screens prototyped' },
        { label: 'GOAL', value: '1,000-user initial target' },
        { label: 'STACK', value: 'React Native · Expo · Supabase' },
        { label: 'DESIGN', value: 'Figma + Lottie motion' }
      ],
      overview: 'Campus conversations often fragment across noisy group chats and generic social platforms. Univerce explores a calmer, verified campus-only feed built specifically around student circles, events, and real-time interaction.',
      bullets: [
        'Designed mobile flows covering campus feeds, student profiles, category filtering, and post interactions.',
        'Structured around verified-student access to keep the community focused and relevant.',
        'Backend foundation planned with Supabase for authentication, data, and real-time messaging.',
        'Prototyping interface polish with Figma and Lottie micro-animations.'
      ],
      honest: 'Currently in active development and design exploration. The 09-screen count reflects an earlier milestone while refining the core experience.',
      tags: ['React Native', 'Expo', 'Supabase', 'Figma', 'Lottie']
    },
    clinic: {
      id: 'clinic',
      category: 'SOFTWARE / AUTOMATION',
      status: 'IN DEVELOPMENT',
      statusClass: 'status-progress',
      title: 'Clinic Reminders',
      subtitle: 'A software project exploring reminder workflows for clinic operations with a structured, testable backend foundation.',
      highlights: [
        { label: 'FOCUS', value: 'Reliable clinic reminders' },
        { label: 'BACKEND', value: 'Node.js + Supabase' },
        { label: 'TESTING', value: 'Vitest setup in progress' },
        { label: 'STAGE', value: 'Foundation & workflows' }
      ],
      overview: 'Missed appointments and manual follow-ups cost clinics time and attention. This project investigates how lightweight scheduling state and automated reminders can reduce friction for small teams.',
      bullets: [
        'Modeled appointment reminder states (due, next, sent, completed) for clear operational tracking.',
        'Set up Supabase connectivity and environment-based configuration for clean separation.',
        'Incorporating Vitest so reminder logic stays structured and testable as workflows expand.',
        'Designing the backend foundation before layering additional channels or UI.'
      ],
      honest: 'In development — the current milestone emphasizes backend reliability, environment config, and test coverage rather than live clinic deployment.',
      tags: ['Node.js', 'Supabase', 'Vitest', 'Environment config']
    },
    book: {
      id: 'book',
      category: 'WRITING / DIGITAL PUBLISHING',
      status: 'PUBLISHED',
      statusClass: 'status-built',
      title: 'Where Love and Destiny Collide',
      subtitle: 'An independently written 14,853-word novella taken from original concept through writing, revision, and publication on Amazon KDP.',
      highlights: [
        { label: 'LENGTH', value: '14,853 words' },
        { label: 'PLATFORM', value: 'Amazon Kindle Direct Publishing' },
        { label: 'SCOPE', value: 'Concept → Draft → Release' },
        { label: 'STATUS', value: 'Independently published' }
      ],
      overview: 'Not every project is code. Finishing and publishing a novella taught me the same discipline that applies to shipping software: committing to a blank page, editing ruthlessly, shaping presentation, and actually putting work out into the world.',
      bullets: [
        'Wrote and completed a 14,853-word original narrative end-to-end.',
        'Handled independent formatting, author branding, and Amazon KDP publishing workflow.',
        'Built experience finishing a long-form creative project without external deadlines.'
      ],
      honest: 'An independent creative release published on Amazon KDP — included here because finishing what you start is central to how I build.',
      tags: ['Creative writing', 'Amazon KDP', 'Author branding']
    }
  };
  const projectOrder = Object.keys(projectData);

  /* ---- Data: Story Process Stages ---- */
  const storyStages = [
    {
      tag: 'STAGE 01 · DISCOVERY',
      question: 'Where are people spending time manually that software or a clearer workflow could solve?',
      practice: 'Break down user journeys, identify repetitive bottlenecks, and keep the first scope small enough to validate fast.',
      example: 'E-commerce AI assistant',
      project: 'chatbot'
    },
    {
      tag: 'STAGE 02 · PROTOTYPING',
      question: 'What is the simplest version of this idea someone can actually see, tap, and react to?',
      practice: 'Translate abstract thoughts into clean screen flows, wireframes, or working MVPs before over-engineering.',
      example: 'Univerce',
      project: 'univerce'
    },
    {
      tag: 'STAGE 03 · SYSTEMS',
      question: 'How do code, AI models, databases, and interface design connect reliably?',
      practice: 'Wire APIs, Supabase backends, automation nodes, and environment configs into a cohesive, maintainable system.',
      example: 'Clinic Reminders',
      project: 'clinic'
    },
    {
      tag: 'STAGE 04 · ITERATION',
      question: 'What actually worked, what felt clunky, and what deserves to ship next?',
      practice: 'Test assumptions honestly, simplify moving parts, write clear notes/tests, and finish the loop all the way to release.',
      example: 'Where Love and Destiny Collide',
      project: 'book'
    }
  ];

  const stepButtons = document.querySelectorAll('.story-step');
  const processProgress = document.getElementById('process-progress');
  const inspTag = document.getElementById('inspector-tag');
  const inspQuestion = document.getElementById('inspector-question');
  const inspPractice = document.getElementById('inspector-practice');
  const inspExample = document.getElementById('inspector-example');
  const inspJump = document.getElementById('inspector-jump');

  stepButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.step);
      const data = storyStages[idx];
      if (!data) return;
      stepButtons.forEach((b, i) => {
        b.classList.toggle('is-active', i === idx);
        b.setAttribute('aria-selected', String(i === idx));
      });
      if (processProgress) processProgress.style.width = `${(idx + 1) * 25}%`;
      if (inspTag) inspTag.textContent = data.tag;
      if (inspQuestion) inspQuestion.textContent = data.question;
      if (inspPractice) inspPractice.textContent = data.practice;
      if (inspExample) inspExample.textContent = data.example;
      if (inspJump) inspJump.dataset.openProject = data.project;
    });
  });

  /* ---- Data: Toolkit Map ---- */
  const toolMeta = {
    'JavaScript': { cat: 'DEVELOPMENT', desc: 'Core language across interactive frontends, APIs, and browser experiences.', projects: ['chatbot', 'univerce', 'clinic'] },
    'Python': { cat: 'DEVELOPMENT', desc: 'Used for scripting, quick automation utilities, and AI experimentation.', projects: ['chatbot'] },
    'React': { cat: 'DEVELOPMENT', desc: 'Component-driven UI layer for web applications and interactive assistant widgets.', projects: ['chatbot'] },
    'React Native': { cat: 'DEVELOPMENT', desc: 'Cross-platform mobile development powering the Univerce campus app concept.', projects: ['univerce'] },
    'Node.js': { cat: 'DEVELOPMENT', desc: 'Backend runtime connecting APIs, database queries, and reminder workflows.', projects: ['chatbot', 'clinic'] },
    'Express': { cat: 'DEVELOPMENT', desc: 'Lightweight HTTP server routing chat requests, webhooks, and store logic.', projects: ['chatbot'] },
    'Git': { cat: 'DEVELOPMENT', desc: 'Version control keeping experiments and multi-stage builds organized.', projects: ['chatbot', 'univerce', 'clinic'] },
    'GitHub': { cat: 'DEVELOPMENT', desc: 'Code hosting and project tracking across independent builds.', projects: ['chatbot', 'univerce', 'clinic'] },
    'Google Gemini': { cat: 'AI & AUTOMATION', desc: 'Language model used for intent understanding and helpful customer replies.', projects: ['chatbot'] },
    'OpenRouter': { cat: 'AI & AUTOMATION', desc: 'Flexible routing layer for testing and comparing different LLM models.', projects: ['chatbot'] },
    'n8n': { cat: 'AI & AUTOMATION', desc: 'Visual workflow orchestration connecting messages, data, and external APIs.', projects: ['chatbot'] },
    'Claude': { cat: 'AI & AUTOMATION', desc: 'Used for structured PRD drafting, analysis, and AI-assisted build workflows.', projects: [] },
    'Antigravity': { cat: 'AI & AUTOMATION', desc: 'Agentic development workspace supporting faster prototyping and iteration.', projects: [] },
    'Supabase': { cat: 'DATA & DEPLOYMENT', desc: 'Managed Postgres, auth, and realtime foundation for app and clinic projects.', projects: ['univerce', 'clinic'] },
    'Google Sheets': { cat: 'DATA & DEPLOYMENT', desc: 'Lightweight structured storage for quick automation prototypes and ops logs.', projects: ['chatbot'] },
    'Vercel': { cat: 'DATA & DEPLOYMENT', desc: 'Fast frontend deployments for web apps and interactive prototypes.', projects: ['chatbot'] },
    'Render': { cat: 'DATA & DEPLOYMENT', desc: 'Backend hosting for Express APIs and always-on MVP services.', projects: ['chatbot'] },
    'Vitest': { cat: 'DATA & DEPLOYMENT', desc: 'Unit testing framework being integrated into Clinic Reminders logic.', projects: ['clinic'] },
    'Figma': { cat: 'DESIGN & PUBLISHING', desc: 'Interface layout, screen flows, and visual prototyping before coding.', projects: ['univerce'] },
    'Lottie': { cat: 'DESIGN & PUBLISHING', desc: 'Lightweight vector animations adding crisp feedback to mobile UI.', projects: ['univerce'] },
    'React Native Skia': { cat: 'DESIGN & PUBLISHING', desc: 'High-performance 2D graphics exploration for richer mobile interfaces.', projects: ['univerce'] },
    'Amazon KDP': { cat: 'DESIGN & PUBLISHING', desc: 'End-to-end digital publishing platform used to release my novella.', projects: ['book'] },
    'Instagram': { cat: 'DESIGN & PUBLISHING', desc: 'Short-form content testing ground for Study Shorts and reel workflows.', projects: [] },
    'Telegram': { cat: 'DESIGN & PUBLISHING', desc: 'Bot interface explored for the ExamEaseBot student assistant concept.', projects: [] }
  };

  const toolChips = document.querySelectorAll('.tool-chip');
  const toolInspCat = document.getElementById('tool-insp-cat');
  const toolInspName = document.getElementById('tool-insp-name');
  const toolInspDesc = document.getElementById('tool-insp-desc');
  const toolInspLinks = document.getElementById('tool-insp-links');

  const inspectTool = (toolName, el) => {
    const info = toolMeta[toolName];
    if (!info) return;
    toolChips.forEach(c => c.classList.toggle('is-active', c === el));
    if (toolInspCat) toolInspCat.textContent = info.cat;
    if (toolInspName) toolInspName.textContent = toolName;
    if (toolInspDesc) toolInspDesc.textContent = info.desc;
    if (toolInspLinks) {
      toolInspLinks.innerHTML = '';
      info.projects.forEach(pid => {
        const p = projectData[pid];
        if (!p) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tool-proj-link';
        btn.textContent = `${p.title} ↗`;
        btn.addEventListener('click', () => openProjectDrawer(pid));
        toolInspLinks.appendChild(btn);
      });
    }
  };
  toolChips.forEach(chip => {
    chip.addEventListener('mouseenter', () => inspectTool(chip.dataset.tool, chip));
    chip.addEventListener('click', () => inspectTool(chip.dataset.tool, chip));
  });

  /* ---- Capability Cards → Jump to matching Toolkit group ---- */
  document.querySelectorAll('[data-cap-jump]').forEach(card => {
    card.addEventListener('click', () => {
      const targetGroupName = card.dataset.capJump;
      const groups = document.querySelectorAll('.tool-group');
      const targetGroup = Array.from(groups).find(g => g.dataset.group === targetGroupName);
      if (targetGroup) {
        groups.forEach(g => g.classList.remove('is-highlighted'));
        targetGroup.classList.add('is-highlighted');
        scrollToTarget('#toolkit');
        setTimeout(() => targetGroup.classList.remove('is-highlighted'), 2800);
      }
    });
  });

  /* ---- Work Filter Tabs with Sliding Pill ---- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterIndicator = document.querySelector('.filter-indicator');
  const projectCards = document.querySelectorAll('.project-card');

  const moveFilterIndicator = (activeBtn) => {
    if (!filterIndicator || !activeBtn) return;
    filterIndicator.style.width = `${activeBtn.offsetWidth}px`;
    filterIndicator.style.transform = `translateX(${activeBtn.offsetLeft - 4}px)`;
  };
  const initialFilter = document.querySelector('.filter-btn.is-active');
  if (initialFilter) {
    requestAnimationFrame(() => moveFilterIndicator(initialFilter));
    window.addEventListener('load', () => moveFilterIndicator(document.querySelector('.filter-btn.is-active')), { once: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => moveFilterIndicator(document.querySelector('.filter-btn.is-active')));
    }
  }
  window.addEventListener('resize', () => {
    const active = document.querySelector('.filter-btn.is-active');
    if (active) moveFilterIndicator(active);
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.toggle('is-active', b === btn));
      moveFilterIndicator(btn);
      projectCards.forEach(card => {
        const cats = (card.dataset.category || '').split(' ');
        const show = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !show);
      });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });

  /* ---- Interactive Demo 1: Store Assistant Chatbot ---- */
  const chatStream = document.getElementById('chat-stream');
  const chatForm = document.getElementById('chat-form');
  const chatInputField = document.getElementById('chat-input-field');
  const chatReset = document.getElementById('chat-reset');
  const initialChatHTML = chatStream ? chatStream.innerHTML : '';

  const getBotReply = (raw) => {
    const msg = raw.toLowerCase();
    if (msg.includes('order') || msg.includes('track') || msg.includes('status')) {
      return { html: `<span class="order-label">ORDER UPDATE</span><strong>#ORD-2048</strong><span class="order-status"><i></i> In transit · Arriving Thu</span>`, extraClass: 'order-message' };
    }
    if (msg.includes('gift') || msg.includes('recommend') || msg.includes('jacket') || msg.includes('product')) {
      return { text: 'Top pick: Minimalist Canvas Tote or Everyday Tech Sleeve — both ready to ship with gift wrapping.' };
    }
    if (msg.includes('return') || msg.includes('refund') || msg.includes('policy')) {
      return { text: 'Easy 14-day returns on unused items. Share your order ID and I can draft a return request!' };
    }
    if (msg.includes('hi') || msg.includes('hello') || msg.includes('hey')) {
      return { text: 'Hey! Ask me to track an order, suggest a gift, or check our return policy.' };
    }
    return { text: 'Got it! In the live MVP, this routes through n8n + Gemini to answer FAQs, capture leads, or check store data.' };
  };

  const sendChatMessage = (text) => {
    const clean = text.trim();
    if (!clean || !chatStream) return;
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-message user-message';
    userMsg.textContent = clean;
    chatStream.appendChild(userMsg);
    chatStream.scrollTop = chatStream.scrollHeight;

    const typing = document.createElement('div');
    typing.className = 'chat-message bot-message';
    typing.innerHTML = '<span class="typing-dots"><i></i><i></i><i></i></span>';
    chatStream.appendChild(typing);
    chatStream.scrollTop = chatStream.scrollHeight;

    setTimeout(() => {
      const reply = getBotReply(clean);
      typing.className = `chat-message bot-message ${reply.extraClass || ''}`;
      if (reply.html) typing.innerHTML = reply.html;
      else typing.textContent = reply.text;
      chatStream.scrollTop = chatStream.scrollHeight;
    }, 520);
  };

  if (chatForm && chatInputField) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      sendChatMessage(chatInputField.value);
      chatInputField.value = '';
    });
  }
  document.querySelectorAll('.quick-reply').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      sendChatMessage(btn.dataset.prompt || btn.textContent);
    });
  });
  if (chatReset && chatStream) {
    chatReset.addEventListener('click', (e) => {
      e.stopPropagation();
      chatStream.innerHTML = initialChatHTML;
    });
  }

  /* ---- Interactive Demo 2: Univerce Phone Mockup ---- */
  const phoneFeeds = {
    campus: { author: 'campus life', time: ' · 2h', caption: 'Library late-night study group open on 3rd floor.', author2: 'your circle', likes: 24 },
    circle: { author: 'design crew', time: ' · 40m', caption: 'Anyone free to review our Expo onboarding screens?', author2: 'hostel squad', likes: 18 },
    events: { author: 'hackathon club', time: ' · 1h', caption: 'Planning meetup moved to seminar hall B at 5 PM.', author2: 'cultural fest', likes: 41 }
  };
  const phoneTabs = document.querySelectorAll('.phone-tab');
  const phoneAuthor1 = document.getElementById('phone-author-1');
  const phoneTime1 = document.getElementById('phone-time-1');
  const phoneCaption1 = document.getElementById('phone-caption-1');
  const phoneAuthor2 = document.getElementById('phone-author-2');
  const phoneLikeBtn = document.getElementById('phone-like-btn');
  const phoneLikeCount = document.getElementById('phone-like-count');
  let baseLikes = 24;
  let liked = false;

  phoneTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.stopPropagation();
      const feed = phoneFeeds[tab.dataset.feed];
      if (!feed) return;
      phoneTabs.forEach(t => t.classList.toggle('is-active', t === tab));
      if (phoneAuthor1) phoneAuthor1.textContent = feed.author;
      if (phoneTime1) phoneTime1.textContent = feed.time;
      if (phoneCaption1) phoneCaption1.textContent = feed.caption;
      if (phoneAuthor2) phoneAuthor2.textContent = feed.author2;
      baseLikes = feed.likes;
      liked = false;
      if (phoneLikeBtn) {
        phoneLikeBtn.classList.remove('is-liked');
        phoneLikeBtn.setAttribute('aria-pressed', 'false');
        const heart = phoneLikeBtn.querySelector('.heart-icon');
        if (heart) heart.textContent = '♡';
      }
      if (phoneLikeCount) phoneLikeCount.textContent = String(baseLikes);
    });
  });

  if (phoneLikeBtn && phoneLikeCount) {
    phoneLikeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      liked = !liked;
      phoneLikeBtn.classList.toggle('is-liked', liked);
      phoneLikeBtn.setAttribute('aria-pressed', String(liked));
      const heart = phoneLikeBtn.querySelector('.heart-icon');
      if (heart) heart.textContent = liked ? '♥' : '♡';
      phoneLikeCount.textContent = String(baseLikes + (liked ? 1 : 0));
    });
  }

  /* ---- Interactive Demo 3: Clinic Reminders ---- */
  const clinicRows = document.querySelectorAll('.appointment');
  const clinicPendingCount = document.getElementById('clinic-pending-count');
  const clinicStatusMsg = document.getElementById('clinic-status-msg');
  const stateFlow = ['due', 'sent', 'done'];
  const stateLabels = { due: 'DUE', next: 'NEXT', sent: 'SENT', done: 'DONE' };

  const refreshClinicSummary = () => {
    const active = Array.from(clinicRows).filter(r => r.dataset.state !== 'done').length;
    if (clinicPendingCount) clinicPendingCount.textContent = active === 0 ? 'All caught up' : `${active} active`;
    if (clinicStatusMsg) clinicStatusMsg.textContent = active === 0 ? 'Workflow complete ✓' : 'Tap rows to test';
  };
  clinicRows.forEach(row => {
    row.addEventListener('click', (e) => {
      e.stopPropagation();
      const current = row.dataset.state;
      const next = current === 'next' ? 'sent' : stateFlow[(stateFlow.indexOf(current) + 1) % stateFlow.length];
      row.dataset.state = next;
      const pill = row.querySelector('.appointment-pill');
      if (pill) {
        pill.className = `appointment-pill state-${next}`;
        pill.textContent = stateLabels[next];
      }
      refreshClinicSummary();
    });
  });

  /* ---- Interactive Demo 4: Book Snapshot Toggle ---- */
  const bookToggleBtn = document.getElementById('book-toggle-btn');
  const bookNoteCard = document.getElementById('book-note-card');
  if (bookToggleBtn && bookNoteCard) {
    bookToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = bookNoteCard.classList.toggle('is-open');
      bookNoteCard.setAttribute('aria-hidden', String(!isOpen));
      bookToggleBtn.textContent = isOpen ? 'Show cover ↻' : 'Preview snapshot ↻';
    });
  }

  /* ---- Experiments Accordion ---- */
  document.querySelectorAll('.initiative-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const row = trigger.closest('.initiative-row');
      if (!row) return;
      const willOpen = !row.classList.contains('is-open');
      row.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  });

  /* ---- Contact Topic Picker & Copy Email ---- */
  const topicChips = document.querySelectorAll('.topic-chip');
  const contactMailto = document.getElementById('contact-mailto');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyBtnLabel = document.getElementById('copy-btn-label');

  topicChips.forEach(chip => {
    chip.addEventListener('click', () => {
      topicChips.forEach(c => c.classList.toggle('is-active', c === chip));
      if (contactMailto) {
        const subject = encodeURIComponent(chip.dataset.subject || 'Hello from your portfolio');
        const body = encodeURIComponent(`Hi Anurag,\n\nI saw your portfolio and wanted to connect regarding ${chip.dataset.topic || 'your work'}.\n\n`);
        contactMailto.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`;
      }
    });
  });

  const copyPlaceholderEmail = async () => {
    const email = copyEmailBtn ? copyEmailBtn.dataset.email : 'your.email@example.com';
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      temp.remove();
    }
    showToast(`Copied ${email} (replace before publishing)`);
    if (copyBtnLabel) {
      copyBtnLabel.textContent = 'Copied!';
      setTimeout(() => { copyBtnLabel.textContent = 'Copy email'; }, 1800);
    }
  };
  if (copyEmailBtn) copyEmailBtn.addEventListener('click', copyPlaceholderEmail);

  /* ---- Case Study Drawer ---- */
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close');
  const drawerCategory = document.getElementById('drawer-category');
  const drawerStatus = document.getElementById('drawer-status');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerSubtitle = document.getElementById('drawer-subtitle');
  const drawerHighlights = document.getElementById('drawer-highlights');
  const drawerOverview = document.getElementById('drawer-overview');
  const drawerBullets = document.getElementById('drawer-bullets');
  const drawerHonest = document.getElementById('drawer-honest');
  const drawerTags = document.getElementById('drawer-tags');
  const drawerPrev = document.getElementById('drawer-prev');
  const drawerNext = document.getElementById('drawer-next');
  const drawerDiscuss = document.getElementById('drawer-discuss');

  let activeProjectId = null;
  let lastFocusedEl = null;

  const renderDrawerProject = (id) => {
    const p = projectData[id];
    if (!p) return;
    activeProjectId = id;
    if (drawerCategory) drawerCategory.textContent = p.category;
    if (drawerStatus) {
      drawerStatus.className = `status ${p.statusClass}`;
      drawerStatus.innerHTML = `<i></i> ${p.status}`;
    }
    if (drawerTitle) drawerTitle.textContent = p.title;
    if (drawerSubtitle) drawerSubtitle.textContent = p.subtitle;
    if (drawerHighlights) {
      drawerHighlights.innerHTML = p.highlights.map(h => `<div class="drawer-stat"><small>${h.label}</small><strong>${h.value}</strong></div>`).join('');
    }
    if (drawerOverview) drawerOverview.textContent = p.overview;
    if (drawerBullets) drawerBullets.innerHTML = p.bullets.map(b => `<li>${b}</li>`).join('');
    if (drawerHonest) drawerHonest.textContent = p.honest;
    if (drawerTags) drawerTags.innerHTML = p.tags.map(t => `<span>${t}</span>`).join('');
  };

  const openProjectDrawer = (id) => {
    if (!drawerBackdrop || !projectData[id]) return;
    lastFocusedEl = document.activeElement;
    renderDrawerProject(id);
    drawerBackdrop.hidden = false;
    document.body.classList.add('no-scroll');
    requestAnimationFrame(() => drawerBackdrop.classList.add('is-open'));
    if (drawerClose) drawerClose.focus();
  };

  const closeProjectDrawer = () => {
    if (!drawerBackdrop || drawerBackdrop.hidden) return;
    drawerBackdrop.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    setTimeout(() => {
      drawerBackdrop.hidden = true;
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
    }, 300);
  };

  document.querySelectorAll('[data-open-project]').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target.closest('.interactive-demo')) return;
      openProjectDrawer(el.dataset.openProject);
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectDrawer(el.dataset.openProject);
      }
    });
  });

  if (drawerClose) drawerClose.addEventListener('click', closeProjectDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', (e) => { if (e.target === drawerBackdrop) closeProjectDrawer(); });
  if (drawerDiscuss) drawerDiscuss.addEventListener('click', () => { closeProjectDrawer(); setTimeout(() => scrollToTarget('#contact'), 220); });

  const cycleProject = (delta) => {
    if (!activeProjectId) return;
    const idx = projectOrder.indexOf(activeProjectId);
    renderDrawerProject(projectOrder[(idx + delta + projectOrder.length) % projectOrder.length]);
  };
  if (drawerPrev) drawerPrev.addEventListener('click', () => cycleProject(-1));
  if (drawerNext) drawerNext.addEventListener('click', () => cycleProject(1));

  /* ---- Command Palette (⌘K / Ctrl+K) ---- */
  const cmdBackdrop = document.getElementById('cmd-backdrop');
  const cmdInput = document.getElementById('cmd-input');
  const cmdList = document.getElementById('cmd-list');
  const cmdTriggers = [
    document.getElementById('cmd-trigger'),
    document.getElementById('mobile-cmd-trigger'),
    document.getElementById('footer-cmd-trigger')
  ].filter(Boolean);

  const cmdItems = [
    { group: 'Navigate', label: 'Story & Process', sub: '01 / Through-line', action: () => scrollToTarget('#story') },
    { group: 'Navigate', label: 'Selected Work', sub: '02 / Interactive projects', action: () => scrollToTarget('#work') },
    { group: 'Navigate', label: 'Capabilities', sub: '03 / Toolkit overview', action: () => scrollToTarget('#capabilities') },
    { group: 'Navigate', label: 'Experiments & Initiatives', sub: '04 / In motion', action: () => scrollToTarget('#experiments') },
    { group: 'Navigate', label: 'The Toolkit', sub: '05 / Stack map', action: () => scrollToTarget('#toolkit') },
    { group: 'Navigate', label: 'Beyond the Projects', sub: '06 / About me', action: () => scrollToTarget('#about') },
    { group: 'Navigate', label: 'Contact', sub: '07 / Start a conversation', action: () => scrollToTarget('#contact') },
    { group: 'Case Studies', label: 'E-commerce AI assistant', sub: 'MVP · ~28 hrs', action: () => openProjectDrawer('chatbot') },
    { group: 'Case Studies', label: 'Univerce', sub: 'Mobile · In development', action: () => openProjectDrawer('univerce') },
    { group: 'Case Studies', label: 'Clinic Reminders', sub: 'Automation · In development', action: () => openProjectDrawer('clinic') },
    { group: 'Case Studies', label: 'Where Love and Destiny Collide', sub: 'Novella · Published on KDP', action: () => openProjectDrawer('book') },
    { group: 'Actions', label: 'Copy email address', sub: 'your.email@example.com', action: copyPlaceholderEmail },
    { group: 'Actions', label: 'Open GitHub profile', sub: 'github.com/sorell-ceo', action: () => window.open('https://github.com/sorell-ceo', '_blank', 'noreferrer') },
    { group: 'Actions', label: 'Toggle ambient effects', sub: 'Particles & cursor glow', action: () => {
      effectsEnabled = !effectsEnabled;
      document.body.classList.toggle('effects-off', !effectsEnabled);
      showToast(effectsEnabled ? 'Ambient effects enabled' : 'Ambient effects paused');
    }},
    { group: 'Actions', label: 'Back to top', sub: 'Scroll to hero', action: () => scrollToTarget('#top') }
  ];

  let filteredCmd = [...cmdItems];
  let selectedCmdIdx = 0;

  const renderCmdList = () => {
    if (!cmdList) return;
    if (filteredCmd.length === 0) {
      cmdList.innerHTML = '<div class="cmd-empty">No matching commands. Try "chatbot", "email", or "about".</div>';
      return;
    }
    const groups = [...new Set(filteredCmd.map(i => i.group))];
    let runningIdx = 0;
    let html = '';
    groups.forEach(group => {
      html += `<div class="cmd-group-label">${group}</div>`;
      filteredCmd.filter(i => i.group === group).forEach(item => {
        const idx = runningIdx++;
        html += `<button type="button" class="cmd-item ${idx === selectedCmdIdx ? 'is-selected' : ''}" data-cmd-idx="${idx}" role="option"><span>${item.label}</span><span class="cmd-item-sub">${item.sub}</span></button>`;
      });
    });
    cmdList.innerHTML = html;
    cmdList.querySelectorAll('.cmd-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const chosen = filteredCmd[Number(btn.dataset.cmdIdx)];
        closeCmd();
        if (chosen) chosen.action();
      });
    });
  };

  const openCmd = () => {
    if (!cmdBackdrop) return;
    closeMenu();
    filteredCmd = [...cmdItems];
    selectedCmdIdx = 0;
    if (cmdInput) cmdInput.value = '';
    renderCmdList();
    cmdBackdrop.hidden = false;
    document.body.classList.add('no-scroll');
    requestAnimationFrame(() => cmdBackdrop.classList.add('is-open'));
    setTimeout(() => cmdInput && cmdInput.focus(), 40);
  };
  const closeCmd = () => {
    if (!cmdBackdrop || cmdBackdrop.hidden) return;
    cmdBackdrop.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    setTimeout(() => { cmdBackdrop.hidden = true; }, 220);
  };

  cmdTriggers.forEach(t => t.addEventListener('click', openCmd));
  if (cmdBackdrop) cmdBackdrop.addEventListener('click', (e) => { if (e.target === cmdBackdrop) closeCmd(); });
  if (cmdInput) {
    cmdInput.addEventListener('input', () => {
      const q = cmdInput.value.trim().toLowerCase();
      filteredCmd = cmdItems.filter(i => `${i.label} ${i.sub} ${i.group}`.toLowerCase().includes(q));
      selectedCmdIdx = 0;
      renderCmdList();
    });
    cmdInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedCmdIdx = (selectedCmdIdx + 1) % Math.max(1, filteredCmd.length);
        renderCmdList();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedCmdIdx = (selectedCmdIdx - 1 + Math.max(1, filteredCmd.length)) % Math.max(1, filteredCmd.length);
        renderCmdList();
      } else if (e.key === 'Enter' && filteredCmd[selectedCmdIdx]) {
        e.preventDefault();
        const chosen = filteredCmd[selectedCmdIdx];
        closeCmd();
        chosen.action();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdBackdrop && !cmdBackdrop.hidden) closeCmd();
      else openCmd();
      return;
    }
    if (e.key === 'Escape') {
      closeMenu();
      closeCmd();
      closeProjectDrawer();
    } else if (drawerBackdrop && !drawerBackdrop.hidden) {
      if (e.key === 'ArrowRight') cycleProject(1);
      if (e.key === 'ArrowLeft') cycleProject(-1);
    }
  });

  /* ---- Pointer Effects: Cursor Glow, Spotlight Cards & Magnetic Buttons ---- */
  const cursorGlow = document.querySelector('.cursor-glow');
  const pointer = { x: -999, y: -999 };
  if (isFinePointer) {
    document.addEventListener('pointermove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (cursorGlow && effectsEnabled) {
        cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
        cursorGlow.classList.add('is-visible');
      }
    }, { passive: true });
    document.addEventListener('pointerleave', () => {
      pointer.x = -999;
      pointer.y = -999;
      if (cursorGlow) cursorGlow.classList.remove('is-visible');
    });

    document.querySelectorAll('.spotlight-card').forEach(card => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }, { passive: true });
    });

    document.querySelectorAll('.magnetic').forEach(el => {
      const strength = Number(el.dataset.strength || 0.2);
      el.addEventListener('pointermove', (e) => {
        if (!effectsEnabled) return;
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * strength;
        const y = (e.clientY - rect.top - rect.height / 2) * strength;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ---- Constellation Particle Canvas ---- */
  const canvas = document.querySelector('.particle-canvas');
  const ctx = canvas ? canvas.getContext('2d', { alpha: true }) : null;
  let particles = [];
  let canvasWidth = 0;
  let canvasHeight = 0;
  let rafId = null;

  const resizeCanvas = () => {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.7);
    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;
    canvas.width = Math.round(canvasWidth * dpr);
    canvas.height = Math.round(canvasHeight * dpr);
    canvas.style.width = `${canvasWidth}px`;
    canvas.style.height = `${canvasHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = canvasWidth < 700 ? 22 : 44;
    particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * canvasWidth,
      y: Math.random() * canvasHeight,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      radius: Math.random() * 1.45 + 0.55,
      alpha: Math.random() * 0.36 + 0.16,
      hue: i % 4 === 0 ? 195 : 252
    }));
  };

  const drawParticles = () => {
    if (!ctx) return;
    if (effectsEnabled) {
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      const maxDist = canvasWidth < 700 ? 95 : 132;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = canvasWidth + 10;
        if (p.x > canvasWidth + 10) p.x = -10;
        if (p.y < -10) p.y = canvasHeight + 10;
        if (p.y > canvasHeight + 10) p.y = -10;

        // Subtle pointer repulsion
        const dxm = p.x - pointer.x;
        const dym = p.y - pointer.y;
        const dm = Math.hypot(dxm, dym);
        if (dm < 120 && dm > 0) {
          p.x += (dxm / dm) * 0.4;
          p.y += (dym / dm) * 0.4;
        }

        // Faint constellation lines
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < maxDist) {
            ctx.strokeStyle = `rgba(167, 155, 248, ${(1 - dist / maxDist) * 0.11})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `hsla(${p.hue}, 88%, 82%, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    rafId = requestAnimationFrame(drawParticles);
  };
  resizeCanvas();
  if (!prefersReducedMotion) drawParticles();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  /* ---- Scroll Progress, Header State & Scroll-Spy Nav ---- */
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.scroll-progress span');
  const navLinks = document.querySelectorAll('.desktop-nav a[data-nav]');
  const navIndicator = document.querySelector('.nav-indicator');
  const navSections = Array.from(navLinks).map(a => document.getElementById(a.dataset.nav)).filter(Boolean);

  const moveNavIndicator = (activeLink) => {
    if (!navIndicator) return;
    if (!activeLink) {
      navIndicator.style.opacity = '0';
      return;
    }
    navIndicator.style.opacity = '1';
    navIndicator.style.width = `${activeLink.offsetWidth}px`;
    navIndicator.style.transform = `translateX(${activeLink.offsetLeft - 4}px)`;
  };

  const updateScrollUI = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    if (progress) progress.style.width = `${Math.min(100, Math.max(0, ratio * 100))}%`;
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);

    let currentId = null;
    const probe = window.scrollY + window.innerHeight * 0.34;
    navSections.forEach(sec => {
      if (sec.offsetTop <= probe) currentId = sec.id;
    });
    let activeLink = null;
    navLinks.forEach(a => {
      const match = a.dataset.nav === currentId;
      a.classList.toggle('is-active', match);
      if (match) activeLink = a;
    });
    moveNavIndicator(activeLink);
  };
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  window.addEventListener('resize', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ---- Animated Counters & Score Bars (IntersectionObserver) ---- */
  const animateCounter = (el) => {
    const target = Number(el.dataset.target || 0);
    const pad = Number(el.dataset.pad || 0);
    const useComma = el.dataset.format === 'comma';
    if (prefersReducedMotion) {
      el.textContent = useComma ? target.toLocaleString() : String(target).padStart(pad, '0');
      return;
    }
    const start = performance.now();
    const duration = 1150;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(eased * target);
      el.textContent = useComma ? val.toLocaleString() : String(val).padStart(pad, '0');
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    document.querySelectorAll('.counter').forEach(c => counterObserver.observe(c));

    const barObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll('.score-bar i').forEach(bar => {
          bar.style.width = bar.dataset.width || '0%';
        });
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.3 });
    document.querySelectorAll('.beyond-facts').forEach(b => barObserver.observe(b));
  } else {
    document.querySelectorAll('.score-bar i').forEach(bar => { bar.style.width = bar.dataset.width || '0%'; });
  }

  /* ---- GSAP + Lenis Enhancements (with full graceful fallback) ---- */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    if (!prefersReducedMotion && window.Lenis) {
      lenisInstance = new Lenis({
        duration: 1.08,
        easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.25
      });
      lenisInstance.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(time => lenisInstance.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const id = anchor.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        scrollToTarget(target);
      });
    });

    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    intro.from('.hero-eyebrow', { y: 14, opacity: 0, duration: 0.65 })
      .from('h1', { y: 30, opacity: 0, duration: 0.95 }, '-=.35')
      .from('.hero-copy', { y: 18, opacity: 0, duration: 0.72 }, '-=.5')
      .from('.hero-focus-pills .focus-pill', { y: 10, opacity: 0, stagger: 0.06, duration: 0.45 }, '-=.4')
      .from('.hero-actions > *', { y: 14, opacity: 0, stagger: 0.1, duration: 0.55 }, '-=.35')
      .from('.hero-dock', { y: 18, opacity: 0, duration: 0.7 }, '-=.25');

    gsap.to('.orbit-a', { rotation: 338, duration: 48, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
    gsap.to('.orbit-b', { rotation: -320, duration: 65, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
    gsap.to('.contact-orbit', { rotation: 343, duration: 58, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
    gsap.to('.hero-grid', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });
    gsap.to('.ambient-one', { y: 180, x: 65, ease: 'none', scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 2 } });
    gsap.to('.ambient-two', { y: -240, x: -45, ease: 'none', scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 2 } });

    if (!prefersReducedMotion) {
      gsap.utils.toArray('[data-parallax]').forEach(el => {
        const amount = Number(el.dataset.parallax || 0.1);
        gsap.to(el, { yPercent: amount * 100, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1.4 } });
      });
    }

    // Staggered reveals within parent grids
    ScrollTrigger.batch('.reveal', {
      start: 'top 94%',
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.78,
          ease: 'power3.out',
          stagger: 0.065,
          overwrite: true
        });
      }
    });

    gsap.utils.toArray('.project-card').forEach(card => {
      const visual = card.querySelector('.project-visual');
      if (visual) {
        gsap.from(visual, {
          clipPath: 'inset(6% 3% 6% 3% round 10px)',
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 84%', once: true }
        });
      }
    });

    if (!prefersReducedMotion && isFinePointer) {
      document.querySelectorAll('[data-tilt]').forEach(card => {
        card.addEventListener('pointermove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          gsap.to(card, { rotateY: x * 2.2, rotateX: y * -2.2, transformPerspective: 960, duration: 0.45, ease: 'power2.out' });
        });
        card.addEventListener('pointerleave', () => {
          gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.65, ease: 'power3.out' });
        });
      });
    }

    window.addEventListener('load', () => { ScrollTrigger.refresh(); updateScrollUI(); }, { once: true });
  } else {
    document.querySelectorAll('.reveal').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const id = anchor.getAttribute('href');
        const target = id && document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        scrollToTarget(target);
      });
    });
  }

  window.addEventListener('pagehide', () => {
    if (rafId) cancelAnimationFrame(rafId);
  });
})();
