<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>All Projects Portfolio | Saampark Technology & Research</title>
  <link rel="icon" type="image/png" href="./imageLogo/saampark-logo.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --green-dark: #047857;
      --green-mid: #10b981;
      --green-light: #34d399;
      --bg: #eef7f2;
      --ink: #0f172a;
      --muted: #475569;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background: radial-gradient(circle at 15% 10%, rgba(52, 211, 153, 0.18), transparent 45%),
                  radial-gradient(circle at 85% 90%, rgba(16, 185, 129, 0.14), transparent 45%),
                  var(--bg);
      color: var(--ink);
      min-height: 100vh;
      overflow-x: hidden;
    }

    .topbar {
      position: sticky;
      top: 0;
      z-index: 60;
      background: rgba(255, 255, 255, 0.88);
      backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(16, 185, 129, 0.18);
      padding: 0.9rem 5%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
      color: var(--green-dark);
      font-family: 'Orbitron', monospace;
      font-weight: 800;
      font-size: 1.05rem;
      letter-spacing: 0.5px;
    }

    .brand img {
      height: 44px;
      width: auto;
      object-fit: contain;
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .btn-outline {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 9px 16px;
      border-radius: 999px;
      background: #fff;
      border: 1.5px solid rgba(16, 185, 129, 0.35);
      color: var(--green-dark);
      font-weight: 700;
      font-size: 0.84rem;
      text-decoration: none;
      transition: all 0.2s;
    }

    .btn-outline:hover {
      background: var(--green-mid);
      color: #fff;
      border-color: var(--green-mid);
    }

    .hero {
      max-width: 1280px;
      margin: 0 auto;
      padding: 2.8rem 5% 1.4rem;
      text-align: center;
    }

    .eyebrow {
      font-family: 'Space Mono', monospace;
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 2px;
      color: var(--green-dark);
      text-transform: uppercase;
      margin-bottom: 0.65rem;
    }

    .hero h1 {
      font-family: 'Orbitron', monospace;
      font-size: clamp(1.8rem, 4vw, 2.8rem);
      font-weight: 800;
      color: var(--green-dark);
      margin-bottom: 0.8rem;
    }

    .hero p {
      max-width: 680px;
      margin: 0 auto;
      color: var(--muted);
      font-size: 1rem;
      line-height: 1.6;
    }

    /* Single-row horizontally scrollable filter bar */
    .filter-wrap {
      max-width: 1280px;
      margin: 1.5rem auto 0;
      padding: 0 5%;
    }

    .filter-bar {
      display: flex;
      flex-wrap: nowrap;
      gap: 10px;
      overflow-x: auto;
      padding: 8px 4px 12px;
      scrollbar-width: none;
      -webkit-overflow-scrolling: touch;
      justify-content: flex-start;
    }

    @media (min-width: 1040px) {
      .filter-bar { justify-content: center; }
    }

    .filter-bar::-webkit-scrollbar { display: none; }

    .filter-pill {
      flex: 0 0 auto;
      white-space: nowrap;
      padding: 9px 18px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.9);
      border: 1.5px solid rgba(16, 185, 129, 0.25);
      color: var(--green-dark);
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 0.84rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.22s;
      display: inline-flex;
      align-items: center;
      gap: 7px;
    }

    .filter-pill::before {
      content: '';
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--green-mid);
    }

    .filter-pill.active,
    .filter-pill:hover {
      background: linear-gradient(135deg, var(--green-mid), var(--green-dark));
      color: #fff;
      border-color: transparent;
      box-shadow: 0 8px 20px rgba(16, 185, 129, 0.28);
    }

    .filter-pill.active::before,
    .filter-pill:hover::before {
      background: #fff;
    }

    /* Grid */
    .grid-wrap {
      max-width: 1280px;
      margin: 1.2rem auto 4rem;
      padding: 0 5%;
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
      gap: 1.7rem;
    }

    /* 3D Flip Card */
    .flip-card {
      perspective: 1400px;
      height: 410px;
      cursor: pointer;
      position: relative;
    }

    .flip-card-inner {
      position: relative;
      width: 100%;
      height: 100%;
      transform-style: preserve-3d;
      transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .flip-card:hover .flip-card-inner {
      transform: translateY(-4px);
    }

    .flip-face {
      position: absolute;
      inset: 0;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      border-radius: 22px;
      overflow: hidden;
      background: rgba(255, 255, 255, 0.96);
      border: 1.5px solid rgba(16, 185, 129, 0.22);
      box-shadow: 0 14px 36px rgba(6, 78, 59, 0.08);
      display: flex;
      flex-direction: column;
    }

    .flip-front img.card-thumb {
      width: 100%;
      height: 185px;
      object-fit: cover;
      background: #ecfdf5;
    }

    .flip-front-body {
      padding: 1.1rem 1.25rem 1.25rem;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .card-cat {
      display: inline-block;
      align-self: flex-start;
      font-family: 'Space Mono', monospace;
      font-size: 0.68rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      padding: 3px 10px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.14);
      color: var(--green-dark);
      margin-bottom: 0.55rem;
    }

    .flip-front h3 {
      font-size: 1.12rem;
      font-weight: 800;
      color: var(--ink);
      margin-bottom: 0.45rem;
      line-height: 1.3;
    }

    .flip-front p {
      font-size: 0.86rem;
      color: var(--muted);
      line-height: 1.5;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      margin-bottom: auto;
    }

    .front-footer {
      margin-top: 0.85rem;
      padding-top: 0.7rem;
      border-top: 1px dashed rgba(16, 185, 129, 0.25);
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.78rem;
      font-weight: 700;
      color: var(--green-dark);
    }

    .flip-back {
      transform: rotateY(180deg);
      padding: 1.5rem;
      background: linear-gradient(155deg, #ffffff, #f0fdf4);
    }

    /* Enlarged Centered Flip Spotlight */
    .spotlight-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(2, 44, 34, 0.62);
      backdrop-filter: blur(8px);
      z-index: 999;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 1.25rem;
    }

    .spotlight-backdrop.open {
      display: flex;
    }

    .spotlight-stage {
      perspective: 1800px;
      width: min(94vw, 760px);
      max-height: 90vh;
    }

    .spotlight-card {
      position: relative;
      width: 100%;
      transform-style: preserve-3d;
      transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
      transform: rotateY(0deg) scale(0.88);
    }

    .spotlight-card.flipped {
      transform: rotateY(180deg) scale(1);
    }

    .spotlight-front-ghost,
    .spotlight-back {
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      border-radius: 26px;
      background: #ffffff;
      border: 2px solid rgba(16, 185, 129, 0.32);
      box-shadow: 0 32px 70px rgba(0, 0, 0, 0.35);
    }

    .spotlight-front-ghost {
      position: absolute;
      inset: 0;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #ecfdf5;
    }

    .spotlight-front-ghost img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .spotlight-back {
      position: relative;
      transform: rotateY(180deg);
      padding: 2rem;
      max-height: 88vh;
      overflow-y: auto;
    }

    .close-spotlight {
      position: absolute;
      top: 1.1rem;
      right: 1.1rem;
      width: 38px;
      height: 38px;
      border-radius: 999px;
      border: 1px solid rgba(16, 185, 129, 0.3);
      background: #f0fdf4;
      color: var(--green-dark);
      font-size: 1.1rem;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .close-spotlight:hover {
      background: var(--green-mid);
      color: #fff;
    }

    .spot-header {
      display: flex;
      gap: 1.25rem;
      align-items: center;
      margin-bottom: 1.25rem;
      padding-right: 2.5rem;
      flex-wrap: wrap;
    }

    .spot-header img {
      width: 110px;
      height: 84px;
      border-radius: 14px;
      object-fit: cover;
      border: 1.5px solid rgba(16, 185, 129, 0.25);
      flex-shrink: 0;
    }

    .spot-header h2 {
      font-size: 1.5rem;
      font-weight: 800;
      color: var(--green-dark);
      margin-top: 0.25rem;
    }

    .spot-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 0.85rem;
      margin-bottom: 1.1rem;
    }

    .spot-stat {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(52, 211, 153, 0.05));
      border: 1px solid rgba(16, 185, 129, 0.25);
      border-radius: 14px;
      padding: 0.75rem 1rem;
    }

    .spot-stat strong {
      display: block;
      font-family: 'Orbitron', monospace;
      font-size: 1.25rem;
      color: var(--green-dark);
    }

    .spot-stat span {
      font-family: 'Space Mono', monospace;
      font-size: 0.7rem;
      text-transform: uppercase;
      color: var(--muted);
      font-weight: 700;
    }

    .spot-desc {
      font-size: 0.95rem;
      line-height: 1.65;
      color: #334155;
      margin-bottom: 1rem;
      background: #f8fafc;
      border-left: 4px solid var(--green-mid);
      padding: 0.9rem 1.1rem;
      border-radius: 10px;
    }

    .spot-modules {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(195px, 1fr));
      gap: 0.55rem;
      margin-bottom: 1.25rem;
    }

    .spot-mod-pill {
      background: #f0fdf4;
      border: 1px solid rgba(16, 185, 129, 0.25);
      border-radius: 10px;
      padding: 0.5rem 0.75rem;
      font-size: 0.82rem;
      font-weight: 600;
      color: #064e3b;
    }

    .spot-actions {
      display: flex;
      gap: 0.85rem;
      flex-wrap: wrap;
      margin-top: 1rem;
    }

    .btn-learn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 12px 22px;
      border-radius: 12px;
      background: linear-gradient(135deg, var(--green-mid), var(--green-dark));
      color: #fff;
      font-family: 'Orbitron', monospace;
      font-size: 0.82rem;
      font-weight: 700;
      text-decoration: none;
      box-shadow: 0 10px 24px rgba(16, 185, 129, 0.35);
    }

    .btn-learn:hover { transform: translateY(-2px); }

    .btn-flip-back {
      padding: 12px 18px;
      border-radius: 12px;
      border: 1.5px solid rgba(16, 185, 129, 0.35);
      background: #fff;
      color: var(--green-dark);
      font-weight: 700;
      font-size: 0.84rem;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <header class="topbar">
    <a href="/" class="brand">
      <img src="./imageLogo/saampark-logo.png" alt="Saampark Logo">
      <span>SAAMPARK PORTFOLIO</span>
    </a>
    <div class="nav-actions">
      <a href="/#demo-projects" class="btn-outline">Live Demos</a>
      <a href="/" class="btn-outline">&larr; Back to Home</a>
    </div>
  </header>

  <section class="hero">
    <div class="eyebrow">// COMPLETE PROJECT ARCHIVE</div>
    <h1>Explore All Solutions &amp; Platforms</h1>
    <p>Click any project card below to flip it 3D and inspect its core modules, role login panels, architecture summary, and full documentation.</p>
  </section>

  <div class="filter-wrap">
    <div class="filter-bar" id="filterBar"></div>
  </div>

  <main class="grid-wrap">
    <div class="projects-grid" id="projectsGrid"></div>
  </main>

  <div class="spotlight-backdrop" id="spotlightBackdrop" onclick="if(event.target===this) closeSpotlight()">
    <div class="spotlight-stage">
      <div class="spotlight-card" id="spotlightCard">
        <div class="spotlight-front-ghost"><img id="ghostImg" src="" alt=""></div>
        <div class="spotlight-back" id="spotlightBack"></div>
      </div>
    </div>
  </div>

  <script>
    const FALLBACK_CATALOG = [
      {
        id: 1, _type: 'project',
        title: 'Jewellery Shop Retail ERP & Live Gold Billing',
        category: 'ERP',
        image_url: './imageLogo/project_ecommerce_3d.png',
        description: 'Complete jewellery billing, live MCX gold rate sync, HUID hallmarking, and karigar ledger management.',
        detailed_explanation: 'Designed specifically for retail & wholesale jewellery showrooms. Handles real-time 24K/22K/18K rate updates, stone weight deductions, making charge rules, old-gold exchange, GST e-invoicing, and multi-branch stock reconciliation.',
        modules_count: 14,
        login_panels_count: 4,
        modules_list: ['Live Gold Rate POS', 'Barcode & RFID Tagging', 'HUID & Hallmark Ledger', 'Karigar Job-Work', 'Girvi / Pawn Management', 'Chit Fund & Kitty Schemes', 'GST E-Invoice & E-Way Bill', 'Multi-Branch Stock Transfer'],
        tech_stack: 'React 19, PHP 8.4, MySQL, Thermal POS'
      },
      {
        id: 2, _type: 'project',
        title: 'Omnichannel Sales CRM & Lead Pipeline Engine',
        category: 'CRM',
        image_url: './imageLogo/project_analytics_3d.png',
        description: 'Automated WhatsApp + email lead capture, Kanban deal pipeline, quotation builder, and AI follow-up reminders.',
        detailed_explanation: 'Centralizes B2B and B2C sales teams into one unified dashboard. Automatically routes Meta/Google Ads leads, tracks call recordings, generates PDF GST quotations in 1 click, and forecasts monthly recurring revenue.',
        modules_count: 11,
        login_panels_count: 3,
        modules_list: ['Auto Lead Capture', 'Kanban Deal Pipeline', '1-Click Quotation & Invoice', 'WhatsApp & Email Sequences', 'Sales Rep Geo-Tracking', 'Commission & Target Engine'],
        tech_stack: 'Next.js, Node.js, PostgreSQL, Redis'
      },
      {
        id: 3, _type: 'project',
        title: 'Hyperlocal Delivery & Fleet Dispatch App',
        category: 'Mobile Apps',
        image_url: './imageLogo/service_android_app.png',
        description: 'Customer ordering app, dark-store picker terminal, live GPS rider tracking, and route optimization.',
        detailed_explanation: 'Built for 15-minute grocery, pharmacy, and cloud kitchen networks. Features real-time WebSocket rider telemetry, smart order batching, COD/UPI wallet reconciliation, and automated customer ETA alerts.',
        modules_count: 12,
        login_panels_count: 4,
        modules_list: ['Customer iOS & Android App', 'Rider Navigation & COD App', 'Vendor Store Tablet', 'Admin Heatmaps & Dispatch', 'Dynamic Surge Pricing', 'UPI & Wallet Settlement'],
        tech_stack: 'Flutter, Firebase, Google Maps SDK, Node.js'
      },
      {
        id: 4, _type: 'project',
        title: 'FinTech Cloud SaaS & Multi-Tenant Billing',
        category: 'Web & SaaS',
        image_url: './imageLogo/project_saas_cloud_3d.png',
        description: 'Enterprise multi-tenant SaaS with role-based access, metered subscription billing, and real-time audit logs.',
        detailed_explanation: 'Production-grade cloud architecture supporting thousands of isolated tenant workspaces, automated Razorpay/Stripe subscription webhooks, custom domain mapping, and SOC-2 ready audit trails.',
        modules_count: 16,
        login_panels_count: 5,
        modules_list: ['Tenant Workspace Isolation', 'Subscription & Metering', 'RBAC & SSO Authentication', 'API Key & Webhook Hub', 'Automated Tax & Invoices', 'Live Telemetry Dashboard'],
        tech_stack: 'React 19, TypeScript, Go, Docker, AWS'
      },
      {
        id: 5, _type: 'project',
        title: 'SmartCare HMS & Diagnostic Lab Portal',
        category: 'Healthcare',
        image_url: './imageLogo/service_ai_agent.png',
        description: 'OPD/IPD hospital management, digital prescriptions, lab barcode workflow, and ABDM-ready patient records.',
        detailed_explanation: 'Streamlines clinics, nursing homes, and diagnostic centers from patient token booking to discharge summary, pharmacy inventory expiry alerts, and automated WhatsApp lab report delivery.',
        modules_count: 15,
        login_panels_count: 5,
        modules_list: ['OPD & IPD Admission', 'Doctor E-Prescription', 'Pathology & Radiology LIS', 'Pharmacy Batch & Expiry', 'OT & Bed Allocation', 'Insurance & TPA Claims'],
        tech_stack: 'React, PHP 8.4, MySQL, HL7/FHIR'
      },
      {
        id: 6, _type: 'project',
        title: 'Campus360 EdTech & School ERP Suite',
        category: 'EdTech',
        image_url: './imageLogo/sector_web_ecosystem.png',
        description: 'Unified school & coaching ERP with online fee payment, biometric attendance, LMS, and parent mobile portal.',
        detailed_explanation: 'Connects principals, teachers, parents, and bus transport coordinators. Automates fee reminders, exam report cards, live online classes, and GPS school bus tracking.',
        modules_count: 13,
        login_panels_count: 4,
        modules_list: ['Fee & Scholarship Ledger', 'Biometric & RFID Attendance', 'Exam & Report Card Engine', 'Parent & Student App', 'Transport GPS Tracking', 'Hostel & Library Module'],
        tech_stack: 'Next.js, React Native, MySQL, Razorpay'
      },
      {
        id: 7, _type: 'project',
        title: 'OmniStore E-Commerce & Warehouse WMS',
        category: 'E-Commerce',
        image_url: './imageLogo/service_web_dev.png',
        description: 'Headless D2C storefront synced with multi-warehouse bin inventory, Shiprocket logistics, and GST accounting.',
        detailed_explanation: 'High-conversion storefront paired with a barcode-driven warehouse management system. Prevents overselling across website, Amazon, and physical retail counters with live stock locks.',
        modules_count: 12,
        login_panels_count: 3,
        modules_list: ['Headless Storefront', 'Bin & Rack WMS', 'Automated Courier AWB', 'Return & Exchange Portal', 'Coupon & Loyalty Engine', 'GST & Tally Export'],
        tech_stack: 'Next.js, Tailwind, Node.js, Redis'
      },
      {
        id: 8, _type: 'project',
        title: 'SpatialTwin 3D PropTech & AI Configurator',
        category: '3D & AI',
        image_url: './imageLogo/project_webgl_motion_3d.png',
        description: 'Interactive WebGL 3D real-estate & product configurator with AI virtual assistant and instant booking.',
        detailed_explanation: 'Lets buyers explore interactive 3D floor plans, switch materials and lighting in real time at 60 FPS, and reserve units online with AI-guided floor recommendations.',
        modules_count: 9,
        login_panels_count: 3,
        modules_list: ['WebGL 3D Scene Viewer', 'Material & Lighting Swapper', 'AI Sales Concierge', 'Unit Availability Matrix', 'Virtual Walkthrough Links', 'Booking & Token Payment'],
        tech_stack: 'Three.js, WebGL, React 19, Python AI'
      }
    ];

    let allItems = [];
    let activeCategory = 'All';

    function normalizeModules(val) {
      if (Array.isArray(val)) return val;
      if (typeof val === 'string' && val.trim()) {
        return val.split(/[\n,]+/).map(s => s.trim()).filter(Boolean);
      }
      return [];
    }

    async function loadPortfolio() {
      const merged = [];
      const seenKeys = new Set();

      const pushItem = (item, type) => {
        if (!item || !item.title) return;
        const key = (item.title || '').trim().toLowerCase();
        if (seenKeys.has(key)) return;
        seenKeys.add(key);
        merged.push({
          ...item,
          _type: type,
          modules_list: normalizeModules(item.modules_list)
        });
      };

      try {
        const [pRes, dRes] = await Promise.all([
          fetch('api.php?action=get_projects').then(r => r.json()).catch(() => null),
          fetch('api.php?action=get_demos').then(r => r.json()).catch(() => null)
        ]);
        if (pRes && pRes.success && Array.isArray(pRes.projects)) {
          pRes.projects.forEach(p => pushItem(p, 'project'));
        }
        if (dRes && dRes.success && Array.isArray(dRes.demos)) {
          dRes.demos.forEach(d => pushItem(d, 'demo'));
        }
      } catch (e) {}

      try {
        const lp = JSON.parse(localStorage.getItem('str_featured_projects') || '[]');
        if (Array.isArray(lp)) lp.forEach(p => pushItem(p, 'project'));
        const ld = JSON.parse(localStorage.getItem('str_demos') || '[]');
        if (Array.isArray(ld)) ld.forEach(d => pushItem(d, 'demo'));
      } catch (e) {}

      FALLBACK_CATALOG.forEach(f => pushItem(f, f._type));
      allItems = merged;
      renderFilters();
      renderGrid();
    }

    function renderFilters() {
      const cats = ['All'];
      allItems.forEach(item => {
        const c = (item.category || '').trim();
        if (c && !cats.includes(c)) cats.push(c);
      });
      const bar = document.getElementById('filterBar');
      bar.innerHTML = cats.map(c => `
        <button class="filter-pill ${c === activeCategory ? 'active' : ''}" onclick="setCategory('${c.replace(/'/g, "\\'")}')">
          ${c === 'All' ? 'All Projects' : c}
        </button>
      `).join('');
    }

    function setCategory(cat) {
      activeCategory = cat;
      renderFilters();
      renderGrid();
    }

    function renderGrid() {
      const filtered = activeCategory === 'All'
        ? allItems
        : allItems.filter(i => (i.category || '').trim().toLowerCase() === activeCategory.toLowerCase());

      const grid = document.getElementById('projectsGrid');
      grid.innerHTML = filtered.map((item, idx) => {
        const img = item.image_url || (Array.isArray(item.images) && item.images[0]) || './imageLogo/project_saas_cloud_3d.png';
        const modCount = item.modules_count || (item.modules_list ? item.modules_list.length : 0) || 8;
        const panelCount = item.login_panels_count || 3;
        return `
          <div class="flip-card" onclick="openSpotlight(${allItems.indexOf(item)})">
            <div class="flip-card-inner">
              <div class="flip-face flip-front">
                <img class="card-thumb" src="${img}" alt="${item.title}">
                <div class="flip-front-body">
                  <span class="card-cat">${item.category || (item._type === 'demo' ? 'Live Demo' : 'Solution')}</span>
                  <h3>${item.title}</h3>
                  <p>${item.description || ''}</p>
                  <div class="front-footer">
                    <span>${modCount}+ Modules &bull; ${panelCount} Panels</span>
                    <span>Click to Flip &olarr;</span>
                  </div>
                </div>
              </div>
              <div class="flip-face flip-back"></div>
            </div>
          </div>
        `;
      }).join('');
    }

    function openSpotlight(index) {
      const item = allItems[index];
      if (!item) return;

      const img = item.image_url || (Array.isArray(item.images) && item.images[0]) || './imageLogo/project_saas_cloud_3d.png';
      document.getElementById('ghostImg').src = img;

      const mods = normalizeModules(item.modules_list);
      const modCount = item.modules_count || mods.length || 8;
      const panelCount = item.login_panels_count || 3;
      const detailUrl = `project.php?type=${item._type === 'demo' ? 'demo' : 'project'}&id=${encodeURIComponent(item.id || 1)}`;

      document.getElementById('spotlightBack').innerHTML = `
        <button class="close-spotlight" onclick="closeSpotlight()" aria-label="Close">&times;</button>
        <div class="spot-header">
          <img src="${img}" alt="${item.title}">
          <div>
            <span class="card-cat">${item.category || 'Enterprise Solution'}</span>
            <h2>${item.title}</h2>
          </div>
        </div>

        <div class="spot-stats">
          <div class="spot-stat"><strong>${modCount}+</strong><span>Core Modules</span></div>
          <div class="spot-stat"><strong>${panelCount}</strong><span>Login Panels</span></div>
          <div class="spot-stat"><strong>99.9%</strong><span>Uptime &amp; SLA</span></div>
        </div>

        <div class="spot-desc">
          ${item.detailed_explanation || item.description || ''}
        </div>

        ${mods.length ? `
          <div style="font-size:0.75rem; font-weight:800; text-transform:uppercase; color:#64748b; margin-bottom:8px;">Key Modules Included</div>
          <div class="spot-modules">
            ${mods.slice(0, 8).map(m => `<div class="spot-mod-pill">&#10003; ${m}</div>`).join('')}
          </div>
        ` : ''}

        <div class="spot-actions">
          <a href="${detailUrl}" class="btn-learn">Learn More &amp; Full Details &rarr;</a>
          ${item.demo_url ? `<a href="${item.demo_url}" target="_blank" rel="noopener noreferrer" class="btn-outline">Open Live Demo &nearr;</a>` : ''}
          <button class="btn-flip-back" onclick="closeSpotlight()">Flip Back &olarr;</button>
        </div>
      `;

      const backdrop = document.getElementById('spotlightBackdrop');
      const card = document.getElementById('spotlightCard');
      card.classList.remove('flipped');
      backdrop.classList.add('open');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          card.classList.add('flipped');
        });
      });
    }

    function closeSpotlight() {
      const card = document.getElementById('spotlightCard');
      const backdrop = document.getElementById('spotlightBackdrop');
      card.classList.remove('flipped');
      setTimeout(() => {
        backdrop.classList.remove('open');
      }, 320);
    }

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeSpotlight();
    });

    loadPortfolio();
  </script>
</body>
</html>
