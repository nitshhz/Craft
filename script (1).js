/* ═══════════════════════════════════════════════════════════
   CRAFT — Visual Website Builder  |  script.js  v2
   Features: Dark/Light mode, Version History, Edit Panel,
             Animations, 13 categories, 30+ templates
   ═══════════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────────
   TEMPLATE LIBRARY
───────────────────────────────────────────── */
const TEMPLATES = {

  /* ── NAVIGATION ─────────────────────────── */
  navigation: [
    {
      id:'nav-1', name:'Classic Navbar', badge:'free', label:'Navigation',
      editFields:['brand','links','ctaText','bgColor','textColor'],
      html:`<nav class="s-nav" style="background:#fff;">
  <div class="s-logo">✦ Brand</div>
  <a href="#">Home</a><a href="#">About</a><a href="#">Features</a><a href="#">Pricing</a><a href="#">Blog</a>
  <button class="s-cta">Get Started →</button>
</nav>`
    },
    {
      id:'nav-2', name:'Dark Navbar', badge:'free', label:'Navigation',
      html:`<nav style="display:flex;align-items:center;padding:14px 32px;background:#0d0d0f;gap:28px;font-family:'DM Sans',sans-serif;border-bottom:1px solid #222;">
  <div style="font-weight:800;font-size:18px;color:#fff;">✦ Brand</div>
  <a href="#" style="font-size:14px;color:#aaa;text-decoration:none;transition:color .2s;">Home</a>
  <a href="#" style="font-size:14px;color:#aaa;text-decoration:none;">Features</a>
  <a href="#" style="font-size:14px;color:#aaa;text-decoration:none;">Pricing</a>
  <a href="#" style="font-size:14px;color:#aaa;text-decoration:none;">Docs</a>
  <div style="margin-left:auto;display:flex;gap:10px;">
    <button style="background:transparent;border:1px solid #444;color:#fff;padding:7px 16px;border-radius:8px;font-size:13px;cursor:pointer;font-family:inherit;">Sign In</button>
    <button style="background:#ff5f3c;color:#fff;border:none;padding:8px 20px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;">Get Started</button>
  </div>
</nav>`
    },
    {
      id:'nav-3', name:'Centered Logo Nav', badge:'free', label:'Navigation',
      html:`<nav style="display:flex;align-items:center;justify-content:space-between;padding:16px 40px;background:#fff;border-bottom:1px solid #f0f0f0;font-family:'DM Sans',sans-serif;">
  <div style="display:flex;gap:24px;">
    <a href="#" style="font-size:14px;color:#555;text-decoration:none;font-weight:500;">Product</a>
    <a href="#" style="font-size:14px;color:#555;text-decoration:none;font-weight:500;">Solutions</a>
    <a href="#" style="font-size:14px;color:#555;text-decoration:none;font-weight:500;">Pricing</a>
  </div>
  <div style="font-weight:800;font-size:22px;color:#111;">✦ Craft</div>
  <div style="display:flex;gap:12px;align-items:center;">
    <a href="#" style="font-size:14px;color:#555;text-decoration:none;">Login</a>
    <button style="background:#111;color:#fff;border:none;padding:8px 20px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;">Try Free</button>
  </div>
</nav>`
    },
    {
      id:'nav-4', name:'Pro Sticky Mega Nav', badge:'pro', label:'Navigation',
      html:`<nav style="position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;padding:14px 34px;background:rgba(13,13,15,0.95);border-bottom:1px solid rgba(255,255,255,0.08);font-family:'DM Sans',sans-serif;backdrop-filter:blur(8px);">
  <div style="display:flex;align-items:center;gap:18px;"><div style="font-weight:800;font-size:20px;color:#fff;">✦ Craft Pro</div><span style="font-size:11px;color:#ffa559;text-transform:uppercase;font-weight:700;">Pro only</span></div>
  <div style="display:flex;align-items:center;gap:20px;">
    <a href="#" style="font-size:13px;color:#ddd;text-decoration:none;">Features</a>
    <a href="#" style="font-size:13px;color:#ddd;text-decoration:none;">Templates</a>
    <a href="#" style="font-size:13px;color:#ddd;text-decoration:none;">Workflows</a>
    <a href="#" style="font-size:13px;color:#fff;background:#ff5f3c;padding:8px 14px;border-radius:8px;text-decoration:none;">Upgrade</a>
  </div>
</nav>`
    }
  ],

  /* ── HERO ────────────────────────────────── */
  hero: [
    {
      id:'hero-1', name:'Badge + Stats Hero', badge:'free', label:'Hero',
      editFields:['headline','subheadline','badge','ctaText','ctaUrl'],
      html:`<section class="s-hero">
  <div class="s-hero-badge">🚀 Now with AI generation</div>
  <h1>Build your dream<br><span>website today</span></h1>
  <p>Drag, drop, and deploy — no coding required. Create stunning sites in minutes with 100+ beautiful templates.</p>
  <div class="s-hero-btns">
    <button class="s-btn-primary" style="padding:13px 32px;border-radius:10px;font-size:15px;border:none;">Start Building Free</button>
    <button class="s-btn-outline" style="padding:13px 28px;border-radius:10px;font-size:15px;">Watch Demo →</button>
  </div>
  <div class="s-hero-stats">
    <div class="s-hero-stat"><strong>50K+</strong><span>Websites built</span></div>
    <div class="s-hero-stat"><strong>4.9★</strong><span>Average rating</span></div>
    <div class="s-hero-stat"><strong>99.9%</strong><span>Uptime SLA</span></div>
  </div>
</section>`
    },
    {
      id:'hero-2', name:'Split Hero', badge:'free', label:'Hero',
      html:`<section style="display:flex;align-items:stretch;min-height:500px;font-family:'DM Sans',sans-serif;">
  <div style="flex:1;padding:64px 48px;display:flex;flex-direction:column;justify-content:center;">
    <div style="font-size:11px;font-weight:700;letter-spacing:2px;color:#ff5f3c;text-transform:uppercase;margin-bottom:14px;">✦ No-Code Builder</div>
    <h1 style="font-size:50px;font-weight:800;color:#0d0d0f;line-height:1.1;margin-bottom:16px;">Create without<br>limits.</h1>
    <p style="font-size:16px;color:#555;line-height:1.7;max-width:380px;margin-bottom:28px;">Everything you need to go from idea to live site — fast, beautiful, no code required.</p>
    <div style="display:flex;gap:12px;flex-wrap:wrap;">
      <button style="padding:12px 28px;background:#ff5f3c;color:#fff;border:none;border-radius:10px;font-size:15px;font-weight:600;cursor:pointer;font-family:inherit;">Get started free</button>
      <button style="padding:12px 22px;background:transparent;border:2px solid #e5e7eb;color:#333;border-radius:10px;font-size:14px;cursor:pointer;font-family:inherit;">See examples</button>
    </div>
    <div style="display:flex;align-items:center;gap:12px;margin-top:28px;">
      <div style="display:flex;">
        <div style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#667eea,#764ba2);border:2px solid #fff;margin-right:-8px;display:flex;align-items:center;justify-content:center;font-size:11px;color:#fff;font-weight:700;">JD</div>
        <div style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#f093fb,#f5576c);border:2px solid #fff;margin-right:-8px;display:flex;align-items:center;justify-content:center;font-size:11px;color:#fff;font-weight:700;">MS</div>
        <div style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#4facfe,#00f2fe);border:2px solid #fff;display:flex;align-items:center;justify-content:center;font-size:11px;color:#fff;font-weight:700;">AL</div>
      </div>
      <span style="font-size:12px;color:#777;">Loved by <strong style="color:#111;">50,000+</strong> builders</span>
    </div>
  </div>
  <div style="flex:1;background:linear-gradient(135deg,#fef3ee,#ffd7cc);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;">
    <div style="font-size:72px;">✦</div>
    <div style="font-size:14px;color:#ff5f3c;font-weight:700;">Your website here</div>
  </div>
</section>`
    },
    {
      id:'hero-3', name:'Dark Gradient Hero', badge:'pro', label:'Hero',
      html:`<section style="padding:90px 40px;background:linear-gradient(135deg,#0d0d0f 0%,#1a0a2e 50%,#0d1a0f 100%);text-align:center;font-family:'DM Sans',sans-serif;position:relative;overflow:hidden;">
  <div style="position:absolute;top:0;left:0;right:0;bottom:0;background-image:radial-gradient(circle,rgba(255,255,255,.04) 1px,transparent 1px);background-size:24px 24px;pointer-events:none;"></div>
  <div style="position:relative;">
    <div style="display:inline-flex;align-items:center;gap:6px;background:rgba(255,95,60,.1);border:1px solid rgba(255,95,60,.3);border-radius:20px;padding:5px 14px;font-size:12px;color:#ff5f3c;font-weight:600;margin-bottom:24px;">🚀 Now in Beta — Sign up free</div>
    <h1 style="font-size:60px;font-weight:800;color:#fff;line-height:1.05;margin-bottom:18px;">The future of<br><span style="background:linear-gradient(90deg,#ff5f3c,#ffc44d);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">web creation</span></h1>
    <p style="font-size:18px;color:rgba(255,255,255,.5);max-width:520px;margin:0 auto 40px;line-height:1.65;">Build beautiful websites in minutes. No code, no limits, no compromise. Export clean HTML or publish with one click.</p>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:24px;">
      <button style="padding:15px 36px;background:#ff5f3c;border:none;border-radius:10px;color:#fff;font-size:15px;font-weight:700;cursor:pointer;font-family:inherit;">Start for Free</button>
      <button style="padding:15px 28px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.15);border-radius:10px;color:#fff;font-size:15px;font-weight:600;cursor:pointer;font-family:inherit;">View Demo</button>
    </div>
    <p style="font-size:12px;color:rgba(255,255,255,.3);">No credit card required · Free forever plan available</p>
  </div>
</section>`
    },
    {
      id:'hero-4', name:'Minimal Centered Hero', badge:'free', label:'Hero',
      html:`<section style="padding:100px 40px;text-align:center;background:#fff;font-family:'DM Sans',sans-serif;">
  <h1 style="font-size:64px;font-weight:800;color:#111;line-height:1.05;margin-bottom:18px;letter-spacing:-1px;">Design fast.<br>Ship faster.</h1>
  <p style="font-size:18px;color:#666;max-width:460px;margin:0 auto 36px;line-height:1.65;">The simplest way to build a professional website. No code needed.</p>
  <button style="padding:15px 40px;background:#111;color:#fff;border:none;border-radius:12px;font-size:16px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;">Get started — it's free</button>
  <div style="margin-top:40px;display:flex;justify-content:center;gap:32px;flex-wrap:wrap;">
    <span style="font-size:12px;color:#aaa;display:flex;align-items:center;gap:6px;">✓ No credit card required</span>
    <span style="font-size:12px;color:#aaa;display:flex;align-items:center;gap:6px;">✓ Free forever plan</span>
    <span style="font-size:12px;color:#aaa;display:flex;align-items:center;gap:6px;">✓ Export anytime</span>
  </div>
</section>`
    }
  ],

  /* ── FEATURES ────────────────────────────── */
  features: [
    {
      id:'feat-1', name:'6-Card Grid', badge:'free', label:'Features',
      editFields:['heading','subheading','bgColor'],
      html:`<section class="s-features">
  <h2>Everything you need to succeed</h2>
  <p class="s-features-sub">All the tools to build, launch, and grow your website in one place.</p>
  <div class="s-grid-3">
    <div class="s-card"><div class="s-card-icon">🎨</div><span class="s-card-tag">Editor</span><h3>Visual Builder</h3><p>Design pixel-perfect pages with our intuitive drag-and-drop canvas.</p></div>
    <div class="s-card"><div class="s-card-icon">⚡</div><span class="s-card-tag">Performance</span><h3>Lightning Fast</h3><p>Sub-second load times globally with our edge-optimised CDN.</p></div>
    <div class="s-card"><div class="s-card-icon">📱</div><span class="s-card-tag">Responsive</span><h3>Mobile Ready</h3><p>Every layout adapts beautifully to any screen size automatically.</p></div>
    <div class="s-card"><div class="s-card-icon">🔒</div><span class="s-card-tag">Security</span><h3>Secure by Default</h3><p>SSL, DDoS protection and daily backups included on every plan.</p></div>
    <div class="s-card"><div class="s-card-icon">🤖</div><span class="s-card-tag">AI</span><h3>AI Assistant</h3><p>Generate copy, images and entire sections using our built-in AI.</p></div>
    <div class="s-card"><div class="s-card-icon">🔌</div><span class="s-card-tag">Integrations</span><h3>200+ Integrations</h3><p>Connect Stripe, Mailchimp, Zapier and hundreds of other apps.</p></div>
  </div>
</section>`
    },
    {
      id:'feat-2', name:'Icon List', badge:'free', label:'Features',
      html:`<section style="padding:64px 40px;background:#fff;font-family:'DM Sans',sans-serif;">
  <div style="max-width:820px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;">
    <div>
      <div style="font-size:11px;font-weight:700;letter-spacing:2px;color:#ff5f3c;text-transform:uppercase;margin-bottom:12px;">Why Craft?</div>
      <h2 style="font-size:36px;font-weight:800;color:#111;line-height:1.15;margin-bottom:16px;">Built for builders who move fast</h2>
      <p style="font-size:15px;color:#666;line-height:1.7;margin-bottom:28px;">We obsessed over every detail so you don't have to. From first drag to last publish.</p>
      <button style="padding:12px 24px;background:#ff5f3c;color:#fff;border:none;border-radius:9px;font-size:14px;font-weight:600;cursor:pointer;font-family:inherit;">Explore all features</button>
    </div>
    <div style="display:flex;flex-direction:column;gap:20px;">
      <div style="display:flex;align-items:flex-start;gap:14px;"><div style="width:42px;height:42px;border-radius:11px;background:#fff0ec;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;">🧩</div><div><div style="font-size:15px;font-weight:700;color:#111;margin-bottom:3px;">Drag &amp; Drop Editor</div><div style="font-size:13px;color:#666;line-height:1.6;">Build pages visually with zero code</div></div></div>
      <div style="display:flex;align-items:flex-start;gap:14px;"><div style="width:42px;height:42px;border-radius:11px;background:#f0fff4;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;">🚀</div><div><div style="font-size:15px;font-weight:700;color:#111;margin-bottom:3px;">One-Click Publish</div><div style="font-size:13px;color:#666;line-height:1.6;">Deploy to Netlify, Vercel or GitHub in seconds</div></div></div>
      <div style="display:flex;align-items:flex-start;gap:14px;"><div style="width:42px;height:42px;border-radius:11px;background:#eff6ff;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;">📊</div><div><div style="font-size:15px;font-weight:700;color:#111;margin-bottom:3px;">Built-in Analytics</div><div style="font-size:13px;color:#666;line-height:1.6;">Track visitors, clicks and conversion rates</div></div></div>
      <div style="display:flex;align-items:flex-start;gap:14px;"><div style="width:42px;height:42px;border-radius:11px;background:#fdf4ff;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;">🎨</div><div><div style="font-size:15px;font-weight:700;color:#111;margin-bottom:3px;">Custom Branding</div><div style="font-size:13px;color:#666;line-height:1.6;">Fonts, colors and themes all editable</div></div></div>
    </div>
  </div>
</section>`
    },
    {
      id:'feat-3', name:'Alternating Features', badge:'free', label:'Features',
      html:`<section style="padding:64px 40px;background:#f9fafb;font-family:'DM Sans',sans-serif;">
  <h2 style="text-align:center;font-size:32px;font-weight:800;color:#111;margin-bottom:48px;">Features that matter</h2>
  <div style="max-width:820px;margin:0 auto;display:flex;flex-direction:column;gap:48px;">
    <div style="display:flex;align-items:center;gap:40px;">
      <div style="flex:1;background:linear-gradient(135deg,#fff0ec,#ffd7cc);border-radius:16px;height:180px;display:flex;align-items:center;justify-content:center;font-size:60px;">🎨</div>
      <div style="flex:1;"><span style="background:#fff0ec;color:#ff5f3c;border-radius:20px;padding:3px 12px;font-size:11px;font-weight:700;">DESIGN</span><h3 style="font-size:24px;font-weight:800;color:#111;margin:10px 0 8px;">Visual drag-and-drop editor</h3><p style="font-size:14px;color:#666;line-height:1.7;">Build stunning layouts without writing a single line of code. Full control over every element.</p></div>
    </div>
    <div style="display:flex;align-items:center;gap:40px;flex-direction:row-reverse;">
      <div style="flex:1;background:linear-gradient(135deg,#f0fff4,#c6f6d5);border-radius:16px;height:180px;display:flex;align-items:center;justify-content:center;font-size:60px;">🚀</div>
      <div style="flex:1;"><span style="background:#f0fff4;color:#16a34a;border-radius:20px;padding:3px 12px;font-size:11px;font-weight:700;">DEPLOY</span><h3 style="font-size:24px;font-weight:800;color:#111;margin:10px 0 8px;">One-click global deployment</h3><p style="font-size:14px;color:#666;line-height:1.7;">Push to Netlify, Vercel, or GitHub Pages with a single click. Your site live in under 60 seconds.</p></div>
    </div>
  </div>
</section>`
    },
    {
      id:'feat-4', name:'Pro AI Feature Grid', badge:'pro', label:'Features',
      html:`<section style="padding:64px 40px;background:#111620;color:#eef0ff;font-family:'DM Sans',sans-serif;">
  <h2 style="text-align:center;font-size:32px;font-weight:800;margin-bottom:18px;">Pro Features & Smart Blocks</h2>
  <p style="text-align:center;font-size:14px;color:#b9bed1;margin-bottom:28px;">Exclusive to Pro: interactive, context-aware sections with live settings and autosuggest content.</p>
  <div style="max-width:1040px;margin:0 auto;display:grid;grid-template-columns:repeat(3,minmax(220px,1fr));gap:16px;">
    <div style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:18px;">
      <div style="font-size:28px;margin-bottom:10px;">🧠</div>
      <h3 style="font-size:17px;font-weight:700;color:#fff;">Context-aware AI Block</h3>
      <p style="font-size:13px;color:#b0b9cd;line-height:1.5;">Generates page copy based on your project type and user input automatically.</p>
    </div>
    <div style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:18px;">
      <div style="font-size:28px;margin-bottom:10px;">⚙️</div>
      <h3 style="font-size:17px;font-weight:700;color:#fff;">Advanced Layout Grid</h3>
      <p style="font-size:13px;color:#b0b9cd;line-height:1.5;">Drag & adjust responsive custom grids with 6+ breakpoints and tied spacing controls.</p>
    </div>
    <div style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:18px;">
      <div style="font-size:28px;margin-bottom:10px;">🔐</div>
      <h3 style="font-size:17px;font-weight:700;color:#fff;">Members-only Section</h3>
      <p style="font-size:13px;color:#b0b9cd;line-height:1.5;">Add protected content sections only accessible after signup or login.</p>
    </div>
  </div>
</section>`
    }
  ],

  /* ── STATS ───────────────────────────────── */
  stats: [
    {
      id:'stats-1', name:'4-Column Stats', badge:'free', label:'Stats',
      editFields:['heading'],
      html:`<section class="s-stats">
  <h2 style="text-align:center;font-size:30px;font-weight:800;color:#111;margin-bottom:36px;">Trusted by creators worldwide</h2>
  <div class="s-stats-grid">
    <div class="s-stat-box"><div class="s-stat-num">50K+</div><div class="s-stat-label">Active websites</div><div class="s-stat-desc">and growing daily</div></div>
    <div class="s-stat-box"><div class="s-stat-num">4.9★</div><div class="s-stat-label">Average rating</div><div class="s-stat-desc">across 3,000+ reviews</div></div>
    <div class="s-stat-box"><div class="s-stat-num">200+</div><div class="s-stat-label">Templates available</div><div class="s-stat-desc">free and premium</div></div>
    <div class="s-stat-box"><div class="s-stat-num">99.9%</div><div class="s-stat-label">Uptime guarantee</div><div class="s-stat-desc">powered by global CDN</div></div>
  </div>
</section>`
    },
    {
      id:'stats-2', name:'Dark Stats Banner', badge:'free', label:'Stats',
      html:`<section style="padding:56px 40px;background:#0d0d0f;font-family:'DM Sans',sans-serif;">
  <div style="max-width:900px;margin:0 auto;display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:#222;">
    <div style="background:#0d0d0f;padding:36px 32px;text-align:center;">
      <div style="font-size:48px;font-weight:800;color:#ff5f3c;margin-bottom:8px;">50K+</div>
      <div style="font-size:14px;color:#fff;font-weight:600;margin-bottom:4px;">Websites built</div>
      <div style="font-size:12px;color:#555;">by teams of all sizes</div>
    </div>
    <div style="background:#0d0d0f;padding:36px 32px;text-align:center;">
      <div style="font-size:48px;font-weight:800;color:#5cf0b2;margin-bottom:8px;">2M+</div>
      <div style="font-size:14px;color:#fff;font-weight:600;margin-bottom:4px;">Pages published</div>
      <div style="font-size:12px;color:#555;">every single day</div>
    </div>
    <div style="background:#0d0d0f;padding:36px 32px;text-align:center;">
      <div style="font-size:48px;font-weight:800;color:#ffc44d;margin-bottom:8px;">99.9%</div>
      <div style="font-size:14px;color:#fff;font-weight:600;margin-bottom:4px;">Uptime SLA</div>
      <div style="font-size:12px;color:#555;">backed by our guarantee</div>
    </div>
  </div>
</section>`
    },
    {
      id:'stats-3', name:'Pro Live KPIs', badge:'pro', label:'Stats',
      html:`<section style="padding:56px 40px;background:#0a0f1f;font-family:'DM Sans',sans-serif;color:#f0f5ff;">
  <h2 style="text-align:center;font-size:32px;font-weight:800;margin-bottom:20px;">Pro Live Analytics</h2>
  <div style="max-width:900px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:14px;">
    <div style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:16px;text-align:center;">
      <div style="font-size:32px;font-weight:800;color:#7bf0c6;">+24%</div>
      <div style="font-size:12px;color:#a8b8d6;">Conversion rate</div>
    </div>
    <div style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:16px;text-align:center;">
      <div style="font-size:32px;font-weight:800;color:#ffdd76;">1.2M</div>
      <div style="font-size:12px;color:#a8b8d6;">Page views</div>
    </div>
    <div style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:16px;text-align:center;">
      <div style="font-size:32px;font-weight:800;color:#ff7d8f;">99.9%</div>
      <div style="font-size:12px;color:#a8b8d6;">Uptime</div>
    </div>
    <div style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:16px;text-align:center;">
      <div style="font-size:32px;font-weight:800;color:#a7c5ff;">4.9★</div>
      <div style="font-size:12px;color:#a8b8d6;">Customer satisfaction</div>
    </div>
  </div>
</section>`
    }
  ],

  /* ── PRICING ─────────────────────────────── */
  pricing: [
    {
      id:'price-1', name:'3-Tier Pricing', badge:'free', label:'Pricing',
      editFields:['heading','subheading'],
      html:`<section class="s-pricing">
  <h2>Simple, transparent pricing</h2>
  <p class="s-pricing-sub">No hidden fees. No surprises. Cancel anytime.</p>
  <div class="s-plans">
    <div class="s-plan">
      <div class="s-plan-name">Starter</div>
      <div class="s-plan-price">$0<span>/mo</span></div>
      <ul class="s-plan-features"><li>1 website</li><li>1GB storage</li><li>craft.site domain</li><li>Basic templates</li><li>Community support</li></ul>
      <button class="s-plan-btn">Get Started Free</button>
    </div>
    <div class="s-plan highlighted">
      <div class="s-plan-badge">MOST POPULAR</div>
      <div class="s-plan-name">Pro</div>
      <div class="s-plan-price">$19<span>/mo</span></div>
      <ul class="s-plan-features"><li>10 websites</li><li>20GB storage</li><li>Custom domain</li><li>All templates</li><li>Priority support</li></ul>
      <button class="s-plan-btn">Start 14-day Trial</button>
    </div>
    <div class="s-plan">
      <div class="s-plan-name">Agency</div>
      <div class="s-plan-price">$49<span>/mo</span></div>
      <ul class="s-plan-features"><li>Unlimited sites</li><li>100GB storage</li><li>White-label</li><li>Team access</li><li>Dedicated support</li></ul>
      <button class="s-plan-btn">Contact Sales</button>
    </div>
  </div>
</section>`
    },
    {
      id:'price-2', name:'2-Tier Pricing', badge:'free', label:'Pricing',
      html:`<section style="padding:64px 40px;background:#f9fafb;font-family:'DM Sans',sans-serif;">
  <h2 style="text-align:center;font-size:32px;font-weight:800;color:#111;margin-bottom:8px;">Start free, scale anytime</h2>
  <p style="text-align:center;color:#666;margin-bottom:40px;font-size:14px;">No credit card required for the free plan.</p>
  <div style="display:flex;gap:24px;justify-content:center;max-width:620px;margin:0 auto;">
    <div style="flex:1;background:#fff;border-radius:18px;padding:32px;border:2px solid #f0f0f0;">
      <div style="font-size:12px;font-weight:700;color:#888;letter-spacing:1px;text-transform:uppercase;margin-bottom:8px;">Free Forever</div>
      <div style="font-size:46px;font-weight:800;color:#111;margin-bottom:16px;">$0</div>
      <ul style="list-style:none;padding:0;margin:0 0 24px;display:flex;flex-direction:column;gap:9px;"><li style="font-size:13px;color:#555;display:flex;gap:8px;">✓ 1 Website</li><li style="font-size:13px;color:#555;display:flex;gap:8px;">✓ 1GB Storage</li><li style="font-size:13px;color:#555;display:flex;gap:8px;">✓ craft.site domain</li><li style="font-size:13px;color:#555;display:flex;gap:8px;">✓ Basic templates</li></ul>
      <button style="width:100%;padding:12px;background:#f3f4f6;border:2px solid #e5e7eb;border-radius:9px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;">Get Started Free</button>
    </div>
    <div style="flex:1;background:#0d0d0f;border-radius:18px;padding:32px;border:2px solid #ff5f3c;">
      <div style="font-size:12px;font-weight:700;color:#ff5f3c;letter-spacing:1px;text-transform:uppercase;margin-bottom:8px;">Pro</div>
      <div style="font-size:46px;font-weight:800;color:#fff;margin-bottom:16px;">$19<span style="font-size:16px;font-weight:400;color:#aaa;">/mo</span></div>
      <ul style="list-style:none;padding:0;margin:0 0 24px;display:flex;flex-direction:column;gap:9px;"><li style="font-size:13px;color:#aaa;display:flex;gap:8px;">✓ Unlimited Sites</li><li style="font-size:13px;color:#aaa;display:flex;gap:8px;">✓ 20GB Storage</li><li style="font-size:13px;color:#aaa;display:flex;gap:8px;">✓ Custom Domain</li><li style="font-size:13px;color:#aaa;display:flex;gap:8px;">✓ Priority support</li></ul>
      <button style="width:100%;padding:12px;background:#ff5f3c;border:none;border-radius:9px;font-size:13px;font-weight:700;color:#fff;cursor:pointer;font-family:inherit;">Start Free Trial</button>
    </div>
  </div>
</section>`
    },
    {
      id:'price-3', name:'Toggle Monthly/Yearly', badge:'pro', label:'Pricing',
      html:`<section style="padding:64px 40px;background:#fff;font-family:'DM Sans',sans-serif;">
  <h2 style="text-align:center;font-size:32px;font-weight:800;color:#111;margin-bottom:8px;">Pricing that scales with you</h2>
  <div style="display:flex;align-items:center;justify-content:center;gap:12px;margin:20px 0 40px;">
    <span style="font-size:14px;color:#555;">Monthly</span>
    <div onclick="this.classList.toggle('on');var spans=this.closest('section').querySelectorAll('.p-m,.p-y');spans.forEach(function(s){s.style.display=s.classList.contains('p-m')?(this.classList.contains('on')?'none':'inline'):(this.classList.contains('on')?'inline':'none')}.bind(this));" style="width:48px;height:26px;background:#ff5f3c;border-radius:13px;cursor:pointer;position:relative;transition:background .2s;"><div style="width:20px;height:20px;background:#fff;border-radius:50%;position:absolute;top:3px;left:3px;transition:transform .25s;"></div></div>
    <span style="font-size:14px;color:#555;">Yearly <span style="background:#fff0ec;color:#ff5f3c;border-radius:20px;padding:2px 8px;font-size:11px;font-weight:700;">-20%</span></span>
  </div>
  <div style="display:flex;gap:20px;justify-content:center;flex-wrap:wrap;">
    <div style="background:#f9fafb;border-radius:18px;padding:28px 24px;border:2px solid #f0f0f0;width:220px;text-align:center;">
      <div style="font-size:13px;font-weight:700;color:#888;text-transform:uppercase;letter-spacing:1px;margin-bottom:10px;">Starter</div>
      <div style="font-size:40px;font-weight:800;color:#111;"><span class="p-m">$0</span><span class="p-y" style="display:none;">$0</span></div>
      <button style="width:100%;padding:10px;margin-top:20px;background:#f3f4f6;border:2px solid #e5e7eb;border-radius:9px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;">Free Forever</button>
    </div>
    <div style="background:#0d0d0f;border-radius:18px;padding:28px 24px;border:2px solid #ff5f3c;width:220px;text-align:center;">
      <div style="font-size:13px;font-weight:700;color:#ff5f3c;text-transform:uppercase;letter-spacing:1px;margin-bottom:10px;">Pro</div>
      <div style="font-size:40px;font-weight:800;color:#fff;"><span class="p-m">$19</span><span class="p-y" style="display:none;">$15</span><span style="font-size:15px;font-weight:400;color:#aaa;">/mo</span></div>
      <button style="width:100%;padding:10px;margin-top:20px;background:#ff5f3c;border:none;border-radius:9px;font-size:13px;font-weight:700;color:#fff;cursor:pointer;font-family:inherit;">Start Trial</button>
    </div>
    <div style="background:#f9fafb;border-radius:18px;padding:28px 24px;border:2px solid #f0f0f0;width:220px;text-align:center;">
      <div style="font-size:13px;font-weight:700;color:#888;text-transform:uppercase;letter-spacing:1px;margin-bottom:10px;">Agency</div>
      <div style="font-size:40px;font-weight:800;color:#111;"><span class="p-m">$49</span><span class="p-y" style="display:none;">$39</span><span style="font-size:15px;font-weight:400;color:#888;">/mo</span></div>
      <button style="width:100%;padding:10px;margin-top:20px;background:#111;border:none;border-radius:9px;font-size:13px;font-weight:700;color:#fff;cursor:pointer;font-family:inherit;">Contact Sales</button>
    </div>
  </div>
</section>`
    }
  ],

  /* ── TESTIMONIALS ────────────────────────── */
  testimonials: [
    {
      id:'testi-1', name:'4-Card Grid', badge:'free', label:'Testimonials',
      html:`<section class="s-testimonials">
  <h2>Loved by thousands</h2>
  <p class="s-testimonials-sub">Don't just take our word for it — hear from real Craft users.</p>
  <div class="s-testi-grid">
    <div class="s-testi-card"><div class="s-testi-stars">★★★★★</div><p class="s-testi-text">"I built my entire portfolio in under an hour. The templates are stunning and everything just works."</p><div class="s-testi-author"><div class="s-testi-avatar">JD</div><div><div class="s-testi-name">Jane Doe</div><div class="s-testi-role">Freelance Designer</div></div></div></div>
    <div class="s-testi-card"><div class="s-testi-stars">★★★★★</div><p class="s-testi-text">"We moved our entire agency's client sites to Craft. The publish flow is ridiculously smooth."</p><div class="s-testi-author"><div class="s-testi-avatar">MS</div><div><div class="s-testi-name">Mark Smith</div><div class="s-testi-role">Agency Owner</div></div></div></div>
    <div class="s-testi-card"><div class="s-testi-stars">★★★★★</div><p class="s-testi-text">"No other builder comes close for the price. The Pro plan pays for itself with the first project."</p><div class="s-testi-author"><div class="s-testi-avatar">AL</div><div><div class="s-testi-name">Amy Lin</div><div class="s-testi-role">Startup Founder</div></div></div></div>
    <div class="s-testi-card"><div class="s-testi-stars">★★★★★</div><p class="s-testi-text">"The mobile preview and responsive layouts saved me enormous time. Absolutely love this tool."</p><div class="s-testi-author"><div class="s-testi-avatar">RK</div><div><div class="s-testi-name">Raj Kumar</div><div class="s-testi-role">Indie Developer</div></div></div></div>
  </div>
</section>`
    },
    {
      id:'testi-2', name:'Large Featured Quote', badge:'free', label:'Testimonials',
      html:`<section style="padding:72px 40px;background:#f9fafb;font-family:'DM Sans',sans-serif;">
  <div style="max-width:700px;margin:0 auto;text-align:center;">
    <div style="font-size:48px;color:#ff5f3c;line-height:1;margin-bottom:16px;">"</div>
    <p style="font-size:22px;font-weight:500;color:#111;line-height:1.6;margin-bottom:28px;font-style:italic;">Craft completely changed how our team builds client websites. What used to take a week now takes a day. The builder is intuitive, the templates are gorgeous, and one-click deploy is a game changer.</p>
    <div style="display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:32px;">
      <div style="width:48px;height:48px;border-radius:50%;background:linear-gradient(135deg,#667eea,#764ba2);display:flex;align-items:center;justify-content:center;font-weight:700;color:#fff;font-size:16px;">SA</div>
      <div style="text-align:left;"><div style="font-size:15px;font-weight:700;color:#111;">Sarah Anderson</div><div style="font-size:13px;color:#888;">Creative Director, Studio3 Agency</div></div>
    </div>
    <div style="display:flex;justify-content:center;gap:24px;flex-wrap:wrap;">
      <div style="text-align:center;"><div style="font-size:24px;font-weight:800;color:#ff5f3c;">40%</div><div style="font-size:12px;color:#888;">faster delivery</div></div>
      <div style="text-align:center;"><div style="font-size:24px;font-weight:800;color:#ff5f3c;">3x</div><div style="font-size:12px;color:#888;">more projects</div></div>
      <div style="text-align:center;"><div style="font-size:24px;font-weight:800;color:#ff5f3c;">100%</div><div style="font-size:12px;color:#888;">client satisfaction</div></div>
    </div>
  </div>
</section>`
    },
    {
      id:'testi-3', name:'Pro Video Testimonial', badge:'pro', label:'Testimonials',
      html:`<section style="padding:72px 40px;background:#0f172a;color:#fff;font-family:'DM Sans',sans-serif;">
  <h2 style="text-align:center;font-size:32px;font-weight:800;margin-bottom:20px;">What Pro customers say</h2>
  <div style="max-width:860px;margin:0 auto;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:20px;text-align:center;">
    <div style="font-size:16px;margin-bottom:16px;">"Craft Pro allowed us to launch 12 client sites in 6 weeks with consistent quality."</div>
    <div style="display:flex;gap:10px;justify-content:center;align-items:center;"><div style="background:#111a2f;padding:8px 12px;border-radius:8px;font-weight:700;">▶</div><span style="font-size:12px;color:#bfc7dc;">Play video case study</span></div>
  </div>
</section>`
    }
  ],

  /* ── TEAM ────────────────────────────────── */
  team: [
    {
      id:'team-1', name:'4-Column Team', badge:'free', label:'Team',
      html:`<section class="s-team">
  <h2>Meet the team</h2>
  <p class="s-team-sub">The brilliant people behind Craft.</p>
  <div class="s-team-grid">
    <div class="s-team-card"><div class="s-team-avatar" style="background:linear-gradient(135deg,#667eea,#764ba2);">AJ</div><div class="s-team-name">Alex Johnson</div><div class="s-team-role">CEO &amp; Founder</div><div class="s-team-links"><a href="#" class="s-team-link">🐦</a><a href="#" class="s-team-link">💼</a></div></div>
    <div class="s-team-card"><div class="s-team-avatar" style="background:linear-gradient(135deg,#f093fb,#f5576c);">SM</div><div class="s-team-name">Sarah Miller</div><div class="s-team-role">Head of Design</div><div class="s-team-links"><a href="#" class="s-team-link">🐦</a><a href="#" class="s-team-link">💼</a></div></div>
    <div class="s-team-card"><div class="s-team-avatar" style="background:linear-gradient(135deg,#4facfe,#00f2fe);">RK</div><div class="s-team-name">Raj Kumar</div><div class="s-team-role">Lead Engineer</div><div class="s-team-links"><a href="#" class="s-team-link">🐦</a><a href="#" class="s-team-link">💼</a></div></div>
    <div class="s-team-card"><div class="s-team-avatar" style="background:linear-gradient(135deg,#43e97b,#38f9d7);">LC</div><div class="s-team-name">Lisa Chen</div><div class="s-team-role">Product Manager</div><div class="s-team-links"><a href="#" class="s-team-link">🐦</a><a href="#" class="s-team-link">💼</a></div></div>
  </div>
</section>`
    },
    {
      id:'team-2', name:'Compact Team List', badge:'free', label:'Team',
      html:`<section style="padding:64px 40px;background:#fff;font-family:'DM Sans',sans-serif;">
  <h2 style="text-align:center;font-size:32px;font-weight:800;color:#111;margin-bottom:40px;">Our leadership</h2>
  <div style="max-width:640px;margin:0 auto;display:flex;flex-direction:column;gap:16px;">
    <div style="display:flex;align-items:center;gap:16px;padding:18px;background:#f9fafb;border-radius:14px;border:1px solid #f0f0f0;transition:all .2s;">
      <div style="width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#667eea,#764ba2);display:flex;align-items:center;justify-content:center;font-weight:700;color:#fff;font-size:18px;flex-shrink:0;">AJ</div>
      <div style="flex:1;"><div style="font-size:16px;font-weight:700;color:#111;">Alex Johnson</div><div style="font-size:13px;color:#888;">CEO &amp; Co-Founder · Previously at Google</div></div>
      <div style="display:flex;gap:8px;"><span style="background:#fff0ec;color:#ff5f3c;border-radius:20px;padding:3px 10px;font-size:11px;font-weight:600;">Founder</span></div>
    </div>
    <div style="display:flex;align-items:center;gap:16px;padding:18px;background:#f9fafb;border-radius:14px;border:1px solid #f0f0f0;">
      <div style="width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#f093fb,#f5576c);display:flex;align-items:center;justify-content:center;font-weight:700;color:#fff;font-size:18px;flex-shrink:0;">SM</div>
      <div style="flex:1;"><div style="font-size:16px;font-weight:700;color:#111;">Sarah Miller</div><div style="font-size:13px;color:#888;">Head of Design · Previously at Figma</div></div>
      <div style="display:flex;gap:8px;"><span style="background:#eff6ff;color:#3b82f6;border-radius:20px;padding:3px 10px;font-size:11px;font-weight:600;">Design</span></div>
    </div>
    <div style="display:flex;align-items:center;gap:16px;padding:18px;background:#f9fafb;border-radius:14px;border:1px solid #f0f0f0;">
      <div style="width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#4facfe,#00f2fe);display:flex;align-items:center;justify-content:center;font-weight:700;color:#fff;font-size:18px;flex-shrink:0;">RK</div>
      <div style="flex:1;"><div style="font-size:16px;font-weight:700;color:#111;">Raj Kumar</div><div style="font-size:13px;color:#888;">Lead Engineer · Previously at Vercel</div></div>
      <div style="display:flex;gap:8px;"><span style="background:#f0fff4;color:#16a34a;border-radius:20px;padding:3px 10px;font-size:11px;font-weight:600;">Engineering</span></div>
    </div>
  </div>
</section>`
    },
    {
      id:'team-3', name:'Pro Team Spotlight', badge:'pro', label:'Team',
      html:`<section style="padding:64px 40px;background:#111a30;color:#eef2ff;font-family:'DM Sans',sans-serif;">
  <h2 style="text-align:center;font-size:32px;font-weight:800;margin-bottom:18px;">Pro team spotlight</h2>
  <p style="text-align:center;font-size:14px;color:#9fadcc;margin-bottom:28px;">Highlight your company leaders, advisors and network with SEO-friendly profiles.</p>
  <div style="max-width:900px;margin:0 auto;display:grid;grid-template-columns:repeat(3,minmax(220px,1fr));gap:14px;">
    <div style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:16px;text-align:center;"><div style="font-size:30px;margin-bottom:10px;">👩‍💻</div><div style="font-weight:700;font-size:15px;color:#fff;">Sara Lee</div><div style="font-size:11px;color:#9ab0d0;">VP Product</div><p style="font-size:12px;color:#b4c3de;margin-top:8px;">Leads product and growth for Craft Pro.</p></div>
    <div style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:16px;text-align:center;"><div style="font-size:30px;margin-bottom:10px;">🧠</div><div style="font-weight:700;font-size:15px;color:#fff;">Kunal Shah</div><div style="font-size:11px;color:#9ab0d0;">CTO</div><p style="font-size:12px;color:#b4c3de;margin-top:8px;">Architect of the AI building assistant for Pro customers.</p></div>
    <div style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:16px;text-align:center;"><div style="font-size:30px;margin-bottom:10px;">💼</div><div style="font-weight:700;font-size:15px;color:#fff;">Mia Gomez</div><div style="font-size:11px;color:#9ab0d0;">Customer Success</div><p style="font-size:12px;color:#b4c3de;margin-top:8px;">Ensures Pro teams ship fast and stay on brand.</p></div>
  </div>
</section>`
    }
  ],

  /* ── GALLERY ─────────────────────────────── */
  gallery: [
    {
      id:'gallery-1', name:'Masonry Grid', badge:'free', label:'Gallery',
      html:`<section class="s-gallery">
  <h2>Our work</h2>
  <p class="s-gallery-sub">A selection of projects built with Craft.</p>
  <div class="s-gallery-grid">
    <div class="s-gallery-item"><div class="s-gallery-item-inner" style="background:linear-gradient(135deg,#fef3ee,#ffd7cc);">🌅</div></div>
    <div class="s-gallery-item"><div class="s-gallery-item-inner" style="background:linear-gradient(135deg,#eff6ff,#bfdbfe);">🏙️</div></div>
    <div class="s-gallery-item"><div class="s-gallery-item-inner" style="background:linear-gradient(135deg,#f0fff4,#c6f6d5);">🌿</div></div>
    <div class="s-gallery-item"><div class="s-gallery-item-inner" style="background:linear-gradient(135deg,#fdf4ff,#e9d5ff);">✨</div></div>
    <div class="s-gallery-item"><div class="s-gallery-item-inner" style="background:linear-gradient(135deg,#fff7ed,#fed7aa);">🔥</div></div>
    <div class="s-gallery-item"><div class="s-gallery-item-inner" style="background:linear-gradient(135deg,#f0f9ff,#bae6fd);">🌊</div></div>
  </div>
</section>`
    },
    {
      id:'gallery-2', name:'Featured Work', badge:'free', label:'Gallery',
      html:`<section style="padding:64px 40px;background:#0d0d0f;font-family:'DM Sans',sans-serif;">
  <h2 style="text-align:center;font-size:32px;font-weight:800;color:#fff;margin-bottom:8px;">Featured projects</h2>
  <p style="text-align:center;color:#666;margin-bottom:40px;font-size:14px;">Handpicked work from our community</p>
  <div style="display:grid;grid-template-columns:2fr 1fr 1fr;gap:12px;max-width:900px;margin:0 auto;">
    <div style="grid-row:span 2;background:linear-gradient(135deg,#1a0a2e,#2d1458);border-radius:16px;min-height:300px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px;cursor:pointer;transition:transform .3s;overflow:hidden;">
      <span style="font-size:64px;">🚀</span><span style="font-size:13px;color:rgba(255,255,255,.5);">Launch Campaign</span>
    </div>
    <div style="background:linear-gradient(135deg,#0a2e1a,#14582d);border-radius:16px;min-height:140px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:6px;cursor:pointer;">
      <span style="font-size:40px;">🌿</span><span style="font-size:12px;color:rgba(255,255,255,.5);">Portfolio</span>
    </div>
    <div style="background:linear-gradient(135deg,#2e0a0a,#5c1414);border-radius:16px;min-height:140px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:6px;cursor:pointer;">
      <span style="font-size:40px;">🔥</span><span style="font-size:12px;color:rgba(255,255,255,.5);">Product Site</span>
    </div>
    <div style="background:linear-gradient(135deg,#0a1a2e,#143c58);border-radius:16px;min-height:140px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:6px;cursor:pointer;">
      <span style="font-size:40px;">🌊</span><span style="font-size:12px;color:rgba(255,255,255,.5);">Agency</span>
    </div>
    <div style="background:linear-gradient(135deg,#1a2e0a,#3a5814);border-radius:16px;min-height:140px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:6px;cursor:pointer;">
      <span style="font-size:40px;">✨</span><span style="font-size:12px;color:rgba(255,255,255,.5);">SaaS Landing</span>
    </div>
  </div>
</section>`
    },
    {
      id:'gallery-3', name:'Pro Animated Gallery', badge:'pro', label:'Gallery',
      html:`<section style="padding:64px 40px;background:#0d1224;font-family:'DM Sans',sans-serif;color:#fff;">
  <h2 style="text-align:center;font-size:32px;font-weight:800;margin-bottom:20px;">Pro Visual Gallery</h2>
  <div style="max-width:930px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:14px;">
    <div style="height:160px;border-radius:12px;background:linear-gradient(145deg,#0a56ff,#2d3cb7);display:flex;align-items:center;justify-content:center;">🎬</div>
    <div style="height:160px;border-radius:12px;background:linear-gradient(145deg,#ff5f3c,#d4418f);display:flex;align-items:center;justify-content:center;">🏙</div>
    <div style="height:160px;border-radius:12px;background:linear-gradient(145deg,#38bdf8,#0f4f86);display:flex;align-items:center;justify-content:center;">🛍️</div>
    <div style="height:160px;border-radius:12px;background:linear-gradient(145deg,#16a34a,#0f6348);display:flex;align-items:center;justify-content:center;">📱</div>
  </div>
  <p style="text-align:center;color:#9ba8cc;margin-top:14px;">Pro-only dynamic hover effects & image lightbox ready.</p>
</section>`
    }
  ],

  /* ── FAQ ─────────────────────────────────── */
  faq: [
    {
      id:'faq-1', name:'Accordion FAQ', badge:'free', label:'FAQ',
      editFields:['heading'],
      html:`<section class="s-faq">
  <h2>Frequently asked questions</h2>
  <p class="s-faq-sub">Can't find the answer? <a href="#" style="color:#ff5f3c;">Contact our support team →</a></p>
  <div class="s-faq-list">
    <details class="s-faq-item"><summary>Do I need coding experience to use Craft?</summary><p>Not at all! Craft is designed for everyone. If you can point and click, you can build a professional website. Our drag-and-drop editor handles all the complexity.</p></details>
    <details class="s-faq-item"><summary>Can I use my own custom domain?</summary><p>Yes! On the Pro plan you can connect any domain you own. We'll handle the DNS configuration and SSL certificate automatically — no technical knowledge needed.</p></details>
    <details class="s-faq-item"><summary>How does one-click publishing work?</summary><p>We integrate directly with Netlify, Vercel and GitHub Pages. Click Publish, pick your platform, authorise once, and your site goes live in under 60 seconds with a CDN-backed URL.</p></details>
    <details class="s-faq-item"><summary>Can I export my code at any time?</summary><p>Absolutely. Export clean, standards-compliant HTML, CSS and JavaScript any time — no vendor lock-in, ever. Your code is always yours.</p></details>
    <details class="s-faq-item"><summary>What happens if I cancel my subscription?</summary><p>Your sites stay live on the free plan. You retain access to all your projects and can export your code. We never delete your work.</p></details>
  </div>
</section>`
    },
    {
      id:'faq-2', name:'Two-Column FAQ', badge:'free', label:'FAQ',
      html:`<section style="padding:64px 40px;background:#fff;font-family:'DM Sans',sans-serif;">
  <h2 style="text-align:center;font-size:32px;font-weight:800;color:#111;margin-bottom:40px;">Common questions</h2>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;max-width:860px;margin:0 auto;">
    <div style="padding:22px;background:#f9fafb;border-radius:14px;border:1px solid #f0f0f0;">
      <h3 style="font-size:15px;font-weight:700;color:#111;margin-bottom:8px;">Is there a free plan?</h3>
      <p style="font-size:13px;color:#666;line-height:1.7;">Yes — our Starter plan is free forever. Build one site, export your code, and publish to craft.site with no time limit.</p>
    </div>
    <div style="padding:22px;background:#f9fafb;border-radius:14px;border:1px solid #f0f0f0;">
      <h3 style="font-size:15px;font-weight:700;color:#111;margin-bottom:8px;">Can I build e-commerce sites?</h3>
      <p style="font-size:13px;color:#666;line-height:1.7;">Absolutely. Add product pages, a cart, and Stripe checkout using our E-commerce section templates on Pro and Agency plans.</p>
    </div>
    <div style="padding:22px;background:#f9fafb;border-radius:14px;border:1px solid #f0f0f0;">
      <h3 style="font-size:15px;font-weight:700;color:#111;margin-bottom:8px;">How many pages can I create?</h3>
      <p style="font-size:13px;color:#666;line-height:1.7;">No page limits on any plan. Build as many pages as your project needs — we won't cap your creativity.</p>
    </div>
    <div style="padding:22px;background:#f9fafb;border-radius:14px;border:1px solid #f0f0f0;">
      <h3 style="font-size:15px;font-weight:700;color:#111;margin-bottom:8px;">Is my data secure?</h3>
      <p style="font-size:13px;color:#666;line-height:1.7;">Yes. All sites are served over HTTPS, and your project data is encrypted at rest. We're SOC 2 Type II compliant.</p>
    </div>
  </div>
</section>`
    },
    {
      id:'faq-3', name:'Pro Search FAQ', badge:'pro', label:'FAQ',
      html:`<section style="padding:64px 40px;background:#fff;font-family:'DM Sans',sans-serif;">
  <h2 style="text-align:center;font-size:32px;font-weight:800;color:#111;margin-bottom:14px;">Pro FAQ with instant search</h2>
  <div style="max-width:780px;margin:0 auto;display:flex;flex-direction:column;gap:12px;">  
    <input type="text" placeholder="Search FAQ..." style="padding:12px 14px;border:1px solid #dfe3ea;border-radius:10px;font-size:14px;" disabled>
    <p style="font-size:13px;color:#6b7280;">Search is available for Pro users with AI-powered answer recommendations.</p>
  </div>
  <div style="margin-top:24px;display:grid;grid-template-columns:1fr 1fr;gap:14px;">    
    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:14px;"><strong>How to enable Pro analytics?</strong><p style="margin:6px 0 0;color:#455880;font-size:13px;">Toggle analytics in Site Settings and connect your dashboard. Auto-import data from Google Analytics or Plausible.</p></div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:14px;"><strong>Can I brand the page as my company?</strong><p style="margin:6px 0 0;color:#455880;font-size:13px;">Yes, Pro includes white-label footer + styles, plus custom domain and auth.</p></div>
  </div>
</section>`
    }
  ],

  /* ── CONTACT ─────────────────────────────── */
  contact: [
    {
      id:'contact-1', name:'Full Contact Form', badge:'free', label:'Contact',
      html:`<section class="s-form-section">
  <h2>Get in touch</h2>
  <p>We'd love to hear from you. We respond within 24 hours on business days.</p>
  <form class="s-contact-form" onsubmit="return false;">
    <div class="s-form-row">
      <div class="s-input-group"><label>First Name</label><input type="text" placeholder="Jane"></div>
      <div class="s-input-group"><label>Last Name</label><input type="text" placeholder="Doe"></div>
    </div>
    <div class="s-input-group"><label>Email Address</label><input type="email" placeholder="jane@example.com"></div>
    <div class="s-input-group"><label>Subject</label><select><option>General Inquiry</option><option>Sales Question</option><option>Technical Support</option><option>Partnership</option></select></div>
    <div class="s-input-group"><label>Message</label><textarea placeholder="Tell us how we can help…"></textarea></div>
    <button type="submit" class="s-submit-btn">Send Message →</button>
  </form>
  <div class="s-contact-info">
    <div class="s-contact-info-item">📧 hello@craftsite.com</div>
    <div class="s-contact-info-item">📞 +1 (555) 000-1234</div>
    <div class="s-contact-info-item">📍 San Francisco, CA</div>
  </div>
</section>`
    },
    {
      id:'contact-2', name:'Split Contact', badge:'free', label:'Contact',
      html:`<section style="padding:64px 40px;background:#f9fafb;font-family:'DM Sans',sans-serif;">
  <div style="max-width:860px;margin:0 auto;display:grid;grid-template-columns:1fr 1.5fr;gap:48px;align-items:start;">
    <div>
      <h2 style="font-size:32px;font-weight:800;color:#111;margin-bottom:12px;">Let's talk</h2>
      <p style="font-size:14px;color:#666;line-height:1.7;margin-bottom:28px;">Have a project in mind? We're always open to discussing new opportunities and ideas.</p>
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;align-items:center;gap:12px;"><div style="width:40px;height:40px;background:#fff0ec;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;">📧</div><div><div style="font-size:13px;font-weight:600;color:#111;">Email</div><div style="font-size:13px;color:#666;">hello@craftsite.com</div></div></div>
        <div style="display:flex;align-items:center;gap:12px;"><div style="width:40px;height:40px;background:#f0fff4;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;">💬</div><div><div style="font-size:13px;font-weight:600;color:#111;">Live Chat</div><div style="font-size:13px;color:#666;">Available Mon-Fri, 9-5 PST</div></div></div>
        <div style="display:flex;align-items:center;gap:12px;"><div style="width:40px;height:40px;background:#eff6ff;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;">📍</div><div><div style="font-size:13px;font-weight:600;color:#111;">Office</div><div style="font-size:13px;color:#666;">San Francisco, CA 94105</div></div></div>
      </div>
    </div>
    <form onsubmit="return false;" style="background:#fff;border-radius:16px;padding:28px;border:1px solid #f0f0f0;">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px;">
        <div><label style="display:block;font-size:12px;font-weight:600;color:#555;margin-bottom:5px;">Name</label><input style="width:100%;border:1.5px solid #e5e7eb;border-radius:8px;padding:9px 12px;font-size:13px;outline:none;font-family:inherit;" placeholder="Your name"></div>
        <div><label style="display:block;font-size:12px;font-weight:600;color:#555;margin-bottom:5px;">Email</label><input style="width:100%;border:1.5px solid #e5e7eb;border-radius:8px;padding:9px 12px;font-size:13px;outline:none;font-family:inherit;" placeholder="Email address"></div>
      </div>
      <div style="margin-bottom:12px;"><label style="display:block;font-size:12px;font-weight:600;color:#555;margin-bottom:5px;">Message</label><textarea style="width:100%;border:1.5px solid #e5e7eb;border-radius:8px;padding:9px 12px;font-size:13px;outline:none;font-family:inherit;resize:vertical;min-height:100px;" placeholder="Your message…"></textarea></div>
      <button type="submit" style="width:100%;padding:12px;background:#ff5f3c;border:none;border-radius:9px;color:#fff;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit;">Send Message →</button>
    </form>
  </div>
</section>`
    },
    {
      id:'contact-3', name:'Pro Support Hub', badge:'pro', label:'Contact',
      html:`<section style="padding:64px 40px;background:#0f172a;color:#e8efff;font-family:'DM Sans',sans-serif;">
  <h2 style="font-size:32px;font-weight:800;text-align:center;margin-bottom:16px;">Pro Support Hub</h2>
  <p style="text-align:center;color:#a0aed0;margin-bottom:24px;">Priority response, live chat, and agent assignment for Pro customers.</p>
  <div style="max-width:900px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:16px;">
    <div style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:18px;">
      <h3 style="font-size:16px;font-weight:700;color:#ffffff;">Live chat (6am - 10pm UTC)</h3>
      <p style="font-size:13px;color:#c8d0ea;">Instant support for design & integration questions.</p>
    </div>
    <div style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:18px;">
      <h3 style="font-size:16px;font-weight:700;color:#ffffff;">Dedicated success manager</h3>
      <p style="font-size:13px;color:#c8d0ea;">Personal onboarding and monthly optimization reviews.</p>
    </div>
  </div>
</section>`
    }
  ],

  /* ── CTA ─────────────────────────────────── */
  cta: [
    {
      id:'cta-1', name:'Dark CTA Banner', badge:'free', label:'CTA',
      editFields:['heading','subtext','ctaText'],
      html:`<section class="s-cta-banner">
  <h2>Ready to launch your site?</h2>
  <p>Join 50,000+ creators who build with Craft every day. Start free, upgrade when you're ready.</p>
  <div class="s-cta-btns">
    <button class="s-btn-primary" style="padding:15px 36px;font-size:16px;border:none;border-radius:10px;cursor:pointer;font-family:'DM Sans',sans-serif;">Start Building Free →</button>
    <button style="padding:15px 28px;font-size:15px;border:1px solid rgba(255,255,255,.2);border-radius:10px;background:transparent;color:rgba(255,255,255,.7);cursor:pointer;font-family:'DM Sans',sans-serif;">View pricing</button>
  </div>
  <p class="s-cta-note">Free forever plan · No credit card required · Cancel anytime</p>
</section>`
    },
    {
      id:'cta-2', name:'Light CTA', badge:'free', label:'CTA',
      html:`<section style="padding:72px 40px;background:#fff0ec;font-family:'DM Sans',sans-serif;text-align:center;">
  <div style="max-width:580px;margin:0 auto;">
    <div style="display:inline-block;background:#ff5f3c;color:#fff;border-radius:20px;padding:5px 16px;font-size:12px;font-weight:700;margin-bottom:20px;">LIMITED TIME OFFER</div>
    <h2 style="font-size:40px;font-weight:800;color:#111;margin-bottom:14px;line-height:1.15;">Get 3 months free on any Pro plan</h2>
    <p style="font-size:16px;color:#555;margin-bottom:32px;line-height:1.65;">Use code <strong>CRAFT3X</strong> at checkout. Offer ends Friday. Start building the website you've always imagined.</p>
    <button style="padding:15px 40px;background:#ff5f3c;border:none;border-radius:10px;color:#fff;font-size:16px;font-weight:700;cursor:pointer;font-family:inherit;margin-bottom:14px;">Claim your offer →</button>
    <p style="font-size:12px;color:#aaa;">Offer valid for new subscribers only · Billed annually</p>
  </div>
</section>`
    },
    {
      id:'cta-3', name:'Pro Growth CTA', badge:'pro', label:'CTA',
      html:`<section style="padding:72px 40px;background:#111a33;color:#f3f5ff;font-family:'DM Sans',sans-serif;text-align:center;">
  <h2 style="font-size:38px;font-weight:800;margin-bottom:16px;">Go Pro for unlimited landing pages</h2>
  <p style="max-width:620px;margin:0 auto 24px;color:#b3c1e1;">Get A/B tests, GA tracking, and conversion popups included. Upgrade for professional growth tools.</p>
  <button style="padding:16px 38px;background:#ff6f42;color:#fff;border:none;border-radius:10px;font-size:16px;font-weight:700;cursor:pointer;">Upgrade to Pro →</button>
</section>`
    }
  ],

  /* ── BLOG ────────────────────────────────── */
  blog: [
    {
      id:'blog-1', name:'Blog Grid', badge:'free', label:'Blog',
      html:`<section class="s-blog">
  <h2>From the blog</h2>
  <p class="s-blog-sub">Tips, tutorials and updates from the Craft team.</p>
  <div class="s-blog-grid">
    <div class="s-blog-card"><div class="s-blog-thumb" style="background:linear-gradient(135deg,#fef3ee,#ffd7cc);">✍️</div><div class="s-blog-body"><span class="s-blog-tag">Tutorial</span><div class="s-blog-title">How to build a landing page in 30 minutes</div><div class="s-blog-excerpt">A step-by-step walkthrough of building a complete, conversion-ready landing page using Craft's drag-and-drop builder.</div><div class="s-blog-meta"><span>Jan 12, 2025</span><span>5 min read</span></div></div></div>
    <div class="s-blog-card"><div class="s-blog-thumb" style="background:linear-gradient(135deg,#eff6ff,#bfdbfe);">🚀</div><div class="s-blog-body"><span class="s-blog-tag">News</span><div class="s-blog-title">Craft 2.0: AI generation is here</div><div class="s-blog-excerpt">Today we're launching the most significant update in Craft's history — AI-powered content and layout generation.</div><div class="s-blog-meta"><span>Jan 8, 2025</span><span>3 min read</span></div></div></div>
    <div class="s-blog-card"><div class="s-blog-thumb" style="background:linear-gradient(135deg,#f0fff4,#c6f6d5);">📊</div><div class="s-blog-body"><span class="s-blog-tag">Growth</span><div class="s-blog-title">10 website mistakes that kill conversions</div><div class="s-blog-excerpt">We analysed 10,000 websites built with Craft and found the most common UX mistakes that drive visitors away.</div><div class="s-blog-meta"><span>Jan 3, 2025</span><span>8 min read</span></div></div></div>
  </div>
</section>`
    },
    {
      id:'blog-2', name:'Featured Post', badge:'free', label:'Blog',
      html:`<section style="padding:64px 40px;background:#fff;font-family:'DM Sans',sans-serif;">
  <div style="max-width:860px;margin:0 auto;">
    <div style="font-size:11px;font-weight:700;letter-spacing:2px;color:#ff5f3c;text-transform:uppercase;margin-bottom:16px;">Featured Article</div>
    <div style="display:grid;grid-template-columns:1.2fr 1fr;gap:32px;align-items:center;margin-bottom:48px;padding-bottom:40px;border-bottom:1px solid #f0f0f0;">
      <div>
        <span style="background:#fff0ec;color:#ff5f3c;border-radius:20px;padding:3px 12px;font-size:11px;font-weight:600;margin-bottom:12px;display:inline-block;">DESIGN</span>
        <h2 style="font-size:28px;font-weight:800;color:#111;line-height:1.3;margin-bottom:12px;">The complete guide to designing for mobile-first in 2025</h2>
        <p style="font-size:14px;color:#666;line-height:1.7;margin-bottom:20px;">Mobile traffic now accounts for over 60% of all web visits. Here's how to design beautiful, fast, mobile-first websites that convert.</p>
        <div style="display:flex;align-items:center;gap:12px;"><div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#667eea,#764ba2);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:13px;">JD</div><div><div style="font-size:13px;font-weight:600;color:#111;">Jane Doe</div><div style="font-size:12px;color:#888;">Jan 10 · 12 min read</div></div></div>
      </div>
      <div style="background:linear-gradient(135deg,#fef3ee,#ffd7cc);border-radius:16px;height:220px;display:flex;align-items:center;justify-content:center;font-size:64px;">📱</div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:20px;">
      <div style="display:flex;gap:14px;"><div style="width:72px;height:72px;background:linear-gradient(135deg,#eff6ff,#bfdbfe);border-radius:10px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:28px;">🚀</div><div><span style="font-size:11px;font-weight:600;color:#888;text-transform:uppercase;">Tutorial</span><div style="font-size:14px;font-weight:700;color:#111;margin:4px 0;">Deploy in 60 seconds</div><div style="font-size:12px;color:#888;">Jan 7 · 4 min</div></div></div>
      <div style="display:flex;gap:14px;"><div style="width:72px;height:72px;background:linear-gradient(135deg,#f0fff4,#c6f6d5);border-radius:10px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:28px;">🎨</div><div><span style="font-size:11px;font-weight:600;color:#888;text-transform:uppercase;">Design</span><div style="font-size:14px;font-weight:700;color:#111;margin:4px 0;">Color theory for builders</div><div style="font-size:12px;color:#888;">Jan 5 · 7 min</div></div></div>
    </div>
  </div>
</section>`
    },
    {
      id:'blog-3', name:'Pro Editorial Showcase', badge:'pro', label:'Blog',
      html:`<section style="padding:64px 40px;background:#0b1320;color:#e8efff;font-family:'DM Sans',sans-serif;">
  <h2 style="text-align:center;font-size:32px;font-weight:800;margin-bottom:20px;">Pro blog spotlight</h2>
  <div style="max-width:900px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:14px;">
    <article style="background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:18px;">
      <h3 style="font-size:18px;color:#fff;">Secrets of 10x Site Velocity</h3>
      <p style="color:#b1c1dd;font-size:13px;line-height:1.6;">Advanced architecture with split CSS and auto-image optimization.</p>
    </article>
    <article style="background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:18px;">
      <h3 style="font-size:18px;color:#fff;">Landing page funnels that convert</h3>
      <p style="color:#b1c1dd;font-size:13px;line-height:1.6;">A/B test headline variants and instant heatmap integration.</p>
    </article>
  </div>
</section>`
    }
  ],

  /* ── FOOTER ──────────────────────────────── */
  footer: [
    {
      id:'footer-1', name:'Full Footer', badge:'free', label:'Footer',
      html:`<footer class="s-footer">
  <div class="s-footer-top">
    <div class="s-footer-brand">
      <span class="s-logo">✦ Craft</span>
      <p class="s-footer-desc">The easiest way to build and launch beautiful websites. No code required. Export HTML anytime.</p>
      <div class="s-footer-socials" style="margin-top:16px;">
        <a href="#" class="s-footer-social-link">🐦</a>
        <a href="#" class="s-footer-social-link">💼</a>
        <a href="#" class="s-footer-social-link">📸</a>
        <a href="#" class="s-footer-social-link">🐙</a>
      </div>
    </div>
    <div class="s-footer-col"><h4>Product</h4><a href="#">Features</a><a href="#">Pricing</a><a href="#">Templates</a><a href="#">Changelog</a><a href="#">Roadmap</a></div>
    <div class="s-footer-col"><h4>Resources</h4><a href="#">Documentation</a><a href="#">Blog</a><a href="#">Tutorials</a><a href="#">Community</a><a href="#">Support</a></div>
    <div class="s-footer-col"><h4>Company</h4><a href="#">About</a><a href="#">Careers</a><a href="#">Press</a><a href="#">Contact</a></div>
  </div>
  <div class="s-footer-bottom">
    <span>© 2025 Craft Inc. All rights reserved.</span>
    <div style="display:flex;gap:16px;">
      <a href="#" style="color:#555;font-size:12px;text-decoration:none;">Privacy Policy</a>
      <a href="#" style="color:#555;font-size:12px;text-decoration:none;">Terms of Service</a>
      <a href="#" style="color:#555;font-size:12px;text-decoration:none;">Cookie Policy</a>
    </div>
  </div>
</footer>`
    },
    {
      id:'footer-2', name:'Minimal Footer', badge:'free', label:'Footer',
      html:`<footer style="padding:28px 40px;background:#fff;border-top:1px solid #f0f0f0;font-family:'DM Sans',sans-serif;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">
  <div style="font-weight:800;font-size:16px;color:#111;">✦ Craft</div>
  <div style="display:flex;gap:20px;flex-wrap:wrap;">
    <a href="#" style="font-size:13px;color:#777;text-decoration:none;">Privacy</a>
    <a href="#" style="font-size:13px;color:#777;text-decoration:none;">Terms</a>
    <a href="#" style="font-size:13px;color:#777;text-decoration:none;">Blog</a>
    <a href="#" style="font-size:13px;color:#777;text-decoration:none;">Contact</a>
  </div>
  <span style="font-size:12px;color:#aaa;">© 2025 Craft Inc.</span>
</footer>`
    },
    {
      id:'footer-3', name:'Pro Sticky Footer', badge:'pro', label:'Footer',
      html:`<footer style="position:relative;bottom:0;width:100%;background:#0c1220;color:#c8d2e8;font-family:'DM Sans',sans-serif;padding:24px 40px;border-top:1px solid rgba(255,255,255,.08);">
  <div style="max-width:1140px;margin:0 auto;display:flex;justify-content:space-between;flex-wrap:wrap;gap:14px;">
    <div style="min-width:220px;"><div style="font-weight:800;font-size:18px;color:#fff;">✦ Craft Pro</div><div style="font-size:13px;color:#9faac2;margin-top:6px;">White-label footer and global help center links for enterprise teams.</div></div>
    <div style="display:flex;gap:16px;flex-wrap:wrap;">
      <a href="#" style="color:#a8b8d8;font-size:13px;">Terms</a>
      <a href="#" style="color:#a8b8d8;font-size:13px;">Privacy</a>
      <a href="#" style="color:#a8b8d8;font-size:13px;">Support</a>
      <a href="#" style="color:#a8b8d8;font-size:13px;">SLA</a>
    </div>
  </div>
</footer>`
    }
  ]
};

/* ─────────────────────────────────────────────
   STATE
───────────────────────────────────────────── */
let sections       = [];
let history        = [];
let redoStack      = [];
let versionHistory = [];
let zoom           = 100;
let currentDevice  = 'desktop';
let dragSrcIdx     = null;
let editingIdx     = null;
let autoSaveTimer  = null;
let isDark         = true;

/* ─────────────────────────────────────────────
   THEME TOGGLE (Dark / Light)
───────────────────────────────────────────── */
function toggleTheme() {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  document.getElementById('statusMsg').textContent = isDark ? 'Dark mode' : 'Light mode';
  toast(isDark ? '🌙 Dark mode on' : '☀️ Light mode on', 'info');
}

/* ─────────────────────────────────────────────
   RENDER CANVAS
───────────────────────────────────────────── */
function renderCanvas() {
  const frame = document.getElementById('canvasFrame');
  const empty = document.getElementById('emptyState');

  if (sections.length === 0) {
    frame.innerHTML = '';
    frame.appendChild(empty);
    empty.style.display = '';
    document.getElementById('sectionCount').textContent = '0 sections';
    document.getElementById('outlineList').innerHTML =
      '<div class="outline-empty">No sections yet.<br>Add one from the sidebar.</div>';
    updateHistoryBtns();
    scheduleAutoSave();
    return;
  }

  let html = '';
  sections.forEach((sec, i) => {
    html += `
      <div class="canvas-section" data-idx="${i}" draggable="true"
        ondragstart="onSectionDragStart(event,${i})"
        ondragover="onSectionDragOver(event,${i})"
        ondrop="onSectionDrop(event,${i})"
        ondragend="onSectionDragEnd()">
        ${sec.html}
        <div class="section-toolbar">
          <span class="sec-label">${sec.label}</span>
          <button class="sec-btn" title="Move Up"    onclick="moveSection(${i},-1)">↑</button>
          <button class="sec-btn" title="Move Down"  onclick="moveSection(${i},1)">↓</button>
          <button class="sec-btn" title="Duplicate"  onclick="duplicateSection(${i})">⎘</button>
          <button class="sec-btn edit-btn" title="Edit Section" onclick="openEditPanel(${i})">✎</button>
          <button class="sec-btn del-btn"  title="Delete"       onclick="deleteSection(${i})">✕</button>
        </div>
      </div>
      <div class="drop-zone" id="dz-${i}"
        ondragover="onDzOver(event,${i})"
        ondragleave="document.getElementById('dz-${i}').classList.remove('active')"
        ondrop="onDzDrop(event,${i})">
        <span>+ Drop section here</span>
      </div>`;
  });

  frame.innerHTML = html;
  
  // Fix all links to be clickable and styled - CRITICAL FIX
  setTimeout(() => {
    document.querySelectorAll('.canvas-section a').forEach(link => {
      link.style.pointerEvents = 'auto';
      link.style.cursor = 'pointer';
      link.style.textDecoration = 'underline';
      link.style.color = 'var(--accent)';
      
      // Ensure link opens in new tab
      if (!link.getAttribute('target')) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
      }
      
      // Prevent link from being affected by contentEditable
      link.addEventListener('click', (e) => {
        if (link.getAttribute('href')) {
          window.open(link.getAttribute('href'), '_blank');
        }
      }, true);
    });
  }, 10);
  
  renderOutline();
  document.getElementById('sectionCount').textContent =
    `${sections.length} section${sections.length !== 1 ? 's' : ''}`;
  updateHistoryBtns();
  scheduleAutoSave();
}

function renderOutline() {
  const list = document.getElementById('outlineList');
  list.innerHTML = sections.map((s, i) => `
    <div class="outline-item" onclick="scrollToSection(${i})">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
      ${s.label}
    </div>`).join('');
}

function scrollToSection(idx) {
  const secs = document.getElementById('canvasFrame').querySelectorAll('.canvas-section');
  if (secs[idx]) secs[idx].scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ─────────────────────────────────────────────
   ADD / DELETE / DUPLICATE / MOVE
───────────────────────────────────────────── */
function addSection(tpl, insertIdx) {
  saveHistory();
  const newSec = { id: tpl.id + '-' + Date.now(), html: tpl.html, label: tpl.label, editFields: tpl.editFields || [] };
  if (insertIdx !== undefined) {
    sections.splice(insertIdx + 1, 0, newSec);
  } else {
    sections.push(newSec);
  }
  renderCanvas();
  closeTemplates();
  toast(`✓ ${tpl.name} added`, 'success');
  document.getElementById('statusMsg').textContent = `Added: ${tpl.label}`;
}

function deleteSection(idx) {
  saveHistory();
  if (editingIdx === idx) closeEditPanel();
  sections.splice(idx, 1);
  renderCanvas();
  toast('Section removed', 'info');
}

function duplicateSection(idx) {
  saveHistory();
  const clone = { ...sections[idx], id: sections[idx].id + '-copy-' + Date.now() };
  sections.splice(idx + 1, 0, clone);
  renderCanvas();
  toast('Section duplicated', 'success');
}

function moveSection(idx, dir) {
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= sections.length) return;
  saveHistory();
  const tmp = sections[idx];
  sections[idx] = sections[newIdx];
  sections[newIdx] = tmp;
  renderCanvas();
}

/* ─────────────────────────────────────────────
   EDIT PANEL
───────────────────────────────────────────── */
function openEditPanel(idx) {
  editingIdx = idx;
  const sec  = sections[idx];
  const panel = document.getElementById('editPanel');
  const body  = document.getElementById('editPanelBody');

  /* Build a generic inline HTML editor with font controls */
  body.innerHTML = `
    <div class="edit-section-title">Section HTML</div>
    <div class="edit-group">
      <label><input type="checkbox" id="useCanvasEdit" checked> Edit text directly on canvas</label>
      <p style="font-size:12px;color:var(--muted);margin-top:6px;">After enabling, click text in the section and type directly.</p>
    </div>
    <div class="edit-group">
      <label>Edit HTML directly</label>
      <textarea id="htmlEditor" rows="12" style="font-family:monospace;font-size:11px;line-height:1.5;">${escHtml(sec.html)}</textarea>
    </div>
    <div class="edit-section-title">Hyperlink Tools</div>
    <div class="edit-group" style="background:rgba(255,95,60,.08);border:1px solid rgba(255,95,60,.2);border-radius:8px;padding:12px;margin-bottom:12px;">
      <p style="font-size:13px;color:var(--text);margin-bottom:8px;font-weight:600;">📝 How to add links:</p>
      <ol style="font-size:12px;color:var(--muted);margin:0;padding-left:18px;line-height:1.8;">
        <li>Click in the gray section area to start editing</li>
        <li>Select text by clicking &amp; dragging</li>
        <li>Paste URL below and click "Apply"</li>
      </ol>
    </div>
    <div class="edit-group">
      <label style="margin-bottom:8px;display:block;">URL to link to:</label>
      <input type="text" id="hyperlinkInput" placeholder="https://example.com or just example.com" style="width:100%;padding:8px;border:1px solid var(--border);border-radius:8px;font-size:13px;">
    </div>
    <div class="edit-group">
      <button class="apply-btn" style="width:100%;margin-top:6px;padding:9px;background:var(--accent);color:#fff;" onclick="applyHyperlink()">✓ Apply Hyperlink</button>
      <p style="font-size:11px;color:var(--muted);margin-top:8px;">Links open in new window when clicked</p>
    </div>
    <div class="edit-section-title">Typography</div>
    <div class="edit-group">
      <label>Font Family</label>
      <select id="fontFamilyInput">
        <option value="" selected>— Inherit —</option>
        <option value="'DM Sans', sans-serif">DM Sans (Clean)</option>
        <option value="'Syne', sans-serif">Syne (Bold)</option>
        <option value="'Courier New', monospace">Courier (Code)</option>
        <option value="Georgia, serif">Georgia (Serif)</option>
        <option value="'Trebuchet MS', sans-serif">Trebuchet (Modern)</option>
        <option value="Verdana, sans-serif">Verdana (Safe)</option>
        <option value="'Times New Roman', serif">Times New Roman (Classic)</option>
        <option value="'Comic Sans MS', cursive">Comic Sans (Playful)</option>
        <option value="Palatino, serif">Palatino (Elegant)</option>
        <option value="Tahoma, sans-serif">Tahoma (Compact)</option>
      </select>
    </div>
    <div class="edit-group">
      <label>Font Size (px)</label>
      <input type="number" id="fontSizeInput" placeholder="e.g. 16" min="8" max="72" value="">
    </div>
    <div class="edit-group">
      <label>Font Weight</label>
      <select id="fontWeightInput">
        <option value="" selected>— Normal —</option>
        <option value="300">Light (300)</option>
        <option value="400">Regular (400)</option>
        <option value="500">Medium (500)</option>
        <option value="600">Semi-Bold (600)</option>
        <option value="700">Bold (700)</option>
        <option value="800">Extra Bold (800)</option>
      </select>
    </div>
    <div class="edit-section-title">Quick Style Overrides</div>
    <div class="edit-group">
      <label>Background Color</label>
      <div class="color-row">
        <input type="color" id="bgColorPicker" value="#ffffff" oninput="livePreviewBg(this.value,${idx})">
        <span class="color-label">Section background</span>
      </div>
    </div>
    <div class="edit-group">
      <label>Text Color</label>
      <div class="color-row">
        <input type="color" id="textColorPicker" value="#111111" oninput="livePreviewText(this.value,${idx})">
        <span class="color-label">Primary text</span>
      </div>
    </div>
    <div class="edit-group">
      <label>Accent / Button Color</label>
      <div class="color-row">
        <input type="color" id="accentPicker" value="#ff5f3c">
        <span class="color-label">Buttons &amp; highlights</span>
      </div>
    </div>
    <div class="edit-group">
      <label>Section Padding (px)</label>
      <input type="number" id="paddingInput" placeholder="e.g. 64" min="0" max="200">
    </div>
    <button class="apply-btn" onclick="applyEdits(${idx})">Apply Changes ✓</button>
    <button class="apply-btn" onclick="closeEditPanel()" style="background:var(--panel);border:1px solid var(--border);color:var(--text);margin-top:8px;">Cancel</button>
  `;

  panel.classList.add('open');
  enableSectionInlineEditing(idx);

  /* Close templates drawer if open */
  closeTemplates();
}

function escHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function unescHtml(str) {
  const d = document.createElement('div');
  d.innerHTML = str;
  return d.textContent || d.innerText;
}

function livePreviewBg(color, idx) {
  const secs = document.getElementById('canvasFrame').querySelectorAll('.canvas-section');
  if (secs[idx]) {
    const firstEl = secs[idx].firstElementChild;
    if (firstEl) firstEl.style.backgroundColor = color;
  }
}

function livePreviewText(color, idx) {
  const secs = document.getElementById('canvasFrame').querySelectorAll('.canvas-section');
  if (secs[idx]) {
    const firstEl = secs[idx].firstElementChild;
    if (firstEl) firstEl.style.color = color;
  }
}

function applyEdits(idx) {
  saveHistory();
  const useCanvas = document.getElementById('useCanvasEdit')?.checked;
  let rawHtml    = document.getElementById('htmlEditor').value || '';
  const bgColor    = document.getElementById('bgColorPicker')?.value || '';
  const textColor  = document.getElementById('textColorPicker')?.value || '';
  const accentColor= document.getElementById('accentPicker')?.value || '';
  const padding    = document.getElementById('paddingInput')?.value || '';
  const fontFamily = document.getElementById('fontFamilyInput')?.value || '';
  const fontSize   = document.getElementById('fontSizeInput')?.value || '';
  const fontWeight = document.getElementById('fontWeightInput')?.value || '';

  let newHtml = rawHtml;

  /* If live canvas edit is enabled, read DOM state from canvas section first */
  if (useCanvas) {
    const live = document.querySelector(`.canvas-section[data-idx="${idx}"] > *`);
    if (live) {
      newHtml = live.outerHTML;
    }
  }

  /* Build CSS style string with all overrides - use !important to cascade through nested elements */
  let styleStr = '';
  if (bgColor) styleStr += `background:${bgColor} !important;`;
  if (textColor) styleStr += `color:${textColor} !important;`;
  if (fontSize) styleStr += `font-size:${fontSize}px !important;`;
  if (fontWeight) styleStr += `font-weight:${fontWeight} !important;`;
  if (fontFamily) styleStr += `font-family:${fontFamily} !important;`;
  if (padding) styleStr += `padding:${padding}px 40px !important;`;

  /* If we have style overrides, wrap with a container and build CSS rules */
  if (styleStr) {
    /* Wrap in container div with direct styles */
    newHtml = `<div style="${styleStr}">${newHtml}</div>`;
    
    /* Inject a style tag to force cascade to all nested elements */
    const sectionId = `sec-${idx}-${Date.now()}`;
    newHtml = `
      <style>
        #${sectionId} * {
          ${fontFamily ? `font-family: ${fontFamily} !important;` : ''}
          ${fontSize ? `font-size: ${fontSize}px !important;` : ''}
          ${fontWeight ? `font-weight: ${fontWeight} !important;` : ''}
          ${textColor ? `color: ${textColor} !important;` : ''}
        }
        #${sectionId} { ${bgColor ? `background: ${bgColor} !important;` : ''}  }
      </style>
      <div id="${sectionId}" style="${styleStr}">${newHtml}</div>
    `;
  }

  /* Replace accent color in HTML if changed */
  if (accentColor && accentColor !== '#ff5f3c') {
    newHtml = newHtml.replace(/#ff5f3c/gi, accentColor);
  }

  sections[idx].html = newHtml;
  renderCanvas();
  toast('✓ Section updated', 'success');
  closeEditPanel();
}

function closeEditPanel() {
  document.getElementById('editPanel').classList.remove('open');
  editingIdx = null;
  disableSectionInlineEditing();
}

function applyHyperlink() {
  const urlInput = document.getElementById('hyperlinkInput');
  if (!urlInput) {
    toast('Hyperlink input not found', 'error');
    return;
  }
  
  let url = urlInput.value.trim();
  if (!url) {
    toast('Please enter a URL first', 'info');
    return;
  }
  
  // Ensure URL has protocol
  if (!/^https?:\/\//i.test(url)) {
    url = 'https://' + url;
  }

  // Get current selection from anywhere in the document
  const selection = window.getSelection();
  
  // Check if we have a valid selection
  if (!selection || selection.toString().trim() === '') {
    toast('⚠️ Please select text first, then apply the link', 'warning');
    return;
  }

  try {
    // Create the link using execCommand
    document.execCommand('createLink', false, url);
    
    // Force focus and selection to ensure the link is created
    setTimeout(() => {
      // Get all links in canvas sections and fix their styling
      document.querySelectorAll('.canvas-section a').forEach(link => {
        link.style.pointerEvents = 'auto';
        link.style.cursor = 'pointer';
        link.style.textDecoration = 'underline';
        if (!link.hasAttribute('href')) {
          link.setAttribute('href', url);
        }
        if (!link.getAttribute('target')) {
          link.setAttribute('target', '_blank');
          link.setAttribute('rel', 'noopener noreferrer');
        }
      });
      
      toast('✅ Hyperlink applied successfully!', 'success');
      urlInput.value = '';
    }, 50);
    
  } catch (err) {
    console.error('Hyperlink error:', err);
    toast('❌ Could not apply link. Try editing HTML directly.', 'error');
  }
}

function enableSectionInlineEditing(idx) {
  const section = document.querySelector(`.canvas-section[data-idx="${idx}"]`);
  if (!section) return;
  const root = section.firstElementChild;
  if (!root) return;
  
  root.contentEditable = 'true';
  root.style.outline = '2px dashed #ff5f3c';
  root.style.padding = '8px';
  root.style.minHeight = '25px';
  
  // Ensure links stay clickable in contentEditable mode
  setTimeout(() => {
    const links = root.querySelectorAll('a');
    links.forEach(link => {
      link.style.pointerEvents = 'auto';
      link.style.cursor = 'pointer';
      link.style.textDecoration = 'underline';
      link.style.color = 'var(--accent)';
      
      // Allow Ctrl+Click to open links even in edit mode
      link.addEventListener('click', (e) => {
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          const href = link.getAttribute('href');
          if (href) window.open(href, '_blank');
        }
      }, true);
    });
  }, 50);
}

function disableSectionInlineEditing() {
  document.querySelectorAll('.canvas-section > *').forEach(el => {
    if (el.contentEditable === 'true') {
      el.contentEditable = 'false';
      el.style.outline = '';
      el.style.padding = '';
      el.style.minHeight = '';
    }
  });
}

/* ─────────────────────────────────────────────
   HISTORY (Undo / Redo)
───────────────────────────────────────────── */
function saveHistory() {
  history.push(JSON.parse(JSON.stringify(sections)));
  if (history.length > 50) history.shift();
  redoStack = [];
  updateHistoryBtns();
}

function histUndo() {
  if (!history.length) return;
  redoStack.push(JSON.parse(JSON.stringify(sections)));
  sections = history.pop();
  renderCanvas();
  toast('Undone', 'info');
  updateHistoryBtns();
}

function histRedo() {
  if (!redoStack.length) return;
  history.push(JSON.parse(JSON.stringify(sections)));
  sections = redoStack.pop();
  renderCanvas();
  toast('Redone', 'info');
  updateHistoryBtns();
}

function updateHistoryBtns() {
  document.getElementById('undoBtn').disabled = !history.length;
  document.getElementById('redoBtn').disabled = !redoStack.length;
}

/* ─────────────────────────────────────────────
   VERSION HISTORY
───────────────────────────────────────────── */
function saveVersion(label) {
  versionHistory.unshift({
    id: Date.now(),
    label: label || `Version ${versionHistory.length + 1}`,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    date: new Date().toLocaleDateString([], { month: 'short', day: 'numeric' }),
    sections: JSON.parse(JSON.stringify(sections))
  });
  if (versionHistory.length > 20) versionHistory.pop();
}

function openVersionHistory() {
  const list = document.getElementById('versionList');

  if (versionHistory.length === 0) {
    list.innerHTML = '<div style="text-align:center;color:var(--muted);font-size:13px;padding:24px;">No saved versions yet.<br>Versions are saved automatically every 2 minutes.</div>';
  } else {
    list.innerHTML = versionHistory.map((v, i) => `
      <div class="version-item">
        <div class="version-dot ${i === 0 ? 'current' : ''}"></div>
        <div class="version-info">
          <div class="version-name">${v.label}</div>
          <div class="version-time">${v.date} at ${v.time} · ${v.sections.length} section${v.sections.length !== 1 ? 's' : ''}</div>
        </div>
        <button class="version-restore" onclick="restoreVersion(${v.id})">Restore</button>
      </div>`).join('');
  }

  openModal('versionModal');
}

function restoreVersion(id) {
  const ver = versionHistory.find(v => v.id === id);
  if (!ver) return;
  saveHistory();
  sections = JSON.parse(JSON.stringify(ver.sections));
  renderCanvas();
  closeModal('versionModal');
  toast(`✓ Restored to: ${ver.label}`, 'success');
}

/* ─────────────────────────────────────────────
   AUTO-SAVE
───────────────────────────────────────────── */
function scheduleAutoSave() {
  clearTimeout(autoSaveTimer);
  document.getElementById('autoSaveLabel').textContent = 'Saving…';
  autoSaveTimer = setTimeout(() => {
    try {
      localStorage.setItem('craft_project', JSON.stringify({ sections, theme: isDark }));
      document.getElementById('autoSaveLabel').textContent = 'Auto-saved ✓';
    } catch(e) {
      document.getElementById('autoSaveLabel').textContent = 'Save error';
    }
  }, 1200);
}

/* Periodic version snapshot every 2 minutes */
setInterval(() => {
  if (sections.length > 0) {
    saveVersion(`Auto-save ${new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}`);
  }
}, 120000);

/* Load on start */
function loadSaved() {
  try {
    const saved = localStorage.getItem('craft_project');
    if (saved) {
      const data = JSON.parse(saved);
      sections = data.sections || [];
      if (data.theme === false) {
        isDark = false;
        document.documentElement.setAttribute('data-theme', 'light');
      }
      if (sections.length > 0) renderCanvas();
    }
  } catch(e) { /* ignore */ }
}

/* ─────────────────────────────────────────────
   SIDEBAR & TEMPLATES DRAWER
───────────────────────────────────────────── */
function openTemplates(cat) {
  const items = TEMPLATES[cat] || [];
  document.getElementById('drawerTitle').textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
  document.querySelectorAll('.cat-item').forEach(el => el.classList.toggle('active', el.dataset.cat === cat));

  document.getElementById('templatesList').innerHTML = items.map(tpl => `
    <div class="template-card" onclick='addSection(${JSON.stringify(tpl).replace(/'/g,"&#39;")})'>
      <div class="template-thumb" style="background:linear-gradient(135deg,#f8f9fa,#eaecef);">
        <div style="padding:10px;width:100%;height:100%;">
          <div style="font-weight:700;font-size:11px;color:#111;margin-bottom:4px;">${tpl.name}</div>
          <div style="display:flex;flex-direction:column;gap:4px;margin-top:6px;">
            <div style="background:#e5e7eb;height:5px;border-radius:3px;width:80%;"></div>
            <div style="background:#e5e7eb;height:5px;border-radius:3px;width:60%;"></div>
            <div style="background:#f0f0f0;height:22px;border-radius:5px;margin-top:4px;"></div>
            <div style="display:flex;gap:4px;margin-top:2px;">
              <div style="background:#f0f0f0;height:14px;border-radius:4px;flex:1;"></div>
              <div style="background:#f0f0f0;height:14px;border-radius:4px;flex:1;"></div>
              <div style="background:#f0f0f0;height:14px;border-radius:4px;flex:1;"></div>
            </div>
          </div>
        </div>
      </div>
      <div class="template-info">
        <h4>${tpl.name}</h4>
        <span class="template-badge ${tpl.badge === 'pro' ? 'badge-pro' : 'badge-free'}">${tpl.badge.toUpperCase()}</span>
      </div>
      <div class="add-to-canvas">+ Add to Canvas</div>
    </div>`).join('');

  document.getElementById('templatesDrawer').classList.add('open');
  closeEditPanel();
}

function closeTemplates() {
  document.getElementById('templatesDrawer').classList.remove('open');
  document.querySelectorAll('.cat-item').forEach(el => el.classList.remove('active'));
}

function filterCats(q) {
  const lq = q.toLowerCase();
  document.querySelectorAll('.cat-item').forEach(el => {
    el.style.display = el.querySelector('.cat-label').textContent.toLowerCase().includes(lq) ? '' : 'none';
  });
}

/* ─────────────────────────────────────────────
   DEVICE SWITCHER & ZOOM
───────────────────────────────────────────── */
const DEVICE_LABELS = { desktop:'Desktop · 1200px', tablet:'Tablet · 768px', mobile:'Mobile · 390px' };

function setDevice(d) {
  currentDevice = d;
  const frame = document.getElementById('canvasFrame');
  frame.className = 'canvas-frame' + (d !== 'desktop' ? ' ' + d : '');
  document.querySelectorAll('.dev-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('btn-' + d).classList.add('active');
  document.getElementById('deviceLabel').textContent = DEVICE_LABELS[d];
}

function adjustZoom(delta) { zoom = Math.max(40, Math.min(160, zoom + delta)); applyZoom(); }
function resetZoom()        { zoom = 100; applyZoom(); }
function applyZoom() {
  const f = document.getElementById('canvasFrame');
  f.style.transform = `scale(${zoom / 100})`;
  f.style.transformOrigin = 'top center';
  document.getElementById('zoomLabel').textContent = zoom + '%';
}

/* ─────────────────────────────────────────────
   DRAG-AND-DROP (sections reorder)
───────────────────────────────────────────── */
function onSectionDragStart(e, idx) {
  dragSrcIdx = idx;
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('sectionIdx', idx);
  setTimeout(() => { const s = document.querySelector(`.canvas-section[data-idx="${idx}"]`); if(s) s.classList.add('dragging-active'); }, 0);
}

function onSectionDragEnd() {
  dragSrcIdx = null;
  document.querySelectorAll('.canvas-section').forEach(el => el.classList.remove('dragging-active','drag-over-top','drag-over-bottom'));
  document.querySelectorAll('.drop-zone').forEach(dz => dz.classList.remove('active'));
}

function onSectionDragOver(e, idx) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
}

function onSectionDrop(e, targetIdx) {
  e.preventDefault();
  const srcIdx = parseInt(e.dataTransfer.getData('sectionIdx'));
  if (isNaN(srcIdx) || srcIdx === targetIdx) return;
  saveHistory();
  const moved = sections.splice(srcIdx, 1)[0];
  sections.splice(srcIdx < targetIdx ? targetIdx : targetIdx, 0, moved);
  renderCanvas();
}

function onCanvasDragOver(e) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; }

function onCanvasDrop(e) {
  e.preventDefault();
  const catKey = e.dataTransfer.getData('catDrop');
  if (catKey && TEMPLATES[catKey]?.length) addSection(TEMPLATES[catKey][0]);
}

function onDzOver(e, idx) {
  e.preventDefault();
  document.getElementById('dz-' + idx).classList.add('active');
}

function onDzDrop(e, idx) {
  e.preventDefault();
  document.querySelectorAll('.drop-zone').forEach(dz => dz.classList.remove('active'));
  const srcIdx = parseInt(e.dataTransfer.getData('sectionIdx'));
  if (!isNaN(srcIdx)) {
    if (srcIdx === idx || srcIdx === idx + 1) return;
    saveHistory();
    const moved = sections.splice(srcIdx, 1)[0];
    sections.splice(srcIdx < idx ? idx : idx + 1, 0, moved);
    renderCanvas();
    return;
  }
  const catKey = e.dataTransfer.getData('catDrop');
  if (catKey && TEMPLATES[catKey]?.length) {
    saveHistory();
    const tpl = TEMPLATES[catKey][0];
    sections.splice(idx + 1, 0, { ...tpl, id: tpl.id + '-' + Date.now() });
    renderCanvas();
    toast(`✓ ${tpl.label} added`, 'success');
  }
}

/* Make sidebar draggable */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.cat-item').forEach(el => {
    el.draggable = true;
    el.addEventListener('dragstart', e => {
      e.dataTransfer.setData('catDrop', el.dataset.cat);
      e.dataTransfer.effectAllowed = 'copy';
      const g = document.getElementById('dragGhost');
      g.textContent = '+ ' + el.querySelector('.cat-label').textContent;
      g.style.display = 'block';
    });
    el.addEventListener('dragend', () => { document.getElementById('dragGhost').style.display = 'none'; });
  });
  loadSaved();
  toast('👋 Welcome to Craft v2! Click a category to build.', 'info');
});

document.addEventListener('dragover', e => {
  const g = document.getElementById('dragGhost');
  if (g.style.display !== 'none') { g.style.left = (e.clientX+14)+'px'; g.style.top = (e.clientY+14)+'px'; }
});

/* ─────────────────────────────────────────────
   MODALS
───────────────────────────────────────────── */
function openModal(id)  { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

document.querySelectorAll('.modal-backdrop').forEach(b => {
  b.addEventListener('click', e => { if (e.target === b) b.classList.remove('open'); });
});

/* ─────────────────────────────────────────────
   EXPORT
───────────────────────────────────────────── */
function openExport() {
  const code = buildHTML();
  document.getElementById('exportCode').textContent = code.slice(0, 2400) + (code.length > 2400 ? '\n\n... (download for full file)' : '');
  openModal('exportModal');
}

function buildHTML() {
  const body = sections.map(s => s.html).join('\n\n');
  const cleanBody = body.replace(/onclick="[^"]*"/g, '');
  const fullCSS = `/* ═══════════════════════════════════════════════════════════
   CRAFT — Visual Website Builder  |  style.css  v2
   ═══════════════════════════════════════════════════════════ */

/* ─── TOKENS: DARK (default) ────────────────────────────── */
:root,
[data-theme="dark"] {
  --bg:        #0d0d0f;
  --surface:   #131316;
  --panel:     #18181c;
  --border:    rgba(255,255,255,.07);
  --border-hi: rgba(255,255,255,.16);
  --text:      #f0eee9;
  --muted:     rgba(240,238,233,.42);
  --accent:    #ff5f3c;
  --accent2:   #ffc44d;
  --accent3:   #5cf0b2;
  --glow:      rgba(255,95,60,.2);
  --card-bg:   #1c1c21;
  --input-bg:  #111113;
  --shadow:    rgba(0,0,0,.5);
}

/* ─── TOKENS: LIGHT ──────────────────────────────────────── */
[data-theme="light"] {
  --bg:        #f4f4f7;
  --surface:   #ffffff;
  --panel:     #f0f0f4;
  --border:    rgba(0,0,0,.09);
  --border-hi: rgba(0,0,0,.18);
  --text:      #141416;
  --muted:     rgba(20,20,22,.45);
  --accent:    #ff5f3c;
  --accent2:   #d4860a;
  --accent3:   #0a8f60;
  --glow:      rgba(255,95,60,.18);
  --card-bg:   #ffffff;
  --input-bg:  #f8f8fb;
  --shadow:    rgba(0,0,0,.12);
}

/* ─── RESET ──────────────────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { height: 100%; }
body {
  font-family: 'DM Sans', sans-serif;
  background: var(--bg);
  color: var(--text);
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: background .3s, color .3s;
}
button  { font-family: inherit; cursor: pointer; border: none; outline: none; }
input, textarea, select { font-family: inherit; }
ul { list-style: none; }
[contenteditable]:focus { outline: 2px solid var(--accent); border-radius: 4px; }

/* ─── SCROLLBAR ──────────────────────────────────────────── */
::-webkit-scrollbar { width: 5px; height: 5px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(128,128,128,.25); border-radius: 99px; }

/* ─── TOPBAR ─────────────────────────────────────────────── */
.topbar {
  height: 58px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  padding: 0 14px;
  gap: 10px;
  flex-shrink: 0;
  z-index: 100;
  transition: background .3s, border-color .3s;
}

.logo {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 20px;
  letter-spacing: -.5px;
  display: flex; align-items: center; gap: 8px;
  margin-right: 4px;
}
.logo-mark {
  width: 28px; height: 28px;
  background: var(--accent);
  border-radius: 7px;
  display: flex; align-items: center; justify-content: center;
  font-size: 14px;
  box-shadow: 0 2px 10px var(--glow);
  transition: transform .2s;
}
.logo-mark:hover { transform: rotate(15deg) scale(1.1); }

.topbar-sep { width: 1px; height: 22px; background: var(--border); margin: 0 2px; }

.device-group {
  display: flex; background: var(--panel); border-radius: 8px;
  padding: 3px; gap: 2px; border: 1px solid var(--border);
}
.dev-btn {
  width: 32px; height: 28px; border-radius: 6px;
  background: transparent; color: var(--muted); font-size: 13px;
  transition: all .2s; display: flex; align-items: center; justify-content: center;
}
.dev-btn.active { background: var(--accent); color: #fff; box-shadow: 0 2px 8px var(--glow); }
.dev-btn:hover:not(.active) { background: var(--border); color: var(--text); }

.hist-btn {
  width: 32px; height: 32px;
  background: var(--panel); border: 1px solid var(--border);
  border-radius: 8px; color: var(--muted); font-size: 15px;
  display: flex; align-items: center; justify-content: center;
  transition: all .2s;
}
.hist-btn:hover { color: var(--text); border-color: var(--border-hi); background: var(--card-bg); }
.hist-btn:disabled { opacity: .3; cursor: not-allowed; }

/* Dark/Light Toggle */
.theme-toggle {
  width: 36px; height: 36px;
  background: var(--panel); border: 1px solid var(--border);
  border-radius: 8px; font-size: 16px;
  display: flex; align-items: center; justify-content: center;
  transition: all .25s;
  position: relative; overflow: hidden;
}
.theme-toggle:hover { border-color: var(--border-hi); transform: scale(1.08); }
[data-theme="dark"]  .theme-icon-light { display: none; }
[data-theme="light"] .theme-icon-dark  { display: none; }

.project-name { flex: 1; text-align: center; font-size: 13px; color: var(--muted); }
.project-name strong {
  color: var(--text); font-weight: 500;
  padding: 2px 6px; border-radius: 5px;
  transition: background .15s;
}
.project-name strong:hover { background: var(--panel); }

.action-btn {
  height: 34px; padding: 0 14px; border-radius: 8px;
  font-size: 13px; font-weight: 500;
  transition: all .2s; display: flex; align-items: center; gap: 6px;
}
.action-btn.ghost {
  background: var(--panel); border: 1px solid var(--border); color: var(--text);
}
.action-btn.ghost:hover { border-color: var(--border-hi); background: var(--card-bg); }
.action-btn.primary {
  background: var(--accent); color: #fff; box-shadow: 0 2px 12px var(--glow);
}
.action-btn.primary:hover { background: #ff7254; transform: translateY(-1px); box-shadow: 0 4px 18px var(--glow); }

/* ─── MAIN LAYOUT ────────────────────────────────────────── */
.workspace { flex: 1; display: flex; overflow: hidden; position: relative; }

/* ─── SIDEBAR ────────────────────────────────────────────── */
.sidebar {
  width: 224px;
  background: var(--surface);
  border-right: 1px solid var(--border);
  display: flex; flex-direction: column;
  overflow: hidden; flex-shrink: 0;
  transition: background .3s, border-color .3s;
}

.sidebar-header {
  padding: 13px 14px 10px;
  border-bottom: 1px solid var(--border);
}
.sidebar-header h3 {
  font-family: 'Syne', sans-serif;
  font-size: 10px; font-weight: 700;
  letter-spacing: 1.8px; text-transform: uppercase;
  color: var(--muted); margin-bottom: 10px;
}
.search-box {
  display: flex; align-items: center; gap: 8px;
  background: var(--input-bg); border: 1px solid var(--border);
  border-radius: 8px; padding: 0 10px; height: 32px;
}
.search-box svg { flex-shrink: 0; opacity: .4; }
.search-box input {
  background: none; border: none; outline: none;
  color: var(--text); font-size: 12px; width: 100%;
}
.search-box input::placeholder { color: var(--muted); }

.categories-list { flex: 1; overflow-y: auto; padding: 6px; }

.cat-item {
  display: flex; align-items: center; gap: 9px;
  padding: 8px 9px; border-radius: 8px;
  cursor: pointer; transition: all .18s;
  position: relative; user-select: none;
}
.cat-item:hover { background: var(--panel); }
.cat-item.active { background: rgba(255,95,60,.1); color: var(--accent); }
.cat-item.active::before {
  content: ''; position: absolute;
  left: 0; top: 20%; height: 60%; width: 2px;
  background: var(--accent); border-radius: 2px;
}
.cat-icon {
  width: 30px; height: 30px; border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  font-size: 15px; background: var(--panel); flex-shrink: 0;
  transition: all .18s;
}
.cat-item.active .cat-icon { background: rgba(255,95,60,.18); }
.cat-label { font-size: 13px; font-weight: 500; }
.cat-count {
  margin-left: auto; font-size: 10px;
  background: var(--panel); color: var(--muted);
  border-radius: 20px; padding: 1px 7px; font-weight: 600;
}
.cat-item.active .cat-count { background: rgba(255,95,60,.18); color: var(--accent); }

/* ─── CANVAS ─────────────────────────────────────────────── */
.canvas-area {
  flex: 1; display: flex; flex-direction: column;
  overflow: hidden; position: relative;
  background: var(--bg);
}

/* animated dot-grid */
.canvas-area::before {
  content: ''; position: absolute; inset: 0;
  background-image: radial-gradient(circle, var(--border-hi) 1px, transparent 1px);
  background-size: 26px 26px;
  pointer-events: none; z-index: 0;
  animation: gridPulse 4s ease-in-out infinite;
}
@keyframes gridPulse {
  0%, 100% { opacity: .6; }
  50%       { opacity: 1; }
}

.canvas-scroll {
  flex: 1; overflow-y: auto; overflow-x: hidden;
  display: flex; align-items: flex-start; justify-content: center;
  padding: 32px 24px; position: relative; z-index: 1;
}

.canvas-frame {
  background: #ffffff;
  min-height: 600px;
  transition: width .35s cubic-bezier(.34,1.56,.64,1), box-shadow .3s, transform .3s;
  width: 100%; max-width: 1200px;
  border-radius: 16px;
  box-shadow: 0 0 0 1px rgba(255,255,255,.08), 0 24px 80px var(--shadow);
  overflow: hidden; position: relative;
}
[data-theme="light"] .canvas-frame {
  box-shadow: 0 0 0 1px rgba(0,0,0,.1), 0 16px 60px rgba(0,0,0,.15);
}
.canvas-frame.tablet { width: 768px; }
.canvas-frame.mobile { width: 390px; }

/* Section wrapper */
.canvas-section {
  position: relative;
  transition: all .2s;
  animation: sectionSlideIn .35s cubic-bezier(.34,1.56,.64,1);
}
@keyframes sectionSlideIn {
  from { opacity: 0; transform: translateY(18px) scale(.98); }
  to   { opacity: 1; transform: translateY(0)    scale(1); }
}
.canvas-section:hover > .section-toolbar { opacity: 1; pointer-events: all; }
.canvas-section.dragging-active { opacity: .4; }
.canvas-section.drag-over-top    { border-top: 3px solid var(--accent); }
.canvas-section.drag-over-bottom { border-bottom: 3px solid var(--accent); }

/* Section toolbar (top overlay on hover) */
.section-toolbar {
  position: absolute; top: 0; left: 0; right: 0;
  height: 40px;
  background: linear-gradient(180deg, rgba(255,95,60,.85) 0%, transparent 100%);
  display: flex; align-items: center; justify-content: flex-end;
  padding: 0 10px; gap: 4px;
  opacity: 0; pointer-events: none;
  transition: opacity .2s;
  z-index: 99;
}
.sec-btn {
  width: 28px; height: 28px; border-radius: 6px;
  font-size: 13px; display: flex; align-items: center; justify-content: center;
  transition: all .15s; color: #fff;
  background: rgba(0,0,0,.3); backdrop-filter: blur(4px);
}
.sec-btn:hover { background: rgba(0,0,0,.55); transform: scale(1.1); }
.sec-btn.edit-btn  { background: rgba(99,102,241,.85); }
.sec-btn.del-btn   { background: rgba(220,38,38,.85); }
.sec-btn.edit-btn:hover { background: #6366f1; }
.sec-btn.del-btn:hover  { background: #dc2626; }
.sec-label {
  font-size: 11px; font-weight: 600; color: rgba(255,255,255,.9);
  margin-right: auto; margin-left: 4px; letter-spacing: .5px;
}

/* Empty state */
.empty-canvas {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  min-height: 520px; padding: 40px; text-align: center; background: #fff;
}
[data-theme="light"] .empty-canvas { background: #fafafa; }
.empty-canvas-icon {
  width: 72px; height: 72px; border-radius: 20px;
  background: #f5f3ff; display: flex; align-items: center; justify-content: center;
  font-size: 32px; margin-bottom: 20px;
  animation: float 3s ease-in-out infinite;
}
@keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
.empty-canvas h2 { font-family:'Syne',sans-serif; font-size:22px; font-weight:700; color:#111; margin-bottom:10px; }
.empty-canvas p  { color:#666; font-size:14px; max-width:280px; line-height:1.6; }
.drop-hint       { margin-top:24px; display:flex; gap:8px; flex-wrap:wrap; justify-content:center; }
.drop-hint-chip  {
  background:#f3f4f6; color:#555; border-radius:20px;
  padding:5px 14px; font-size:12px; border:1px dashed #d1d5db;
  transition: all .2s;
}
.drop-hint-chip:hover { background:#e5e7eb; color:#333; }

/* Drop zone bar */
.drop-zone { height:0; transition:all .2s; overflow:hidden; display:flex; align-items:center; justify-content:center; }
.drop-zone.active { height:44px; background:rgba(99,102,241,.07); border:2px dashed #6366f1; }
.drop-zone.active span { font-size:12px; color:#6366f1; font-weight:500; }

/* ─── TEMPLATES DRAWER ───────────────────────────────────── */
.templates-drawer {
  width: 300px;
  background: var(--surface); border-left: 1px solid var(--border);
  display: flex; flex-direction: column; flex-shrink: 0;
  transform: translateX(100%);
  transition: transform .3s cubic-bezier(.25,.46,.45,.94);
  position: absolute; right: 200px; top: 0; bottom: 0;
  z-index: 50; box-shadow: -8px 0 30px var(--shadow);
}
.templates-drawer.open { transform: translateX(0); }

.drawer-header {
  padding: 15px 14px; border-bottom: 1px solid var(--border);
  display: flex; align-items: center; gap: 10px;
}
.drawer-header h3 { font-family:'Syne',sans-serif; font-size:14px; font-weight:700; flex:1; }
.close-drawer {
  width:28px; height:28px; border-radius:6px;
  background:var(--panel); border:1px solid var(--border);
  color:var(--muted); font-size:16px;
  display:flex; align-items:center; justify-content:center;
  transition:all .15s;
}
.close-drawer:hover { color:var(--text); border-color:var(--border-hi); }

.templates-scroll { flex:1; overflow-y:auto; padding:10px; }

.template-card {
  background: var(--card-bg); border: 1px solid var(--border);
  border-radius: 12px; overflow: hidden; cursor: pointer;
  margin-bottom: 10px; transition: all .2s; position: relative;
}
.template-card:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px var(--shadow), 0 0 0 1px rgba(255,95,60,.2);
}
.template-thumb {
  height: 100px; background: linear-gradient(135deg,#f8f9fa,#e9ecef);
  display: flex; align-items: center; justify-content: center;
  overflow: hidden; position: relative;
}
.template-info { padding: 9px 12px; display:flex; align-items:center; gap:8px; }
.template-info h4 { flex:1; font-size:12px; font-weight:600; }
.template-badge { font-size:10px; padding:2px 7px; border-radius:20px; font-weight:600; }
.badge-free { background:rgba(92,240,178,.12); color:var(--accent3); }
.badge-pro  { background:rgba(255,196,77,.12);  color:var(--accent2); }
.add-to-canvas {
  position:absolute; inset:0; background:rgba(255,95,60,.88); color:#fff;
  font-weight:600; font-size:13px;
  display:flex; align-items:center; justify-content:center; gap:6px;
  opacity:0; transition:opacity .2s;
}
.template-card:hover .add-to-canvas { opacity:1; }

/* ─── RIGHT OUTLINE ──────────────────────────────────────── */
.outline-panel {
  width: 200px; background:var(--surface); border-left:1px solid var(--border);
  display:flex; flex-direction:column; flex-shrink:0; overflow:hidden;
  transition: background .3s;
}
.outline-header { padding:13px 13px 9px; border-bottom:1px solid var(--border); }
.outline-header h3 {
  font-family:'Syne',sans-serif; font-size:10px; font-weight:700;
  letter-spacing:1.8px; text-transform:uppercase; color:var(--muted);
}
.outline-scroll { flex:1; overflow-y:auto; padding:6px; }
.outline-item {
  display:flex; align-items:center; gap:8px; padding:7px 8px;
  border-radius:7px; cursor:pointer; font-size:12px; font-weight:500;
  transition:all .15s; color:var(--muted);
}
.outline-item:hover { background:var(--panel); color:var(--text); }
.outline-item.active { background:rgba(255,95,60,.08); color:var(--accent); }
.outline-empty { padding:18px 12px; text-align:center; color:var(--muted); font-size:12px; line-height:1.6; }

/* ─── EDIT PANEL ─────────────────────────────────────────── */
.edit-panel {
  position: absolute; right: 200px; top: 0; bottom: 0;
  width: 280px;
  background: var(--surface); border-left: 1px solid var(--border);
  display: flex; flex-direction: column;
  transform: translateX(100%);
  transition: transform .3s cubic-bezier(.25,.46,.45,.94);
  z-index: 55;
  box-shadow: -8px 0 30px var(--shadow);
}
.edit-panel.open { transform: translateX(0); }

.edit-panel-header {
  padding: 14px; border-bottom: 1px solid var(--border);
  display: flex; align-items: center; gap: 10px;
}
.edit-panel-title {
  flex: 1; font-family:'Syne',sans-serif; font-size:13px; font-weight:700;
  display:flex; align-items:center; gap:7px; color: var(--text);
}
.edit-panel-body { flex:1; overflow-y:auto; padding:14px; }

/* Edit field groups */
.edit-group { margin-bottom: 18px; }
.edit-group label {
  display:block; font-size:11px; font-weight:600;
  color:var(--muted); text-transform:uppercase; letter-spacing:1px;
  margin-bottom:6px;
}
.edit-group input,
.edit-group textarea,
.edit-group select {
  width:100%; padding:8px 10px;
  background:var(--input-bg); border:1px solid var(--border);
  border-radius:7px; color:var(--text); font-size:13px;
  outline:none; transition:border .2s;
}
.edit-group input:focus,
.edit-group textarea:focus,
.edit-group select:focus { border-color:var(--accent); }
.edit-group textarea { resize:vertical; min-height:80px; }

.color-row { display:flex; gap:8px; align-items:center; }
.color-row input[type="color"] {
  width:36px; height:36px; padding:2px;
  border-radius:8px; cursor:pointer;
}
.color-label { font-size:12px; color:var(--muted); flex:1; }

.edit-section-title {
  font-family:'Syne',sans-serif; font-size:11px; font-weight:700;
  color:var(--accent); letter-spacing:1.2px; text-transform:uppercase;
  margin:14px 0 10px; padding-bottom:6px; border-bottom:1px solid var(--border);
}

.apply-btn {
  width:100%; padding:10px;
  background:var(--accent); color:#fff;
  border:none; border-radius:8px; font-size:13px; font-weight:700;
  cursor:pointer; transition:all .2s; margin-top:6px;
}
.apply-btn:hover { background:#ff7254; transform:translateY(-1px); }

/* ─── STATUS BAR ─────────────────────────────────────────── */
.statusbar {
  height: 26px; background:var(--surface); border-top:1px solid var(--border);
  display:flex; align-items:center; padding:0 16px; gap:14px;
  font-size:11px; color:var(--muted); flex-shrink:0;
  transition: background .3s;
}
.status-dot {
  width:6px; height:6px; border-radius:50%;
  background:var(--accent3); box-shadow:0 0 6px var(--accent3);
  animation: pulse 2.5s infinite;
}
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.35} }
.status-sep { width:1px; height:12px; background:var(--border); }

/* ─── TOAST ──────────────────────────────────────────────── */
.toast-container {
  position:fixed; bottom:36px; left:50%; transform:translateX(-50%);
  z-index:999; display:flex; flex-direction:column; gap:8px;
  align-items:center; pointer-events:none;
}
.toast {
  background:var(--card-bg); border:1px solid var(--border-hi); color:var(--text);
  padding:10px 18px; border-radius:12px; font-size:13px; font-weight:500;
  backdrop-filter:blur(12px); box-shadow:0 8px 32px var(--shadow);
  animation:toastIn .3s cubic-bezier(.34,1.56,.64,1);
  display:flex; align-items:center; gap:8px;
}
.toast.success { border-color:rgba(92,240,178,.35); }
.toast.success .toast-icon { color:var(--accent3); }
.toast.info    .toast-icon { color:var(--accent2); }
@keyframes toastIn  { from{opacity:0;transform:translateY(14px) scale(.93)} to{opacity:1;transform:translateY(0) scale(1)} }
@keyframes toastOut { to{opacity:0;transform:translateY(-8px)} }

/* ─── MODALS ─────────────────────────────────────────────── */
.modal-backdrop {
  position:fixed; inset:0; background:rgba(0,0,0,.65);
  backdrop-filter:blur(8px); z-index:200;
  display:flex; align-items:center; justify-content:center;
  opacity:0; pointer-events:none; transition:opacity .25s;
}
.modal-backdrop.open { opacity:1; pointer-events:all; }
.modal {
  background:var(--surface); border:1px solid var(--border-hi);
  border-radius:18px; width:480px; max-height:85vh; overflow-y:auto;
  box-shadow:0 24px 80px var(--shadow);
  transform:scale(.94); transition:transform .25s cubic-bezier(.34,1.56,.64,1);
}
.modal-backdrop.open .modal { transform:scale(1); }
.modal-header {
  padding:20px 22px 15px; border-bottom:1px solid var(--border);
  display:flex; align-items:center; gap:12px;
}
.modal-icon { width:36px; height:36px; border-radius:10px; display:flex; align-items:center; justify-content:center; font-size:18px; }
.modal-header h2 { font-family:'Syne',sans-serif; font-size:16px; font-weight:700; flex:1; }
.modal-body { padding:20px 22px; }
.modal-tabs { display:flex; gap:4px; background:var(--panel); border-radius:8px; padding:3px; margin-bottom:14px; }
.modal-tab { flex:1; height:30px; border-radius:6px; font-size:12px; font-weight:600; background:transparent; color:var(--muted); transition:all .2s; }
.modal-tab.active { background:var(--accent); color:#fff; }
.code-block {
  background:var(--input-bg); border:1px solid var(--border);
  border-radius:8px; padding:14px;
  font-family:'Courier New',monospace; font-size:11px;
  color:#a0f0c0; line-height:1.7; max-height:200px; overflow-y:auto; white-space:pre; position:relative;
}
.copy-code-btn {
  position:absolute; top:8px; right:8px; padding:4px 10px;
  background:var(--border); border:1px solid var(--border-hi);
  border-radius:5px; color:var(--text); font-size:11px; cursor:pointer; transition:all .15s;
}
.copy-code-btn:hover { background:var(--border-hi); }
.modal-footer { padding:15px 22px; border-top:1px solid var(--border); display:flex; gap:10px; justify-content:flex-end; }

.publish-option {
  display:flex; align-items:center; gap:14px; padding:13px;
  background:var(--panel); border:1px solid var(--border);
  border-radius:12px; cursor:pointer; transition:all .2s;
}
.publish-option:hover { border-color:var(--border-hi); background:var(--card-bg); transform:translateY(-1px); }

/* ─── ZOOM CONTROLS ──────────────────────────────────────── */
.zoom-ctrl {
  position:absolute; bottom:32px; right:220px;
  display:flex; align-items:center; gap:3px;
  background:var(--surface); border:1px solid var(--border);
  border-radius:8px; padding:3px; z-index:10;
  box-shadow:0 4px 16px var(--shadow);
}
.zoom-btn {
  width:28px; height:28px; border-radius:5px;
  background:transparent; color:var(--muted); font-size:16px;
  display:flex; align-items:center; justify-content:center; transition:all .15s;
}
.zoom-btn:hover { background:var(--panel); color:var(--text); }
.zoom-level { font-size:11px; color:var(--text); width:36px; text-align:center; font-weight:600; }

/* ─── DRAG GHOST ─────────────────────────────────────────── */
.dragging-ghost {
  position:fixed; pointer-events:none; z-index:9999;
  background:var(--surface); border:2px solid var(--accent);
  border-radius:8px; padding:8px 14px;
  font-size:12px; font-weight:600; color:var(--accent);
  box-shadow:0 8px 24px var(--shadow); transform:rotate(-2deg);
}

/* ─── VERSION HISTORY ITEMS ──────────────────────────────── */
.version-item {
  display:flex; align-items:center; gap:12px; padding:12px 14px;
  background:var(--panel); border:1px solid var(--border);
  border-radius:10px; cursor:pointer; transition:all .2s;
}
.version-item:hover { border-color:var(--border-hi); background:var(--card-bg); }
.version-dot {
  width:10px; height:10px; border-radius:50%;
  background:var(--accent); flex-shrink:0;
}
.version-dot.current { background:var(--accent3); box-shadow:0 0 6px var(--accent3); }
.version-info { flex:1; }
.version-name { font-size:13px; font-weight:600; color:var(--text); }
.version-time { font-size:11px; color:var(--muted); margin-top:2px; }
.version-restore {
  padding:5px 12px; background:rgba(255,95,60,.1);
  border:1px solid rgba(255,95,60,.25); border-radius:6px;
  color:var(--accent); font-size:11px; font-weight:600;
  cursor:pointer; transition:all .15s;
}
.version-restore:hover { background:rgba(255,95,60,.2); }

/* ─── ANIMATIONS (canvas section hover effect) ───────────── */
.canvas-section::after {
  content:'';
  position:absolute; inset:0; border-radius:0;
  border:2px solid transparent;
  transition:border-color .2s;
  pointer-events:none; z-index:98;
}
.canvas-section:hover::after { border-color:rgba(255,95,60,.25); }

/* shimmer */
@keyframes shimmer {
  from{background-position:-200% 0}
  to{background-position:200% 0}
}

/* ═══════════════════════════════════════════════════════════
   SECTION TEMPLATE STYLES (inside white canvas)
   ═══════════════════════════════════════════════════════════ */
/* All canvas sections share DM Sans, colors tuned for light canvas */

/* --- NAVIGATION --- */
.s-nav {
  display:flex; align-items:center;
  padding:14px 32px; background:#fff;
  border-bottom:1px solid #f0f0f0;
  gap:28px; font-family:'DM Sans',sans-serif;
}
.s-nav .s-logo { font-weight:800; font-size:18px; color:#111; }
.s-nav a       { font-size:14px; color:#555; text-decoration:none; font-weight:500; transition:color .2s; }
.s-nav a:hover { color:#ff5f3c; }
.s-nav .s-cta  { margin-left:auto; background:#ff5f3c; color:#fff; border:none; padding:8px 20px; border-radius:8px; font-size:13px; font-weight:600; cursor:pointer; }

/* --- HERO --- */
.s-hero {
  padding:80px 40px; text-align:center;
  background:linear-gradient(160deg,#fff 55%,#fef3ee);
  font-family:'DM Sans',sans-serif;
}
.s-hero h1     { font-size:52px; font-weight:800; color:#0d0d0f; line-height:1.1; margin-bottom:16px; }
.s-hero h1 span{ color:#ff5f3c; }
.s-hero p      { font-size:18px; color:#555; max-width:480px; margin:0 auto 32px; line-height:1.6; }
.s-hero-btns   { display:flex; gap:12px; justify-content:center; flex-wrap:wrap; }
.s-hero-btns button { padding:12px 28px; border-radius:10px; font-size:15px; font-weight:600; cursor:pointer; font-family:'DM Sans',sans-serif; }
.s-hero-badge  { display:inline-flex; align-items:center; gap:6px; background:#fff0ec; border:1px solid rgba(255,95,60,.25); color:#ff5f3c; border-radius:20px; padding:4px 14px; font-size:12px; font-weight:600; margin-bottom:20px; }
.s-hero-stats  { display:flex; gap:32px; justify-content:center; margin-top:36px; }
.s-hero-stat   { text-align:center; }
.s-hero-stat strong { display:block; font-size:28px; font-weight:800; color:#111; }
.s-hero-stat span   { font-size:12px; color:#888; }

.s-btn-primary { background:#ff5f3c; color:#fff; border:none; }
.s-btn-outline { background:transparent; border:2px solid #e5e7eb; color:#333; }
.s-btn-dark    { background:#111; color:#fff; border:none; }

/* --- FEATURES --- */
.s-features { padding:64px 40px; background:#f9fafb; font-family:'DM Sans',sans-serif; }
.s-features h2 { text-align:center; font-size:32px; font-weight:800; color:#0d0d0f; margin-bottom:8px; }
.s-features-sub { text-align:center; color:#666; margin-bottom:40px; font-size:15px; }
.s-grid-3 { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; max-width:960px; margin:0 auto; }
.s-grid-2 { display:grid; grid-template-columns:repeat(2,1fr); gap:20px; max-width:700px; margin:0 auto; }
.s-card {
  background:#fff; border-radius:14px; padding:24px;
  border:1px solid #f0f0f0; box-shadow:0 2px 8px rgba(0,0,0,.04);
  transition:all .25s;
}
.s-card:hover { transform:translateY(-4px); box-shadow:0 8px 24px rgba(0,0,0,.08); }
.s-card-icon  { font-size:28px; margin-bottom:12px; }
.s-card h3    { font-size:16px; font-weight:700; color:#111; margin-bottom:6px; }
.s-card p     { font-size:13px; color:#777; line-height:1.6; }
.s-card-tag   { display:inline-block; background:#fff0ec; color:#ff5f3c; border-radius:20px; padding:2px 10px; font-size:11px; font-weight:600; margin-bottom:10px; }

/* --- STATS --- */
.s-stats { padding:64px 40px; background:#fff; font-family:'DM Sans',sans-serif; }
.s-stats-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:24px; max-width:900px; margin:0 auto; }
.s-stat-box { text-align:center; padding:28px 20px; background:#f9fafb; border-radius:16px; border:1px solid #f0f0f0; }
.s-stat-num  { font-size:44px; font-weight:800; color:#ff5f3c; line-height:1; margin-bottom:6px; }
.s-stat-label{ font-size:13px; color:#777; font-weight:500; }
.s-stat-desc { font-size:11px; color:#aaa; margin-top:4px; }

/* --- PRICING --- */
.s-pricing { padding:64px 40px; background:#fff; font-family:'DM Sans',sans-serif; }
.s-pricing h2 { text-align:center; font-size:32px; font-weight:800; margin-bottom:8px; color:#111; }
.s-pricing-sub{ text-align:center; color:#666; margin-bottom:40px; font-size:14px; }
.s-plans { display:flex; gap:20px; justify-content:center; flex-wrap:wrap; }
.s-plan {
  background:#f9fafb; border-radius:18px; padding:28px 24px;
  border:2px solid #f0f0f0; width:240px; transition:all .25s;
}
.s-plan:hover { transform:translateY(-4px); box-shadow:0 12px 32px rgba(0,0,0,.1); }
.s-plan.highlighted { background:#0d0d0f; border-color:#ff5f3c; color:#fff; }
.s-plan-badge { display:inline-block; background:#fff0ec; color:#ff5f3c; border-radius:20px; padding:2px 10px; font-size:10px; font-weight:700; margin-bottom:10px; }
.s-plan.highlighted .s-plan-badge { background:rgba(255,95,60,.2); }
.s-plan-name   { font-size:13px; font-weight:700; letter-spacing:1px; text-transform:uppercase; color:#888; margin-bottom:8px; }
.s-plan.highlighted .s-plan-name { color:#ffc44d; }
.s-plan-price  { font-size:42px; font-weight:800; color:#111; margin-bottom:4px; }
.s-plan.highlighted .s-plan-price { color:#fff; }
.s-plan-price span { font-size:16px; font-weight:400; }
.s-plan-features { list-style:none; margin:16px 0 24px; padding:0; display:flex; flex-direction:column; gap:8px; }
.s-plan-features li { font-size:13px; color:#555; display:flex; align-items:center; gap:6px; }
.s-plan-features li::before { content:'✓'; color:#ff5f3c; font-weight:700; }
.s-plan.highlighted .s-plan-features li { color:#ccc; }
.s-plan-btn { width:100%; padding:11px; border-radius:9px; font-size:13px; font-weight:700; cursor:pointer; font-family:'DM Sans',sans-serif; transition:all .2s; }
.s-plan:not(.highlighted) .s-plan-btn { background:#fff; border:2px solid #e5e7eb; color:#111; }
.s-plan:not(.highlighted) .s-plan-btn:hover { background:#f3f4f6; }
.s-plan.highlighted .s-plan-btn { background:#ff5f3c; border:none; color:#fff; }
.s-plan.highlighted .s-plan-btn:hover { background:#ff7254; }

/* --- TESTIMONIALS --- */
.s-testimonials { padding:64px 40px; background:#fff; font-family:'DM Sans',sans-serif; }
.s-testimonials h2 { text-align:center; font-size:32px; font-weight:800; color:#111; margin-bottom:8px; }
.s-testimonials-sub { text-align:center; color:#666; margin-bottom:40px; font-size:14px; }
.s-testi-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:20px; max-width:800px; margin:0 auto; }
.s-testi-card  { background:#f9fafb; border-radius:14px; padding:22px; border:1px solid #f0f0f0; transition:all .25s; }
.s-testi-card:hover { transform:translateY(-3px); box-shadow:0 8px 24px rgba(0,0,0,.07); }
.s-testi-stars { color:#fbbf24; font-size:14px; margin-bottom:10px; }
.s-testi-text  { font-size:14px; color:#444; line-height:1.7; margin-bottom:14px; font-style:italic; }
.s-testi-author{ display:flex; align-items:center; gap:10px; }
.s-testi-avatar {
  width:38px; height:38px; border-radius:50%;
  background:linear-gradient(135deg,#ff5f3c,#ffc44d);
  display:flex; align-items:center; justify-content:center;
  font-weight:700; color:#fff; font-size:13px;
}
.s-testi-name { font-weight:700; font-size:13px; color:#111; }
.s-testi-role { font-size:11px; color:#888; }

/* --- TEAM --- */
.s-team { padding:64px 40px; background:#f9fafb; font-family:'DM Sans',sans-serif; }
.s-team h2 { text-align:center; font-size:32px; font-weight:800; color:#111; margin-bottom:8px; }
.s-team-sub { text-align:center; color:#666; margin-bottom:40px; font-size:14px; }
.s-team-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:20px; max-width:900px; margin:0 auto; }
.s-team-card { background:#fff; border-radius:14px; padding:24px 16px; text-align:center; border:1px solid #f0f0f0; transition:all .25s; }
.s-team-card:hover { transform:translateY(-4px); box-shadow:0 8px 24px rgba(0,0,0,.08); }
.s-team-avatar {
  width:72px; height:72px; border-radius:50%;
  margin:0 auto 12px;
  background:linear-gradient(135deg,#667eea,#764ba2);
  display:flex; align-items:center; justify-content:center;
  font-size:26px; color:#fff; font-weight:700;
}
.s-team-name  { font-size:15px; font-weight:700; color:#111; margin-bottom:4px; }
.s-team-role  { font-size:12px; color:#888; margin-bottom:12px; }
.s-team-links { display:flex; justify-content:center; gap:10px; }
.s-team-link  { width:30px; height:30px; border-radius:8px; background:#f3f4f6; display:flex; align-items:center; justify-content:center; font-size:14px; text-decoration:none; transition:all .2s; }
.s-team-link:hover { background:#ff5f3c; }

/* --- GALLERY --- */
.s-gallery { padding:64px 40px; background:#fff; font-family:'DM Sans',sans-serif; }
.s-gallery h2 { text-align:center; font-size:32px; font-weight:800; color:#111; margin-bottom:8px; }
.s-gallery-sub { text-align:center; color:#666; margin-bottom:40px; font-size:14px; }
.s-gallery-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:12px; max-width:900px; margin:0 auto; }
.s-gallery-item {
  border-radius:12px; overflow:hidden; position:relative;
  aspect-ratio:4/3; cursor:pointer;
}
.s-gallery-item-inner {
  width:100%; height:100%;
  display:flex; align-items:center; justify-content:center;
  transition:transform .35s; font-size:40px;
}
.s-gallery-item:hover .s-gallery-item-inner { transform:scale(1.06); }

/* --- FAQ --- */
.s-faq { padding:64px 40px; background:#f9fafb; font-family:'DM Sans',sans-serif; }
.s-faq h2 { text-align:center; font-size:32px; font-weight:800; color:#111; margin-bottom:8px; }
.s-faq-sub { text-align:center; color:#666; margin-bottom:40px; font-size:14px; }
.s-faq-list { max-width:680px; margin:0 auto; }
.s-faq-item { border-bottom:1px solid #e5e7eb; }
.s-faq-item summary {
  font-size:15px; font-weight:600; color:#111; cursor:pointer;
  list-style:none; display:flex; align-items:center; justify-content:space-between;
  padding:16px 0;
}
.s-faq-item summary::after { content:'+'; font-size:22px; color:#ff5f3c; }
details[open] summary::after { content:'−'; }
.s-faq-item p { font-size:14px; color:#666; padding-bottom:16px; line-height:1.7; }

/* --- CONTACT --- */
.s-form-section { padding:64px 40px; background:#f9fafb; font-family:'DM Sans',sans-serif; }
.s-form-section h2 { text-align:center; font-size:32px; font-weight:800; color:#111; margin-bottom:8px; }
.s-form-section > p { text-align:center; color:#666; margin-bottom:32px; }
.s-contact-form { max-width:520px; margin:0 auto; display:flex; flex-direction:column; gap:14px; }
.s-form-row { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
.s-input-group label { display:block; font-size:12px; font-weight:600; color:#555; margin-bottom:5px; }
.s-input-group input,
.s-input-group textarea,
.s-input-group select {
  width:100%; border:1.5px solid #e5e7eb; border-radius:9px;
  padding:10px 14px; font-size:14px; color:#111; outline:none;
  font-family:inherit; background:#fff; transition:border .2s;
}
.s-input-group input:focus,
.s-input-group textarea:focus { border-color:#ff5f3c; }
.s-input-group textarea { resize:vertical; min-height:110px; }
.s-contact-form .s-submit-btn {
  padding:13px; background:#ff5f3c; border:none; border-radius:9px;
  color:#fff; font-size:14px; font-weight:700; cursor:pointer;
  font-family:inherit; transition:all .2s;
}
.s-contact-form .s-submit-btn:hover { background:#ff7254; transform:translateY(-1px); }
.s-contact-info { display:flex; gap:24px; max-width:520px; margin:24px auto 0; }
.s-contact-info-item { display:flex; align-items:center; gap:10px; font-size:13px; color:#555; }

/* --- CTA --- */
.s-cta-banner { padding:72px 40px; text-align:center; background:linear-gradient(135deg,#0d0d0f,#1a1a2e); font-family:'DM Sans',sans-serif; }
.s-cta-banner h2 { font-size:40px; font-weight:800; color:#fff; margin-bottom:12px; }
.s-cta-banner p  { color:rgba(255,255,255,.5); font-size:16px; margin-bottom:32px; max-width:480px; margin-left:auto; margin-right:auto; }
.s-cta-btns      { display:flex; gap:12px; justify-content:center; flex-wrap:wrap; }
.s-cta-note      { margin-top:16px; font-size:12px; color:rgba(255,255,255,.3); }

/* --- BLOG --- */
.s-blog { padding:64px 40px; background:#f9fafb; font-family:'DM Sans',sans-serif; }
.s-blog h2 { text-align:center; font-size:32px; font-weight:800; color:#111; margin-bottom:8px; }
.s-blog-sub { text-align:center; color:#666; margin-bottom:40px; font-size:14px; }
.s-blog-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:22px; max-width:960px; margin:0 auto; }
.s-blog-card { background:#fff; border-radius:14px; overflow:hidden; border:1px solid #f0f0f0; transition:all .25s; }
.s-blog-card:hover { transform:translateY(-4px); box-shadow:0 8px 24px rgba(0,0,0,.08); }
.s-blog-thumb { height:160px; display:flex; align-items:center; justify-content:center; font-size:48px; }
.s-blog-body  { padding:18px; }
.s-blog-tag   { display:inline-block; background:#fff0ec; color:#ff5f3c; border-radius:20px; padding:2px 10px; font-size:11px; font-weight:600; margin-bottom:8px; }
.s-blog-title { font-size:16px; font-weight:700; color:#111; margin-bottom:8px; line-height:1.4; }
.s-blog-excerpt{ font-size:13px; color:#777; line-height:1.6; margin-bottom:12px; }
.s-blog-meta  { display:flex; align-items:center; justify-content:space-between; font-size:11px; color:#aaa; }

/* --- FOOTER --- */
.s-footer { padding:40px; background:#111; color:#aaa; font-family:'DM Sans',sans-serif; }
.s-footer-top { display:flex; gap:40px; flex-wrap:wrap; margin-bottom:32px; }
.s-footer-brand { flex:2; min-width:200px; }
.s-footer-col   { flex:1; min-width:120px; }
.s-footer .s-logo { color:#fff; font-weight:800; font-size:18px; margin-bottom:10px; display:block; }
.s-footer-desc { font-size:13px; line-height:1.7; color:#777; max-width:260px; }
.s-footer-col h4 { color:#fff; font-size:13px; font-weight:700; margin-bottom:14px; }
.s-footer-col a  { display:block; font-size:13px; color:#777; text-decoration:none; margin-bottom:8px; transition:color .2s; }
.s-footer-col a:hover { color:#fff; }
.s-footer-bottom { border-top:1px solid #222; padding-top:24px; display:flex; align-items:center; justify-content:space-between; font-size:12px; }
.s-footer-socials { display:flex; gap:10px; }
.s-footer-social-link { width:32px; height:32px; background:#1e1e1e; border-radius:8px; display:flex; align-items:center; justify-content:center; text-decoration:none; font-size:14px; transition:background .2s; }
.s-footer-social-link:hover { background:#ff5f3c; }`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Website — Built with Craft</title>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    ${fullCSS}
    /* Overrides for exported site */
    html, body { height: auto !important; overflow: auto !important; }
    .workspace, .topbar, .sidebar, .canvas-area, .statusbar { display: none !important; }
  </style>
  <script>
    // Basic JS for exported site interactivity
    function setDevice(device) { /* No-op for exported */ }
    function histUndo() { /* No-op */ }
    function histRedo() { /* No-op */ }
    function openPreview() { /* No-op */ }
    function openExport() { /* No-op */ }
    function openPublish() { /* No-op */ }
    function filterCats(value) { /* No-op */ }
    function openTemplates(cat) { /* No-op */ }
    function closeTemplates() { /* No-op */ }
    function onCanvasDragOver(event) { event.preventDefault(); }
    function onCanvasDrop(event) { event.preventDefault(); }
    function adjustZoom(dir) { /* No-op */ }
    function resetZoom() { /* No-op */ }
    function closeModal(id) { document.getElementById(id).style.display = 'none'; }
    function openModal(id) { document.getElementById(id).style.display = 'flex'; }
    function switchTab(btn, tab) { /* No-op */ }
    function copyCode() { /* No-op */ }
    function downloadHTML() { /* No-op */ }
    function simulatePublish(platform) { /* No-op */ }
    function toast(msg, type) { alert(msg); }
    // Add more as needed
  </script>
</head>
<body>
${cleanBody}
</body>
</html>`;
}

function downloadHTML() {
  const blob = new Blob([buildHTML()], { type: 'text/html' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'my-website.html';
  a.click();
  saveVersion('Exported');
  toast('✓ HTML downloaded!', 'success');
  closeModal('exportModal');
}

function copyCode() {
  navigator.clipboard.writeText(document.getElementById('exportCode').textContent)
    .then(() => toast('✓ Copied to clipboard', 'success'));
}

function switchTab(btn, tab) {
  document.querySelectorAll('.modal-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const code = buildHTML();
  const map = {
    html: code.slice(0, 2400),
    css:  '/* CSS is now included inline in the exported HTML.\n   The full styles are embedded in the <style> tag. */',
    full: '/* Full self-contained bundle below — no build step needed. */\n\n' + code.slice(0, 1800)
  };
  document.getElementById('exportCode').textContent = map[tab] || '';
}

/* ─────────────────────────────────────────────
   PUBLISH
───────────────────────────────────────────── */
function openPublish() {
  if (!sections.length) { toast('Add at least one section first!', 'info'); return; }
  openModal('publishModal');
}

function simulatePublish(platform) {
  closeModal('publishModal');
  const steps = ['Building project…','Optimising assets…',`Preparing ${platform} deployment…`,`✓ Ready for ${platform}!`];
  let i = 0;
  const iv = setInterval(() => {
    document.getElementById('statusMsg').textContent = steps[i];
    if (i === steps.length - 1) {
      clearInterval(iv);
      // Generate and download the HTML file
      const htmlContent = buildHTML();
      const blob = new Blob([htmlContent], { type: 'text/html' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'site.html';
      a.click();
      
      // Open the platform's deployment page
      const deployUrls = {
        'Netlify': 'https://app.netlify.com/drop',
        'Vercel': 'https://vercel.com/new',
        'GitHub Pages': 'https://github.com/new'
      };
      window.open(deployUrls[platform], '_blank');
      
      saveVersion(`Prepared for ${platform}`);
      toast(`🚀 Site downloaded! Drag 'site.html' to the opened ${platform} page to deploy.`, 'success');
    }
    i++;
  }, 700);
}

/* ─────────────────────────────────────────────
   PREVIEW
───────────────────────────────────────────── */
function openPreview() {
  if (!sections.length) { toast('Add some sections first!', 'info'); return; }
  document.getElementById('previewFrame').srcdoc = buildHTML();
  openModal('previewModal');
}

/* ─────────────────────────────────────────────
   TOAST
───────────────────────────────────────────── */
function toast(msg, type = 'info') {
  const c = document.getElementById('toastContainer');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span class="toast-icon">${type === 'success' ? '✓' : 'ℹ'}</span>${msg}`;
  c.appendChild(t);
  setTimeout(() => { t.style.animation = 'toastOut .3s forwards'; setTimeout(() => t.remove(), 300); }, 2600);
}

/* ─────────────────────────────────────────────
   KEYBOARD SHORTCUTS
───────────────────────────────────────────── */
document.addEventListener('keydown', e => {
  const ctrl = e.ctrlKey || e.metaKey;
  if (ctrl && e.key === 'z' && !e.shiftKey) { e.preventDefault(); histUndo(); }
  if (ctrl && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) { e.preventDefault(); histRedo(); }
  if (ctrl && e.key === 'd') { e.preventDefault(); toggleTheme(); }
  if (ctrl && e.key === 's') { e.preventDefault(); saveVersion('Manual save'); toast('✓ Version saved', 'success'); }
  if (e.key === 'Escape') {
    closeTemplates();
    closeEditPanel();
    document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('open'));
  }
});

/* ─────────────────────────────────────────────
   INIT
───────────────────────────────────────────── */
renderCanvas();
