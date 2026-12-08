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
      padding-top: 96px;
    }

/* ========= NAVBAR ========= */
  nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 1.5rem 0 0;
    background: rgba(240, 253, 244, 0.92);
    backdrop-filter: blur(24px) saturate(180%);
    -webkit-backdrop-filter: blur(24px) saturate(180%);
    border-bottom: 1px solid rgba(16, 185, 129, 0.2);
    box-shadow: 0 4px 20px rgba(5, 150, 105, 0.05);
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    min-height: 72px;
  }

  nav.scrolled {
    min-height: 62px;
    box-shadow: 0 6px 25px rgba(5, 150, 105, 0.1);
    background: rgba(240, 253, 244, 0.98);
  }

  .nav-logo {
    display: flex;
    align-items: center;
    gap: 12px;
    text-decoration: none;
    flex-shrink: 0;
    z-index: 2;
    padding: 4px 1.25rem 4px 1.25rem;
    align-self: stretch;
    background: linear-gradient(135deg, rgba(16,185,129,0.08), rgba(6,95,70,0.04));
    border-right: 1px solid rgba(16, 185, 129, 0.18);
  }

  .nav-logo-img {
    height: 56px;
    width: auto;
    max-height: 60px;
    min-height: 52px;
    max-width: 96px;
    object-fit: contain;
    border-radius: 0;
    display: block;
    transition: transform 0.3s ease, filter 0.3s ease;
    padding: 0;
    filter: drop-shadow(0 2px 10px rgba(16,185,129,0.25));
  }

  .nav-logo:hover .nav-logo-img {
    transform: scale(1.05);
    filter: drop-shadow(0 4px 18px rgba(16,185,129,0.4));
  }

  .nav-logo-text {
    font-family: 'Orbitron', monospace;
    font-weight: 800;
    font-size: 1.05rem;
    color: var(--green-dark);
    letter-spacing: 0.8px;
    line-height: 1.1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 0.4rem 0;
  }

  .nav-logo-text span {
    display: block;
    font-size: 0.58rem;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    color: var(--green-mid);
    letter-spacing: 1.2px;
    text-transform: uppercase;
    margin-top: 2px;
  }

  .nav-logo-tagline {
    display: block !important;
    font-size: 0.5rem !important;
    font-family: 'Syne', sans-serif !important;
    font-weight: 500 !important;
    color: var(--green-mid) !important;
    letter-spacing: 0.6px !important;
    text-transform: none !important;
    font-style: italic;
    margin-top: 2px !important;
    opacity: 0.8;
  }

  /* LIQUID GLASS NAVIGATION DOCK (In-flow Flex - Zero Overlap Guaranteed) */
  .nav-center-dock {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    margin: 0 1rem;
    min-width: 0;
  }

  /* TACTILE SPOTLIGHT TABS DOCK (White & Ice-Blue Tile + Sunk Well + Blue Enamel Cap) */
  .nav-links {
    position: relative;
    transform: none;
    display: inline-flex;
    align-items: center;
    gap: 2px;
    list-style: none;
    margin: 0;
    padding: 5px 6px;
    background: linear-gradient(180deg, #e2e8f0 0%, #eef4fb 100%);
    border-radius: 999px;
    box-shadow: inset 0 2px 5px rgba(15, 23, 42, 0.14), inset 0 0 0 1px rgba(148, 163, 184, 0.32), 0 1px 0 #ffffff;
    z-index: 1;
  }
  .nav-links::before {
    content: "";
    position: absolute;
    inset: -5px;
    border-radius: 999px;
    background: radial-gradient(120% 140% at 20% 0%, #ffffff 0%, #f1f5f9 55%, #e2e8f0 100%);
    box-shadow: inset 0 1px 0 #ffffff, inset 0 0 0 1px rgba(148, 163, 184, 0.35), 0 6px 16px rgba(37, 99, 235, 0.08);
    z-index: -1;
    pointer-events: none;
  }
  .nav-spot-rimlight {
    position: absolute;
    top: -5.5px;
    height: 2px;
    border-radius: 2px;
    background: radial-gradient(closest-side, rgba(147, 197, 253, 0.95), rgba(147, 197, 253, 0));
    pointer-events: none;
    z-index: 4;
  }
  .nav-spot-floor {
    position: absolute;
    bottom: -14px;
    height: 16px;
    border-radius: 50%;
    filter: blur(8px);
    pointer-events: none;
    z-index: -2;
  }
  .nav-spot-hover {
    position: absolute;
    top: 5px;
    bottom: 5px;
    border-radius: 999px;
    background: linear-gradient(180deg, #ffffff, #eff6ff);
    box-shadow: 0 2px 6px rgba(37, 99, 235, 0.14), inset 0 1px 0 #ffffff, inset 0 -1px 2px rgba(148, 163, 184, 0.25);
    pointer-events: none;
    opacity: 0;
    z-index: 1;
  }
  .nav-spot-active {
    position: absolute;
    top: 5px;
    bottom: 5px;
    border-radius: 999px;
    background: radial-gradient(130% 150% at 34% 0%, #60a5fa 0%, #2563eb 48%, #1d4ed8 100%);
    box-shadow: 0 6px 14px -3px rgba(37, 99, 235, 0.48), 0 1px 2px rgba(15, 23, 42, 0.25), inset 0 -3px 4px rgba(15, 23, 42, 0.2), inset 0 2px 2px rgba(255, 255, 255, 0.55);
    pointer-events: none;
    z-index: 2;
    overflow: hidden;
  }
  .nav-spot-caustic {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: radial-gradient(60% 90% at 50% 0%, rgba(219, 234, 254, 0.35), transparent 70%);
    pointer-events: none;
  }

  .nav-glass-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.34rem;
    padding: 0.36rem 0.72rem;
    background: transparent !important;
    border: 0 !important;
    border-radius: 999px;
    text-decoration: none;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #475569;
    white-space: nowrap;
    cursor: pointer;
    position: relative;
    z-index: 3;
    transition: none;
  }
  .nav-glass-pill.is-spot-active {
    color: #ffffff;
    text-shadow: 0 1px 1.5px rgba(15, 23, 42, 0.35);
  }
  .nav-glass-pill.nav-pill-highlight {
    background: transparent !important;
    border-color: transparent !important;
  }

  .nav-pill-pulse {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #f59e0b;
    box-shadow: 0 0 6px #f59e0b;
    display: inline-block;
    animation: liveDotPulse 1.8s infinite;
  }
  @keyframes liveDotPulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.3; transform: scale(1.4); }
  }

  .nav-glass-pill .pill-icon-box {
    width: 22px;
    height: 22px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    flex-shrink: 0;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.12);
    transition: transform 0.22s ease;
  }

  .nav-glass-pill:hover .pill-icon-box {
    transform: scale(1.1);
  }

  .nav-glass-pill .pill-icon-box svg {
    width: 12px;
    height: 12px;
    display: block;
    stroke-width: 2.2;
  }

  /* COLOR BADGES */
  .pill-icon-products { background: linear-gradient(135deg, #10B981, #047857); }
  .pill-icon-demos { background: linear-gradient(135deg, #F59E0B, #D97706); }
  .pill-icon-services { background: linear-gradient(135deg, #FF7A59, #FF5232); }
  .pill-icon-portfolio { background: linear-gradient(135deg, #10B981, #059669); }
  .pill-icon-about { background: linear-gradient(135deg, #F43F5E, #E11D48); }
  .pill-icon-tech { background: linear-gradient(135deg, #0EA5E9, #0284C7); }
  .pill-icon-reviews { background: linear-gradient(135deg, #14B8A6, #0D9488); }
  .pill-icon-contact { background: linear-gradient(135deg, #F59E0B, #D97706); }
  .pill-icon-store { background: linear-gradient(135deg, #8B5CF6, #6D28D9); }
  .pill-icon-sectors { background: linear-gradient(135deg, #06B6D4, #0891B2); }

  /* RIGHT CLUSTER */
  .nav-right-cluster {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
    z-index: 2;
  }

  /* COLOR BADGES (Matching Reference Image 2) */
  .pill-icon-services { background: linear-gradient(135deg, #FF7A59, #FF5232); }
  .pill-icon-portfolio { background: linear-gradient(135deg, #10B981, #059669); }
  .pill-icon-about { background: linear-gradient(135deg, #F43F5E, #E11D48); }
  .pill-icon-tech { background: linear-gradient(135deg, #0EA5E9, #0284C7); }
  .pill-icon-reviews { background: linear-gradient(135deg, #14B8A6, #0D9488); }
  .pill-icon-contact { background: linear-gradient(135deg, #F59E0B, #D97706); }
  .pill-icon-store { background: linear-gradient(135deg, #8B5CF6, #6D28D9); }
  .pill-icon-sectors { background: linear-gradient(135deg, #06B6D4, #0891B2); }

  .nav-cta {
    background: linear-gradient(135deg, var(--green-mid), var(--green-light));
    color: white;
    padding: 0.9rem 2rem;
    border-radius: 50px;
    font-size: 0.92rem;
    font-weight: 700;
    letter-spacing: 0.5px;
    cursor: pointer;
    border: none;
    transition: all 0.3s;
    font-family: 'Syne', sans-serif;
    box-shadow: 0 4px 12px rgba(5,150,105,0.18);
    display: flex;
    align-items: center;
    align-self: center;
    gap: 8px;
    text-decoration: none;
    flex-shrink: 0;
    z-index: 2;
  }

  .nav-cta:hover {
    background: linear-gradient(135deg, var(--green-light), #34d399);
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(16,185,129,0.3);
  }

  
/* ========= HAMBURGER & MOBILE NAV ========= */
  .hamburger {
    display: none;
    flex-direction: column;
    gap: 5px;
    cursor: pointer;
    padding: 6px;
    background: none;
    border: none;
    z-index: 1100;
  }

  .hamburger span {
    display: block;
    width: 26px;
    height: 2.5px;
    background: var(--green-mid);
    border-radius: 2px;
    transition: all 0.35s cubic-bezier(0.22,1,0.36,1);
  }

  .hamburger.open span:nth-child(1) { transform: translateY(7.5px) rotate(45deg); }
  .hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
  .hamburger.open span:nth-child(3) { transform: translateY(-7.5px) rotate(-45deg); }

  /* ========= MOBILE NAV DRAWER (Full Viewport, Non-Clipping, Glassmorphic) ========= */
  .mobile-nav {
    display: none;
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background: radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.18), transparent 50%),
                radial-gradient(circle at 20% 80%, rgba(6, 95, 70, 0.25), transparent 60%),
                rgba(5, 150, 105, 0.95);
    backdrop-filter: blur(28px) saturate(180%);
    -webkit-backdrop-filter: blur(28px) saturate(180%);
    z-index: 10050;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    padding: 1.25rem 1.2rem 4rem;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .mobile-nav.open {
    display: flex;
    opacity: 1;
    pointer-events: all;
  }

  .mobile-nav-inner {
    width: 100%;
    max-width: 480px;
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    margin: 0 auto;
  }

  .mobile-nav-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 0.85rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.12);
    margin-bottom: 0.2rem;
  }

  .mobile-nav-brand {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .mobile-logo-img {
    height: 42px;
    width: auto;
    object-fit: contain;
    border-radius: 10px;
    background: rgba(255,255,255,0.95);
    padding: 4px;
    box-shadow: 0 4px 14px rgba(0,0,0,0.25);
  }

  .mobile-logo-title {
    font-family: 'Orbitron', monospace;
    font-size: 1.05rem;
    font-weight: 800;
    color: white;
    letter-spacing: 0.5px;
    line-height: 1.15;
  }

  .mobile-logo-title span {
    display: block;
    font-family: 'Syne', sans-serif;
    font-size: 0.60rem;
    color: var(--green-pale);
    letter-spacing: 1.8px;
    text-transform: uppercase;
  }

  .mobile-close-btn {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.22);
    color: #ffffff;
    font-size: 1.15rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.25s ease;
  }

  .mobile-close-btn:hover, .mobile-close-btn:active {
    background: rgba(239, 68, 68, 0.25);
    border-color: rgba(239, 68, 68, 0.6);
    transform: rotate(90deg) scale(1.05);
  }

  .mobile-nav-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 8px;
    width: 100%;
  }

  @media (min-width: 500px) {
    .mobile-nav-grid {
      grid-template-columns: 1fr 1fr;
    }
  }

  .mobile-nav-pill {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    width: 100%;
    padding: 0.68rem 1rem;
    background: linear-gradient(180deg, #ffffff 0%, #eff6ff 100%);
    border: 1px solid #bfdbfe;
    border-radius: 999px;
    box-shadow: inset 0 1px 0 #ffffff, 0 4px 12px rgba(15, 23, 42, 0.12);
    text-decoration: none;
    font-family: 'Syne', sans-serif;
    font-size: 0.84rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #1e3a8a;
    transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
  }

  .mobile-nav-pill:hover, .mobile-nav-pill:active, .mobile-nav-pill.is-spot-active {
    background: radial-gradient(130% 150% at 34% 0%, #60a5fa 0%, #2563eb 48%, #1d4ed8 100%);
    border-color: #60a5fa;
    color: #ffffff;
    text-shadow: 0 1px 1.5px rgba(15, 23, 42, 0.35);
    transform: translateY(-1px);
    box-shadow: 0 6px 14px -3px rgba(37, 99, 235, 0.5), inset 0 2px 2px rgba(255, 255, 255, 0.55);
  }

  .mobile-nav-pill .pill-icon-box {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    flex-shrink: 0;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  }

  .mobile-nav-pill .pill-icon-box svg {
    width: 16px;
    height: 16px;
  }

  .mobile-nav-cta {
    margin-top: 0.4rem;
    background: linear-gradient(135deg, var(--green-light), #34d399);
    color: white !important;
    padding: 0.85rem 1.5rem;
    border-radius: 50px;
    font-size: 0.92rem !important;
    font-weight: 800 !important;
    letter-spacing: 0.5px;
    width: 100%;
    text-align: center;
    justify-content: center;
    text-decoration: none;
    display: flex;
    align-items: center;
    box-shadow: 0 8px 24px rgba(16, 185, 129, 0.4);
    transition: all 0.3s ease;
  }

  .mobile-nav-cta:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 30px rgba(16, 185, 129, 0.55);
  }

  /* ========= RESPONSIVE SECTIONS (TABLET <= 1080px) ========= */
  @media (max-width: 1080px) {
    .hero { padding: 6rem 2rem 4rem; }
    .hero-video-wrap { width: 46%; }
    .hero-content { max-width: 52%; }
    .service-card-stack {
      padding: 2.5rem 2.2rem;
      grid-template-columns: 1fr 0.9fr;
      gap: 2rem;
    }
    .portfolio-grid { grid-template-columns: repeat(2, 1fr); }
    .tech-grid { grid-template-columns: repeat(4, 1fr); }
    .sectors-hubs-bar { grid-template-columns: repeat(2, 1fr); gap: 0.8rem; }
    .sector-matrix-card { flex: 0 0 320px; min-height: 390px; }
    .about { grid-template-columns: 1fr; gap: 3rem; }
    .about-visual { height: 360px; }
    section { padding: 5rem 2rem; }
    .footer-main { grid-template-columns: 1fr 1fr; gap: 2.5rem; }
  }

  
/* 1. Navbar Portal Capsule (Fixes Overlapping Completely) */
  .nav-portal-capsule {
    display: inline-flex;
    align-items: center;
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    border: 1.5px solid rgba(16, 185, 129, 0.35);
    border-radius: 999px;
    padding: 4px 6px;
    box-shadow: 0 4px 20px rgba(5, 150, 105, 0.08), inset 0 1px 1px rgba(255,255,255,0.8);
    align-self: center;
    flex-shrink: 0;
    z-index: 10;
    margin-left: 12px;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .nav-portal-capsule:hover {
    border-color: var(--green-light);
    box-shadow: 0 8px 25px rgba(16, 185, 129, 0.2);
    transform: translateY(-1px);
  }
  .capsule-btn {
    border: none;
    background: transparent;
    padding: 7px 16px;
    border-radius: 999px;
    font-family: 'Syne', sans-serif;
    font-size: 0.82rem;
    font-weight: 700;
    color: #059669;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    transition: all 0.25s ease;
    white-space: nowrap;
    text-decoration: none;
  }
  .capsule-btn-client:hover {
    background: rgba(16, 185, 129, 0.12);
    color: #047857;
  }
  .user-status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #10b981;
    box-shadow: 0 0 8px #10b981;
    display: inline-block;
  }
  .capsule-divider {
    width: 1px;
    height: 18px;
    background: rgba(16, 185, 129, 0.3);
    margin: 0 2px;
  }
  .capsule-btn-admin {
    background: linear-gradient(135deg, #065f46, #0f172a);
    color: #00ff9d;
    border: 1px solid rgba(0, 255, 157, 0.4);
    box-shadow: 0 2px 10px rgba(0, 255, 157, 0.2);
    padding: 7px 14px;
  }
  .capsule-btn-admin:hover {
    background: linear-gradient(135deg, #059669, #065f46);
    box-shadow: 0 4px 18px rgba(0, 255, 157, 0.35);
    color: #ffffff;
  }

  /* ===================================================================
     UNIFIED MULTI-TIER RESPONSIVE NAVBAR (320px to 4K Ultra-Wide)
     Zero Overlap, Pixel-Perfect Spacing & Adaptive Layout
     =================================================================== */

  /* Client portal button text clamping */
  .capsule-btn-client {
    min-width: 0;
  }
  #navUserBtnText {
    max-width: 110px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    display: inline-block;
    vertical-align: middle;
  }

  /* TIER 1: LAPTOP & DISPLAY SCALING (1241px - 1380px)
     Standard 1366x768 screens, 1080p with 125%/150% Windows scaling */
  @media (max-width: 1380px) {
    nav {
      padding: 0 1rem 0 0;
      min-height: 64px;
    }
    .nav-logo {
      padding: 0 0.9rem 0 1rem;
      gap: 10px;
    }
    .nav-logo-img {
      max-height: 52px;
      min-height: 44px;
    }
    .nav-logo-tagline {
      display: none !important; /* Hide tagline to free up ~85px horizontal space */
    }
    .nav-center-dock {
      margin: 0 0.5rem;
    }
    .nav-links {
      gap: 0.18rem;
      padding: 3px 6px;
    }
    .nav-glass-pill {
      padding: 0.22rem 0.44rem 0.22rem 0.26rem;
      font-size: 0.71rem;
      gap: 0.24rem;
    }
    .nav-glass-pill .pill-icon-box {
      width: 20px;
      height: 20px;
    }
    .nav-glass-pill .pill-icon-box svg {
      width: 11px;
      height: 11px;
    }
    .nav-portal-capsule {
      margin-left: 8px;
      padding: 3px 5px;
    }
    .capsule-btn {
      padding: 6px 11px;
      font-size: 0.76rem;
      gap: 5px;
    }
    #navUserBtnText {
      max-width: 90px;
    }
  }

  /* TIER 2: COMPACT LAPTOP & TABLET (769px - 1240px)
     Gracefully switch to clean hamburger dock + VIP Capsule (Zero Overlap) */
  @media (max-width: 1240px) {
    nav {
      padding: 0 1rem 0 0;
      min-height: 62px;
    }
    .nav-center-dock {
      display: none !important;
    }
    .hamburger {
      display: flex !important;
    }
    .nav-portal-capsule {
      display: inline-flex !important;
      margin-left: 6px;
    }
    .capsule-btn {
      padding: 6px 12px;
      font-size: 0.76rem;
    }
    #navUserBtnText {
      max-width: 95px;
    }
    .nav-logo-tagline {
      display: none !important;
    }
  }

  /* TIER 3: MOBILE PHABLET (481px - 768px)
     Streamlined top bar with logo, Client Portal pill, and Hamburger.
     Master Admin is housed prominently inside the mobile drawer. */
  @media (max-width: 768px) {
    nav {
      padding: 0 0.85rem 0 0;
      min-height: 60px;
    }
    .nav-logo {
      padding: 4px 0.75rem 4px 0.85rem;
      gap: 9px;
      border-right: none;
      background: transparent;
    }
    .nav-logo-img {
      height: 46px;
      max-height: 46px;
      min-height: 42px;
      max-width: 68px;
      padding: 0;
    }
    .nav-logo-text {
      font-size: 1.05rem;
    }
    .nav-logo-text span {
      display: none !important;
    }
    .nav-logo-tagline {
      display: none !important;
    }
    .nav-right-cluster {
      gap: 8px;
    }
    .nav-portal-capsule {
      margin-left: 0;
      padding: 3px 5px;
      background: rgba(255, 255, 255, 0.92);
    }
    .capsule-btn-admin,
    .capsule-divider {
      display: none !important;
    }
    .capsule-btn-client {
      padding: 5px 10px;
      font-size: 0.75rem;
      gap: 5px;
    }
    #navUserBtnText {
      max-width: 80px;
    }
    .hamburger {
      padding: 6px;
    }
  }

  /* TIER 4: COMPACT SMARTPHONES (320px - 480px, iPhone SE, Galaxy Fold, Android)
     Guarantees zero overlap, zero text overflow, flawless touch ergonomics */
  @media (max-width: 480px) {
    nav {
      padding: 0 0.55rem 0 0;
      min-height: 56px;
      height: 56px;
    }
    .nav-logo {
      padding: 4px 0.5rem 4px 0.65rem;
      gap: 8px;
    }
    .nav-logo-img {
      height: 42px;
      max-height: 42px;
      min-height: 40px;
      max-width: 58px;
      padding: 0;
    }
    .nav-logo-text {
      font-size: 0.96rem;
      letter-spacing: 0.4px;
    }
    .nav-right-cluster {
      gap: 5px;
    }
    .nav-portal-capsule {
      padding: 2px 4px;
      border-width: 1px;
    }
    .capsule-btn-client {
      padding: 4px 7px;
      font-size: 0.70rem;
      gap: 4px;
    }
    .capsule-btn-client svg {
      width: 12px;
      height: 12px;
    }
    .user-status-dot {
      width: 5px;
      height: 5px;
    }
    #navUserBtnText {
      max-width: 62px;
    }
    .hamburger {
      padding: 4px;
      gap: 4.5px;
    }
    .hamburger span {
      width: 21px;
      height: 2px;
    }
  }

  /* Mobile Portal Access Cards (Inside #mobileNav) */
  .mobile-portal-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin: 1rem 0;
    width: 100%;
  }
  .mobile-portal-card {
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid rgba(16, 185, 129, 0.3);
    border-radius: 14px;
    padding: 10px 14px;
    display: flex;
    align-items: center;
    gap: 12px;
    text-align: left;
    cursor: pointer;
    font-family: 'Syne', sans-serif;
  }
  .mobile-portal-card strong {
    display: block;
    font-size: 0.88rem;
    color: #059669;
  }
  .mobile-portal-card small {
    display: block;
    font-size: 0.72rem;
    color: #64748b;
  }
  .mobile-portal-admin {
    background: linear-gradient(135deg, #065f46, #0f172a);
    border-color: rgba(0, 255, 157, 0.4);
  }
  .mobile-portal-admin strong {
    color: #00ff9d;
  }
  .mobile-portal-admin small {
    color: #94a3b8;
  }

  /* 2. Fluid Liquid Background Mesh Blobs */
  .liquid-mesh-container {
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    overflow: hidden;
    pointer-events: none;
    z-index: 0;
  }
  .liquid-ambient-blob {
    position: absolute;
    filter: blur(65px);
    opacity: 0.55;
    mix-blend-mode: multiply;
    animation: liquidMorph 16s ease-in-out infinite alternate, liquidFloat 24s ease-in-out infinite alternate;
    pointer-events: none;
  }
  .liquid-blob-1 {
    top: 10%; left: 5%;
    width: 480px; height: 480px;
    background: radial-gradient(circle, #34d399 0%, #10b981 70%, transparent 100%);
    animation-delay: 0s;
  }
  .liquid-blob-2 {
    bottom: 15%; right: 5%;
    width: 520px; height: 520px;
    background: radial-gradient(circle, #00ff9d 0%, #059669 65%, transparent 100%);
    animation-delay: -5s;
  }
  .liquid-blob-3 {
    top: 45%; left: 40%;
    width: 420px; height: 420px;
    background: radial-gradient(circle, #6ee7b7 0%, #10b981 75%, transparent 100%);
    animation-delay: -10s;
  }

  @keyframes liquidMorph {
    0% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
    50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
    100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
  }
  @keyframes liquidFloat {
    0% { transform: translate(0px, 0px) rotate(0deg) scale(1); }
    50% { transform: translate(45px, -35px) rotate(180deg) scale(1.1); }
    100% { transform: translate(-30px, 40px) rotate(360deg) scale(0.95); }
  }

  /* 3. Liquid Glass Shimmer on Buttons & Interactive Elements */
  .btn-primary, .product-book-btn, .demo-btn-live {
    position: relative;
    overflow: hidden;
  }
  .btn-primary::after, .product-book-btn::after, .demo-btn-live::after {
    content: '';
    position: absolute;
    top: -50%; left: -60%;
    width: 40%; height: 200%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent);
    transform: rotate(25deg);
    transition: none;
    pointer-events: none;
  }
  .btn-primary:hover::after, .product-book-btn:hover::after, .demo-btn-live:hover::after {
    left: 140%;
    transition: left 0.75s ease-in-out;
  }

  /* 4. Luxury Liquid Glass Authentication Suite Modal (Awwwards / Vision Pro 3D) */
  /* 2. Standard Professional Auth Modal & Admin Console Workspace */
  .auth-modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.58);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    z-index: 100001;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.25rem;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.25s ease, visibility 0.25s ease;
  }
  .auth-modal-backdrop.active {
    opacity: 1;
    visibility: visible;
  }
  .auth-glass-box {
    width: 100%;
    max-width: 440px;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 20px;
    box-shadow: 0 24px 60px rgba(15, 23, 42, 0.18);
    padding: 2rem;
    position: relative;
    transform: translateY(10px) scale(0.97);
    transition: transform 0.25s ease, background 0.25s ease, border-color 0.25s ease;
    max-height: 92vh;
    overflow-y: auto;
  }
  .auth-modal-backdrop.active .auth-glass-box {
    transform: translateY(0) scale(1);
  }
  .auth-glass-box.admin-active {
    background: #0f172a;
    border-color: rgba(16, 185, 129, 0.35);
    box-shadow: 0 28px 70px rgba(0, 0, 0, 0.55);
  }
  .auth-close-x {
    position: absolute;
    top: 1.1rem;
    right: 1.1rem;
    width: 32px;
    height: 32px;
    border-radius: 8px;
    border: 1px solid #e2e8f0;
    background: #f8fafc;
    color: #475569;
    font-size: 1.2rem;
    line-height: 1;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
  }
  .auth-close-x:hover { background: #f1f5f9; color: #0f172a; }
  .auth-glass-box.admin-active .auth-close-x {
    background: rgba(255,255,255,0.08);
    border-color: rgba(255,255,255,0.16);
    color: #e2e8f0;
  }
  .auth-glass-box.admin-active .auth-close-x:hover { background: rgba(255,255,255,0.16); color: #fff; }
  .auth-brand-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 1rem;
  }
  .auth-brand-row img {
    height: 34px;
    width: auto;
    border-radius: 8px;
  }
  .auth-subtitle {
    font-size: 0.84rem;
    color: #64748b;
    margin-top: 4px;
  }
  .auth-glass-box.admin-active .auth-subtitle {
    color: #94a3b8;
  }
  .auth-seg-tabs {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px;
    background: #f1f5f9;
    padding: 4px;
    border-radius: 10px;
    margin-bottom: 1.25rem;
  }
  .auth-seg-btn {
    border: none;
    background: transparent;
    padding: 8px 12px;
    border-radius: 8px;
    font-family: 'Syne', sans-serif;
    font-size: 0.82rem;
    font-weight: 700;
    color: #475569;
    cursor: pointer;
    transition: all 0.2s;
  }
  .auth-seg-btn.active {
    background: #ffffff;
    color: #059669;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);
  }
  .auth-field-group { margin-bottom: 1rem; position: relative; }
  .auth-field-label {
    display: block;
    font-size: 0.78rem;
    font-weight: 700;
    color: #334155;
    margin-bottom: 6px;
  }
  .auth-glass-box.admin-active .auth-field-label { color: #cbd5e1; }
  .auth-input-wrapper { position: relative; display: flex; align-items: center; }
  .auth-input-icon {
    position: absolute;
    left: 12px;
    color: #94a3b8;
    pointer-events: none;
    display: flex;
    align-items: center;
  }
  .auth-text-input {
    width: 100%;
    padding: 10px 38px 10px 38px;
    border-radius: 10px;
    border: 1px solid #cbd5e1;
    background: #ffffff;
    font-family: 'Syne', sans-serif;
    font-size: 0.9rem;
    color: #0f172a;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .auth-text-input:focus {
    border-color: #059669;
    box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.14);
  }
  .auth-glass-box.admin-active .auth-text-input {
    background: #1e293b;
    border-color: #334155;
    color: #f8fafc;
  }
  .auth-glass-box.admin-active .auth-text-input:focus {
    border-color: #10b981;
    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.22);
  }
  .auth-pwd-toggle {
    position: absolute;
    right: 10px;
    background: none;
    border: none;
    color: #64748b;
    cursor: pointer;
    padding: 4px;
    display: flex;
    align-items: center;
  }
  .auth-glass-box.admin-active .auth-pwd-toggle { color: #94a3b8; }
  .auth-primary-btn {
    width: 100%;
    padding: 11px 16px;
    border-radius: 10px;
    border: none;
    background: linear-gradient(135deg, #059669, #047857);
    color: #ffffff;
    font-family: 'Syne', sans-serif;
    font-size: 0.9rem;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 4px 14px rgba(5, 150, 105, 0.28);
    transition: transform 0.15s, filter 0.15s;
  }
  .auth-primary-btn:hover { filter: brightness(1.06); transform: translateY(-1px); }

  /* Pause heavy background animations while Admin Console is open for instant 60fps */
  body.admin-open .liquid-ambient-blob,
  body.admin-open .hero-shape,
  body.admin-open .marquee-row {
    animation-play-state: paused !important;
  }
  #adminPanelModal.portal-modal-backdrop {
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    background: rgba(15, 23, 42, 0.78) !important;
  }

  /* Full Enterprise Admin Workspace */
  .admin-shell {
    width: 96vw;
    max-width: 1420px;
    height: 92vh;
    background: #f8fafc;
    border-radius: 18px;
    border: 1px solid #cbd5e1;
    box-shadow: 0 30px 90px rgba(15, 23, 42, 0.45);
    display: flex;
    overflow: hidden;
  }
  .admin-sidebar {
    width: 248px;
    background: #0f172a;
    color: #e2e8f0;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    border-right: 1px solid #1e293b;
  }
  .admin-sidebar-brand {
    padding: 1.25rem 1.25rem 1rem;
    border-bottom: 1px solid #1e293b;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .admin-sidebar-brand img {
    height: 32px;
    width: auto;
    border-radius: 8px;
    background: #ffffff;
    padding: 3px;
  }
  .admin-sidebar-nav {
    flex: 1;
    padding: 0.85rem 0.75rem;
    display: flex;
    flex-direction: column;
    gap: 4px;
    overflow-y: auto;
  }
  .admin-nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 10px 12px;
    border-radius: 10px;
    border: none;
    background: transparent;
    color: #94a3b8;
    font-family: 'Syne', sans-serif;
    font-size: 0.85rem;
    font-weight: 600;
    text-align: left;
    cursor: pointer;
    transition: all 0.18s ease;
  }
  .admin-nav-item:hover {
    background: rgba(255, 255, 255, 0.06);
    color: #f8fafc;
  }
  .admin-nav-item.active {
    background: rgba(16, 185, 129, 0.15);
    color: #34d399;
    font-weight: 700;
    box-shadow: inset 3px 0 0 #10b981;
  }
  .admin-sidebar-footer {
    padding: 0.85rem 0.75rem;
    border-top: 1px solid #1e293b;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .admin-main {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-width: 0;
    background: #f8fafc;
  }
  .admin-topbar {
    height: 62px;
    background: #ffffff;
    border-bottom: 1px solid #e2e8f0;
    padding: 0 1.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
  }
  .admin-content {
    flex: 1;
    overflow-y: auto;
    padding: 1.5rem;
  }
  @media (max-width: 900px) {
    .admin-shell { flex-direction: column; width: 100vw; height: 100vh; border-radius: 0; }
    .admin-sidebar { width: 100%; border-right: none; border-bottom: 1px solid #1e293b; }
    .admin-sidebar-nav { flex-direction: row; overflow-x: auto; padding: 0.5rem 0.75rem; }
    .admin-nav-item { width: auto; white-space: nowrap; padding: 8px 12px; }
    .admin-sidebar-footer { display: none; }
  }

  /* Horizontal Single-Row Scrollable Filter Pill Bars (All Screen Sizes) */
  .sectors-filter-tabs,
  .portfolio-filters,
  .catalog-tabs {
    display: flex !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    gap: 0.6rem !important;
    padding: 4px 0.75rem 10px !important;
    justify-content: safe center !important;
    max-width: 100% !important;
  }
  .sectors-filter-tabs::-webkit-scrollbar,
  .portfolio-filters::-webkit-scrollbar,
  .catalog-tabs::-webkit-scrollbar {
    display: none;
  }
  .sectors-filter-tabs > *,
  .portfolio-filters > *,
  .catalog-tabs > * {
    flex-shrink: 0 !important;
    white-space: nowrap !important;
  }

  /* 5. Liquid Water Ripple Effect */
  .liquid-water-ripple {
    position: absolute;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(16, 185, 129, 0.45) 0%, rgba(0, 255, 157, 0.15) 60%, transparent 100%);
    transform: scale(0);
    animation: liquidWaterRippleAnim 0.75s ease-out forwards;
    pointer-events: none;
    z-index: 99;
  }
  @keyframes liquidWaterRippleAnim {
    0% { transform: scale(0); opacity: 1; }
    100% { transform: scale(4); opacity: 0; }
  }



    .navbar { background: rgba(255, 255, 255, 0.92); backdrop-filter: blur(16px); }
    .nav-logo-img { height: 54px; width: auto; object-fit: contain; }
    .hero { padding-top: 2rem; }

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
<div class="mobile-nav" id="mobileNav">
  <div class="mobile-nav-inner">
    <div class="mobile-nav-topbar">
      <div class="mobile-nav-brand">
        <img src="./imageLogo/logo.png" alt="Saampark Technology Logo" class="mobile-logo-img">
        <div class="mobile-logo-title">
          Saampark
          <span>Technology &amp; Research</span>
        </div>
      </div>
      <button class="mobile-close-btn" onclick="closeMobileNav()" aria-label="Close Navigation Menu">✕</button>
    </div>

    <!-- VIP PORTAL ACCESS CARDS -->
    <div class="mobile-portal-group">
      <div class="mobile-portal-card" id="mobileNavUserCard" onclick="window.location.href='/#products';">
        <span style="font-size:1.4rem;"><svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>
        <div>
          <strong id="mobileNavUserTitle">Client Portal</strong>
          <small id="mobileNavUserSub">Track active bookings, milestones &amp; GST invoices</small>
        </div>
      </div>
    </div>

    <div class="mobile-nav-grid">
      <a href="/#products" class="mobile-nav-pill" onclick="closeMobileNav()">
        <span class="pill-icon-box pill-icon-products"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg></span>
        <span>Products &amp; Pricing</span>
      </a>
      <a href="/#demo-projects" class="mobile-nav-pill" onclick="closeMobileNav()">
        <span class="pill-icon-box pill-icon-demos"><svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/></svg></span>
        <span>Demo Projects</span>
      </a>
      <a href="/#services" class="mobile-nav-pill" onclick="closeMobileNav()">
        <span class="pill-icon-box pill-icon-services"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg></span>
        <span>Services</span>
      </a>
      <a href="/#sectors" class="mobile-nav-pill" onclick="closeMobileNav()">
        <span class="pill-icon-box pill-icon-sectors"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg></span>
        <span>Sectors</span>
      </a>
      <a href="portfolio.php" class="mobile-nav-pill" onclick="closeMobileNav()">
        <span class="pill-icon-box pill-icon-portfolio"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="7" width="20" height="14" rx="3" ry="3"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg></span>
        <span>Portfolio</span>
      </a>
      <a href="/#about" class="mobile-nav-pill" onclick="closeMobileNav()">
        <span class="pill-icon-box pill-icon-about"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>
        <span>About Us</span>
      </a>
      <a href="/#tech" class="mobile-nav-pill" onclick="closeMobileNav()">
        <span class="pill-icon-box pill-icon-tech"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></span>
        <span>Technologies</span>
      </a>
      <a href="/#testimonials" class="mobile-nav-pill" onclick="closeMobileNav()">
        <span class="pill-icon-box pill-icon-reviews"><svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span>
        <span>Reviews</span>
      </a>
      <a href="/#contact" class="mobile-nav-pill" onclick="closeMobileNav()">
        <span class="pill-icon-box pill-icon-contact"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span>
        <span>Contact</span>
      </a>
    </div>

    <a href="https://saampark.com" class="mobile-nav-cta" onclick="closeMobileNav()" target="_blank" rel="noopener noreferrer">
      <span>VISIT OFFICIAL STORE ↗</span>
    </a>
  </div>
</div>

<!-- NAVBAR -->
<nav id="navbar">
  <a href="/#hero" class="nav-logo">
    <img src="./imageLogo/logo.png" alt="Saampark Technology & Research Logo" class="nav-logo-img">
    <div class="nav-logo-text">
      Saampark
      <span>Technology & Research</span>
      <span class="nav-logo-tagline">Aspire For Optimum Excellence</span>
    </div>
  </a>

  <!-- LIQUID GLASS FLOATING DOCK (Standard Flex Flow, Zero Overlap Guaranteed) -->
  <div class="nav-center-dock">
    <ul class="nav-links" id="navSpotlightList" role="tablist" aria-label="Primary Navigation">
      <div class="nav-spot-rimlight" id="navSpotRimlight" aria-hidden="true"></div>
      <div class="nav-spot-floor" id="navSpotFloor" aria-hidden="true"></div>
      <div class="nav-spot-hover" id="navSpotHover" aria-hidden="true"></div>
      <div class="nav-spot-active" id="navSpotActive" aria-hidden="true"><div class="nav-spot-caustic"></div></div>
      <li>
        <a href="/#products" class="nav-glass-pill" id="navBtnProducts">
          <span class="pill-icon-box pill-icon-products"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg></span>
          <span>Products</span>
        </a>
      </li>
      <li>
        <a href="/#demo-projects" class="nav-glass-pill nav-pill-highlight" id="navBtnDemos">
          <span class="pill-icon-box pill-icon-demos"><svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/></svg></span>
          <span>Demos</span>
          <span class="nav-pill-pulse"></span>
        </a>
      </li>
      <li>
        <a href="/#services" class="nav-glass-pill" id="navBtnServices">
          <span class="pill-icon-box pill-icon-services"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg></span>
          <span>Services</span>
        </a>
      </li>
      <li>
        <a href="/#sectors" class="nav-glass-pill" id="navBtnSectors">
          <span class="pill-icon-box pill-icon-sectors"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg></span>
          <span>Sectors</span>
        </a>
      </li>
      <li>
        <a href="portfolio.php" class="nav-glass-pill" id="navBtnPortfolio">
          <span class="pill-icon-box pill-icon-portfolio"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="7" width="20" height="14" rx="3" ry="3"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg></span>
          <span>Portfolio</span>
        </a>
      </li>
      <li>
        <a href="/#about" class="nav-glass-pill" id="navBtnAbout">
          <span class="pill-icon-box pill-icon-about"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>
          <span>About</span>
        </a>
      </li>
      <li>
        <a href="/#contact" class="nav-glass-pill" id="navBtnContact">
          <span class="pill-icon-box pill-icon-contact"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span>
          <span>Contact</span>
        </a>
      </li>
      <li>
        <a href="https://saampark.com" class="nav-glass-pill" id="navBtnStore" target="_blank" rel="noopener noreferrer">
          <span class="pill-icon-box pill-icon-store"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg></span>
          <span>Store ↗</span>
        </a>
      </li>
    </ul>
  </div>

  <!-- RIGHT ACTION CLUSTER (Capsule + Hamburger) -->
  <div class="nav-right-cluster">
    <div class="nav-portal-capsule" id="navPortalCapsule">
      <button class="capsule-btn capsule-btn-client" id="navUserBtn" onclick="window.location.href='/#products';" title="Login to Client Portal (Track Bookings & GST Invoices)">
        <span class="user-status-dot" id="navUserStatusDot"></span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span id="navUserBtnText">Login</span>
      </button>
    </div>

    <button class="hamburger" id="hamburger" onclick="toggleMobileNav()" aria-label="Toggle Navigation Menu">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>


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

function toggleMobileNav() {
    const nav = document.getElementById('mobileNav');
    const btn = document.getElementById('hamburger');
    nav.classList.toggle('open');
    btn.classList.toggle('open');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
  }

  function closeMobileNav() {
    const nav = document.getElementById('mobileNav');
    const btn = document.getElementById('hamburger');
    nav.classList.remove('open');
    btn.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.getElementById('mobileNav').addEventListener('click', function(e) {
    if (e.target === this) closeMobileNav();
  });

  // ====================================================
  // STACKING CARDS SCROLL DYNAMICS (Deck of cards effect)
  // ====================================================
  function updateStackingCards() {
    const cards = document.querySelectorAll('.service-card-stack');
    if (!cards.length) return;

    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const stickyTop = parseInt(window.getComputedStyle(card).top) || 90;

      const nextCard = cards[index + 1];
      if (nextCard) {
        const nextRect = nextCard.getBoundingClientRect();
        // Calculate overlap as next card scrolls over current card
        const distance = Math.max(0, nextRect.top - stickyTop);
        const cardHeight = card.offsetHeight || 400;
        const progress = Math.min(1, Math.max(0, 1 - distance / (cardHeight * 0.9)));

        // Subtle scale down and lighting as newer card slides on top
        const scale = 1 - (progress * 0.04);
        const brightness = 1 - (progress * 0.05);
        card.style.transform = `scale(${scale})`;
        card.style.filter = `brightness(${brightness})`;
      } else {
        card.style.transform = 'scale(1)';
        card.style.filter = 'none';
      }
    });
  }

  window.addEventListener('scroll', updateStackingCards, { passive: true });
  window.addEventListener('resize', updateStackingCards);

  // ====================================================
  // 3D COVERFLOW DECK ENGINE (FEATURED PROJECTS)
  // ====================================================
  let projectDeckIndex = 0;
  let activeCategory = 'all';

  function getVisibleCards() {
    const allCards = Array.from(document.querySelectorAll('#projectsDeck .project-deck-card'));
    return allCards.filter(card => {
      const cat = card.getAttribute('data-category') || '';
      return activeCategory === 'all' || cat.includes(activeCategory);
    });
  }

  function renderProjectDeckDots(visibleCards) {
    const dotsContainer = document.getElementById('projectDeckDots');
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    visibleCards.forEach((_, idx) => {
      const dot = document.createElement('div');
      dot.className = `deck-dot ${idx === projectDeckIndex ? 'active' : ''}`;
      dot.setAttribute('aria-label', `Go to project ${idx + 1}`);
      dot.onclick = () => {
        projectDeckIndex = idx;
        update3DProjectDeck();
      };
      dotsContainer.appendChild(dot);
    });
  }

  function update3DProjectDeck() {
    const allCards = Array.from(document.querySelectorAll('#projectsDeck .project-deck-card'));
    const visibleCards = getVisibleCards();

    if (visibleCards.length === 0) return;
    if (projectDeckIndex >= visibleCards.length) projectDeckIndex = visibleCards.length - 1;
    if (projectDeckIndex < 0) projectDeckIndex = 0;

    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    const stepX = isMobile ? 125 : (isTablet ? 210 : 310);
    const stepZ = isMobile ? -75 : -140;
    const rotateAngle = isMobile ? 16 : 24;

    // Hide cards that don't match the active filter
    allCards.forEach(card => {
      const cat = card.getAttribute('data-category') || '';
      if (activeCategory !== 'all' && !cat.includes(activeCategory)) {
        card.classList.add('filter-hidden');
        card.style.opacity = '0';
        card.style.pointerEvents = 'none';
      } else {
        card.classList.remove('filter-hidden');
      }
    });

    // Position each visible card in circular 3D perspective space (1 center, 2 left, 2 right)
    const n = visibleCards.length;
    visibleCards.forEach((card, idx) => {
      let offset = idx - projectDeckIndex;
      if (n > 2) {
        if (offset > n / 2) offset -= n;
        if (offset < -n / 2) offset += n;
      }
      const absOffset = Math.abs(offset);

      if (offset === 0) {
        // Active Center Card
        card.classList.add('is-active');
        card.style.transform = `translateX(0px) translateZ(0px) rotateY(0deg) scale(1)`;
        card.style.opacity = '1';
        card.style.filter = 'none';
        card.style.zIndex = '12';
        card.style.pointerEvents = 'auto';
        card.style.visibility = 'visible';
      } else {
        card.classList.remove('is-active');
        const sign = offset > 0 ? 1 : -1;
        const tx = offset * stepX;
        const tz = absOffset * stepZ;
        const ry = -sign * rotateAngle;
        const scale = Math.max(0.72, 1 - absOffset * 0.12);
        const opacity = Math.max(0, 0.92 - absOffset * 0.32);
        const brightness = Math.max(0.7, 1 - absOffset * 0.12);

        card.style.transform = `translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${scale})`;
        card.style.opacity = opacity > 0 ? opacity : '0';
        card.style.filter = `brightness(${brightness})`;
        card.style.zIndex = `${10 - absOffset}`;
        card.style.pointerEvents = absOffset <= 2 ? 'auto' : 'none';
        card.style.visibility = absOffset <= 2 ? 'visible' : 'hidden';
      }
    });

    renderProjectDeckDots(visibleCards);
  }

  function navigateProjectDeck(direction) {
    const visibleCards = getVisibleCards();
    if (!visibleCards.length) return;
    projectDeckIndex = (projectDeckIndex + direction + visibleCards.length) % visibleCards.length;
    update3DProjectDeck();
  }

  function onCardClick(cardGlobalIndex, projId) {
    const allCards = Array.from(document.querySelectorAll('#projectsDeck .project-deck-card'));
    const targetCard = allCards[cardGlobalIndex];
    if (!targetCard) return;

    const visibleCards = getVisibleCards();
    const visibleIdx = visibleCards.indexOf(targetCard);
    if (visibleIdx !== -1 && visibleIdx !== projectDeckIndex) {
      projectDeckIndex = visibleIdx;
      update3DProjectDeck();
    } else if (visibleIdx === projectDeckIndex) {
      window.location.href = `project.php?type=project&id=${projId !== undefined ? projId : cardGlobalIndex}`;
    }
  }

  function filterProjects(category, btnElement) {
    activeCategory = category;
    projectDeckIndex = 0;

    // Update active glass pill filter styling
    const filterButtons = document.querySelectorAll('.portfolio-filters .filter-glass-pill');
    filterButtons.forEach(b => b.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');

    update3DProjectDeck();
  }

  // Touch Swipe Support for Coverflow Stage
  let touchStartX = 0;
  let touchEndX = 0;
  const stageEl = document.getElementById('projectsStage');

  if (stageEl) {
    stageEl.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    stageEl.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchEndX - touchStartX;
      if (Math.abs(diff) > 45) {
        if (diff < 0) {
          navigateProjectDeck(1); // Swipe left -> Next
        } else {
          navigateProjectDeck(-1); // Swipe right -> Prev
        }
      }
    }, { passive: true });
  }

  // Keyboard Arrow Navigation for Coverflow
  window.addEventListener('keydown', (e) => {
    const rect = stageEl ? stageEl.getBoundingClientRect() : null;
    const isVisible = rect && rect.top < window.innerHeight && rect.bottom > 0;
    if (isVisible) {
      if (e.key === 'ArrowLeft') navigateProjectDeck(-1);
      if (e.key === 'ArrowRight') navigateProjectDeck(1);
    }
  });

  window.addEventListener('resize', update3DProjectDeck);
  document.addEventListener('DOMContentLoaded', update3DProjectDeck);
  setTimeout(update3DProjectDeck, 100);

  // ====================================================
  // PRESELECT SERVICE IN CONTACT FORM
  // ====================================================
  function selectServiceOption(serviceName) {
    const selectEl = document.getElementById('contactService');
    if (selectEl) {
      for (let i = 0; i < selectEl.options.length; i++) {
        if (selectEl.options[i].value === serviceName || selectEl.options[i].text.includes(serviceName)) {
          selectEl.selectedIndex = i;
          break;
        }
      }
    }
  }

  // ====================================================
  // CONTACT FORM HANDLER (WhatsApp & Feedback)
  // ====================================================
  function handleContactSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const phone = document.getElementById('contactPhone').value.trim();
    const email = document.getElementById('contactEmail').value.trim() || 'Not Provided';
    const service = document.getElementById('contactService').value;
    const message = document.getElementById('contactMessage').value.trim();

    const banner = document.getElementById('formSuccessBanner');
    banner.style.display = 'block';

    // Construct formatted WhatsApp message
    const waText = encodeURIComponent(
      `*New Project Inquiry - Saampark Technology*\n\n` +
      `<svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> *Name:* ${name}\n` +
      `<svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> *Phone:* ${phone}\n` +
      `<svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg> *Email:* ${email}\n` +
      `<svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg> *Service Needed:* ${service}\n` +
      `<svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg> *Project Brief:* ${message}`
    );

    const waUrl = `https://wa.me/919091518567?text=${waText}`;

    // Open WhatsApp after brief visual confirmation
    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 800);
  }

  // ====================================================
  // SCROLL REVEAL OBSERVER
  // ====================================================
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach(el => observer.observe(el));

  // Navbar elevation effect
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // ====================================================
  // STATS COUNTER ANIMATION
  // ====================================================
  function animateCounter(el, target, suffix) {
    let current = 0;
    const duration = 1500;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + suffix;
    }, stepTime);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.stat-num').forEach(el => {
          const target = parseInt(el.getAttribute('data-target')) || 100;
          const originalText = el.textContent;
          let suffix = '+';
          if (originalText.includes('%')) suffix = '%';
          animateCounter(el, target, suffix);
        });
        statsObserver.disconnect();
      }
    });
  }, { threshold: 0.4 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);

  // ====================================================
  // 3-LINE HERO TYPEWRITER: "CRAFTING DIGITAL FUTURES"
  // Types Line 1 -> Line 2 -> Line 3 -> Holds -> Erases Line 3 -> Line 2 -> Line 1 -> Loops
  // ====================================================
  (function initHeroTypewriter() {
    const lines = ["CRAFTING", "DIGITAL", "FUTURES"];
    const el1 = document.getElementById('typeLine1');
    const el2 = document.getElementById('typeLine2');
    const el3 = document.getElementById('typeLine3');
    const c1 = document.getElementById('cursor1');
    const c2 = document.getElementById('cursor2');
    const c3 = document.getElementById('cursor3');

    if (!el1 || !el2 || !el3) return;

    const lineElements = [el1, el2, el3];
    const cursorElements = [c1, c2, c3];

    let currentLineIdx = 1;
    let currentCharIdx = 0;
    let isDeleting = false;

    const typeSpeed = 110;    // speed per character while typing
    const deleteSpeed = 60;   // speed per character while erasing/hiding
    const holdEnd = 2400;     // time to display complete "CRAFTING DIGITAL FUTURES"
    const holdStart = 500;    // time to pause before starting typing again

    function updateActiveCursor(activeIdx) {
      cursorElements.forEach((c, idx) => {
        if (c) {
          if (idx === activeIdx) {
            c.classList.add('active');
          } else {
            c.classList.remove('active');
          }
        }
      });
    }

    // Start with empty text for smooth initial typing
    el1.textContent = 'CRAFTING';
    el2.textContent = '';
    el3.textContent = '';

    function step() {
      const targetText = lines[currentLineIdx];
      const targetEl = lineElements[currentLineIdx];

      if (!isDeleting) {
        // --- FORWARD TYPING ---
        updateActiveCursor(currentLineIdx);
        currentCharIdx++;
        targetEl.textContent = targetText.substring(0, currentCharIdx);

        if (currentCharIdx === targetText.length) {
          // Finished typing this line
          if (currentLineIdx < lines.length - 1) {
            // Move to next line
            currentLineIdx++;
            currentCharIdx = 0;
            setTimeout(step, 140);
          } else {
            // All 3 lines ("CRAFTING DIGITAL FUTURES") fully typed!
            // Hold and pause, then start deleting
            isDeleting = true;
            setTimeout(step, holdEnd);
          }
        } else {
          setTimeout(step, typeSpeed);
        }
      } else {
        // --- BACKWARD ERASING / HIDING ---
        updateActiveCursor(currentLineIdx);
        currentCharIdx--;
        targetEl.textContent = targetText.substring(0, currentCharIdx);

        if (currentCharIdx === 0) {
          // Finished erasing this line
          if (currentLineIdx > 1) {
            // Move to previous line
            currentLineIdx--;
            currentCharIdx = lines[currentLineIdx].length;
            setTimeout(step, 90);
          } else {
            // All lines erased! Pause briefly, then restart typing
            isDeleting = false;
            currentLineIdx = 1;
            currentCharIdx = 0;
            updateActiveCursor(1);
            setTimeout(step, holdStart);
          }
        } else {
          setTimeout(step, deleteSpeed);
        }
      }
    }

    // Start typewriter
    updateActiveCursor(0);
    setTimeout(step, 500);
  })();

  // ====================================================
  // SECTORS & INDUSTRY VERTICALS (HIGH-PERFORMANCE 60FPS 3D CONTROLLER)
  // ====================================================
  let currentSectorCategory = 'all';
  let currentSectorSearchQuery = '';
  let isSectorAutoScrolling = true;
  let isSectorHovered = false;
  let autoScrollAccumulator = 0;
  let lastFrameTime = performance.now();
  let metricsUpdateTimeout = null;

  // Touch & Mouse Drag Physics
  let isDraggingTrack = false;
  let dragStartX = 0;
  let dragStartScrollLeft = 0;
  let dragVelocity = 0;
  let lastDragX = 0;
  let lastDragTime = 0;
  let momentumRAF = null;

  function updateAutoScrollBadge() {
    const modeBadge = document.getElementById('sectorModeBadge');
    const modeDot = document.getElementById('sectorModeDot');
    const modeText = document.getElementById('sectorModeText');
    if (!modeBadge || !modeDot || !modeText) return;

    if (isSectorAutoScrolling) {
      modeDot.className = 'mode-dot live';
      modeText.textContent = 'Auto-Scroll';
      modeBadge.style.borderColor = 'rgba(16, 185, 129, 0.4)';
    } else {
      modeDot.className = 'mode-dot';
      modeText.textContent = 'Manual Mode';
      modeBadge.style.borderColor = 'rgba(148, 163, 184, 0.4)';
    }
  }

  function stopSectorAutoScroll() {
    if (isSectorAutoScrolling) {
      isSectorAutoScrolling = false;
      updateAutoScrollBadge();
    }
  }

  function startSectorAutoScroll() {
    if (!isSectorAutoScrolling) {
      isSectorAutoScrolling = true;
      lastFrameTime = performance.now();
      updateAutoScrollBadge();
    }
  }

  function toggleSectorAutoScroll() {
    if (isSectorAutoScrolling) {
      stopSectorAutoScroll();
    } else {
      startSectorAutoScroll();
    }
  }

  // 60FPS Smooth RAF Auto-Scroll Engine
  function stepSectorAutoScroll(now) {
    const dt = Math.min((now - lastFrameTime) / 1000, 0.1); // Clamp delta time
    lastFrameTime = now;

    if (isSectorAutoScrolling && !isSectorHovered && !isDraggingTrack && currentSectorCategory === 'all' && !currentSectorSearchQuery) {
      const track = document.getElementById('sectorsTrack');
      if (track) {
        const speed = 45; // 45 pixels per second for elegant browsing speed
        autoScrollAccumulator += speed * dt;

        if (autoScrollAccumulator >= 1) {
          const movePx = Math.floor(autoScrollAccumulator);
          autoScrollAccumulator -= movePx;
          track.scrollLeft += movePx;

          const maxScroll = track.scrollWidth - track.clientWidth;
          if (track.scrollLeft >= maxScroll - 2) {
            track.scrollLeft = 0;
          }
          throttledUpdateMetrics();
        }
      }
    }
    requestAnimationFrame(stepSectorAutoScroll);
  }

  function getVisibleSectorCards() {
    return Array.from(document.querySelectorAll('.sector-matrix-card')).filter(c => c.style.display !== 'none');
  }

  function throttledUpdateMetrics() {
    if (metricsUpdateTimeout) return;
    metricsUpdateTimeout = requestAnimationFrame(() => {
      updateSectorDeckMetrics();
      metricsUpdateTimeout = null;
    });
  }

  function updateSectorDeckMetrics() {
    const track = document.getElementById('sectorsTrack');
    const counterBadge = document.getElementById('sectorsCounterBadge');
    const progressFill = document.getElementById('sectorsProgressFill');
    if (!track) return;

    const visibleCards = getVisibleSectorCards();
    const totalVisible = visibleCards.length;

    if (totalVisible === 0) {
      if (counterBadge) counterBadge.textContent = '00 / 00';
      if (progressFill) progressFill.style.width = '0%';
      return;
    }

    const cardWidth = 370;
    const activeIndex = Math.min(totalVisible, Math.max(1, Math.round(track.scrollLeft / cardWidth) + 1));
    const padIndex = String(activeIndex).padStart(2, '0');
    const padTotal = String(totalVisible).padStart(2, '0');

    if (counterBadge) counterBadge.textContent = `${padIndex} / ${padTotal}`;

    const maxScroll = track.scrollWidth - track.clientWidth;
    if (progressFill) {
      const pct = maxScroll > 0 ? Math.min(100, Math.max(8, (track.scrollLeft / maxScroll) * 100)) : 100;
      progressFill.style.width = pct + '%';
    }
  }

  function scrollSectorDeck(direction) {
    stopSectorAutoScroll();
    const track = document.getElementById('sectorsTrack');
    if (!track) return;
    const scrollAmount = 370 * direction;
    track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    setTimeout(throttledUpdateMetrics, 350);
  }

  function applySectorFilters() {
    const cards = document.querySelectorAll('.sector-matrix-card');
    const query = currentSectorSearchQuery.toLowerCase().trim();

    cards.forEach(card => {
      const categoryData = card.getAttribute('data-sectors') || '';
      const text = card.textContent.toLowerCase();
      
      const matchesCategory = currentSectorCategory === 'all' || categoryData.includes(currentSectorCategory);
      const matchesQuery = !query || text.includes(query);

      if (matchesCategory && matchesQuery) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });

    const track = document.getElementById('sectorsTrack');
    if (track) track.scrollTo({ left: 0, behavior: 'smooth' });
    setTimeout(throttledUpdateMetrics, 200);
  }

  function filterSectors(category, btn) {
    currentSectorCategory = category;
    
    // Clicking any specific category stops auto-scroll and switches to manual mode
    if (category !== 'all') {
      stopSectorAutoScroll();
    } else {
      startSectorAutoScroll();
    }

    // Update Filter Tab Pills
    document.querySelectorAll('.sector-tab-pill').forEach(p => p.classList.remove('active'));
    if (btn) {
      btn.classList.add('active');
    } else {
      const matchingTab = document.getElementById(`tab-${category}`);
      if (matchingTab) matchingTab.classList.add('active');
    }

    // Update Hub Pills
    document.querySelectorAll('.sector-hub-pill').forEach(h => h.classList.remove('active'));
    const matchingHub = document.getElementById(`hub-${category}`);
    if (matchingHub) matchingHub.classList.add('active');

    applySectorFilters();
  }

  function handleSectorSearch(query) {
    currentSectorSearchQuery = query;
    if (query) {
      stopSectorAutoScroll();
    }
    applySectorFilters();
  }

  let selectedSectorName = '';

  function openSectorModal(title, desc, points, tags, icon, badge) {
    selectedSectorName = title;
    stopSectorAutoScroll();
    const modal = document.getElementById('sectorModal');
    if (!modal) return;

    document.getElementById('modalSectorIcon').textContent = icon || '<svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
    document.getElementById('modalSectorBadge').textContent = badge || 'Industry Architecture';
    document.getElementById('modalSectorTitle').textContent = title;
    document.getElementById('modalSectorDesc').textContent = desc;

    const list = document.getElementById('modalSectorList');
    list.innerHTML = '';
    if (points && points.length) {
      points.forEach(pt => {
        const li = document.createElement('li');
        li.style.fontSize = '0.86rem';
        li.style.color = '#334155';
        li.style.display = 'flex';
        li.style.alignItems = 'flex-start';
        li.style.gap = '8px';
        li.innerHTML = '<svg width="15" height="15" fill="#10B981" viewBox="0 0 20 20" style="flex-shrink:0; margin-top:2px;"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg> <span>' + pt + '</span>';
        list.appendChild(li);
      });
    }

    const tagsWrap = document.getElementById('modalSectorTags');
    tagsWrap.innerHTML = '';
    if (tags && tags.length) {
      tags.forEach(t => {
        const span = document.createElement('span');
        span.className = 'sector-tech-tag';
        span.style.fontSize = '0.75rem';
        span.style.padding = '0.25rem 0.65rem';
        span.textContent = t;
        tagsWrap.appendChild(span);
      });
    }

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeSectorModal() {
    const modal = document.getElementById('sectorModal');
    if (modal) modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function handleModalBackdropClick(e) {
    if (e.target.id === 'sectorModal') {
      closeSectorModal();
    }
  }

  function requestSectorQuote() {
    closeSectorModal();
    const serviceSelect = document.getElementById('serviceSelect');
    if (serviceSelect && selectedSectorName) {
      for (let i = 0; i < serviceSelect.options.length; i++) {
        if (serviceSelect.options[i].text.toLowerCase().includes('custom') || serviceSelect.options[i].text.toLowerCase().includes('enterprise')) {
          serviceSelect.selectedIndex = i;
          break;
        }
      }
    }
    const msgInput = document.getElementById('msgInput');
    if (msgInput && selectedSectorName) {
      msgInput.value = `Hello Saampark team, I would like to discuss engineering and architecture for our "${selectedSectorName}" project.`;
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Butter-Smooth Drag & Momentum Inertia Controller
  (function initSectorDeckListeners() {
    const track = document.getElementById('sectorsTrack');
    if (!track) return;

    // Track scroll listener
    track.addEventListener('scroll', () => {
      throttledUpdateMetrics();
    }, { passive: true });

    // Smooth Mouse Wheel (without locking or jitter)
    track.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) > 0 || Math.abs(e.deltaX) > 0) {
        e.preventDefault();
        stopSectorAutoScroll();
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        track.scrollLeft += delta * 1.1;
        throttledUpdateMetrics();
      }
    }, { passive: false });

    // Mouse & Touch Pointer Drag with Momentum
    track.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return; // only left click
      isDraggingTrack = true;
      dragStartX = e.clientX;
      dragStartScrollLeft = track.scrollLeft;
      lastDragX = e.clientX;
      lastDragTime = performance.now();
      dragVelocity = 0;
      track.classList.add('grabbing');
      if (momentumRAF) cancelAnimationFrame(momentumRAF);
      stopSectorAutoScroll();
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDraggingTrack) return;
      const dx = e.clientX - dragStartX;
      track.scrollLeft = dragStartScrollLeft - dx;
      
      const now = performance.now();
      const dt = now - lastDragTime;
      if (dt > 10) {
        dragVelocity = (e.clientX - lastDragX) / dt;
        lastDragX = e.clientX;
        lastDragTime = now;
      }
    }, { passive: true });

    const endDrag = () => {
      if (!isDraggingTrack) return;
      isDraggingTrack = false;
      track.classList.remove('grabbing');

      // Apply smooth momentum glide
      if (Math.abs(dragVelocity) > 0.15) {
        let currentVelocity = dragVelocity * 15;
        const glide = () => {
          if (Math.abs(currentVelocity) < 0.5 || isDraggingTrack) return;
          track.scrollLeft -= currentVelocity;
          currentVelocity *= 0.92; // friction
          throttledUpdateMetrics();
          momentumRAF = requestAnimationFrame(glide);
        };
        momentumRAF = requestAnimationFrame(glide);
      }
    };

    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    // Card Hover Pause for auto-scroll
    const cards = document.querySelectorAll('.sector-matrix-card');
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => { isSectorHovered = true; });
      card.addEventListener('mouseleave', () => { isSectorHovered = false; });
    });

    throttledUpdateMetrics();
    updateAutoScrollBadge();
    lastFrameTime = performance.now();
    requestAnimationFrame(stepSectorAutoScroll);
  })();
</script>

<!-- Chatbot Window -->

<!-- ====================================================
     SWIGGY-STYLE BOOKING & ADD-ONS DRAWER
     ==================================================== -->
<div class="swiggy-drawer-backdrop" id="swiggyBackdrop" onclick="closeSwiggyDrawer()"></div>
<div class="swiggy-drawer" id="swiggyDrawer">
  <div class="swiggy-drawer-header">
    <div>
      <div style="font-family:'Space Mono',monospace; font-size:0.7rem; color:#00ff9d; letter-spacing:1px;">STR INSTANT BOOKING</div>
      <h3>Customize Your Service</h3>
    </div>
    <button class="swiggy-drawer-close" onclick="closeSwiggyDrawer()">&times;</button>
  </div>

  <div class="swiggy-drawer-body">
    <!-- Selected Service Card -->
    <div class="swiggy-service-summary" id="drawerServiceSummary">
      <!-- Populated via JS -->
    </div>

    <!-- Duration / Retainer Selector -->
    <div style="margin-bottom: 1.5rem;">
      <label style="font-size:0.82rem; font-weight:700; color:#334155; display:block; margin-bottom:6px;">Plan Commitment / Duration:</label>
      <select id="drawerPlanDuration" style="width:100%; padding:10px 12px; border-radius:10px; border:1.5px solid #cbd5e1; font-family:'Syne',sans-serif; font-size:0.85rem;" onchange="calculateSwiggyBill()">
        <option value="1" data-discount="0">1 Month / Standard One-Time</option>
        <option value="3" data-discount="5">3 Months Plan (5% OFF)</option>
        <option value="6" data-discount="10">6 Months Plan (10% OFF)</option>
        <option value="12" data-discount="20">12 Months Plan (20% OFF + TOTO/Model FREE!)</option>
      </select>
    </div>

    <!-- Swiggy-Style Frequently Added Addons -->
    <div class="swiggy-addons-container">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <span style="font-family:'Syne',sans-serif; font-size:0.95rem; font-weight:800; color:var(--green-dark);">
          <svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> Frequently Added Add-ons
        </span>
        <span style="font-size:0.75rem; color:#64748b; font-family:'Space Mono',monospace;">Swiggy Model</span>
      </div>
      <div id="drawerAddonsList">
        <!-- Rendered via JS -->
      </div>
    </div>

    <!-- Requirements & Notes -->
    <div style="margin-bottom: 1.5rem;">
      <label style="font-size:0.82rem; font-weight:700; color:#334155; display:block; margin-bottom:6px;">Project Notes &amp; Specific Requests:</label>
      <textarea id="drawerCustomerNotes" placeholder="Describe any custom integrations, domain names, target audience or deadlines..." style="width:100%; height:75px; padding:10px; border-radius:10px; border:1.5px solid #cbd5e1; font-family:'Syne',sans-serif; font-size:0.82rem; resize:vertical;"></textarea>
    </div>

    <!-- Auth Requirement Check Bar -->
    <div class="swiggy-auth-notice" id="drawerAuthNotice">
      <!-- Checked & Rendered via JS -->
    </div>

    <!-- Swiggy Bill Summary -->
    <div class="swiggy-bill-box">
      <div style="font-family:'Space Mono',monospace; font-size:0.75rem; font-weight:700; color:#065f46; margin-bottom:8px; text-transform:uppercase;">
        <svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/></svg> Bill Summary
      </div>
      <div class="bill-row">
        <span>Base Service Price:</span>
        <strong id="billBasePrice">₹0</strong>
      </div>
      <div class="bill-row">
        <span>Selected Add-ons (<span id="billAddonsCount">0</span>):</span>
        <strong id="billAddonsTotal">+₹0</strong>
      </div>
      <div class="bill-row" id="billDiscountRow" style="display:none; color:#15803d;">
        <span>Multi-Month Plan Discount:</span>
        <strong id="billDiscountAmount">-₹0</strong>
      </div>
      <div class="bill-row">
        <span>GST (18%):</span>
        <strong id="billTaxAmount">₹0</strong>
      </div>
      <div class="bill-row total">
        <span>To Pay:</span>
        <span id="billGrandTotal" style="color:var(--green-dark);">₹0</span>
      </div>
    </div>
  </div>

  <div class="swiggy-drawer-footer">
    <button class="product-book-btn" id="drawerConfirmBtn" onclick="confirmSwiggyBooking()" style="margin:0; padding:12px; font-size:0.9rem;">
      PROCEED TO CONFIRM BOOKING &rarr;
    </button>
  </div>
</div>


<!-- ====================================================
     STANDARD PROFESSIONAL AUTHENTICATION MODAL
     ==================================================== -->
<div class="auth-modal-backdrop" id="authModal" onclick="handleAuthBackdropClick(event)">
  <div class="auth-glass-box">
    <button class="auth-close-x" onclick="closeAuthModal()" title="Close" aria-label="Close">&times;</button>

    <div class="auth-brand-row">
      <img src="./imageLogo/logo.png" alt="Saampark Logo">
      <div>
        <h3 style="font-family:'Syne',sans-serif; font-size:1.25rem; font-weight:800; color:var(--green-dark); margin:0;" id="authModalTitle">
          Sign in to Saampark
        </h3>
        <div class="auth-subtitle" id="authModalSubtitle">Access your bookings, GST invoices &amp; project milestones</div>
      </div>
    </div>

    <!-- CLIENT AUTH VIEW -->
    <div id="authViewClient">
      <div class="auth-seg-tabs">
        <button type="button" class="auth-seg-btn active" id="authSubTabLogin" onclick="setClientAuthMode('login')">Sign In</button>
        <button type="button" class="auth-seg-btn" id="authSubTabRegister" onclick="setClientAuthMode('register')">Create Account</button>
      </div>

      <!-- Client Login Form -->
      <form id="authClientLoginForm" onsubmit="handleAuthSuiteClientLogin(event)">
        <div class="auth-field-group">
          <label class="auth-field-label" for="authClientEmail">Email Address</label>
          <div class="auth-input-wrapper">
            <span class="auth-input-icon"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></span>
            <input type="email" id="authClientEmail" required class="auth-text-input" placeholder="you@company.com" autocomplete="email">
          </div>
        </div>

        <div class="auth-field-group">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <label class="auth-field-label" for="authClientPassword" style="margin:0;">Password</label>
            <button type="button" onclick="setClientAuthMode('forgot')" style="background:none; border:none; color:#059669; font-size:0.76rem; font-weight:700; cursor:pointer; padding:0;">Forgot Password?</button>
          </div>
          <div class="auth-input-wrapper">
            <span class="auth-input-icon"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
            <input type="password" id="authClientPassword" required class="auth-text-input" placeholder="••••••••" autocomplete="current-password">
            <button type="button" class="auth-pwd-toggle" onclick="togglePasswordVisibility('authClientPassword')" title="Show / Hide Password">
              <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>

        <button type="submit" class="auth-primary-btn">Sign In</button>
      </form>

      <!-- Client Register Form -->
      <form id="authClientRegisterForm" onsubmit="handleAuthSuiteClientRegister(event)" style="display:none;">
        <div class="auth-field-group" style="margin-bottom:10px;">
          <label class="auth-field-label" for="authRegName">Full Name</label>
          <div class="auth-input-wrapper">
            <span class="auth-input-icon"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>
            <input type="text" id="authRegName" required placeholder="Alex Kumar" class="auth-text-input" autocomplete="name">
          </div>
        </div>
        <div class="auth-field-group" style="margin-bottom:10px;">
          <label class="auth-field-label" for="authRegEmail">Business Email</label>
          <div class="auth-input-wrapper">
            <span class="auth-input-icon"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></span>
            <input type="email" id="authRegEmail" required placeholder="alex@company.com" class="auth-text-input" autocomplete="email">
          </div>
        </div>
        <div class="auth-field-group" style="margin-bottom:10px;">
          <label class="auth-field-label" for="authRegPhone">Phone / WhatsApp</label>
          <div class="auth-input-wrapper">
            <span class="auth-input-icon"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span>
            <input type="tel" id="authRegPhone" required placeholder="+91 9046232424" class="auth-text-input" autocomplete="tel">
          </div>
        </div>
        <div class="auth-field-group" style="margin-bottom:14px;">
          <label class="auth-field-label" for="authRegPassword">Password</label>
          <div class="auth-input-wrapper">
            <span class="auth-input-icon"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
            <input type="password" id="authRegPassword" required placeholder="••••••••" class="auth-text-input" autocomplete="new-password">
          </div>
        </div>
        <button type="submit" id="authRegSubmitBtn" class="auth-primary-btn">Send Verification Code &rarr;</button>
      </form>

      <!-- 1st-Time Email Verification OTP Form -->
      <form id="authClientVerifyForm" onsubmit="handleAuthSuiteVerifyOtp(event)" style="display:none;">
        <div style="background:#ecfdf5; border:1px solid #6ee7b7; border-radius:10px; padding:12px; margin-bottom:14px; font-size:0.82rem; color:#065f46;">
          Enter the 6-digit verification code sent from <strong>saampark.official@gmail.com</strong> to <strong id="verifyTargetEmail"></strong>.
        </div>
        <div class="auth-field-group">
          <label class="auth-field-label" for="authVerifyOtp">Verification Code (OTP)</label>
          <input type="text" id="authVerifyOtp" required maxlength="6" placeholder="123456" class="auth-text-input" style="padding-left:14px; letter-spacing:4px; font-family:'Orbitron',monospace; font-weight:700;">
        </div>
        <button type="submit" class="auth-primary-btn">Verify &amp; Activate Account</button>
        <button type="button" onclick="setClientAuthMode('register')" style="margin-top:10px; width:100%; background:none; border:none; color:#64748b; font-size:0.8rem; font-weight:600; cursor:pointer;">&larr; Change Email</button>
      </form>

      <!-- Client Forgot Password Form -->
      <form id="authClientForgotForm" onsubmit="handleAuthSuiteForgotSubmit(event)" style="display:none;">
        <div class="auth-field-group">
          <label class="auth-field-label" for="authForgotEmail">Registered Email Address</label>
          <div class="auth-input-wrapper">
            <span class="auth-input-icon"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></span>
            <input type="email" id="authForgotEmail" required placeholder="you@company.com" class="auth-text-input" autocomplete="email">
          </div>
        </div>
        <div id="forgotOtpStep" style="display:none;">
          <div class="auth-field-group">
            <label class="auth-field-label" for="authForgotOtp">6-Digit Reset OTP</label>
            <input type="text" id="authForgotOtp" maxlength="6" placeholder="123456" class="auth-text-input" style="padding-left:14px; letter-spacing:4px; font-family:'Orbitron',monospace; font-weight:700;">
          </div>
          <div class="auth-field-group">
            <label class="auth-field-label" for="authForgotNewPass">New Password</label>
            <div class="auth-input-wrapper">
              <span class="auth-input-icon"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
              <input type="password" id="authForgotNewPass" placeholder="••••••••" class="auth-text-input" autocomplete="new-password">
            </div>
          </div>
        </div>
        <button type="submit" id="authForgotSubmitBtn" class="auth-primary-btn">Send Reset OTP &rarr;</button>
        <button type="button" onclick="setClientAuthMode('login')" style="margin-top:10px; width:100%; background:none; border:none; color:#64748b; font-size:0.8rem; font-weight:600; cursor:pointer;">&larr; Back to Sign In</button>
      </form>
    </div>

    <!-- ADMIN AUTH VIEW (CLEAN EXECUTIVE LOGIN) -->
    <div id="authViewAdmin" style="display:none;">
      <form id="authAdminLoginForm" onsubmit="handleAuthSuiteAdminLogin(event)">
        <div class="auth-field-group">
          <label class="auth-field-label" for="authAdminEmail">Administrator Email</label>
          <div class="auth-input-wrapper">
            <span class="auth-input-icon"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span>
            <input type="email" id="authAdminEmail" required class="auth-text-input" placeholder="saampark.official@gmail.com" autocomplete="email">
          </div>
        </div>

        <div class="auth-field-group">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <label class="auth-field-label" for="authAdminPassword" style="margin:0;">Password</label>
            <button type="button" onclick="toggleAdminForgotMode(true)" style="background:none; border:none; color:#34d399; font-size:0.76rem; font-weight:700; cursor:pointer; padding:0;">Forgot Password?</button>
          </div>
          <div class="auth-input-wrapper">
            <span class="auth-input-icon"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
            <input type="password" id="authAdminPassword" required class="auth-text-input" placeholder="••••••••" autocomplete="current-password">
            <button type="button" class="auth-pwd-toggle" onclick="togglePasswordVisibility('authAdminPassword')" title="Show / Hide Password">
              <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>

        <button type="submit" class="auth-primary-btn">Sign In to Admin Console</button>
      </form>

      <!-- Admin Forgot Password Form -->
      <form id="authAdminForgotForm" onsubmit="handleAuthSuiteAdminForgotSubmit(event)" style="display:none;">
        <div class="auth-field-group">
          <label class="auth-field-label" for="authAdminForgotEmail">Administrator Email</label>
          <div class="auth-input-wrapper">
            <span class="auth-input-icon"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></span>
            <input type="email" id="authAdminForgotEmail" required placeholder="saampark.official@gmail.com" class="auth-text-input">
          </div>
        </div>
        <div id="adminForgotOtpStep" style="display:none;">
          <div class="auth-field-group">
            <label class="auth-field-label" for="authAdminForgotOtp">6-Digit Reset OTP</label>
            <input type="text" id="authAdminForgotOtp" maxlength="6" placeholder="123456" class="auth-text-input" style="padding-left:14px; letter-spacing:4px; font-family:'Orbitron',monospace; font-weight:700;">
          </div>
          <div class="auth-field-group">
            <label class="auth-field-label" for="authAdminForgotNewPass">New Password</label>
            <div class="auth-input-wrapper">
              <span class="auth-input-icon"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
              <input type="password" id="authAdminForgotNewPass" placeholder="••••••••" class="auth-text-input">
            </div>
          </div>
        </div>
        <button type="submit" id="authAdminForgotBtn" class="auth-primary-btn">Send Reset OTP &rarr;</button>
        <button type="button" onclick="toggleAdminForgotMode(false)" style="margin-top:10px; width:100%; background:none; border:none; color:#94a3b8; font-size:0.8rem; font-weight:600; cursor:pointer;">&larr; Back to Admin Sign In</button>
      </form>
    </div>
  </div>
</div>

<!-- ====================================================
     CLIENT PORTAL MODAL
     ==================================================== -->
<div class="portal-modal-backdrop" id="clientPortalModal">
  <div class="portal-modal-box">
    <div class="portal-header">
      <div style="display:flex; align-items:center; gap:12px;">
        <span style="font-size:1.8rem;"><svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>
        <div>
          <h3 style="font-family:'Syne',sans-serif; font-size:1.35rem; font-weight:800; margin:0;">Client Portal</h3>
          <span style="font-size:0.75rem; color:#a7f3d0;" id="clientPortalUserSub">Manage your active bookings, milestones &amp; invoices</span>
        </div>
      </div>
      <button class="swiggy-drawer-close" onclick="closeClientPortal()">&times;</button>
    </div>

    <div class="portal-nav-tabs">
      <button class="portal-tab-pill active" onclick="switchClientTab('bookings', this)"><svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg> My Active Bookings</button>
      <button class="portal-tab-pill" onclick="switchClientTab('invoices', this)"><svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/></svg> GST Invoices</button>
      <button class="portal-tab-pill" onclick="switchClientTab('chat', this)"><svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> Support &amp; Docs</button>
      <button class="portal-tab-pill" onclick="switchClientTab('profile', this)"><svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg> Account Profile</button>
      <button class="portal-tab-pill" id="clientAuthToggleTab" onclick="switchClientTab('auth', this)" style="display:none; color:#dc2626;"><svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Sign In / Register</button>
    </div>

    <div class="portal-content-body" id="clientPortalBody">
      <!-- Populated via JS -->
    </div>
  </div>
</div>

<!-- ====================================================
     STANDARD PROFESSIONAL ADMIN CONSOLE WORKSPACE
     ==================================================== -->
<div class="portal-modal-backdrop" id="adminPanelModal" style="padding:0;">
  <div class="admin-shell">
    <!-- Left Navigation Sidebar -->
    <aside class="admin-sidebar">
      <div class="admin-sidebar-brand">
        <img src="./imageLogo/logo.png" alt="Saampark Logo">
        <div>
          <div style="font-family:'Syne',sans-serif; font-weight:800; font-size:0.98rem; color:#ffffff; line-height:1.1;">Saampark</div>
          <div style="font-size:0.68rem; color:#34d399; font-weight:600; letter-spacing:0.6px; text-transform:uppercase;">Admin Console</div>
        </div>
      </div>

      <div class="admin-sidebar-nav" role="navigation" aria-label="Admin Navigation">
        <button class="admin-nav-item active" onclick="switchAdminTab('overview', this)">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>
          <span>Overview</span>
        </button>
        <button class="admin-nav-item" onclick="switchAdminTab('orders', this)">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          <span>Bookings &amp; Orders</span>
        </button>
        <button class="admin-nav-item" onclick="switchAdminTab('services', this)">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
          <span>Services &amp; Pricing</span>
        </button>
        <button class="admin-nav-item" onclick="switchAdminTab('projects', this)">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
          <span>Featured Projects</span>
        </button>
        <button class="admin-nav-item" onclick="switchAdminTab('demos', this)">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M2 9h20"/></svg>
          <span>Demo Projects</span>
        </button>
        <button class="admin-nav-item" onclick="switchAdminTab('users', this)">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          <span>Client Accounts</span>
        </button>
        <button class="admin-nav-item" onclick="switchAdminTab('chat', this)">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          <span>Live Support Chat</span>
        </button>
      </div>

      <div class="admin-sidebar-footer">
        <button class="admin-nav-item" onclick="closeAdminPanel()">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
          <span>View Live Website</span>
        </button>
        <button class="admin-nav-item" style="color:#f87171;" onclick="adminLogout()">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>

    <!-- Main Workspace -->
    <div class="admin-main">
      <header class="admin-topbar">
        <div>
          <h3 id="adminTopTitle" style="font-family:'Syne',sans-serif; font-size:1.15rem; font-weight:800; color:#0f172a; margin:0;">Overview</h3>
          <div style="font-size:0.74rem; color:#64748b;">Saampark Technology &amp; Research</div>
        </div>
        <div style="display:flex; align-items:center; gap:12px;">
          <span style="font-size:0.78rem; font-weight:600; color:#065f46; background:#ecfdf5; border:1px solid #a7f3d0; padding:5px 12px; border-radius:999px;">saampark.official@gmail.com</span>
          <button onclick="closeAdminPanel()" style="border:1px solid #cbd5e1; background:#ffffff; color:#334155; padding:6px 12px; border-radius:8px; font-size:0.78rem; font-weight:700; cursor:pointer;">Close</button>
        </div>
      </header>

      <div class="admin-content" id="adminPanelBody">
        <!-- Populated via JS -->
      </div>
    </div>
  </div>
</div>

<!-- ====================================================
     OFFICIAL GST INVOICE MODAL
     ==================================================== -->
<div class="portal-modal-backdrop" id="invoiceModal">
  <div class="portal-modal-box" style="max-width: 780px;">
    <div class="portal-header" style="background:#047857;">
      <h3 style="font-family:'Syne',sans-serif; font-size:1.2rem; font-weight:800; margin:0;">Official Tax Invoice &amp; Receipt</h3>
      <div style="display:flex; gap:8px;">
        <button onclick="window.print()" class="btn-primary" style="padding:5px 12px; font-size:0.75rem; border-radius:6px;"><svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg> Print</button>
        <button class="swiggy-drawer-close" onclick="closeInvoiceModal()">&times;</button>
      </div>
    </div>
    <div class="portal-content-body" id="invoiceModalBody">
      <!-- Generated via JS -->
    </div>
  </div>
</div>

<!-- ====================================================
     SERVICE ADD / EDIT MODAL (ADMIN)
     ==================================================== -->
<div class="portal-modal-backdrop" id="serviceEditModal">
  <div class="portal-modal-box" style="max-width: 650px;">
    <div class="portal-header" style="background:#059669;">
      <h3 id="serviceEditModalTitle" style="font-family:'Syne',sans-serif; font-size:1.15rem; font-weight:800; margin:0;">Edit Service Variant</h3>
      <button class="swiggy-drawer-close" onclick="closeServiceEditModal()">&times;</button>
    </div>
    <div class="portal-content-body">
      <form id="serviceEditForm" onsubmit="handleSaveServiceSubmit(event)" style="display:flex; flex-direction:column; gap:12px;">
        <input type="hidden" id="editServiceId" value="0">
        <div>
          <label style="font-size:0.8rem; font-weight:700; color:#334155;">Category:</label>
          <select id="editServiceCategory" required style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Syne',sans-serif;">
            <option value="web_development">Website Development</option>
            <option value="mobile_app">iOS &amp; Android Apps</option>
            <option value="cloud_hosting">Cloud &amp; Hosting Maintenance</option>
            <option value="digital_marketing">Digital Marketing (Flyer Package)</option>
          </select>
        </div>
        <div>
          <label style="font-size:0.8rem; font-weight:700; color:#334155;">Service Title:</label>
          <input type="text" id="editServiceTitle" required placeholder="e.g. Next.js Enterprise Web Portal" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Syne',sans-serif;">
        </div>
        <div style="display:flex; gap:12px;">
          <div style="flex:1;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Price (INR):</label>
            <input type="number" id="editServicePrice" required min="1" placeholder="14999" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Orbitron',monospace;">
          </div>
          <div style="flex:1;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Billing SLA / Duration:</label>
            <input type="text" id="editServiceSLA" required placeholder="e.g. 15-20 Days or Monthly" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Syne',sans-serif;">
          </div>
        </div>
        <div style="display:flex; gap:12px;">
          <div style="flex:1;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Badge / Ribbon:</label>
            <input type="text" id="editServiceBadge" placeholder="e.g. Most Popular, Cyber 3D" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Syne',sans-serif;">
          </div>
          <div style="flex:1;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Tech Stack:</label>
            <input type="text" id="editServiceTech" placeholder="e.g. React 19, Three.js, Node.js" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Space Mono',monospace;">
          </div>
        </div>
        <div>
          <label style="font-size:0.8rem; font-weight:700; color:#334155;">Short Description:</label>
          <textarea id="editServiceDesc" required placeholder="Brief description of the deliverables..." style="width:100%; height:60px; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Syne',sans-serif;"></textarea>
        </div>
        <div>
          <label style="font-size:0.8rem; font-weight:700; color:#334155;">Key Features (One per line):</label>
          <textarea id="editServiceFeatures" placeholder="100/100 Core Web Vitals&#10;Swiggy-style Addons Included&#10;Free SSL &amp; Cloud Setup" style="width:100%; height:70px; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Syne',sans-serif;"></textarea>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:8px;">
          <button type="button" onclick="closeServiceEditModal()" style="padding:8px 16px; border-radius:8px; border:1px solid #cbd5e1; background:#fff; cursor:pointer;">Cancel</button>
          <button type="submit" class="product-book-btn" style="margin:0; width:auto; padding:8px 22px;">Save to MySQL</button>
        </div>
      </form>
    </div>
  </div>
</div>

<!-- ====================================================
     ADD / EDIT DEMO PROJECT MODAL (ADMIN)
     ==================================================== -->
<div class="portal-modal-backdrop" id="demoEditModal">
  <div class="portal-modal-box" style="max-width: 660px;">
    <div class="portal-header" style="background: #065f46;">
      <h3 style="font-family:'Syne',sans-serif; font-size:1.2rem; font-weight:800; margin:0; color:#00ff9d;" id="demoEditModalTitle">Add New Demo Project</h3>
      <button class="swiggy-drawer-close" onclick="closeDemoEditModal()">&times;</button>
    </div>
    <div class="portal-content-body">
      <form id="demoEditForm" onsubmit="handleSaveDemoSubmit(event)" style="display:flex; flex-direction:column; gap:12px;">
        <input type="hidden" id="editDemoId" value="0">
        <div style="display:flex; gap:12px;">
          <div style="flex:1.4;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Demo Title:</label>
            <input type="text" id="editDemoTitle" required placeholder="e.g. Jewellery Shop Retail ERP" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Syne',sans-serif;">
          </div>
          <div style="flex:1;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Category:</label>
            <input type="text" id="editDemoCategory" list="demoCategoryList" required placeholder="e.g. Retail & ERP" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Syne',sans-serif;">
            <datalist id="demoCategoryList">
              <option value="Retail & ERP">
              <option value="Mobile & Delivery App">
              <option value="FinTech & Cloud SaaS">
              <option value="E-Commerce">
              <option value="Healthcare">
              <option value="AI & Automation">
            </datalist>
          </div>
        </div>
        <div>
          <label style="font-size:0.8rem; font-weight:700; color:#334155;">Cover Image (Choose from Device Storage or paste URL):</label>
          <div style="display:flex; gap:8px; align-items:center;">
            <input type="text" id="editDemoImage" oninput="refreshDemoImagePreview()" placeholder="./imageLogo/project_ecommerce_3d.png or choose from storage..." style="flex:1; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Space Mono',monospace; font-size:0.78rem;">
            <label style="background:#059669; color:#fff; padding:8px 12px; border-radius:8px; font-size:0.75rem; font-weight:700; cursor:pointer; white-space:nowrap;">
              Choose from Storage
              <input type="file" id="editDemoImageFile" accept="image/*" style="display:none;" onchange="uploadDemoImageFile(event)">
            </label>
          </div>
        </div>
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Gallery Images (Select multiple from Device Storage or paste URLs):</label>
            <label style="background:#0284c7; color:#fff; padding:5px 11px; border-radius:6px; font-size:0.72rem; font-weight:700; cursor:pointer; white-space:nowrap;">
              + Add Multiple from Storage
              <input type="file" id="editDemoImagesFile" accept="image/*" multiple style="display:none;" onchange="uploadMultipleDemoImages(event)">
            </label>
          </div>
          <textarea id="editDemoImages" oninput="refreshDemoImagePreview()" placeholder="./imageLogo/service_web_dev.png&#10;./imageLogo/project_analytics_3d.png" style="width:100%; height:56px; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Space Mono',monospace; font-size:0.74rem;"></textarea>
          <div id="demoModalImagePreview" style="display:flex; gap:8px; flex-wrap:wrap; margin-top:6px;"></div>
        </div>
        <div>
          <label style="font-size:0.8rem; font-weight:700; color:#334155;">Live Demo Link (URL):</label>
          <input type="url" id="editDemoUrl" required placeholder="https://demo-software-web-app-i-os.vercel.app/" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Space Mono',monospace; font-size:0.8rem;">
        </div>
        <div style="display:flex; gap:12px;">
          <div style="flex:1;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Demo Login ID:</label>
            <input type="text" id="editDemoEmail" required placeholder="admin@gmail.com" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Space Mono',monospace;">
          </div>
          <div style="flex:1;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Demo Password:</label>
            <input type="text" id="editDemoPassword" required placeholder="123456" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Space Mono',monospace;">
          </div>
        </div>
        <div style="display:flex; gap:12px;">
          <div style="flex:1;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Badge:</label>
            <input type="text" id="editDemoBadge" placeholder="e.g. Live Prototype" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1;">
          </div>
          <div style="flex:1;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Tech Stack:</label>
            <input type="text" id="editDemoTech" placeholder="React, Node.js, MySQL" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Space Mono',monospace;">
          </div>
        </div>
        <div style="display:flex; gap:12px;">
          <div style="flex:1;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Modules Count:</label>
            <input type="number" id="editDemoModulesCount" min="1" placeholder="14" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Space Mono',monospace;">
          </div>
          <div style="flex:1;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Login Panels Count:</label>
            <input type="number" id="editDemoPanelsCount" min="1" placeholder="4" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Space Mono',monospace;">
          </div>
        </div>
        <div>
          <label style="font-size:0.8rem; font-weight:700; color:#334155;">Short Description:</label>
          <textarea id="editDemoDesc" required placeholder="Key capabilities of this live demo..." style="width:100%; height:54px; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Syne',sans-serif;"></textarea>
        </div>
        <div>
          <label style="font-size:0.8rem; font-weight:700; color:#334155;">Detailed Explanation (Architecture &amp; Panel Breakdown):</label>
          <textarea id="editDemoDetailedExplain" placeholder="Explain all login panels (Admin, Staff, Customer...), workflow, and architecture..." style="width:100%; height:64px; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Syne',sans-serif;"></textarea>
        </div>
        <div>
          <label style="font-size:0.8rem; font-weight:700; color:#334155;">Included Modules List (one per line or comma separated):</label>
          <textarea id="editDemoModulesList" placeholder="Live Gold Rate POS&#10;Barcode &amp; RFID Tagging&#10;GST E-Invoicing&#10;Admin &amp; Staff Panels" style="width:100%; height:64px; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Space Mono',monospace; font-size:0.75rem;"></textarea>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:6px;">
          <button type="button" onclick="closeDemoEditModal()" style="padding:8px 16px; border-radius:8px; border:1px solid #cbd5e1; background:#fff; cursor:pointer;">Cancel</button>
          <button type="submit" class="product-book-btn" style="margin:0; width:auto; padding:8px 22px;">Save Demo Project</button>
        </div>
      </form>
    </div>
  </div>
</div>

<!-- ====================================================
     ADD / EDIT FEATURED PROJECT MODAL (ADMIN)
     ==================================================== -->
<div class="portal-modal-backdrop" id="projectEditModal">
  <div class="portal-modal-box" style="max-width: 660px;">
    <div class="portal-header" style="background: #0f172a;">
      <h3 style="font-family:'Syne',sans-serif; font-size:1.15rem; font-weight:800; margin:0; color:#ffffff;" id="projectEditModalTitle">Add Featured Project</h3>
      <button class="swiggy-drawer-close" onclick="closeProjectEditModal()">&times;</button>
    </div>
    <div class="portal-content-body">
      <form id="projectEditForm" onsubmit="handleSaveProjectSubmit(event)" style="display:flex; flex-direction:column; gap:12px;">
        <input type="hidden" id="editProjectId" value="0">
        <div style="display:flex; gap:12px;">
          <div style="flex:1.4;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Project Title:</label>
            <input type="text" id="editProjectTitle" required placeholder="e.g. Saampark Analytics" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Syne',sans-serif;">
          </div>
          <div style="flex:1;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Filter Category Tags:</label>
            <input type="text" id="editProjectCategory" required placeholder="3d web (space separated: 3d, web, mobile, branding, ai, demo)" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Space Mono',monospace; font-size:0.78rem;">
          </div>
        </div>
        <div style="display:flex; gap:12px;">
          <div style="flex:1;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Category Display Label:</label>
            <input type="text" id="editProjectCatLabel" placeholder="e.g. 3D Design & WebGL" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Syne',sans-serif;">
          </div>
          <div style="flex:1;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Tech Stack (comma separated):</label>
            <input type="text" id="editProjectTech" placeholder="Three.js, WebGL, React 19" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Space Mono',monospace; font-size:0.78rem;">
          </div>
        </div>
        <div>
          <label style="font-size:0.8rem; font-weight:700; color:#334155;">Cover Image (Choose from Storage or paste URL):</label>
          <div style="display:flex; gap:8px; align-items:center;">
            <input type="text" id="editProjectImage" oninput="refreshProjectImagePreview()" placeholder="./imageLogo/project_analytics_3d.png" style="flex:1; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Space Mono',monospace; font-size:0.78rem;">
            <label style="background:#059669; color:#fff; padding:8px 12px; border-radius:8px; font-size:0.75rem; font-weight:700; cursor:pointer; white-space:nowrap;">
              Choose from Storage
              <input type="file" id="editProjectImageFile" accept="image/*" style="display:none;" onchange="uploadProjectImageFile(event)">
            </label>
          </div>
        </div>
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Gallery Images (Select multiple from Storage or one URL per line):</label>
            <label style="background:#0284c7; color:#fff; padding:5px 11px; border-radius:6px; font-size:0.72rem; font-weight:700; cursor:pointer; white-space:nowrap;">
              + Add Multiple from Storage
              <input type="file" id="editProjectImagesFile" accept="image/*" multiple style="display:none;" onchange="uploadMultipleProjectImages(event)">
            </label>
          </div>
          <textarea id="editProjectImages" oninput="refreshProjectImagePreview()" placeholder="./imageLogo/project_analytics_3d.png&#10;./imageLogo/service_3d_uiux.png" style="width:100%; height:56px; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Space Mono',monospace; font-size:0.74rem;"></textarea>
          <div id="projectModalImagePreview" style="display:flex; gap:8px; flex-wrap:wrap; margin-top:6px;"></div>
        </div>
        <div style="display:flex; gap:12px;">
          <div style="flex:1;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Button Label:</label>
            <input type="text" id="editProjectCtaLabel" placeholder="Explore 3D Platform" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1;">
          </div>
          <div style="flex:1;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Optional Live Demo URL:</label>
            <input type="url" id="editProjectDemoUrl" placeholder="https://..." style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Space Mono',monospace; font-size:0.78rem;">
          </div>
        </div>
        <div style="display:flex; gap:12px;">
          <div style="flex:1;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Modules Count:</label>
            <input type="number" id="editProjectModulesCount" min="1" placeholder="12" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Space Mono',monospace;">
          </div>
          <div style="flex:1;">
            <label style="font-size:0.8rem; font-weight:700; color:#334155;">Login Panels Count:</label>
            <input type="number" id="editProjectPanelsCount" min="1" placeholder="4" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Space Mono',monospace;">
          </div>
        </div>
        <div>
          <label style="font-size:0.8rem; font-weight:700; color:#334155;">Short Description:</label>
          <textarea id="editProjectDesc" required placeholder="Brief project overview..." style="width:100%; height:54px; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Syne',sans-serif;"></textarea>
        </div>
        <div>
          <label style="font-size:0.8rem; font-weight:700; color:#334155;">Detailed Explanation (Architecture &amp; Panel Breakdown):</label>
          <textarea id="editProjectDetailedExplain" placeholder="Detailed explanation of modules, login panels, and enterprise architecture..." style="width:100%; height:64px; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Syne',sans-serif;"></textarea>
        </div>
        <div>
          <label style="font-size:0.8rem; font-weight:700; color:#334155;">Included Modules List (one per line or comma separated):</label>
          <textarea id="editProjectModulesList" placeholder="Role-Based Admin Panel&#10;Analytics Engine&#10;Automated GST Billing" style="width:100%; height:64px; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'Space Mono',monospace; font-size:0.75rem;"></textarea>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:6px;">
          <button type="button" onclick="closeProjectEditModal()" style="padding:8px 16px; border-radius:8px; border:1px solid #cbd5e1; background:#fff; cursor:pointer;">Cancel</button>
          <button type="submit" class="auth-primary-btn" style="width:auto; padding:9px 22px;">Save Featured Project</button>
        </div>
      </form>
    </div>
  </div>
</div>

<div class="chatbot-window" id="chatbotWindow">
  <div class="chatbot-header">
    <div class="chatbot-title">
      <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="margin-right: 6px;"><path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z"></path><path d="M9 13v.01"></path><path d="M15 13v.01"></path><path d="M9 17h6"></path></svg>
      Prism AI Assistant
    </div>
    <button class="chatbot-close" id="chatbotClose">&times;</button>
  </div>
  <div class="chatbot-messages" id="chatbotMessages">
    <div class="chat-message bot">
      Hi! I'm Prism AI. How can I help you transform your digital presence today?
    </div>
  </div>
  <div class="chatbot-input-area">
    <input type="text" id="chatbotInput" placeholder="Type your message..." />
    <button id="chatbotSend">
      <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"></path></svg>
    </button>
  </div>
</div>

<!-- Floating Chatbot Wrapper -->
<div class="chatbot-wrapper" id="chatbotToggle">
  <div class="chatbot-pulse"></div>
  <div class="chatbot-float">
    <svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z"></path>
      <path stroke-linecap="round" stroke-linejoin="round" d="M9 13v.01"></path>
      <path stroke-linecap="round" stroke-linejoin="round" d="M15 13v.01"></path>
      <path stroke-linecap="round" stroke-linejoin="round" d="M9 17h6"></path>
    </svg>
  </div>
</div>

<script>
  // Chatbot Logic
  document.addEventListener('DOMContentLoaded', () => {
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotMessages = document.getElementById('chatbotMessages');

    chatbotToggle.addEventListener('click', () => {
      chatbotWindow.classList.toggle('active');
    });

    chatbotClose.addEventListener('click', () => {
      chatbotWindow.classList.remove('active');
    });

    function addMessage(text, sender, isHtml = false) {
      const msg = document.createElement('div');
      msg.classList.add('chat-message', sender);
      if (isHtml) {
        msg.innerHTML = text;
      } else {
        msg.textContent = text;
      }
      chatbotMessages.appendChild(msg);
      chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function handleSend() {
      const text = chatbotInput.value.trim();
      if (!text) return;
      
      addMessage(text, 'user');
      chatbotInput.value = '';

      const lowerText = text.toLowerCase();
      let responseHtml = "";

      if (lowerText.includes('hi') || lowerText.includes('hello') || lowerText.includes('hey')) {
        responseHtml = "Hello!  How can I help you today? You can ask me about our <b>services</b>, <b>pricing</b>, or how to <b>contact</b> us.";
      } else if (lowerText.includes('service') || lowerText.includes('what do you do') || lowerText.includes('offer')) {
        responseHtml = "We engineer immersive 3D experiences, futuristic web platforms, enterprise mobile apps, and AI-driven systems. Check out our <a href='#services' style='color: var(--green-mid); font-weight: bold; text-decoration: underline;'>Services Section</a> to learn more!";
      } else if (lowerText.includes('price') || lowerText.includes('cost') || lowerText.includes('quote') || lowerText.includes('charge')) {
        responseHtml = "Our pricing varies based on the scope of the project. To get a precise quote, please reach out via our <a href='#contact' style='color: var(--green-mid); font-weight: bold; text-decoration: underline;'>Contact Form</a> or chat with us on <a href='https://wa.me/919091518567' target='_blank' style='color: var(--green-mid); font-weight: bold; text-decoration: underline;'>WhatsApp</a>.";
      } else if (lowerText.includes('contact') || lowerText.includes('whatsapp') || lowerText.includes('phone') || lowerText.includes('call') || lowerText.includes('reach')) {
        responseHtml = "You can contact us anytime! Drop us a message on <a href='https://wa.me/919091518567' target='_blank' style='color: var(--green-mid); font-weight: bold; text-decoration: underline;'>WhatsApp (+91-9091518567)</a> or use the <a href='#contact' style='color: var(--green-mid); font-weight: bold; text-decoration: underline;'>Contact Form</a> below.";
      } else {
        const fallbackResponses = [
          "Thanks for reaching out! For detailed technical inquiries, please fill out the <a href='#contact' style='color: var(--green-mid); font-weight: bold; text-decoration: underline;'>Contact Form</a> and our engineers will respond.",
          "I'm Prism AI, a virtual assistant. For customized digital solutions, please schedule a call with our experts via the <a href='#contact' style='color: var(--green-mid); font-weight: bold; text-decoration: underline;'>Contact Section</a>.",
          "That sounds interesting! Please drop us a message on <a href='https://wa.me/919091518567' target='_blank' style='color: var(--green-mid); font-weight: bold; text-decoration: underline;'>WhatsApp</a> to discuss it directly with our team."
        ];
        responseHtml = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
      }

      // Simulated AI typing delay
      setTimeout(() => {
        addMessage(responseHtml, 'bot', true);
      }, 600 + Math.random() * 800);
    }

    chatbotSend.addEventListener('click', handleSend);
    chatbotInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleSend();
    });
  });
</script>


<script>
// =====================================================================
// SAAMPARK ENTERPRISE JAVASCRIPT ENGINE (MYSQL CONNECTED)
// =====================================================================

// --- MASTER SEED DATA: 45+ SERVICES & SUB-VARIANTS ---
const STR_SERVICES_MASTER = [
  // 1. WEBSITE DEVELOPMENT (12 SUB-VARIANTS)
  {
    id: 1,
    category: 'web_development',
    title: 'Corporate Web Portal',
    badge: 'Popular',
    price_inr: 14999,
    billing_type: 'one_time',
    delivery_sla: '10-15 Days',
    short_description: 'Ultra-fast enterprise business portal with custom CMS, automated lead capture and ISO branding.',
    tech_stack: 'Next.js 14, Tailwind, Node.js',
    features_json: ['Full Responsive 60FPS UI', 'Custom Admin CMS', 'SEO & OpenGraph Matrix', 'Lead Automation Webhooks', 'Free SSL & Domain Config']
  },
  {
    id: 2,
    category: 'web_development',
    title: 'Headless E-Commerce Storefront',
    badge: 'High Conversion',
    price_inr: 24999,
    billing_type: 'one_time',
    delivery_sla: '15-20 Days',
    short_description: 'Next-gen online shop with Razorpay/Stripe, live inventory sync and Swiggy-style cart addons.',
    tech_stack: 'React 19, Node.js, MySQL',
    features_json: ['Swiggy-style Cart & Addons', 'Razorpay / Stripe / UPI', 'Inventory Tracking System', 'Admin Order Manager', 'Abandoned Cart Recovery']
  },
  {
    id: 3,
    category: 'web_development',
    title: '3D WebGL Three.js Interactive Canvas',
    badge: 'Cyber 3D',
    price_inr: 34999,
    billing_type: 'one_time',
    delivery_sla: '18-25 Days',
    short_description: 'Award-winning 3D spatial experience with 60FPS fluid physics and interactive shader lighting.',
    tech_stack: 'Three.js, GLSL, GSAP, WebGL',
    features_json: ['Interactive 3D Canvas', 'GLSL Custom Shaders', 'Scroll-Driven Parallax', 'Audio Reactive Engine', 'Mobile GPU Optimized']
  },
  {
    id: 4,
    category: 'web_development',
    title: 'SaaS Multi-Tenant Portal & App',
    badge: 'Enterprise Tier',
    price_inr: 44999,
    billing_type: 'one_time',
    delivery_sla: '20-30 Days',
    short_description: 'Scalable cloud software architecture with tenant isolation, RBAC and subscription billing.',
    tech_stack: 'Next.js, PostgreSQL/MySQL, Docker',
    features_json: ['Multi-Tenant Isolation', 'Role-Based Access (RBAC)', 'Subscription Engine', 'Client Audit Trail', 'REST API Webhooks']
  },
  {
    id: 5,
    category: 'web_development',
    title: 'Progressive Web App (PWA) Offline Suite',
    badge: 'Zero Downtime',
    price_inr: 19999,
    billing_type: 'one_time',
    delivery_sla: '12-18 Days',
    short_description: 'Installable desktop and mobile web app with offline database caching & web push alerts.',
    tech_stack: 'PWA Core, Workbox, IndexedDB',
    features_json: ['Service Worker Offline Cache', 'Home Screen Installable', 'Web Push Notifications', 'Background Data Sync', 'Lighthouse 100/100']
  },
  {
    id: 6,
    category: 'web_development',
    title: 'High-Converting Sales Funnel Engine',
    badge: 'ROI Booster',
    price_inr: 9999,
    billing_type: 'one_time',
    delivery_sla: '5-7 Days',
    short_description: 'Targeted marketing landing page optimized for PPC Google Ads and instant WhatsApp closes.',
    tech_stack: 'HTML5, Tailwind, Alpine.js',
    features_json: ['A/B Testing Ready', 'Instant WhatsApp Direct', 'Sticky Conversion Bar', 'Heatmap Integration', 'Sub-1s Page Load']
  },
  {
    id: 7,
    category: 'web_development',
    title: 'Enterprise CMS & Multi-Language Newsroom',
    badge: 'Editorial Grade',
    price_inr: 29999,
    billing_type: 'one_time',
    delivery_sla: '15-22 Days',
    short_description: 'High-volume publishing system with multi-author approval workflows and multilingual SEO.',
    tech_stack: 'Node.js, Directus, MySQL',
    features_json: ['Multi-Language i18n', 'Rich Media Asset Vault', 'Role Permissions Hierarchy', 'Automated RSS & Sitemap', 'Elastic Search Engine']
  },
  {
    id: 8,
    category: 'web_development',
    title: 'FinTech Trading & Crypto Web Dashboard',
    badge: 'Real-Time WS',
    price_inr: 54999,
    billing_type: 'one_time',
    delivery_sla: '25-35 Days',
    short_description: 'Ultra-low latency dashboard with live WebSockets, candlestick charts & portfolio analytics.',
    tech_stack: 'React, WebSocket, Python, MySQL',
    features_json: ['WebSocket Live Feeds', 'Interactive Candlestick Charts', 'Bank-Grade Encryption', 'Audit Trail Vault', 'KYC Document Uploader']
  },
  {
    id: 9,
    category: 'web_development',
    title: 'Real Estate & Appointment Marketplace',
    badge: 'Geo-Targeted',
    price_inr: 32999,
    billing_type: 'one_time',
    delivery_sla: '18-24 Days',
    short_description: 'Property search, map polygon filters, 360 virtual tours and instant viewing scheduler.',
    tech_stack: 'Next.js, Leaflet, Node.js',
    features_json: ['Interactive Map Explorer', 'Schedule Site Visits', 'Agent Lead Routing', 'Mortgage EMI Calculator', 'Property Comparison']
  },
  {
    id: 10,
    category: 'web_development',
    title: 'EdTech LMS & Video Course Portal',
    badge: 'EdTech Suite',
    price_inr: 38999,
    billing_type: 'one_time',
    delivery_sla: '20-28 Days',
    short_description: 'Course learning platform with DRM protected streaming, quizzes, certificates and batch billing.',
    tech_stack: 'React, AWS CloudFront, MySQL',
    features_json: ['DRM Protected Streaming', 'Quiz & Exam Engine', 'Automated PDF Certificates', 'Live Class Zoom API', 'Student Progress Tracker']
  },
  {
    id: 11,
    category: 'web_development',
    title: 'Web3 / dApp Interface & Wallet Gateway',
    badge: 'Web3 Ready',
    price_inr: 49999,
    billing_type: 'one_time',
    delivery_sla: '20-30 Days',
    short_description: 'Decentralized application frontend with MetaMask/Phantom login & smart contract hooks.',
    tech_stack: 'React, Ethers.js, Wagmi, Solidity',
    features_json: ['RainbowKit / Wagmi Wallet', 'Smart Contract ABIs', 'IPFS Metadata Hosting', 'Multi-Chain Switcher', 'Transaction Toast Alerts']
  },
  {
    id: 12,
    category: 'web_development',
    title: 'Micro-Frontend Enterprise Monorepo',
    badge: 'Scale Ready',
    price_inr: 64999,
    billing_type: 'one_time',
    delivery_sla: '30-45 Days',
    short_description: 'Decoupled module federation architecture for large engineering teams and high concurrency.',
    tech_stack: 'Nx Monorepo, React, TypeScript',
    features_json: ['Webpack Module Federation', 'Independent CI/CD Deploys', 'Shared Component Library', 'Dockerized Pods', 'Global State Bridge']
  },

  // 2. IOS & ANDROID APPS (12 SUB-VARIANTS)
  {
    id: 13,
    category: 'mobile_app',
    title: 'Flutter Cross-Platform Universal App',
    badge: 'Most Popular',
    price_inr: 34999,
    billing_type: 'one_time',
    delivery_sla: '20-30 Days',
    short_description: 'One clean unified codebase delivering 60FPS fluid UI on both Apple App Store & Google Play.',
    tech_stack: 'Flutter, Dart, Firebase, Node.js',
    features_json: ['Single Codebase Dual Deploy', 'Native Performance Engine', 'Firebase Push Alerts', 'Offline SQLite Storage', 'App Store Review Guaranteed']
  },
  {
    id: 14,
    category: 'mobile_app',
    title: 'Native Swift / SwiftUI iOS Flagship App',
    badge: 'Apple Prestige',
    price_inr: 44999,
    billing_type: 'one_time',
    delivery_sla: '22-30 Days',
    short_description: 'Precision-crafted iOS application with Dynamic Island, Apple Pay, FaceID and WidgetKit.',
    tech_stack: 'Swift 6, SwiftUI, Xcode, Combine',
    features_json: ['Swift 6 & SwiftUI Core', 'Dynamic Island & Live Activities', 'Apple Pay & Biometrics', 'CoreData / SwiftData Sync', 'Strict Apple Review Compliance']
  },
  {
    id: 15,
    category: 'mobile_app',
    title: 'Native Kotlin Android Enterprise App',
    badge: 'Android Core',
    price_inr: 39999,
    billing_type: 'one_time',
    delivery_sla: '20-28 Days',
    short_description: 'High-performance Android app with Material You design, WorkManager and Google Play Billing.',
    tech_stack: 'Kotlin, Jetpack Compose, Retrofit',
    features_json: ['Kotlin Coroutines & Flow', 'Jetpack Compose Declarative UI', 'Background Sync WorkManager', 'Google Pay & UPI Deep Links', 'Google Play Submission']
  },
  {
    id: 16,
    category: 'mobile_app',
    title: 'Hyperlocal Delivery & Rider App (Swiggy Model)',
    badge: 'Turnkey Solution',
    price_inr: 59999,
    billing_type: 'one_time',
    delivery_sla: '28-38 Days',
    short_description: 'Three-tier ecosystem: Customer Ordering App, Merchant Partner Portal, and Live Rider GPS App.',
    tech_stack: 'Flutter, Node.js, WebSockets, Redis',
    features_json: ['Real-Time GPS Order Tracking', 'Live Delivery Partner Dispatch', 'Swiggy-Style Addons & Cart', 'In-App OTP Verification', 'Automated Split Billing']
  },
  {
    id: 17,
    category: 'mobile_app',
    title: 'FinTech Neo-Banking & UPI Mobile Wallet',
    badge: 'Bank Grade',
    price_inr: 69999,
    billing_type: 'one_time',
    delivery_sla: '30-45 Days',
    short_description: 'Secure financial wallet with dynamic QR code scanning, instant peer transfers and biometric auth.',
    tech_stack: 'Kotlin / Swift, Encrypted DB, Node.js',
    features_json: ['NPCI / UPI Deep Linking', 'Dynamic QR Code Scanner', 'Biometric TouchID/FaceID', 'Encrypted Key Vault', 'Automated Account Statement PDF']
  },
  {
    id: 18,
    category: 'mobile_app',
    title: 'Social Networking & Live Streaming App',
    badge: 'High Engagement',
    price_inr: 74999,
    billing_type: 'one_time',
    delivery_sla: '35-50 Days',
    short_description: 'Interactive social platform with short reels, live RTC broadcasting, chats and virtual gifts.',
    tech_stack: 'Flutter, WebRTC, Agora SDK, MongoDB',
    features_json: ['Agora / WebRTC Live Streaming', 'Short Video Reels Feed', 'End-to-End Chat Engine', 'User Follows & Mentions', 'In-App Coin Gifts & Wallet']
  },
  {
    id: 19,
    category: 'mobile_app',
    title: 'Telemedicine & HIPAA Doctor Consultation App',
    badge: 'Healthcare Verified',
    price_inr: 52999,
    billing_type: 'one_time',
    delivery_sla: '25-35 Days',
    short_description: 'Patient doctor appointment portal with video calls, digital prescription vault and medicine orders.',
    tech_stack: 'React Native, WebRTC, Node.js',
    features_json: ['Encrypted Video Consultations', 'Doctor Slot Calendar', 'E-Prescription Generator', 'Digital Health Record Vault', 'Medicine Reminder Alerts']
  },
  {
    id: 20,
    category: 'mobile_app',
    title: 'AR Augmented Commerce & Virtual Try-On App',
    badge: 'Next-Gen AR',
    price_inr: 58999,
    billing_type: 'one_time',
    delivery_sla: '28-40 Days',
    short_description: 'Augmented reality mobile shopping allowing clients to preview 3D products in physical rooms.',
    tech_stack: 'Flutter, ARCore, ARKit, Unity WebGL',
    features_json: ['ARKit & ARCore Integration', '3D Model Lighting Match', 'Instant Size Measurement', 'One-Tap Apple Pay / GPay', 'Social AR Share Camera']
  },
  {
    id: 21,
    category: 'mobile_app',
    title: 'AI On-Device Assistant with OCR & LLM',
    badge: 'Neural Edge',
    price_inr: 62999,
    billing_type: 'one_time',
    delivery_sla: '30-40 Days',
    short_description: 'Smart personal business companion running on-device OCR, document parsing and voice agent.',
    tech_stack: 'Kotlin / Swift, MediaPipe, Python',
    features_json: ['On-Device Whisper Voice', 'Instant Document Scanner OCR', 'OpenAI / Claude API Sync', 'Smart Task Planner', 'Multi-Language Audio Playback']
  },
  {
    id: 22,
    category: 'mobile_app',
    title: 'Fitness Tracker & Wearables Health Sync App',
    badge: 'Health & Fit',
    price_inr: 42999,
    billing_type: 'one_time',
    delivery_sla: '22-32 Days',
    short_description: 'Comprehensive health suite syncing heart rate, daily steps, workout GPS routes and meal logs.',
    tech_stack: 'Flutter, HealthKit, Google Fit API',
    features_json: ['Apple HealthKit Integration', 'Google Health Connect Sync', 'GPS Running Route Tracker', 'Personalized Workout Plans', 'Gamified Streak Badges']
  },
  {
    id: 23,
    category: 'mobile_app',
    title: 'Fleet Logistics & GPS Telematics Driver App',
    badge: 'Enterprise Ops',
    price_inr: 48999,
    billing_type: 'one_time',
    delivery_sla: '25-35 Days',
    short_description: 'Driver dispatch interface with route optimization, fuel telematics, e-signatures and proof of delivery.',
    tech_stack: 'Kotlin, Google Maps SDK, Node.js',
    features_json: ['Turn-by-Turn GPS Navigation', 'Proof-of-Delivery E-Signature', 'Offline Manifest Storage', 'Vehicle Telematics Alerts', 'Manager Geofence Ping']
  },
  {
    id: 24,
    category: 'mobile_app',
    title: 'Smart IoT Home Automation & BLE Controller',
    badge: 'Hardware Sync',
    price_inr: 54999,
    billing_type: 'one_time',
    delivery_sla: '28-38 Days',
    short_description: 'Low-energy Bluetooth and MQTT controller app for hardware relays, ambient LEDs & smart sensors.',
    tech_stack: 'Flutter, MQTT, Bluetooth LE API',
    features_json: ['BLE 5.0 Device Auto-Discovery', 'MQTT Real-Time Broker Sync', 'Room Scene Automations', 'Voice Control Siri / Google', 'Firmware OTA Upgrader']
  },

  // 3. CLOUD & HOSTING SERVER MAINTENANCE (12 SUB-VARIANTS)
  {
    id: 25,
    category: 'cloud_hosting',
    title: 'AWS / GCP Multi-Region Infrastructure',
    badge: '99.99% Uptime',
    price_inr: 18999,
    billing_type: 'one_time',
    delivery_sla: '7-12 Days',
    short_description: 'Enterprise cloud design across redundant data zones with Terraform Infrastructure-as-Code.',
    tech_stack: 'AWS / Google Cloud, Terraform',
    features_json: ['VPC & Subnet Isolation', 'Multi-AZ Redundancy', 'Terraform IAC Blueprints', 'IAM Zero-Trust Privileges', 'Billing Budget Guardrails']
  },
  {
    id: 26,
    category: 'cloud_hosting',
    title: 'Docker & Kubernetes (k8s) Cluster Deploy',
    badge: 'Cloud Native',
    price_inr: 28999,
    billing_type: 'one_time',
    delivery_sla: '12-18 Days',
    short_description: 'Containerized microservice architecture with auto-healing, ingress controllers and Helm charts.',
    tech_stack: 'Docker, Kubernetes, Helm, Nginx',
    features_json: ['Kubernetes Cluster Setup', 'Docker Multi-Stage Builds', 'Helm Chart Automation', 'Ingress SSL Routing', 'Horizontal Pod Autoscaler']
  },
  {
    id: 27,
    category: 'cloud_hosting',
    title: '24/7 Managed Server SysAdmin & DevOps',
    badge: 'Continuous SLA',
    price_inr: 9999,
    billing_type: 'monthly',
    delivery_sla: 'Ongoing Retainer',
    short_description: 'Uninterrupted server monitoring, kernel patches, MySQL performance optimization & L3 tickets.',
    tech_stack: 'Prometheus, Grafana, Linux, Zabbix',
    features_json: ['24/7 Live Health Pings', 'Kernel Security Patches', 'Database Query Tuning', 'Disk & RAM Alerts', '15-Min Critical Response SLA']
  },
  {
    id: 28,
    category: 'cloud_hosting',
    title: 'High-Availability Global Auto-Scaling Engine',
    badge: 'Zero Bottleneck',
    price_inr: 22999,
    billing_type: 'one_time',
    delivery_sla: '8-14 Days',
    short_description: 'Traffic management system routing millions of requests dynamically across healthy edge nodes.',
    tech_stack: 'AWS ALB, Nginx Plus, Cloudflare',
    features_json: ['Application Load Balancer (ALB)', 'Dynamic Target Scaling', 'Health Check Auto-Recovery', 'Sticky Sessions & WAF', 'SSL Offloading & HTTP/3']
  },
  {
    id: 29,
    category: 'cloud_hosting',
    title: 'Enterprise Database Replication & Backups',
    badge: 'Zero Data Loss',
    price_inr: 16999,
    billing_type: 'one_time',
    delivery_sla: '7-10 Days',
    short_description: 'MySQL master-slave read replicas, point-in-time recovery and automated encrypted cloud backups.',
    tech_stack: 'MySQL 8, Percona, AWS S3, Bash',
    features_json: ['Master-Slave DB Replication', 'Point-In-Time Backup Vault', 'Daily Automated S3 Sync', 'Slow Query Index Audits', 'One-Click Failover Script']
  },
  {
    id: 30,
    category: 'cloud_hosting',
    title: 'Cyber Security Hardening & Cloudflare WAF',
    badge: 'Bank Grade Shield',
    price_inr: 14999,
    billing_type: 'one_time',
    delivery_sla: '5-8 Days',
    short_description: 'Lockdown your servers against OWASP Top 10 vulnerabilities, brute-force attacks and volumetric DDoS.',
    tech_stack: 'Cloudflare, Fail2Ban, OpenSSL, Lynis',
    features_json: ['Cloudflare Enterprise WAF', 'SSH Key Lockdown & Port Knock', 'Fail2Ban & UFW Firewall', 'SSL A+ Grade Security', 'Malware & Exploit Scanner']
  },
  {
    id: 31,
    category: 'cloud_hosting',
    title: 'CI/CD Automated Zero-Downtime Pipeline',
    badge: 'DevOps Suite',
    price_inr: 12999,
    billing_type: 'one_time',
    delivery_sla: '5-9 Days',
    short_description: 'Automate code testing, staging previews, blue-green deployment and zero-downtime releases.',
    tech_stack: 'GitHub Actions, Docker, SSH',
    features_json: ['GitHub Actions / GitLab CI', 'Blue-Green Deployment', 'Automated Lint & Unit Tests', 'Rollback on Error Hook', 'Slack / Discord Webhooks']
  },
  {
    id: 32,
    category: 'cloud_hosting',
    title: 'Zero-Downtime Legacy Server Migration',
    badge: 'Seamless Cutover',
    price_inr: 24999,
    billing_type: 'one_time',
    delivery_sla: '10-16 Days',
    short_description: 'Transfer old cPanel or bare boxes to modern cloud infrastructure with zero data loss.',
    tech_stack: 'Rsync, MySQL Dump, Cloudflare DNS',
    features_json: ['Zero-Downtime DNS Cutover', 'Database Live Data Sync', 'File & SSL Migration', 'Email Mailbox IMAP Transfer', 'Post-Migration Verification']
  },
  {
    id: 33,
    category: 'cloud_hosting',
    title: 'Disaster Recovery (DR) Multi-Zone Failover',
    badge: 'Mission Critical',
    price_inr: 32999,
    billing_type: 'one_time',
    delivery_sla: '14-20 Days',
    short_description: 'RTO < 5 minutes and RPO < 1 minute disaster recovery setup across independent geographic datacenters.',
    tech_stack: 'AWS Route53, RDS Global, Terraform',
    features_json: ['Multi-Region Hot Standby', 'Automated DNS Failover', 'Cross-Region S3 Replication', 'DR Drill Execution Guide', 'Compliance Audit Log']
  },
  {
    id: 34,
    category: 'cloud_hosting',
    title: 'FinOps Cloud Cost Reduction Audit',
    badge: 'Save 30%-50%',
    price_inr: 15999,
    billing_type: 'one_time',
    delivery_sla: '6-10 Days',
    short_description: 'Deep forensic audit of your AWS/GCP bills to eliminate idle resources and right-size reserved nodes.',
    tech_stack: 'AWS Cost Explorer, Infracost',
    features_json: ['Full Cloud Cost Audit', 'Reserved & Spot Instance Plan', 'Unattached Disk Cleaner', 'Bandwidth CDN Optimization', 'Guaranteed Cost Reduction']
  },
  {
    id: 35,
    category: 'cloud_hosting',
    title: 'Bare-Metal Dedicated Server & Kernel Tuning',
    badge: 'Raw Power',
    price_inr: 19999,
    billing_type: 'one_time',
    delivery_sla: '7-12 Days',
    short_description: 'High-spec dedicated hardware configuration with custom Linux kernel parameters and NVMe RAID-10.',
    tech_stack: 'Ubuntu LTS, Proxmox, ZFS, RAID',
    features_json: ['Ubuntu / AlmaLinux OS Build', 'Hardware RAID-10 Storage', 'TCP / Sysctl Network Tuning', 'Proxmox / KVM Virtualization', 'Remote IPMI / iDRAC Setup']
  },
  {
    id: 36,
    category: 'cloud_hosting',
    title: 'Serverless Edge Compute & Global CDN',
    badge: 'Sub-50ms Global',
    price_inr: 17999,
    billing_type: 'one_time',
    delivery_sla: '6-10 Days',
    short_description: 'Deploy serverless micro-functions at edge points of presence worldwide for lightning-quick execution.',
    tech_stack: 'Cloudflare Workers, Fastly, Next.js',
    features_json: ['Cloudflare Workers / Vercel Edge', 'Global Anycast Routing', 'Edge KV Key-Value Cache', 'WebP Dynamic Image Resizing', 'Edge Security Authentication']
  },

  // 4. DIGITAL MARKETING (9 PACKAGES DIRECTLY FROM USER'S FLYER)
  {
    id: 37,
    category: 'digital_marketing',
    title: 'Starter Ignition (Package 01 - Start)',
    badge: 'Startups & Small Businesses',
    price_inr: 1999,
    billing_type: 'monthly',
    delivery_sla: 'Monthly Retainer',
    short_description: 'Essential social presence and branding jumpstart for early stage businesses.',
    tech_stack: 'Meta Ads, AI Video, Canva Pro',
    features_json: ['8 Premium Social Media Posts', '1 AI Reel', '8 Story Designs', 'Festive Post Included', 'Page Setup Complete', '10K Views / Month (Estimate)', 'Best for: Startups & Small Businesses']
  },
  {
    id: 38,
    category: 'digital_marketing',
    title: 'Growth Catalyst (Package 02 - Grow)',
    badge: 'Growing Businesses',
    price_inr: 4999,
    billing_type: 'monthly',
    delivery_sla: 'Monthly Retainer',
    short_description: 'Accelerated outreach with active community management and targeted lead generation.',
    tech_stack: 'Meta Suite, Copywriting, AI Video',
    features_json: ['12 Premium Social Media Posts', '2 AI Reels', '12 Story Designs', 'Festive Post', 'Page Setup', 'Facebook & Instagram Management', 'Content Writing', '20K - 30K Views / Month (Estimate)', '8 - 10 Leads / Month (Expected)']
  },
  {
    id: 39,
    category: 'digital_marketing',
    title: 'Velocity Boost (Package 03 - Boost)',
    badge: 'Established Businesses',
    price_inr: 7999,
    billing_type: 'monthly',
    delivery_sla: 'Monthly Retainer',
    short_description: 'High-frequency branding with dedicated promotional video production and hashtag science.',
    tech_stack: 'Premiere Pro, Meta Ads, CapCut AI',
    features_json: ['16 Premium Social Media Posts', '4 AI Reels', '1 AI / Normal Promo Video (1 Min)', '16 Story Designs', 'Facebook Cover Page', 'Content Writing', 'Page Setup', 'Hashtag Research', '60K - 80K Views / Month', '15 - 18 Leads / Month']
  },
  {
    id: 40,
    category: 'digital_marketing',
    title: 'Business Pro (Package 04 - Business Pro)',
    badge: 'Small & Growing Biz',
    price_inr: 9999,
    billing_type: 'monthly',
    delivery_sla: 'Monthly Retainer',
    short_description: 'Comprehensive multi-format content engine with 2 promotional commercials monthly.',
    tech_stack: 'Cinema4D, After Effects, Meta Ads',
    features_json: ['20 Premium Social Media Posts', '6 AI Reels', '2 AI / Normal Promo Videos', '20 Story Updates', 'Festive Posts', 'Page Setup & Facebook Cover', 'Content Writing', 'Hashtag Research', '110K - 120K Views / Month', '30 - 35 Leads / Month']
  },
  {
    id: 41,
    category: 'digital_marketing',
    title: 'Business Plus (Package 05 - Business Plus)',
    badge: 'Rapid Growth',
    price_inr: 11999,
    billing_type: 'monthly',
    delivery_sla: 'Monthly Retainer',
    short_description: 'High-volume production with daily stories, 3 commercials and aggressive lead acquisition.',
    tech_stack: 'Meta Ads Manager, AI Scripting',
    features_json: ['24 Premium Social Media Posts', '6 AI Reels', '3 Daily Story Updates', '3 AI / Normal Promo Videos', 'Festive Posts & Cover Page', 'Content Writing & Hashtags', '120K - 150K Views / Month', '35 - 40 Leads / Month']
  },
  {
    id: 42,
    category: 'digital_marketing',
    title: 'Business Elite (Package 06 - Business Elite)',
    badge: 'Established Brands',
    price_inr: 14999,
    billing_type: 'monthly',
    delivery_sla: 'Monthly Retainer',
    short_description: 'Full brand dominance with 30 premium posts, 8 AI reels and high-converting creative copies.',
    tech_stack: 'Creative Direction, Meta Ads, Video',
    features_json: ['30 Premium Social Media Posts', '8 AI Reels', '3 Daily Story Updates', '3 AI / Normal Promo Videos', 'Festive Posts & Cover Page', 'Content Writing & Hashtags', '140K - 160K Views / Month', '45 - 55 Leads / Month']
  },
  {
    id: 43,
    category: 'digital_marketing',
    title: 'Enterprise Scale (Package 07 - Enterprise)',
    badge: 'Large Businesses',
    price_inr: 19999,
    billing_type: 'monthly',
    delivery_sla: 'Monthly Retainer',
    short_description: 'High-tier corporate marketing machine with 10 AI reels, 4 video ads and heavy lead volume.',
    tech_stack: 'Corporate Production, Ads Scaling',
    features_json: ['30 Premium Social Media Posts', '10 AI Reels', 'Daily Story Updates', '4 AI / Normal Promo Videos', 'Festive Posts & Cover Page', 'Content Writing & Hashtags', '200K - 230K Views / Month', '60 - 70 Leads / Month']
  },
  {
    id: 44,
    category: 'digital_marketing',
    title: 'Enterprise Apex (Package 08 - Enterprise Plus)',
    badge: 'Multi-Brand Businesses',
    price_inr: 25999,
    billing_type: 'monthly',
    delivery_sla: 'Monthly Retainer',
    short_description: 'Multi-brand omni-channel deployment delivering up to a quarter million views monthly.',
    tech_stack: 'Omni-Channel Ads, Multi-Brand Desk',
    features_json: ['35 Premium Social Media Posts', '12 AI Reels', 'Daily Story Updates', '4 AI / Normal Promo Videos', 'Festive Posts & Cover Page', 'Content Writing & Hashtags', '230K - 250K Views / Month', '120 - 150 Leads / Month']
  },
  {
    id: 45,
    category: 'digital_marketing',
    title: 'Ultimate Growth Empire (Package 09 - Ultimate Growth)',
    badge: 'Maximum Market Share',
    price_inr: 29999,
    billing_type: 'monthly',
    delivery_sla: 'Monthly Retainer',
    short_description: 'The apex digital dominance suite: 40 posts, 12 reels, 4 videos, VIP 24/7 priority support.',
    tech_stack: 'Full Agency Pod, Dedicated CMO Desk',
    features_json: ['40 Premium Social Media Posts', '12 AI Reels', 'Daily Story Updates', '4 AI / Normal Promo Videos', 'Festive Posts & Cover Page', 'Content Writing & Hashtags', 'Priority Support 24/7', '300K+ Views / Month', '120 - 300 Leads / Month']
  }
];

// --- SWIGGY-STYLE ADDONS MASTER ---
const STR_ADDONS_MASTER = [
  { code: 'express_7day', title: 'Express 7-Day Sprint Delivery', description: 'Dedicated engineering pod to rush production in 7 calendar days', price_inr: 4999, icon: '<svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>', is_recommended: 1 },
  { code: 'amc_1year', title: '1-Year Extended 24/7 SLA & AMC', description: 'Uncapped bug fixes, server patches, continuous security & backups', price_inr: 12499, icon: '<svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>', is_recommended: 1 },
  { code: 'cyber_waf', title: 'Enterprise SSL & Cloudflare WAF Hardening', description: 'Zero-trust DDoS protection, rate limiting, and ISO 27001 web compliance', price_inr: 6999, icon: '<svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>', is_recommended: 0 },
  { code: 'ga4_pixel', title: 'GA4, Meta Pixel & Conversion API Suite', description: 'Advanced e-commerce data layer tracking & server-side attribution', price_inr: 3499, icon: '<svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>', is_recommended: 1 },
  { code: 'wa_ai_bot', title: 'Custom WhatsApp AI Lead Responder', description: '24/7 autonomous chatbot trained on your products for instant closing', price_inr: 8999, icon: '<svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="16" x2="8" y2="16"/><line x1="16" y1="16" x2="16" y2="16"/></svg>', is_recommended: 1 },
  { code: 'turbo_cwv', title: 'Core Web Vitals 99+ Turbo Boost', description: 'Sub-400ms TTFB edge caching, image WebP pipeline & critical CSS', price_inr: 4499, icon: '<svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>', is_recommended: 0 },
  { code: 'store_deploy', title: 'Play Store & App Store Publish Assistance', description: 'Complete certificate signing, metadata review & approval guarantee', price_inr: 5999, icon: '<svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>', is_recommended: 0 },
  { code: 'brand_3d_kit', title: '3D Holographic Brand Kit & Social Pack', description: 'Extruded 3D vector logo, brand manual PDF & 20 editable templates', price_inr: 7999, icon: '<svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>', is_recommended: 0 },
  { code: 'email_blast', title: '10,000 High-Deliverability Email Blast', description: 'Dedicated IP warm-up, anti-spam validation & SPF/DKIM verification', price_inr: 2999, icon: '<svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>', is_recommended: 0 },
  { code: 'wa_credits', title: '5,000 Verified WhatsApp Campaign Credits', description: 'Green-tick eligible verified API broadcast with clickable CTAs', price_inr: 3999, icon: '<svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.15em;flex-shrink:0;"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>', is_recommended: 1 }
];

// --- DEMO PROJECTS MASTER (3 Categories with Images, Links, Login ID & Password) ---
const STR_DEMO_PROJECTS = [
  {
    id: 1,
    title: 'Jewellery Shop Retail ERP & Live Gold Billing',
    category: 'Retail & ERP',
    image_url: './imageLogo/project_ecommerce_3d.png',
    images: ['./imageLogo/project_ecommerce_3d.png', './imageLogo/service_web_dev.png', './imageLogo/project_analytics_3d.png'],
    demo_url: 'https://demo-software-web-app-i-os.vercel.app/',
    demo_email: 'admin@gmail.com',
    demo_password: '123456',
    description: 'Complete enterprise jewelry management suite with barcode inventory, hallmark tracking, automated GST billing, and live gold/silver rate dashboard.',
    detailed_explanation: 'Built for retail and wholesale jewellery showrooms. Includes 4 dedicated login panels (Super Admin, Showroom Cashier, Karigar Workshop, and Customer Passbook) with real-time 24K/22K/18K MCX rate sync and HUID barcode tracking.',
    modules_count: 14,
    login_panels_count: 4,
    modules_list: ['Live Gold Rate POS', 'Barcode & RFID Tagging', 'HUID & Hallmark Ledger', 'Karigar Job-Work', 'Girvi / Pawn Management', 'Chit Fund & Kitty Schemes', 'GST E-Invoice & E-Way Bill', 'Multi-Branch Stock Transfer'],
    tech_stack: 'React, Node.js, MySQL, Tailwind',
    badge: 'Flagship ERP'
  },
  {
    id: 2,
    title: 'Omnichannel Sales CRM & Lead Pipeline Engine',
    category: 'CRM & Sales',
    image_url: './imageLogo/project_analytics_3d.png',
    images: ['./imageLogo/project_analytics_3d.png', './imageLogo/service_web_dev.png', './imageLogo/project_ai_workflow_3d.png'],
    demo_url: 'https://demo-software-web-app-i-os.vercel.app/',
    demo_email: 'crm@saampark.com',
    demo_password: 'crm2026',
    description: 'Automated WhatsApp & email lead capture, Kanban deal pipeline, 1-click GST quotation builder, and AI follow-up reminders.',
    detailed_explanation: 'Centralizes B2B and B2C sales teams across 3 login panels (Sales Director, Account Executive, and Client Proposal Portal). Auto-imports leads from Meta/Google Ads and tracks team targets in real time.',
    modules_count: 11,
    login_panels_count: 3,
    modules_list: ['Auto Lead Capture', 'Kanban Deal Pipeline', '1-Click Quotation & Invoice', 'WhatsApp & Email Sequences', 'Sales Rep Geo-Tracking', 'Commission & Target Engine'],
    tech_stack: 'Next.js, Node.js, PostgreSQL, Redis',
    badge: 'CRM Suite Demo'
  },
  {
    id: 3,
    title: 'Swiggy-Style Hyperlocal Food & Delivery App',
    category: 'Mobile & Delivery App',
    image_url: './imageLogo/service_android_app.png',
    images: ['./imageLogo/service_android_app.png', './imageLogo/service_ios_app.png', './imageLogo/project_ecommerce_3d.png'],
    demo_url: 'https://demo-software-web-app-i-os.vercel.app/',
    demo_email: 'rider@saampark.com',
    demo_password: 'app2026',
    description: 'High-concurrency mobile & web ordering portal featuring real-time interactive cart addons, geolocation rider telematics, and split invoicing.',
    detailed_explanation: 'Complete 4-panel hyperlocal delivery ecosystem (Customer App, Rider GPS App, Vendor Store Tablet, and Central Dispatch Admin) with sub-second WebSocket tracking and UPI settlement.',
    modules_count: 12,
    login_panels_count: 4,
    modules_list: ['Customer iOS & Android App', 'Rider Navigation & COD App', 'Vendor Store Tablet', 'Admin Heatmaps & Dispatch', 'Dynamic Surge Pricing', 'UPI & Wallet Settlement'],
    tech_stack: 'Flutter, WebSockets, Redis, Node.js',
    badge: 'Mobile App Demo'
  },
  {
    id: 4,
    title: 'FinPulse Cloud SaaS & Analytics Terminal',
    category: 'FinTech & Cloud SaaS',
    image_url: './imageLogo/project_saas_cloud_3d.png',
    images: ['./imageLogo/project_saas_cloud_3d.png', './imageLogo/service_cloud_host.png', './imageLogo/project_analytics_3d.png'],
    demo_url: 'https://demo-software-web-app-i-os.vercel.app/',
    demo_email: 'finance@saampark.com',
    demo_password: 'fin2026',
    description: 'Multi-tenant cloud workspace with real-time financial ledger, dynamic QR UPI settlement engine, role controls, and audit trail.',
    detailed_explanation: 'Enterprise multi-tenant SaaS featuring 5 role panels (Platform Superadmin, Tenant Owner, Finance Auditor, API Developer, and Billing Desk) with automated subscription metering and SOC-2 ready logs.',
    modules_count: 16,
    login_panels_count: 5,
    modules_list: ['Tenant Workspace Isolation', 'Subscription & Metering', 'RBAC & SSO Authentication', 'API Key & Webhook Hub', 'Automated Tax & Invoices', 'Live Telemetry Dashboard'],
    tech_stack: 'Next.js 14, TypeScript, WebGL, MySQL',
    badge: 'Cloud SaaS Demo'
  },
  {
    id: 5,
    title: 'MedCare Telemedicine & Hospital HMS Portal',
    category: 'Healthcare',
    image_url: './imageLogo/service_ai_agent.png',
    images: ['./imageLogo/service_ai_agent.png', './imageLogo/service_ios_app.png', './imageLogo/project_analytics_3d.png'],
    demo_url: 'https://demo-software-web-app-i-os.vercel.app/',
    demo_email: 'doctor@saampark.com',
    demo_password: 'med2026',
    description: 'OPD/IPD hospital management, encrypted video consultation, pathology LIS barcode workflow, and dynamic bed tracker.',
    detailed_explanation: 'Connects clinics and multi-specialty hospitals via 5 specialized panels (Hospital Admin, Doctor OPD/IPD, Pathology Lab, Pharmacy Counter, and Patient Mobile Portal) with WhatsApp report delivery.',
    modules_count: 15,
    login_panels_count: 5,
    modules_list: ['OPD & IPD Admission', 'Doctor E-Prescription', 'Pathology & Radiology LIS', 'Pharmacy Batch & Expiry', 'OT & Bed Allocation', 'Insurance & TPA Claims'],
    tech_stack: 'React Native, WebRTC, Node.js, PostgreSQL',
    badge: 'Healthcare HMS'
  },
  {
    id: 6,
    title: 'Campus360 EdTech & School ERP Suite',
    category: 'EdTech & School ERP',
    image_url: './imageLogo/sector_web_ecosystem.png',
    images: ['./imageLogo/sector_web_ecosystem.png', './imageLogo/service_web_dev.png', './imageLogo/service_android_app.png'],
    demo_url: 'https://demo-software-web-app-i-os.vercel.app/',
    demo_email: 'principal@saampark.com',
    demo_password: 'edu2026',
    description: 'Unified school & coaching ERP with online fee gateway, biometric attendance, LMS video classes, and parent mobile portal.',
    detailed_explanation: 'Runs schools and coaching institutes seamlessly across 4 panels (Principal/Admin, Faculty, Parent/Student App, and Transport Coordinator) with automated fee reminders and GPS bus tracking.',
    modules_count: 13,
    login_panels_count: 4,
    modules_list: ['Fee & Scholarship Ledger', 'Biometric & RFID Attendance', 'Exam & Report Card Engine', 'Parent & Student App', 'Transport GPS Tracking', 'Hostel & Library Module'],
    tech_stack: 'Next.js, React Native, MySQL, Razorpay',
    badge: 'EdTech ERP'
  },
  {
    id: 7,
    title: 'OmniStore E-Commerce & Warehouse WMS',
    category: 'E-Commerce & WMS',
    image_url: './imageLogo/service_web_dev.png',
    images: ['./imageLogo/service_web_dev.png', './imageLogo/project_ecommerce_3d.png', './imageLogo/service_cloud_host.png'],
    demo_url: 'https://demo-software-web-app-i-os.vercel.app/',
    demo_email: 'store@saampark.com',
    demo_password: 'wms2026',
    description: 'Headless D2C storefront synced with multi-warehouse bin inventory, Shiprocket courier automation, and GST accounting.',
    detailed_explanation: 'Prevents stock-outs across online storefronts, marketplaces, and retail counters using 3 role panels (Storefront Customer, Warehouse Picker, and Operations Admin).',
    modules_count: 12,
    login_panels_count: 3,
    modules_list: ['Headless Storefront', 'Bin & Rack WMS', 'Automated Courier AWB', 'Return & Exchange Portal', 'Coupon & Loyalty Engine', 'GST & Tally Export'],
    tech_stack: 'Next.js, Tailwind, Node.js, Redis',
    badge: 'E-Commerce WMS'
  },
  {
    id: 8,
    title: 'Zenith 3D Virtual Real Estate Showroom',
    category: '3D & Real Estate',
    image_url: './imageLogo/project_webgl_motion_3d.png',
    images: ['./imageLogo/project_webgl_motion_3d.png', './imageLogo/service_3d_uiux.png', './imageLogo/project_saas_cloud_3d.png'],
    demo_url: 'https://demo-software-web-app-i-os.vercel.app/',
    demo_email: 'estate@saampark.com',
    demo_password: 'zen2026',
    description: 'Spatial architectural exploration with real-time 3D walk-throughs, interactive floor plans, and instant EMI booking.',
    detailed_explanation: 'Interactive 60 FPS WebGL PropTech showcase with 3 panels (Buyer 3D Explorer, Channel Partner CRM, and Builder Inventory Matrix) allowing live unit holds and material previews.',
    modules_count: 9,
    login_panels_count: 3,
    modules_list: ['WebGL 3D Scene Viewer', 'Material & Lighting Swapper', 'AI Sales Concierge', 'Unit Availability Matrix', 'Virtual Walkthrough Links', 'Booking & Token Payment'],
    tech_stack: 'Three.js, GLSL, WebGL, GSAP',
    badge: '3D Showroom Demo'
  }
];

const STR_FEATURED_PROJECTS_MASTER = [
  {
    id: 0,
    title: 'Saampark Analytics',
    category: '3d web',
    category_label: '3D Design & WebGL',
    description: 'Get access to real-time 3D data visualization and WebGL enterprise intelligence.',
    detailed_explanation: 'Real-time spatial BI dashboard turning multi-million row telemetry into interactive 60 FPS 3D surfaces across 3 executive login panels.',
    modules_count: 10,
    login_panels_count: 3,
    modules_list: ['WebGL 3D Charts', 'Live Telemetry Stream', 'Role-Based Executive View', 'CSV & API Connectors', 'Anomaly Alerts'],
    tech_stack: 'Three.js, WebGL, React 19, D3.js',
    image_url: './imageLogo/project_analytics_3d.png',
    images: ['./imageLogo/project_analytics_3d.png', './imageLogo/service_3d_uiux.png', './imageLogo/project_saas_cloud_3d.png'],
    cta_label: 'Explore 3D Platform',
    cta_href: '#contact'
  },
  {
    id: 1,
    title: 'Aurora AR Shop',
    category: 'mobile',
    category_label: 'Mobile App & AR Commerce',
    description: 'Shop with AR virtual try-on and 3D product previews on iOS & Android.',
    detailed_explanation: 'Mobile-first commerce engine with ARKit/ARCore try-on, instant UPI checkout, and 4 role panels for shoppers, vendors, couriers, and admins.',
    modules_count: 12,
    login_panels_count: 4,
    modules_list: ['AR Virtual Try-On', 'iOS & Android Native Apps', 'Vendor Inventory Portal', 'Live Delivery Tracking', 'UPI & Card Checkout'],
    tech_stack: 'Flutter, ARKit, Node.js, Stripe',
    image_url: './imageLogo/project_ecommerce_3d.png',
    images: ['./imageLogo/project_ecommerce_3d.png', './imageLogo/service_ios_app.png', './imageLogo/service_android_app.png'],
    cta_label: 'View Mobile App',
    cta_href: '#contact'
  },
  {
    id: 2,
    title: 'Vertex Identity',
    category: 'branding',
    category_label: 'Digital Branding',
    description: 'Complete digital transformation with 3D extruded prism logo & design tokens.',
    detailed_explanation: 'End-to-end brand system with Figma token libraries, 3D motion marks, and multi-platform marketing asset generators.',
    modules_count: 8,
    login_panels_count: 2,
    modules_list: ['3D Brand Mark System', 'Figma Design Tokens', 'Lottie Micro-Animations', 'Social & Print Guidelines'],
    tech_stack: '3D Mark, Figma, Lottie, Tokens',
    image_url: './imageLogo/project_branding_3d.png',
    images: ['./imageLogo/project_branding_3d.png', './imageLogo/service_branding.png'],
    cta_label: 'View Brand Assets',
    cta_href: '#contact'
  },
  {
    id: 3,
    title: 'Orbital SaaS & CRM',
    category: 'web',
    category_label: 'Web, CRM & Cloud Architecture',
    description: 'Multi-tenant cloud CRM & SaaS platform with 0.38s Edge TTFB and automated scaling.',
    detailed_explanation: 'Enterprise B2B CRM and SaaS control plane featuring 4 login panels, Kanban sales pipelines, metered billing, and automated WhatsApp follow-ups.',
    modules_count: 15,
    login_panels_count: 4,
    modules_list: ['Multi-Tenant Isolation', 'Kanban CRM Pipeline', 'Metered Subscription Billing', 'RBAC & SSO', 'Audit Logs'],
    tech_stack: 'Next.js 14, PostgreSQL, Tailwind, Docker',
    image_url: './imageLogo/project_saas_cloud_3d.png',
    images: ['./imageLogo/project_saas_cloud_3d.png', './imageLogo/service_cloud_host.png', './imageLogo/service_web_dev.png'],
    cta_label: 'Launch Cloud Demo',
    cta_href: '#contact'
  },
  {
    id: 4,
    title: 'Prism AI Studio',
    category: 'ai',
    category_label: 'AI & Agents',
    description: 'Deploy autonomous neural agents, video creators, and smart lead routers.',
    detailed_explanation: 'Custom LLM workflow builder with WhatsApp/Web chatbot orchestration, lead scoring, and predictive CRM analytics across 3 operator panels.',
    modules_count: 11,
    login_panels_count: 3,
    modules_list: ['Autonomous Chatbots', 'RAG Knowledge Base', 'Lead Scoring Engine', 'AI Voice & Video Pipeline', 'Webhook Triggers'],
    tech_stack: 'Python, OpenAI, FastAPI, LangChain',
    image_url: './imageLogo/project_ai_workflow_3d.png',
    images: ['./imageLogo/project_ai_workflow_3d.png', './imageLogo/service_ai_agent.png'],
    cta_label: 'Inspect AI Agents',
    cta_href: '#contact'
  },
  {
    id: 5,
    title: 'Zen Motion Studio',
    category: '3d web',
    category_label: '3D Motion & WebGL',
    description: 'Interactive portfolio with cinematic 60fps WebGL shaders and fluid physics.',
    detailed_explanation: 'GPU-accelerated product showcase combining GLSL shaders, GSAP scroll choreography, and CMS-driven 3D scene presets.',
    modules_count: 9,
    login_panels_count: 2,
    modules_list: ['Custom GLSL Shaders', 'GSAP Scroll Timeline', '3D Asset Optimizer', 'Headless Scene CMS'],
    tech_stack: 'Three.js, GLSL Shaders, GSAP, Canvas',
    image_url: './imageLogo/project_webgl_motion_3d.png',
    images: ['./imageLogo/project_webgl_motion_3d.png', './imageLogo/service_3d_uiux.png'],
    cta_label: 'Experience WebGL',
    cta_href: '#contact'
  },
  {
    id: 6,
    title: 'Jewellery Shop ERP',
    category: 'web demo branding',
    category_label: 'Retail ERP & Live Demo',
    description: 'Full-stack jewellery retail management — inventory, GST billing, customer CRM & live gold/silver rates.',
    detailed_explanation: 'Complete retail jewellery ERP with 4 role login panels (Admin, Billing Cashier, Karigar, Customer), HUID hallmarking, and live MCX rate sync.',
    modules_count: 14,
    login_panels_count: 4,
    modules_list: ['Live Gold Rate POS', 'Barcode & RFID Tagging', 'HUID & Hallmark Ledger', 'Karigar Job-Work', 'GST E-Invoicing'],
    tech_stack: 'React, Node.js, MongoDB, GST API',
    image_url: './imageLogo/service_web_dev.png',
    images: ['./imageLogo/service_web_dev.png', './imageLogo/project_ecommerce_3d.png', './imageLogo/project_analytics_3d.png'],
    cta_label: 'View Live Demo',
    demo_url: 'https://demo-software-web-app-i-os.vercel.app/',
    demo_email: 'admin@gmail.com',
    demo_password: '123456'
  },
  {
    id: 7,
    title: 'Campus360 & MedCare ERP',
    category: 'web mobile ai',
    category_label: 'EdTech & Healthcare ERP',
    description: 'Sector-ready School ERP and Hospital HMS suites with multi-panel role access & mobile portals.',
    detailed_explanation: 'Modular enterprise suites tailored for education and healthcare institutions with 5 role login panels, biometric sync, and automated WhatsApp alerts.',
    modules_count: 15,
    login_panels_count: 5,
    modules_list: ['Multi-Role Login Panels', 'Biometric & RFID Sync', 'Fee / Hospital Billing', 'Parent & Patient App', 'Automated WhatsApp Alerts'],
    tech_stack: 'Next.js, Flutter, PHP 8.4, MySQL',
    image_url: './imageLogo/sector_web_ecosystem.png',
    images: ['./imageLogo/sector_web_ecosystem.png', './imageLogo/service_android_app.png', './imageLogo/service_ai_agent.png'],
    cta_label: 'Explore Sector ERP',
    cta_href: '#contact'
  }
];

if (localStorage.getItem('str_catalog_version') !== '2') {
  localStorage.setItem('str_featured_projects', JSON.stringify(STR_FEATURED_PROJECTS_MASTER));
  localStorage.setItem('str_demos', JSON.stringify(STR_DEMO_PROJECTS));
  localStorage.setItem('str_catalog_version', '2');
}
function initNavbarSpotlightTabs() {
  const list = document.getElementById('navSpotlightList');
  const activeCap = document.getElementById('navSpotActive');
  const hoverKey = document.getElementById('navSpotHover');
  const rimlight = document.getElementById('navSpotRimlight');
  const floor = document.getElementById('navSpotFloor');
  if (!list || !activeCap || !hoverKey) return;

  const tabs = Array.from(list.querySelectorAll('a.nav-glass-pill'));
  if (!tabs.length) return;

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, u) => a + (b - a) * u;
  const mix = (a, b, u) =>
    `rgb(${Math.round(lerp(a[0], b[0], u))},${Math.round(lerp(a[1], b[1], u))},${Math.round(lerp(a[2], b[2], u))})`;

  const TAB_DIM = [71, 85, 105];
  const TAB_LIT = [255, 255, 255];

  let act = Math.max(0, tabs.findIndex(t => t.id === 'navBtnPortfolio'));
  let hov = -1;
  let dirK = 0;
  const L = { x: 0, v: 0, k: 300, c: 0 };
  const R = { x: 0, v: 0, k: 300, c: 0 };
  const HL = { x: 0, v: 0, k: 420, c: 36 };
  const HR = { x: 0, v: 0, k: 420, c: 36 };
  const HO = { x: 0, v: 0, k: 200, c: 26 };
  const FO = { x: 1, v: 0 };
  let BM = 0, pulse = 0, bloomed = true, lastT = null;
  const lit = tabs.map((_, i) => (i === act ? 1 : 0));

  function pull(sp, target, dt) {
    sp.v += (sp.k * (target - sp.x) - sp.c * sp.v) * dt;
    sp.x += sp.v * dt;
  }

  function selectTab(i) {
    if (i < 0 || i >= tabs.length || i === act) return;
    dirK = i > act ? 1 : -1;
    act = i;
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('pointerenter', () => { hov = i; });
    tab.addEventListener('pointerleave', () => { hov = -1; });
    tab.addEventListener('click', () => { selectTab(i); });
  });

  // Sync mobile drawer active pill on click
  const mobPills = Array.from(document.querySelectorAll('#mobileNav .mobile-nav-pill'));
  mobPills.forEach(mp => {
    mp.addEventListener('click', () => {
      mobPills.forEach(x => x.classList.remove('is-spot-active'));
      mp.classList.add('is-spot-active');
    });
  });

  function frame(now) {
    if (document.body.classList.contains('admin-open')) {
      lastT = now / 1000;
      requestAnimationFrame(frame);
      return;
    }
    const T = now / 1000;
    const dt = lastT === null ? 1 / 60 : Math.min(0.04, T - lastT);
    lastT = T;

    const rects = tabs.map(tb => ({ x: tb.offsetLeft, w: tb.offsetWidth }));
    if (rects[0] && rects[0].w > 0) {
      if (L.x === 0 && R.x === 0) {
        L.x = rects[act].x;
        R.x = rects[act].x + rects[act].w;
        HL.x = L.x;
        HR.x = R.x;
        BM = L.x + rects[act].w / 2;
      }

      const targetL = rects[act].x;
      const targetR = rects[act].x + rects[act].w;
      const lead = dirK > 0 ? 'R' : 'L';
      const kL = lead === 'L' ? 230 : 150;
      const kR = lead === 'R' ? 230 : 150;
      L.k += (kL - L.k) * Math.min(1, dt * 6);
      R.k += (kR - R.k) * Math.min(1, dt * 6);
      L.c = 2 * Math.sqrt(L.k);
      R.c = 2 * Math.sqrt(R.k);
      pull(L, targetL, dt);
      pull(R, targetR, dt);

      const hv = hov >= 0 && hov !== act && rects[hov];
      if (hv) {
        pull(HL, rects[hov].x, dt);
        pull(HR, rects[hov].x + rects[hov].w, dt);
      }
      pull(HO, hv ? 1 : 0, dt);

      const speed = Math.abs(L.v) + Math.abs(R.v);
      const fT = speed > 35 ? 0.12 : 1;
      FO.v += (90 * (fT - FO.x) - 17 * FO.v) * dt;
      FO.x += FO.v * dt;
      const f = clamp(FO.x, 0, 1);
      if (FO.x > 0.75 && !bloomed) { bloomed = true; pulse = 1; }
      if (FO.x < 0.4) bloomed = false;
      pulse *= Math.pow(0.12, dt);

      const w = Math.max(10, R.x - L.x);
      const midT = L.x + w / 2;
      BM += (midT - BM) * Math.min(1, dt * 9);

      activeCap.style.left = L.x + 'px';
      activeCap.style.width = w + 'px';
      hoverKey.style.left = HL.x + 'px';
      hoverKey.style.width = Math.max(0, HR.x - HL.x) + 'px';
      hoverKey.style.opacity = clamp(HO.x).toFixed(3);

      if (rimlight) {
        const rw = w * lerp(0.3, 0.9, f);
        rimlight.style.left = (BM - rw / 2) + 'px';
        rimlight.style.width = rw + 'px';
        rimlight.style.opacity = (0.35 + 0.65 * f).toFixed(3);
      }
      if (floor) {
        const fw = w * 1.2;
        floor.style.left = (BM - fw / 2) + 'px';
        floor.style.width = fw + 'px';
        floor.style.background = `radial-gradient(closest-side,rgba(59,130,246,${(0.14 + 0.16 * f + 0.2 * pulse).toFixed(3)}),transparent)`;
      }

      tabs.forEach((tab, i) => {
        const r = rects[i];
        const c = r.x + r.w / 2;
        const cov = clamp(1 - Math.abs(c - (L.x + w / 2)) / (Math.max(1, r.w) * 0.7));
        lit[i] = lit[i] + ((i === act ? 1 : 0) - lit[i]) * Math.min(1, dt * 9);
        const k = Math.max(cov * 0.6, lit[i]);
        const hk = hov === i && i !== act ? 0.35 : 0;
        tab.style.color = mix(TAB_DIM, TAB_LIT, Math.max(k, hk));
        tab.classList.toggle('is-spot-active', i === act);
      });
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

initNavbarSpotlightTabs();

  </script>
</body>
</html>
