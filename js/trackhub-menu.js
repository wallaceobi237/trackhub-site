// TrackHub & Sons — Fixed Mega Menu
(function() {

  // Detect if we're in html/ subfolder
  const inSub = window.location.pathname.includes('/html/');
  const base = inSub ? '../' : '';

  const pages = {
    home:    base + 'index.html',
    uksales: base + 'html/page_11.html',
    massey:  base + 'html/page_2.html',
    farm:    base + 'html/page_4.html',
    nugent:  base + 'html/page_3.html',
    cfmoto:  base + 'html/page_3.html',
    about:   base + 'html/page_9.html',
    contact: base + 'html/page_10.html',
    shipping:base + 'html/page_10.html',
    new:     base + 'html/page_4.html',
    used:    base + 'html/page_5.html',
  };

  const style = document.createElement('style');
  style.textContent = `
    /* ── Reset & override the old broken nav ── */
    #th-mega-nav {
      background: #1a1a1a;
      position: sticky;
      top: 0;
      z-index: 9990;
      box-shadow: 0 2px 12px rgba(0,0,0,0.3);
      font-family: Montserrat, sans-serif;
    }
    #th-mega-nav .th-nav-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
    }
    #th-mega-nav .th-nav-logo {
      color: #fff;
      font-size: 18px;
      font-weight: 800;
      text-decoration: none;
      padding: 14px 0;
      white-space: nowrap;
    }
    #th-mega-nav .th-nav-logo span { color: #A22124; }

    /* Desktop menu */
    #th-mega-nav .th-nav-links {
      display: flex;
      align-items: center;
      list-style: none;
      margin: 0;
      padding: 0;
      gap: 0;
    }
    #th-mega-nav .th-nav-links > li {
      position: relative;
    }
    #th-mega-nav .th-nav-links > li > a,
    #th-mega-nav .th-nav-links > li > span {
      display: flex;
      align-items: center;
      gap: 4px;
      color: #e0e0e0;
      text-decoration: none;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: .5px;
      padding: 18px 14px;
      cursor: pointer;
      white-space: nowrap;
      transition: color .2s, background .2s;
    }
    #th-mega-nav .th-nav-links > li > a:hover,
    #th-mega-nav .th-nav-links > li > span:hover,
    #th-mega-nav .th-nav-links > li.th-active > a,
    #th-mega-nav .th-nav-links > li.th-active > span {
      color: #fff;
      background: rgba(255,255,255,0.07);
    }
    #th-mega-nav .th-nav-links > li.th-highlight > a {
      background: #A22124;
      color: #fff;
      border-radius: 6px;
      margin: 10px 8px;
      padding: 8px 14px;
    }
    #th-mega-nav .th-nav-links > li.th-highlight > a:hover { background: #8a1a1d; }

    /* Dropdown arrow */
    .th-arrow { font-size: 9px; opacity: .7; transition: transform .2s; }
    .th-has-drop:hover .th-arrow { transform: rotate(180deg); }

    /* Dropdown panel */
    .th-dropdown {
      display: none;
      position: absolute;
      top: 100%;
      left: 0;
      background: #fff;
      border-radius: 0 0 12px 12px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.15);
      min-width: 220px;
      z-index: 9999;
      padding: 8px 0;
      animation: thDropIn .18s ease;
    }
    .th-dropdown.th-mega {
      left: 50%;
      transform: translateX(-50%);
      min-width: 520px;
      padding: 20px;
      display: none;
    }
    .th-has-drop:hover .th-dropdown { display: block; }
    .th-has-drop:hover .th-dropdown.th-mega { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }

    .th-dropdown a {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 18px;
      color: #333;
      text-decoration: none;
      font-size: 13px;
      font-weight: 600;
      transition: background .15s, color .15s;
      border-radius: 8px;
    }
    .th-dropdown a:hover { background: #f5f5f5; color: #A22124; }
    .th-dropdown .th-dd-icon { font-size: 18px; width: 26px; text-align: center; }
    .th-dropdown .th-dd-label { flex: 1; }
    .th-dropdown .th-dd-sub { font-size: 11px; color: #888; font-weight: 400; display: block; }
    .th-dropdown hr { border: none; border-top: 1px solid #f0f0f0; margin: 6px 12px; }
    .th-mega-col h4 {
      font-size: 10px; text-transform: uppercase; letter-spacing: 1px;
      color: #aaa; font-weight: 700; margin: 0 0 8px 8px; padding: 0;
    }

    /* Mobile toggle */
    #th-mob-toggle {
      display: none;
      background: none;
      border: none;
      color: #fff;
      font-size: 24px;
      cursor: pointer;
      padding: 10px;
    }

    /* Mobile menu */
    #th-mob-menu {
      display: none;
      background: #222;
      padding: 8px 0 16px;
    }
    #th-mob-menu.open { display: block; }
    #th-mob-menu a {
      display: block;
      color: #ddd;
      text-decoration: none;
      padding: 11px 24px;
      font-size: 13px;
      font-weight: 600;
      border-bottom: 1px solid rgba(255,255,255,0.05);
    }
    #th-mob-menu a:hover { color: #fff; background: rgba(255,255,255,0.05); }
    #th-mob-menu .th-mob-section {
      color: #A22124;
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 1px;
      padding: 12px 24px 4px;
      font-weight: 700;
    }
    #th-mob-menu a.th-mob-cta {
      background: #A22124; color: #fff; margin: 10px 16px 0;
      border-radius: 8px; text-align: center; border: none;
    }

    @keyframes thDropIn {
      from { opacity:0; transform: translateY(-6px); }
      to   { opacity:1; transform: translateY(0); }
    }
    @media (max-width: 900px) {
      #th-mega-nav .th-nav-links { display: none; }
      #th-mob-toggle { display: block; }
    }
  `;
  document.head.appendChild(style);

  // Build nav HTML
  const nav = document.createElement('nav');
  nav.id = 'th-mega-nav';
  nav.innerHTML = `
    <div class="th-nav-inner">
      <a class="th-nav-logo" href="${pages.home}">TrackHub <span>&amp;</span> Sons</a>

      <ul class="th-nav-links">
        <li><a href="${pages.home}">Home</a></li>

        <li class="th-has-drop">
          <span>Tractors &amp; Machinery <span class="th-arrow">▼</span></span>
          <div class="th-dropdown th-mega">
            <div class="th-mega-col">
              <h4>By Brand</h4>
              <a href="${pages.massey}"><span class="th-dd-icon">🚜</span><span class="th-dd-label">Massey Ferguson Exports<span class="th-dd-sub">Worldwide export specialists</span></span></a>
              <a href="${pages.uksales}"><span class="th-dd-icon">🇬🇧</span><span class="th-dd-label">UK Sales<span class="th-dd-sub">Tractors available now in UK</span></span></a>
              <a href="${pages.nugent}"><span class="th-dd-icon">🚛</span><span class="th-dd-label">Nugent Trailers<span class="th-dd-sub">Quality agricultural trailers</span></span></a>
              <a href="${pages.cfmoto}"><span class="th-dd-icon">🏍️</span><span class="th-dd-label">CF Moto<span class="th-dd-sub">Utility & sport vehicles</span></span></a>
            </div>
            <div class="th-mega-col">
              <h4>By Condition</h4>
              <a href="${pages.new}"><span class="th-dd-icon">✨</span><span class="th-dd-label">New Machinery<span class="th-dd-sub">Brand new from manufacturer</span></span></a>
              <a href="${pages.used}"><span class="th-dd-icon">🔧</span><span class="th-dd-label">Used Machinery<span class="th-dd-sub">Tested & work-ready stock</span></span></a>
              <a href="${pages.farm}"><span class="th-dd-icon">🌾</span><span class="th-dd-label">Farm Machinery<span class="th-dd-sub">Full range of farm equipment</span></span></a>
              <a href="#th-shop-section"><span class="th-dd-icon">🛒</span><span class="th-dd-label">Shop Online<span class="th-dd-sub">Add to cart & order direct</span></span></a>
            </div>
          </div>
        </li>

        <li class="th-has-drop">
          <span>Exports &amp; Shipping <span class="th-arrow">▼</span></span>
          <div class="th-dropdown">
            <a href="${pages.massey}"><span class="th-dd-icon">🌍</span><span class="th-dd-label">Massey Ferguson Exports</span></a>
            <a href="${pages.shipping}"><span class="th-dd-icon">🚢</span><span class="th-dd-label">Shipping Information</span></a>
            <hr/>
            <a href="${pages.contact}" onclick="setTimeout(()=>document.getElementById('th-contact-overlay')?.classList.add('active'),100);return false;"><span class="th-dd-icon">💬</span><span class="th-dd-label">Get Export Quote</span></a>
          </div>
        </li>

        <li><a href="${pages.about}">About Us</a></li>

        <li class="th-highlight">
          <a href="${pages.contact}" onclick="setTimeout(()=>document.getElementById('th-contact-overlay')?.classList.add('active'),100);return false;">Contact Us</a>
        </li>
      </ul>

      <button id="th-mob-toggle" onclick="document.getElementById('th-mob-menu').classList.toggle('open')">☰</button>
    </div>

    <!-- Mobile menu -->
    <div id="th-mob-menu">
      <a href="${pages.home}">🏠 Home</a>
      <div class="th-mob-section">Tractors & Machinery</div>
      <a href="${pages.uksales}">🇬🇧 UK Sales</a>
      <a href="${pages.massey}">🚜 Massey Ferguson Exports</a>
      <a href="${pages.farm}">🌾 Farm Machinery</a>
      <a href="${pages.new}">✨ New Machinery</a>
      <a href="${pages.used}">🔧 Used Machinery</a>
      <a href="${pages.nugent}">🚛 Nugent Trailers</a>
      <a href="${pages.cfmoto}">🏍️ CF Moto</a>
      <div class="th-mob-section">Exports & Shipping</div>
      <a href="${pages.shipping}">🚢 Shipping Info</a>
      <div class="th-mob-section">Company</div>
      <a href="${pages.about}">ℹ️ About Us</a>
      <a class="th-mob-cta" href="${pages.contact}" onclick="setTimeout(()=>document.getElementById('th-contact-overlay')?.classList.add('active'),100);return false;">💬 Contact Us</a>
    </div>
  `;

  // Insert at very top of body
  document.body.insertBefore(nav, document.body.firstChild);

  // Hide the old WordPress nav
  const style2 = document.createElement('style');
  style2.textContent = `
    .site-header, #site-header, header.site-header { display: none !important; }
    .top-bar { display: none !important; }
  `;
  document.head.appendChild(style2);

})();
