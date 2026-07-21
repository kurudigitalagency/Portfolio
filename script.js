<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Kuru Digital Agency — Mara Horizon Portfolio</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500;600;700&display=swap');
  :root { --sand:#F5E6D3; --terracotta:#C75B39; --olive:#4A5D23; --charcoal:#1E1E1E; --cream:#FFF8F0; --gold:#D4A843; --stone:#8B7E6A; }
  * { box-sizing:border-box; margin:0; padding:0; }
  .portfolio-container { font-family:'Inter',sans-serif; background:var(--cream); color:var(--charcoal); min-height:100vh; overflow-x:hidden; }
  .hero { background:linear-gradient(135deg,var(--charcoal) 0%,#2D2D2D 100%); color:var(--cream); padding:60px 40px; text-align:center; position:relative; overflow:hidden; }
  .hero::before { content:''; position:absolute; top:-50%; right:-20%; width:500px; height:500px; background:radial-gradient(circle,rgba(199,91,57,0.15) 0%,transparent 70%); border-radius:50%; }
  .hero::after { content:''; position:absolute; bottom:-30%; left:-10%; width:400px; height:400px; background:radial-gradient(circle,rgba(212,168,67,0.1) 0%,transparent 70%); border-radius:50%; }
  .agency-badge { display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.15); padding:8px 20px; border-radius:100px; font-size:13px; font-weight:500; letter-spacing:0.5px; text-transform:uppercase; margin-bottom:24px; position:relative; z-index:2; }
  .agency-badge .dot { width:8px; height:8px; background:var(--terracotta); border-radius:50%; animation:pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
  .hero h1 { font-family:'Playfair Display',serif; font-size:48px; font-weight:700; margin-bottom:12px; letter-spacing:-1px; position:relative; z-index:2; }
  .hero h1 span { color:var(--gold); }
  .hero-sub { font-size:18px; color:rgba(255,248,240,0.7); font-weight:300; max-width:500px; margin:0 auto 32px; line-height:1.6; position:relative; z-index:2; }
  .client-chip { display:inline-flex; align-items:center; gap:12px; background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.1); padding:12px 24px; border-radius:12px; position:relative; z-index:2; }
  .client-chip img { width:40px; height:40px; border-radius:50%; object-fit:cover; border:2px solid var(--gold); }
  .client-chip .info { text-align:left; }
  .client-chip .label { font-size:11px; color:rgba(255,248,240,0.5); text-transform:uppercase; letter-spacing:1px; }
  .client-chip .name { font-size:15px; font-weight:600; color:var(--cream); }
  .tabs-bar { display:flex; justify-content:center; gap:8px; padding:24px 20px; background:var(--cream); border-bottom:1px solid rgba(30,30,30,0.06); position:sticky; top:0; z-index:100; flex-wrap:wrap; }
  .tab-btn { padding:10px 24px; border-radius:100px; border:1px solid transparent; background:transparent; font-family:'Inter',sans-serif; font-size:14px; font-weight:500; cursor:pointer; transition:all 0.3s ease; color:var(--stone); }
  .tab-btn:hover { color:var(--charcoal); }
  .tab-btn.active { background:var(--charcoal); color:var(--cream); border-color:var(--charcoal); }
  .section { display:none; padding:40px 20px; max-width:1200px; margin:0 auto; }
  .section.active { display:block; animation:fadeIn 0.5s ease; }
  @keyframes fadeIn { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
  .section-header { text-align:center; margin-bottom:40px; }
  .section-header h2 { font-family:'Playfair Display',serif; font-size:32px; margin-bottom:8px; }
  .section-header p { color:var(--stone); font-size:15px; }
  .carousel-showcase { display:grid; grid-template-columns:repeat(auto-fit,minmax(320px,1fr)); gap:32px; }
  .ig-phone { background:var(--charcoal); border-radius:36px; padding:12px; box-shadow:0 20px 60px rgba(0,0,0,0.15); max-width:360px; margin:0 auto; }
  .ig-screen { background:#000; border-radius:28px; overflow:hidden; }
  .ig-header { display:flex; align-items:center; gap:10px; padding:12px 16px; background:#000; }
  .ig-avatar { width:32px; height:32px; border-radius:50%; object-fit:cover; border:1.5px solid var(--terracotta); }
  .ig-user { color:#fff; font-size:13px; font-weight:600; }
  .ig-dots { margin-left:auto; color:#fff; font-size:16px; }
  .ig-image-wrap { position:relative; aspect-ratio:1; overflow:hidden; }
  .ig-image-wrap img { width:100%; height:100%; object-fit:cover; }
  .ig-overlay { position:absolute; bottom:0; left:0; right:0; padding:60px 16px 20px; background:linear-gradient(transparent,rgba(0,0,0,0.8)); color:#fff; }
  .ig-overlay h3 { font-family:'Playfair Display',serif; font-size:20px; margin-bottom:4px; }
  .ig-overlay p { font-size:13px; opacity:0.85; }
  .ig-slide-dots { display:flex; justify-content:center; gap:6px; padding:10px; }
  .ig-slide-dot { width:6px; height:6px; border-radius:50%; background:rgba(255,255,255,0.3); }
  .ig-slide-dot.active { background:var(--terracotta); width:18px; border-radius:3px; }
  .ig-actions { display:flex; gap:16px; padding:10px 16px; color:#fff; font-size:22px; }
  .ig-caption { padding:0 16px 16px; color:#fff; font-size:13px; line-height:1.5; }
  .ig-caption b { color:var(--gold); }
  .feed-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(280px,1fr)); gap:20px; }
  .feed-card { background:#fff; border-radius:16px; overflow:hidden; box-shadow:0 4px 20px rgba(0,0,0,0.06); transition:transform 0.3s ease,box-shadow 0.3s ease; }
  .feed-card:hover { transform:translateY(-4px); box-shadow:0 12px 40px rgba(0,0,0,0.1); }
  .feed-card .feed-img { width:100%; aspect-ratio:1; object-fit:cover; }
  .feed-card .feed-body { padding:16px; }
  .feed-card .feed-top { display:flex; align-items:center; gap:8px; margin-bottom:10px; }
  .feed-card .feed-top img { width:28px; height:28px; border-radius:50%; object-fit:cover; }
  .feed-card .feed-top span { font-size:13px; font-weight:600; }
  .feed-card .feed-text { font-size:13px; color:#444; line-height:1.5; margin-bottom:10px; }
  .feed-card .feed-tags { font-size:12px; color:var(--terracotta); font-weight:500; }
  .feed-card .feed-stats { display:flex; gap:16px; margin-top:12px; font-size:12px; color:var(--stone); }
  .fb-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(380px,1fr)); gap:24px; }
  .fb-card { background:#fff; border-radius:12px; box-shadow:0 2px 12px rgba(0,0,0,0.06); overflow:hidden; }
  .fb-header { display:flex; align-items:center; gap:12px; padding:16px; }
  .fb-header img { width:44px; height:44px; border-radius:50%; object-fit:cover; border:2px solid var(--sand); }
  .fb-header .fb-meta h4 { font-size:15px; font-weight:600; }
  .fb-header .fb-meta span { font-size:12px; color:var(--stone); }
  .fb-image { width:100%; aspect-ratio:16/9; object-fit:cover; }
  .fb-body { padding:16px; }
  .fb-body p { font-size:14px; line-height:1.6; color:#333; margin-bottom:12px; }
  .fb-cta { display:inline-block; background:var(--terracotta); color:#fff; padding:8px 20px; border-radius:6px; font-size:13px; font-weight:600; text-decoration:none; }
  .fb-stats { display:flex; justify-content:space-between; padding:12px 16px; border-top:1px solid #eee; font-size:13px; color:var(--stone); }
  .brand-section { background:linear-gradient(180deg,var(--sand) 0%,var(--cream) 100%); padding:60px 20px; }
  .brand-grid { display:grid; grid-template-columns:1fr 1fr; gap:40px; max-width:1000px; margin:0 auto; align-items:center; }
  .brand-info h2 { font-family:'Playfair Display',serif; font-size:36px; margin-bottom:16px; }
  .brand-info p { font-size:15px; line-height:1.7; color:#555; margin-bottom:24px; }
  .color-palette { display:flex; gap:12px; margin-bottom:24px; }
  .color-swatch { width:48px; height:48px; border-radius:12px; box-shadow:0 2px 8px rgba(0,0,0,0.1); position:relative; }
  .color-swatch::after { position:absolute; bottom:-20px; left:50%; transform:translateX(-50%); font-size:10px; font-weight:600; color:var(--stone); white-space:nowrap; }
  .sw-1 { background:var(--terracotta); } .sw-1::after { content:'Terracotta'; }
  .sw-2 { background:var(--olive); } .sw-2::after { content:'Olive'; }
  .sw-3 { background:var(--gold); } .sw-3::after { content:'Gold'; }
  .sw-4 { background:var(--charcoal); } .sw-4::after { content:'Charcoal'; }
  .sw-5 { background:var(--sand); } .sw-5::after { content:'Sand'; }
  .brand-logo-mock { background:#fff; border-radius:20px; padding:40px; box-shadow:0 20px 60px rgba(0,0,0,0.08); text-align:center; }
  .brand-logo-mock .logo-icon { width:80px; height:80px; background:linear-gradient(135deg,var(--terracotta),var(--gold)); border-radius:20px; display:flex; align-items:center; justify-content:center; margin:0 auto 20px; font-size:36px; }
  .brand-logo-mock h3 { font-family:'Playfair Display',serif; font-size:28px; color:var(--charcoal); }
  .brand-logo-mock p { font-size:12px; text-transform:uppercase; letter-spacing:3px; color:var(--stone); margin-top:4px; }
  .brand-logo-mock .tagline { margin-top:16px; font-style:italic; color:var(--terracotta); font-size:14px; }
  @media(max-width:768px) {
    .hero h1 { font-size:32px; }
    .brand-grid { grid-template-columns:1fr; }
    .fb-grid { grid-template-columns:1fr; }
    .tabs-bar { flex-wrap:wrap; }
  }
</style>
<base target="_blank">
</head>
<body>
<div class="portfolio-container">
  <div class="hero">
    <div class="agency-badge"><div class="dot"></div>Kuru Digital Agency — Portfolio</div>
    <h1>Social Media <span>Portfolio</span></h1>
    <p class="hero-sub">A curated showcase of brand storytelling, visual identity, and social media campaigns crafted for our luxury safari client.</p>
    <div class="client-chip">
      <img src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg" alt="Mara Horizon">
      <div class="info"><div class="label">Client</div><div class="name">Mara Horizon Safaris</div></div>
    </div>
  </div>
  <div class="tabs-bar">
    <button class="tab-btn active" onclick="switchTab('overview')">Overview</button>
    <button class="tab-btn" onclick="switchTab('ig-carousel')">IG Carousels</button>
    <button class="tab-btn" onclick="switchTab('ig-feed')">IG Feed</button>
    <button class="tab-btn" onclick="switchTab('facebook')">Facebook</button>
    <button class="tab-btn" onclick="switchTab('brand')">Brand Kit</button>
  </div>
  <div id="overview" class="section active">
    <div class="section-header">
      <h2>Campaign Overview</h2>
      <p>A full-funnel social strategy for Mara Horizon Safaris — from awareness to booking.</p>
    </div>
    <div class="feed-grid">
      <div class="feed-card">
        <img class="feed-img" src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg">
        <div class="feed-body">
          <div class="feed-top"><img src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg"><span>mara.horizon</span></div>
          <div class="feed-text">"Where the wild meets luxury." Our brand film campaign generated 2.4M impressions in 30 days.</div>
          <div class="feed-tags">#SafariLuxury #MaraHorizon</div>
          <div class="feed-stats">&#10084; 12.4K  &#128172; 342  &#8599; 1.2K</div>
        </div>
      </div>
      <div class="feed-card">
        <img class="feed-img" src="https://kimi-web-img.moonshot.cn/img/i.natgeofe.com/b2cdf957cbf81b8436f6ec37fdf11ae6a2e16ff5.jpg">
        <div class="feed-body">
          <div class="feed-top"><img src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg"><span>mara.horizon</span></div>
          <div class="feed-text">The Golden Hour Series — 5-part carousel educating travelers on the best safari seasons.</div>
          <div class="feed-tags">#TravelTips #GoldenHour</div>
          <div class="feed-stats">&#10084; 8.7K  &#128172; 156  &#8599; 890</div>
        </div>
      </div>
      <div class="feed-card">
        <img class="feed-img" src="https://kimi-web-img.moonshot.cn/img/www.serengetinationalpark.travel/56a3e08dbcfd1db858e8017601e313439e012375.jpg">
        <div class="feed-body">
          <div class="feed-top"><img src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg"><span>mara.horizon</span></div>
          <div class="feed-text">"Your front-row seat to the greatest show on Earth." Game drive content series.</div>
          <div class="feed-tags">#GameDrive #BigFive</div>
          <div class="feed-stats">&#10084; 15.1K  &#128172; 412  &#8599; 2.1K</div>
        </div>
      </div>
      <div class="feed-card">
        <img class="feed-img" src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/1e7ded5e9c3134d9e7cb93d3c66279414a1be5f0.jpg">
        <div class="feed-body">
          <div class="feed-top"><img src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg"><span>mara.horizon</span></div>
          <div class="feed-text">Aerial views of our eco-luxury camp. Sustainability meets sophistication.</div>
          <div class="feed-tags">#EcoLuxury #SustainableTravel</div>
          <div class="feed-stats">&#10084; 9.3K  &#128172; 198  &#8599; 1.5K</div>
        </div>
      </div>
      <div class="feed-card">
        <img class="feed-img" src="https://kimi-web-img.moonshot.cn/img/img.magnific.com/afb4a9b5df1dda616fca3b3bd768175c1c048e1f.jpg">
        <div class="feed-body">
          <div class="feed-top"><img src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg"><span>mara.horizon</span></div>
          <div class="feed-text">"Every stripe tells a story." Wildlife photography campaign for World Wildlife Day.</div>
          <div class="feed-tags">#WildlifePhotography #Zebras</div>
          <div class="feed-stats">&#10084; 21K  &#128172; 567  &#8599; 3.2K</div>
        </div>
      </div>
      <div class="feed-card">
        <img class="feed-img" src="https://kimi-web-img.moonshot.cn/img/static.wixstatic.com/f144fdb056a2349cc6b714cd5c0c239674886862.jpg">
        <div class="feed-body">
          <div class="feed-top"><img src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg"><span>mara.horizon</span></div>
          <div class="feed-text">Evenings at Mara Horizon — where stories are shared under African stars.</div>
          <div class="feed-tags">#SafariNights #LuxuryTravel</div>
          <div class="feed-stats">&#10084; 18.5K  &#128172; 489  &#8599; 2.8K</div>
        </div>
      </div>
    </div>
  </div>
  <div id="ig-carousel" class="section">
    <div class="section-header">
      <h2>Instagram Carousels</h2>
      <p>Swipe-worthy multi-slide content designed to stop the scroll and drive engagement.</p>
    </div>
    <div class="carousel-showcase">
      <div class="ig-phone">
        <div class="ig-screen">
          <div class="ig-header">
            <img class="ig-avatar" src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg">
            <span class="ig-user">mara.horizon</span>
            <span class="ig-dots">&#8943;</span>
          </div>
          <div class="ig-image-wrap">
            <img src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg">
            <div class="ig-overlay"><h3>5 Reasons to Safari in Winter</h3><p>Swipe for the ultimate guide &rarr;</p></div>
          </div>
          <div class="ig-slide-dots">
            <div class="ig-slide-dot active"></div>
            <div class="ig-slide-dot"></div>
            <div class="ig-slide-dot"></div>
            <div class="ig-slide-dot"></div>
            <div class="ig-slide-dot"></div>
          </div>
          <div class="ig-actions">&#10084; &#128172; &#8599; &#128278;</div>
          <div class="ig-caption"><b>mara.horizon</b> Winter safaris hit different. Fewer crowds, golden light, and the Great Migration in full swing. Here's why June&ndash;October is the season of a lifetime. &#128024;&#127749;<br><br>Which reason surprises you most? Tell us below. &#128071;<br><br>#SafariSeason #TravelGuide #MaraHorizon</div>
        </div>
      </div>
      <div class="ig-phone">
        <div class="ig-screen">
          <div class="ig-header">
            <img class="ig-avatar" src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg">
            <span class="ig-user">mara.horizon</span>
            <span class="ig-dots">&#8943;</span>
          </div>
          <div class="ig-image-wrap">
            <img src="https://kimi-web-img.moonshot.cn/img/i.natgeofe.com/b2cdf957cbf81b8436f6ec37fdf11ae6a2e16ff5.jpg">
            <div class="ig-overlay"><h3>Meet the Big Five</h3><p>One slide per legend &rarr;</p></div>
          </div>
          <div class="ig-slide-dots">
            <div class="ig-slide-dot active"></div>
            <div class="ig-slide-dot"></div>
            <div class="ig-slide-dot"></div>
            <div class="ig-slide-dot"></div>
            <div class="ig-slide-dot"></div>
          </div>
          <div class="ig-actions">&#10084; &#128172; &#8599; &#128278;</div>
          <div class="ig-caption"><b>mara.horizon</b> The Big Five aren't just animals &mdash; they're the heartbeat of the African wilderness. From the silent stalk of the leopard to the thunder of elephant herds, every encounter is a story. &#129409;&#128024;&#129423;<br><br>Save this for your bucket list. &#128204;<br><br>#BigFive #Wildlife #SafariLife</div>
        </div>
      </div>
      <div class="ig-phone">
        <div class="ig-screen">
          <div class="ig-header">
            <img class="ig-avatar" src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg">
            <span class="ig-user">mara.horizon</span>
            <span class="ig-dots">&#8943;</span>
          </div>
          <div class="ig-image-wrap">
            <img src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/1e7ded5e9c3134d9e7cb93d3c66279414a1be5f0.jpg">
            <div class="ig-overlay"><h3>A Day at Mara Horizon</h3><p>From sunrise to starlight &rarr;</p></div>
          </div>
          <div class="ig-slide-dots">
            <div class="ig-slide-dot active"></div>
            <div class="ig-slide-dot"></div>
            <div class="ig-slide-dot"></div>
            <div class="ig-slide-dot"></div>
            <div class="ig-slide-dot"></div>
          </div>
          <div class="ig-actions">&#10084; &#128172; &#8599; &#128278;</div>
          <div class="ig-caption"><b>mara.horizon</b> 5:00 AM &mdash; Coffee on the veranda. 6:30 AM &mdash; Game drive begins. 12:00 PM &mdash; Bush lunch under an acacia. 4:00 PM &mdash; Sundowners on the Mara. 8:00 PM &mdash; Dinner by firelight. &#128293;<br><br>This is not a holiday. This is a transformation.<br><br>#DayInTheLife #LuxurySafari</div>
        </div>
      </div>
    </div>
  </div>
  <div id="ig-feed" class="section">
    <div class="section-header">
      <h2>Instagram Feed Posts</h2>
      <p>Single-image posts optimized for reach, saves, and profile aesthetics.</p>
    </div>
    <div class="feed-grid">
      <div class="feed-card">
        <img class="feed-img" src="https://kimi-web-img.moonshot.cn/img/media.istockphoto.com/7cbece5fd577c7d1eb7fe8e9ab5208d6d43641d3.jpg">
        <div class="feed-body">
          <div class="feed-top"><img src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg"><span>mara.horizon</span></div>
          <div class="feed-text">"In the silence of the savanna, you hear yourself think for the first time in years." &mdash; Guest Journal, March 2026</div>
          <div class="feed-tags">#GuestStories #MindfulTravel</div>
          <div class="feed-stats">&#10084; 14.2K  &#128172; 298  &#8599; 1.8K</div>
        </div>
      </div>
      <div class="feed-card">
        <img class="feed-img" src="https://kimi-web-img.moonshot.cn/img/www.nkuringosafaris.com/9d7338e08cbb0e5e628da0eefe15bd1fb92e99da.jpg">
        <div class="feed-body">
          <div class="feed-top"><img src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg"><span>mara.horizon</span></div>
          <div class="feed-text">Our custom Land Cruisers are built for comfort, safety, and the perfect camera angle. Every seat is a window seat.</div>
          <div class="feed-tags">#BehindTheScenes #SafariVehicle</div>
          <div class="feed-stats">&#10084; 6.4K  &#128172; 87  &#8599; 432</div>
        </div>
      </div>
      <div class="feed-card">
        <img class="feed-img" src="https://kimi-web-img.moonshot.cn/img/bushtecsafari.com/609845e362cc241e0b4dde2506616e26444ba902.webp">
        <div class="feed-body">
          <div class="feed-top"><img src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg"><span>mara.horizon</span></div>
          <div class="feed-text">Your suite opens to the Mara. No walls between you and the wild &mdash; just canvas, luxury, and the sounds of Africa.</div>
          <div class="feed-tags">#SuiteLife #Glamping</div>
          <div class="feed-stats">&#10084; 22K  &#128172; 612  &#8599; 3.5K</div>
        </div>
      </div>
      <div class="feed-card">
        <img class="feed-img" src="https://kimi-web-img.moonshot.cn/img/static.wixstatic.com/f144fdb056a2349cc6b714cd5c0c239674886862.jpg">
        <div class="feed-body">
          <div class="feed-top"><img src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg"><span>mara.horizon</span></div>
          <div class="feed-text">"The best conversations happen around a fire in the middle of nowhere." &mdash; Our guests agree. 97% would return.</div>
          <div class="feed-tags">#SafariNights #GuestLove</div>
          <div class="feed-stats">&#10084; 11.8K  &#128172; 234  &#8599; 1.1K</div>
        </div>
      </div>
      <div class="feed-card">
        <img class="feed-img" src="https://kimi-web-img.moonshot.cn/img/img.magnific.com/afb4a9b5df1dda616fca3b3bd768175c1c048e1f.jpg">
        <div class="feed-body">
          <div class="feed-top"><img src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg"><span>mara.horizon</span></div>
          <div class="feed-text">Pattern play. Nature's monochrome masterpiece. Shot by our resident photographer @african_lens.</div>
          <div class="feed-tags">#NaturePhotography #Zebras</div>
          <div class="feed-stats">&#10084; 19.3K  &#128172; 445  &#8599; 2.7K</div>
        </div>
      </div>
      <div class="feed-card">
        <img class="feed-img" src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/1e7ded5e9c3134d9e7cb93d3c66279414a1be5f0.jpg">
        <div class="feed-body">
          <div class="feed-top"><img src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg"><span>mara.horizon</span></div>
          <div class="feed-text">From above, the Mara is a living painting. Our eco-camp is designed to disappear into the landscape.</div>
          <div class="feed-tags">#DroneShot #EcoDesign</div>
          <div class="feed-stats">&#10084; 16.7K  &#128172; 378  &#8599; 2.3K</div>
        </div>
      </div>
    </div>
  </div>
  <div id="facebook" class="section">
    <div class="section-header">
      <h2>Facebook Campaign Posts</h2>
      <p>Long-form storytelling and conversion-focused content for Facebook audiences.</p>
    </div>
    <div class="fb-grid">
      <div class="fb-card">
        <div class="fb-header">
          <img src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg">
          <div class="fb-meta"><h4>Mara Horizon Safaris</h4><span>Sponsored &middot; 2 days ago</span></div>
        </div>
        <img class="fb-image" src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg">
        <div class="fb-body">
          <p>Imagine waking up to the sound of lions in the distance, stepping onto your private deck, and watching the sun paint the Serengeti gold. At Mara Horizon, luxury isn't an add-on &mdash; it's the foundation. Our all-inclusive 7-night experience includes private game drives, bush dinners, and a personal safari guide.</p>
          <a href="#" class="fb-cta">Book Your Safari</a>
        </div>
        <div class="fb-stats"><span>&#128077; 3.2K &middot; &#128172; 142 &middot; &#8599; 892</span><span>1.4M reached</span></div>
      </div>
      <div class="fb-card">
        <div class="fb-header">
          <img src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg">
          <div class="fb-meta"><h4>Mara Horizon Safaris</h4><span>3 days ago</span></div>
        </div>
        <img class="fb-image" src="https://kimi-web-img.moonshot.cn/img/www.serengetinationalpark.travel/56a3e08dbcfd1db858e8017601e313439e012375.jpg">
        <div class="fb-body">
          <p>&#127757; The Great Migration is HERE. Between July and October, over 1.5 million wildebeest cross the Mara River &mdash; and our guests have front-row seats. Limited availability for August & September. Don't miss the greatest wildlife spectacle on Earth.</p>
          <a href="#" class="fb-cta">Check Availability</a>
        </div>
        <div class="fb-stats"><span>&#128077; 5.1K &middot; &#128172; 287 &middot; &#8599; 1.4K</span><span>2.1M reached</span></div>
      </div>
      <div class="fb-card">
        <div class="fb-header">
          <img src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg">
          <div class="fb-meta"><h4>Mara Horizon Safaris</h4><span>1 week ago</span></div>
        </div>
        <img class="fb-image" src="https://kimi-web-img.moonshot.cn/img/static.wixstatic.com/f144fdb056a2349cc6b714cd5c0c239674886862.jpg">
        <div class="fb-body">
          <p>"We came for the animals, but we stayed for the people." &mdash; Sarah & James, UK. Our guest reviews say it all. With a 4.9/5 rating from 800+ travelers, Mara Horizon is rated #1 Luxury Safari Camp in East Africa by Travel + Leisure 2026.</p>
          <a href="#" class="fb-cta">Read Reviews</a>
        </div>
        <div class="fb-stats"><span>&#128077; 2.8K &middot; &#128172; 96 &middot; &#8599; 534</span><span>980K reached</span></div>
      </div>
      <div class="fb-card">
        <div class="fb-header">
          <img src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c75068d1e6086ba95c7a6d40f612f6e6ba9b947e.jpg">
          <div class="fb-meta"><h4>Mara Horizon Safaris</h4><span>2 weeks ago</span></div>
        </div>
        <img class="fb-image" src="https://kimi-web-img.moonshot.cn/img/bushtecsafari.com/609845e362cc241e0b4dde2506616e26444ba902.webp">
        <div class="fb-body">
          <p>Sustainability isn't a buzzword for us &mdash; it's a promise. Our solar-powered camp, zero-plastic policy, and community partnership programs ensure that your safari leaves the Mara better than we found it. Travel with purpose. &#127807;</p>
          <a href="#" class="fb-cta">Our Promise</a>
        </div>
        <div class="fb-stats"><span>&#128077; 4.5K &middot; &#128172; 312 &middot; &#8599; 2.1K</span><span>1.8M reached</span></div>
      </div>
    </div>
  </div>
  <div id="brand" class="section">
    <div class="brand-section" style="border-radius:20px;">
      <div class="brand-grid">
        <div class="brand-info">
          <h2>Brand Identity</h2>
          <p>For Mara Horizon Safaris, we crafted a visual language that balances raw wilderness with refined luxury. The palette draws from the African earth &mdash; terracotta sunsets, olive acacias, and golden savanna grasses &mdash; while typography pairs editorial elegance with modern clarity.</p>
          <div class="color-palette">
            <div class="color-swatch sw-1"></div>
            <div class="color-swatch sw-2"></div>
            <div class="color-swatch sw-3"></div>
            <div class="color-swatch sw-4"></div>
            <div class="color-swatch sw-5"></div>
          </div>
          <p style="font-size:13px;color:var(--stone);"><strong>Typography:</strong> Playfair Display (headlines) + Inter (body)<br><strong>Mood:</strong> Earthy &middot; Luxurious &middot; Authentic &middot; Adventurous</p>
        </div>
        <div class="brand-logo-mock">
          <div class="logo-icon">&#129426;</div>
          <h3>Mara Horizon</h3>
          <p>Safaris</p>
          <div class="tagline">"Where the wild meets wonder."</div>
        </div>
      </div>
    </div>
    <div style="max-width:1000px;margin:40px auto 0;padding:0 20px;">
      <div class="section-header">
        <h2>Content Pillars</h2>
        <p>The strategic themes that drive every piece of content.</p>
      </div>
      <div class="feed-grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr));">
        <div class="feed-card" style="text-align:center;padding:32px 20px;">
          <div style="font-size:40px;margin-bottom:12px;">&#129409;</div>
          <h4 style="font-family:'Playfair Display',serif;font-size:18px;margin-bottom:8px;">Wildlife</h4>
          <p style="font-size:13px;color:var(--stone);">Animal encounters, conservation stories, photography</p>
        </div>
        <div class="feed-card" style="text-align:center;padding:32px 20px;">
          <div style="font-size:40px;margin-bottom:12px;">&#127957;</div>
          <h4 style="font-family:'Playfair Display',serif;font-size:18px;margin-bottom:8px;">Experience</h4>
          <p style="font-size:13px;color:var(--stone);">Lodge life, game drives, dining, guest moments</p>
        </div>
        <div class="feed-card" style="text-align:center;padding:32px 20px;">
          <div style="font-size:40px;margin-bottom:12px;">&#127758;</div>
          <h4 style="font-family:'Playfair Display',serif;font-size:18px;margin-bottom:8px;">Purpose</h4>
          <p style="font-size:13px;color:var(--stone);">Sustainability, community, ethical travel</p>
        </div>
        <div class="feed-card" style="text-align:center;padding:32px 20px;">
          <div style="font-size:40px;margin-bottom:12px;">&#10024;</div>
          <h4 style="font-family:'Playfair Display',serif;font-size:18px;margin-bottom:8px;">Wonder</h4>
          <p style="font-size:13px;color:var(--stone);">Sunsets, landscapes, stargazing, the sublime</p>
        </div>
      </div>
    </div>
  </div>
  <div style="text-align:center;padding:60px 20px;background:var(--charcoal);color:var(--cream);">
    <h3 style="font-family:'Playfair Display',serif;font-size:24px;margin-bottom:8px;">Kuru Digital Agency</h3>
    <p style="color:rgba(255,248,240,0.5);font-size:14px;margin-bottom:24px;">Strategy &middot; Design &middot; Social &middot; Growth</p>
    <p style="font-size:13px;color:rgba(255,248,240,0.3);">Portfolio mockup for Mara Horizon Safaris &middot; 2026</p>
  </div>
</div>
<script>
  function switchTab(tabId) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    event.target.classList.add('active');
  }
</script>
</body><script src="script.js"></script>
</html>
