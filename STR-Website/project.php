<?php
// Dedicated Project & Demo Detail Page
$type = isset($_GET['type']) && $_GET['type'] === 'project' ? 'project' : 'demo';
$id = isset($_GET['id']) ? htmlspecialchars($_GET['id'], ENT_QUOTES, 'UTF-8') : '1';
?>
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Project Showcase — Saampark Technology &amp; Research</title>
  <link rel="icon" type="image/png" href="./imageLogo/logo.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link
    href="https://fonts.googleapis.com/css2?family=Orbitron:wght@600;700;800&family=Space+Mono:wght@400;700&family=Syne:wght@400;600;700;800&display=swap"
    rel="stylesheet">
  <style>
    :root {
      --green-dark: #064e3b;
      --green-mid: #059669;
      --green-light: #10b981;
      --mint: #00ff9d;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Syne', sans-serif;
      background: linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 50%, #e2f8ee 100%);
      color: #0f172a;
      min-height: 100vh;
    }

    .topbar {
      position: sticky;
      top: 0;
      z-index: 50;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.85rem 2rem;
      background: rgba(240, 253, 244, 0.92);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(16, 185, 129, 0.2);
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: var(--green-dark);
      font-family: 'Orbitron', monospace;
      font-weight: 800;
      font-size: 1rem;
    }

    .brand img {
      height: 38px;
      width: auto;
    }

    .back-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 18px;
      border-radius: 999px;
      background: linear-gradient(135deg, var(--green-mid), var(--green-dark));
      color: #fff;
      text-decoration: none;
      font-weight: 700;
      font-size: 0.85rem;
      box-shadow: 0 4px 14px rgba(5, 150, 105, 0.25);
      transition: transform 0.2s;
    }

    .back-btn:hover {
      transform: translateY(-2px);
    }

    .container {
      max-width: 1220px;
      margin: 0 auto;
      padding: 2.5rem 1.5rem 5rem;
    }

    .hero-grid {
      display: grid;
      grid-template-columns: 1.25fr 0.95fr;
      gap: 2.2rem;
      align-items: start;
    }

    @media (max-width: 900px) {
      .hero-grid {
        grid-template-columns: 1fr;
      }

      .topbar {
        padding: 0.75rem 1rem;
      }
    }

    /* Gallery */
    .gallery-card {
      background: #ffffff;
      border-radius: 24px;
      padding: 1.2rem;
      border: 1.5px solid rgba(16, 185, 129, 0.22);
      box-shadow: 0 20px 50px rgba(6, 78, 59, 0.08);
    }

    .main-image-wrap {
      width: 100%;
      height: 410px;
      border-radius: 16px;
      overflow: hidden;
      background: #022c22;
      position: relative;
    }

    @media (max-width: 600px) {
      .main-image-wrap {
        height: 250px;
      }
    }

    .main-image-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.4s ease;
    }

    .thumb-strip {
      display: flex;
      gap: 10px;
      margin-top: 12px;
      overflow-x: auto;
      padding-bottom: 4px;
    }

    .thumb-item {
      flex: 0 0 92px;
      height: 66px;
      border-radius: 10px;
      overflow: hidden;
      border: 2px solid transparent;
      cursor: pointer;
      opacity: 0.7;
      transition: all 0.2s;
      background: #022c22;
    }

    .thumb-item.active,
    .thumb-item:hover {
      border-color: var(--green-mid);
      opacity: 1;
      transform: translateY(-2px);
    }

    .thumb-item img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    /* Details Panel */
    .details-card {
      background: rgba(255, 255, 255, 0.95);
      border-radius: 24px;
      padding: 2rem;
      border: 1.5px solid rgba(16, 185, 129, 0.22);
      box-shadow: 0 20px 50px rgba(6, 78, 59, 0.08);
    }

    .cat-badge {
      display: inline-block;
      font-family: 'Space Mono', monospace;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--green-dark);
      background: rgba(16, 185, 129, 0.14);
      border: 1px solid rgba(16, 185, 129, 0.35);
      padding: 4px 12px;
      border-radius: 999px;
      margin-bottom: 0.85rem;
    }

    h1 {
      font-size: 2rem;
      font-weight: 800;
      line-height: 1.2;
      color: var(--green-dark);
      margin-bottom: 1rem;
    }

    .desc {
      font-size: 1rem;
      line-height: 1.65;
      color: #334155;
      margin-bottom: 1.4rem;
    }

    .cred-box {
      background: linear-gradient(135deg, #fef3c7, #fde68a);
      border: 1px solid #f59e0b;
      border-radius: 14px;
      padding: 1rem 1.2rem;
      margin-bottom: 1.4rem;
      font-family: 'Space Mono', monospace;
      font-size: 0.82rem;
      color: #78350f;
    }

    .cred-box h4 {
      font-family: 'Orbitron', monospace;
      font-size: 0.72rem;
      color: #92400e;
      text-transform: uppercase;
      margin-bottom: 6px;
    }

    .tech-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 1.6rem;
    }

    .tech-chip {
      font-family: 'Space Mono', monospace;
      font-size: 0.75rem;
      background: rgba(16, 185, 129, 0.1);
      color: var(--green-dark);
      border: 1px solid rgba(16, 185, 129, 0.22);
      padding: 5px 12px;
      border-radius: 8px;
    }

    .cta-row {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    .btn-live {
      flex: 1;
      min-width: 190px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      text-align: center;
      padding: 13px 22px;
      border-radius: 14px;
      background: linear-gradient(135deg, var(--green-light), var(--green-dark));
      color: #fff;
      font-family: 'Orbitron', monospace;
      font-size: 0.82rem;
      font-weight: 700;
      text-decoration: none;
      border: 1px solid rgba(0, 255, 157, 0.45);
      box-shadow: 0 10px 26px rgba(16, 185, 129, 0.35);
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .btn-live:hover {
      transform: translateY(-2px);
      box-shadow: 0 14px 32px rgba(16, 185, 129, 0.45);
    }

    .btn-secondary {
      padding: 13px 20px;
      border-radius: 12px;
      background: #0f172a;
      color: #00ff9d;
      font-family: 'Orbitron', monospace;
      font-size: 0.8rem;
      font-weight: 700;
      text-decoration: none;
    }

    .gallery-section {
      margin-top: 2.8rem;
    }

    .gallery-section h2 {
      font-size: 1.35rem;
      font-weight: 800;
      color: var(--green-dark);
      margin-bottom: 1rem;
    }

    .all-images-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 1.2rem;
    }

    .all-images-grid img {
      width: 100%;
      height: 190px;
      object-fit: cover;
      border-radius: 16px;
      border: 1.5px solid rgba(16, 185, 129, 0.2);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
      cursor: pointer;
      transition: transform 0.25s;
    }

    .all-images-grid img:hover {
      transform: scale(1.02);
    }

    .stat-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.85rem;
      margin-bottom: 1.35rem;
    }

    .stat-box {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(52, 211, 153, 0.06));
      border: 1.5px solid rgba(16, 185, 129, 0.25);
      border-radius: 14px;
      padding: 0.85rem 1rem;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .stat-box .stat-num {
      font-family: 'Orbitron', monospace;
      font-size: 1.35rem;
      font-weight: 800;
      color: var(--green-dark);
    }

    .stat-box .stat-label {
      font-family: 'Space Mono', monospace;
      font-size: 0.72rem;
      color: #475569;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      font-weight: 700;
    }

    .explain-box {
      background: #f8fafc;
      border-left: 4px solid var(--green-mid);
      border-radius: 12px;
      padding: 1rem 1.2rem;
      margin-bottom: 1.35rem;
      font-size: 0.94rem;
      line-height: 1.65;
      color: #1e293b;
    }

    .explain-box h4 {
      font-family: 'Orbitron', monospace;
      font-size: 0.74rem;
      color: var(--green-dark);
      text-transform: uppercase;
      letter-spacing: 0.8px;
      margin-bottom: 0.45rem;
    }

    .modules-section {
      margin-top: 2.2rem;
      background: rgba(255, 255, 255, 0.92);
      border-radius: 22px;
      padding: 1.75rem 2rem;
      border: 1.5px solid rgba(16, 185, 129, 0.2);
      box-shadow: 0 14px 36px rgba(6, 78, 59, 0.06);
    }

    .modules-section h2 {
      font-size: 1.3rem;
      font-weight: 800;
      color: var(--green-dark);
      margin-bottom: 1rem;
    }

    .modules-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
      gap: 0.85rem;
    }

    .module-pill {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 0.78rem 1rem;
      border-radius: 12px;
      background: #f0fdf4;
      border: 1px solid rgba(16, 185, 129, 0.28);
      font-size: 0.88rem;
      font-weight: 600;
      color: #064e3b;
    }

    .module-pill::before {
      content: '✓';
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 22px;
      height: 22px;
      border-radius: 999px;
      background: var(--green-mid);
      color: #fff;
      font-size: 0.75rem;
      font-weight: 800;
      flex-shrink: 0;
    }
  </style>
</head>

<body>
  <header class="topbar">
    <a href="/" class="brand">
      <img src="./imageLogo/logo.png" alt="Saampark Logo">
      <span>Saampark</span>
    </a>
    <a href="/#demo-projects" class="back-btn">&larr; Back to Website</a>
  </header>

  <main class="container" id="detailContainer">
    <p style="text-align:center; padding:4rem; color:#64748b;">Loading project details...</p>
  </main>

  <script>
    const FEATURED_PROJECTS_DATA = [
      {
        id: 0,
        title: 'Saampark Analytics',
        category: '3D Design & WebGL',
        description: 'Get access to real-time 3D data visualization and WebGL enterprise intelligence with interactive telemetry, spatial charts, and sub-second streaming updates.',
        tech_stack: 'Three.js, WebGL, React 19, D3.js',
        images: ['./imageLogo/project_analytics_3d.png', './imageLogo/service_3d_uiux.png', './imageLogo/project_saas_cloud_3d.png']
      },
      {
        id: 1,
        title: 'Aurora AR Shop',
        category: 'Mobile App & AR Commerce',
        description: 'Shop with AR virtual try-on and 3D product previews on iOS & Android. Engineered with Flutter, ARKit, Stripe Checkout, and real-time inventory sync.',
        tech_stack: 'Flutter, ARKit, Node.js, Stripe',
        images: ['./imageLogo/project_ecommerce_3d.png', './imageLogo/service_ios_app.png', './imageLogo/service_android_app.png']
      },
      {
        id: 2,
        title: 'Vertex Identity',
        category: 'Digital Branding & Design System',
        description: 'Complete digital transformation with 3D extruded prism logo, multi-platform brand guidelines, Lottie motion assets, and scalable design tokens.',
        tech_stack: '3D Mark, Figma, Lottie, Tokens',
        images: ['./imageLogo/project_branding_3d.png', './imageLogo/service_branding.png']
      },
      {
        id: 3,
        title: 'Orbital SaaS',
        category: 'Web & Cloud Architecture',
        description: 'Multi-tenant cloud platform with 0.38s Edge TTFB, automated container scaling, Stripe metering, and role-based enterprise access control.',
        tech_stack: 'Next.js 14, PostgreSQL, Tailwind, Docker',
        images: ['./imageLogo/project_saas_cloud_3d.png', './imageLogo/service_cloud_host.png', './imageLogo/service_web_dev.png']
      },
      {
        id: 4,
        title: 'Prism AI Studio',
        category: 'AI & Autonomous Agents',
        description: 'Deploy autonomous neural agents, automated video creators, RAG knowledge pipelines, and smart CRM lead routers at enterprise scale.',
        tech_stack: 'Python, OpenAI, FastAPI, LangChain',
        images: ['./imageLogo/project_ai_workflow_3d.png', './imageLogo/service_ai_agent.png']
      },
      {
        id: 5,
        title: 'Zen Motion Studio',
        category: '3D Motion & WebGL Shaders',
        description: 'Interactive showcase with cinematic 60fps WebGL shaders, custom GLSL fluid physics, GSAP scroll choreography, and spatial audio cues.',
        tech_stack: 'Three.js, GLSL Shaders, GSAP, Canvas',
        images: ['./imageLogo/project_webgl_motion_3d.png', './imageLogo/service_3d_uiux.png']
      },
      {
        id: 6,
        title: 'Jewellery Shop ERP',
        category: 'Retail ERP & Live Demo',
        description: 'Full-stack jewellery retail management — barcode inventory, hallmark tracking, GST billing, customer CRM & live gold/silver rates.',
        tech_stack: 'React, Node.js, MongoDB, GST API',
        demo_url: 'https://demo-software-web-app-i-os.vercel.app/',
        demo_email: 'admin@gmail.com',
        demo_password: '123456',
        images: ['./imageLogo/project_ecommerce_3d.png', './imageLogo/service_web_dev.png', './imageLogo/project_analytics_3d.png']
      }
    ];

    async function initDetailPage() {
      const type = <?= json_encode($type) ?>;
      const id = <?= json_encode($id) ?>;
      let item = null;

      if (type === 'project') {
        let projects = JSON.parse(localStorage.getItem('str_featured_projects') || '[]');
        try {
          const res = await fetch('api.php?action=get_projects');
          const data = await res.json();
          if (data && data.success && Array.isArray(data.projects) && data.projects.length) {
            projects = data.projects;
          }
        } catch (e) { }
        const pool = projects.length ? projects : FEATURED_PROJECTS_DATA;
        item = pool.find(p => String(p.id) === String(id)) || pool[0];
      } else {
        let demos = JSON.parse(localStorage.getItem('str_demos') || '[]');
        try {
          const res = await fetch('api.php?action=get_demos');
          const data = await res.json();
          if (data && data.success && Array.isArray(data.demos) && data.demos.length) {
            demos = data.demos;
          }
        } catch (e) { }
        item = demos.find(d => String(d.id) === String(id)) || demos[0];
      }

      const container = document.getElementById('detailContainer');
      if (!item) {
        container.innerHTML = '<div class="details-card"><h1>Project Not Found</h1><p class="desc">The requested project or demo could not be located.</p><a href="/" class="back-btn">Return Home</a></div>';
        return;
      }

      document.title = `${item.title} — Saampark Showcase`;

      const images = [];
      if (item.image_url) images.push(item.image_url);
      if (Array.isArray(item.images)) {
        item.images.forEach(img => { if (img && !images.includes(img)) images.push(img); });
      }
      if (!images.length) images.push('./imageLogo/project_saas_cloud_3d.png');

      const techList = (item.tech_stack || '').split(',').map(t => t.trim()).filter(Boolean);

      container.innerHTML = `
    <div class="hero-grid">
      <div class="gallery-card">
        <div class="main-image-wrap">
          <img id="mainPreviewImg" src="${images[0]}" alt="${item.title}">
        </div>
        ${images.length > 1 ? `
          <div class="thumb-strip">
            ${images.map((img, i) => `
              <div class="thumb-item ${i === 0 ? 'active' : ''}" onclick="setMainImage('${img.replace(/'/g, "\\'")}', this)">
                <img src="${img}" alt="Gallery ${i + 1}">
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>

      <div class="details-card">
        <span class="cat-badge">${item.category || (type === 'demo' ? 'Live Demo' : 'Featured Project')}</span>
        <h1>${item.title}</h1>
        <p class="desc">${item.description}</p>

        ${(item.modules_count || item.login_panels_count) ? `
          <div class="stat-grid">
            ${item.modules_count ? `
              <div class="stat-box">
                <span class="stat-num">${item.modules_count}+</span>
                <span class="stat-label">Core Modules</span>
              </div>
            ` : ''}
            ${item.login_panels_count ? `
              <div class="stat-box">
                <span class="stat-num">${item.login_panels_count}</span>
                <span class="stat-label">Role Login Panels</span>
              </div>
            ` : ''}
          </div>
        ` : ''}

        ${item.detailed_explanation ? `
          <div class="explain-box">
            <h4>Architecture &amp; System Overview</h4>
            <div>${String(item.detailed_explanation).replace(/\n/g, '<br>')}</div>
          </div>
        ` : ''}

        ${item.demo_email ? `
          <div class="cred-box">
            <h4>Live Demo Credentials</h4>
            <div><strong>Login ID:</strong> ${item.demo_email}</div>
            <div><strong>Password:</strong> ${item.demo_password || ''}</div>
          </div>
        ` : ''}

        ${techList.length ? `
          <div style="font-size:0.78rem; font-weight:700; color:#64748b; text-transform:uppercase; margin-bottom:8px;">Architecture &amp; Tech Stack</div>
          <div class="tech-list">
            ${techList.map(t => `<span class="tech-chip">${t}</span>`).join('')}
          </div>
        ` : ''}

        <div class="cta-row">
          ${item.demo_url ? `<a href="${item.demo_url}" target="_blank" rel="noopener noreferrer" class="btn-live"><span>View Demo Site</span><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg></a>` : ''}
          <a href="/portfolio.php" class="btn-secondary">All Projects &rarr;</a>
          <a href="/#products" class="btn-secondary">Book Similar Solution &rarr;</a>
        </div>
      </div>
    </div>

    ${(() => {
      const mods = Array.isArray(item.modules_list)
        ? item.modules_list
        : (typeof item.modules_list === 'string' && item.modules_list.trim()
            ? item.modules_list.split(/[\n,]+/).map(s => s.trim()).filter(Boolean)
            : []);
      return mods.length ? `
        <section class="modules-section">
          <h2>Included Modules &amp; Features (${mods.length})</h2>
          <div class="modules-grid">
            ${mods.map(m => `<div class="module-pill"><span>${m}</span></div>`).join('')}
          </div>
        </section>
      ` : '';
    })()}

    ${images.length > 1 ? `
      <section class="gallery-section">
        <h2>Project Gallery (${images.length} Screenshots)</h2>
        <div class="all-images-grid">
          ${images.map((img, i) => `
            <img src="${img}" alt="${item.title} Screenshot ${i + 1}" onclick="setMainImage('${img.replace(/'/g, "\\'")}', null); window.scrollTo({top:0, behavior:'smooth'});">
          `).join('')}
        </div>
      </section>
    ` : ''}
  `;
    }

    function setMainImage(src, thumbEl) {
      const main = document.getElementById('mainPreviewImg');
      if (main) main.src = src;
      if (thumbEl) {
        document.querySelectorAll('.thumb-item').forEach(el => el.classList.remove('active'));
        thumbEl.classList.add('active');
      }
    }

    initDetailPage();
  </script>
</body>

</html>