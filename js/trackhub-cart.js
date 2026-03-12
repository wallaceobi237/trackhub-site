// ============================================================
// TrackHub & Sons — Add to Cart System
// ============================================================
const WHATSAPP_NUMBER = '4477353880906';

// ── Product Database ─────────────────────────────────────────
const TH_PRODUCTS = [
  // MACHINERY
  { id: 'm001', cat: 'machinery', name: 'Kubota M7003 Series Tractor', price: 28500, img: '../images/Kubota-M7003-0-5Yr-800x418.jpg', badge: 'New', desc: '5-Year Warranty | 170HP | GPS Ready' },
  { id: 'm002', cat: 'machinery', name: 'Kubota M5002 Series Tractor', price: 22000, img: '../images/Kubota-M5002-0-800x418.jpg', badge: 'New', desc: '5-Year Warranty | 130HP | 4WD' },
  { id: 'm003', cat: 'machinery', name: 'Kubota M4003 Series Tractor', price: 18500, img: '../images/Kubota-M4003-0-800x420.jpg', badge: 'New', desc: '5-Year Warranty | 100HP | 4WD' },
  { id: 'm004', cat: 'machinery', name: 'Kubota RTV-X1110 Utility Vehicle', price: 15900, img: '../images/Kubota-RTV-X1110-5Yr-800x460.jpg', badge: 'New', desc: 'Diesel | 4WD | 1000kg Load Capacity' },
  { id: 'm005', cat: 'machinery', name: 'Massey Ferguson 5700S Tractor', price: 32000, img: '../images/about-1-800x569.jpg', badge: 'Used', desc: '6-Cylinder | 130HP | Low Hours' },
  { id: 'm006', cat: 'machinery', name: 'Massey Ferguson 6700S Tractor', price: 42000, img: '../images/about-2-800x545.jpg', badge: 'Used', desc: '6-Cylinder | 165HP | Full Service History' },
  { id: 'm007', cat: 'machinery', name: 'Combine Harvester — John Deere S660', price: 85000, img: '../images/about-4-800x575.jpg', badge: 'Used', desc: '315HP | 9.1m Header | Auto Steer' },
  { id: 'm008', cat: 'machinery', name: 'Combine Harvester — New Holland CR8.90', price: 78000, img: '../images/about-5-800x505.jpg', badge: 'Used', desc: '405HP | 9.15m Header | GPS Guidance' },
  // PARTS
  { id: 'p001', cat: 'parts', name: 'Kubota Engine Oil Filter Kit', price: 45, img: '../images/service.svg', badge: 'Part', desc: 'Fits M4003, M5002, M7003 Series' },
  { id: 'p002', cat: 'parts', name: 'Massey Ferguson Hydraulic Pump', price: 890, img: '../images/service.svg', badge: 'Part', desc: 'OEM Replacement | All 5700S Models' },
  { id: 'p003', cat: 'parts', name: 'Tractor Front Tyre Set (Pair)', price: 620, img: '../images/service.svg', badge: 'Part', desc: '420/85 R28 | Fits Most Models' },
  { id: 'p004', cat: 'parts', name: 'PTO Shaft Assembly', price: 320, img: '../images/service.svg', badge: 'Part', desc: 'Universal Fit | 6 Spline' },
  { id: 'p005', cat: 'parts', name: 'Air Filter — Kubota M Series', price: 65, img: '../images/service.svg', badge: 'Part', desc: 'Genuine Kubota Part' },
  { id: 'p006', cat: 'parts', name: 'Combine Header Drive Belt', price: 185, img: '../images/service.svg', badge: 'Part', desc: 'Fits John Deere & New Holland' },
];

// ── Cart State ────────────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('th_cart') || '[]');

function saveCart() { localStorage.setItem('th_cart', JSON.stringify(cart)); }

function addToCart(id) {
  const product = TH_PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...product, qty: 1 });
  saveCart();
  updateCartUI();
  showCartToast(product.name);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty < 1) { removeFromCart(id); return; }
  saveCart();
  updateCartUI();
  renderCartItems();
}

function cartTotal() { return cart.reduce((s, i) => s + i.price * i.qty, 0); }
function cartCount() { return cart.reduce((s, i) => s + i.qty, 0); }

function fmt(n) { return '£' + n.toLocaleString('en-GB', { minimumFractionDigits: 2 }); }

// ── Toast Notification ────────────────────────────────────────
function showCartToast(name) {
  let t = document.getElementById('th-cart-toast');
  if (!t) { t = document.createElement('div'); t.id = 'th-cart-toast'; document.body.appendChild(t); }
  t.textContent = `✅ "${name.substring(0,30)}..." added to cart!`;
  t.className = 'th-toast-show';
  setTimeout(() => t.className = '', 2500);
}

// ── Update cart badge ─────────────────────────────────────────
function updateCartUI() {
  document.querySelectorAll('.th-cart-count').forEach(el => {
    el.textContent = cartCount();
    el.style.display = cartCount() > 0 ? 'flex' : 'none';
  });
  renderCartItems();
}

// ── Render cart sidebar items ─────────────────────────────────
function renderCartItems() {
  const container = document.getElementById('th-cart-items');
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = `<div style="text-align:center;padding:40px 20px;color:#aaa;">
      <div style="font-size:48px;margin-bottom:12px;">🛒</div>
      <p style="font-size:14px;">Your cart is empty</p>
    </div>`;
    document.getElementById('th-cart-footer').style.display = 'none';
    return;
  }
  document.getElementById('th-cart-footer').style.display = 'block';
  container.innerHTML = cart.map(item => `
    <div class="th-cart-item">
      <img src="${item.img}" onerror="this.src='../images/tractor.svg'" />
      <div class="th-ci-info">
        <p class="th-ci-name">${item.name}</p>
        <p class="th-ci-price">${fmt(item.price)}</p>
        <div class="th-ci-qty">
          <button onclick="updateQty('${item.id}',-1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateQty('${item.id}',1)">+</button>
          <button class="th-ci-remove" onclick="removeFromCart('${item.id}')">🗑</button>
        </div>
      </div>
    </div>
  `).join('');
  document.getElementById('th-cart-total-val').textContent = fmt(cartTotal());
}

// ── Checkout — Bank Transfer via WhatsApp ─────────────────────
function checkoutWhatsApp() {
  if (cart.length === 0) return;
  const lines = cart.map(i => `• ${i.name} x${i.qty} = ${fmt(i.price * i.qty)}`).join('\n');
  const msg =
    `*Order Enquiry — TrackHub & Sons*\n\n` +
    `*Items:*\n${lines}\n\n` +
    `*Order Total: ${fmt(cartTotal())}*\n\n` +
    `*Payment:* Bank Transfer\n` +
    `Please confirm availability and send bank details.\n\n` +
    `_Sent from trackhub-sons.com_`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

// ── Inject Styles ─────────────────────────────────────────────
(function injectStyles() {
  const s = document.createElement('style');
  s.textContent = `
    /* Cart icon in nav */
    #th-cart-icon-btn {
      position:fixed; bottom:100px; right:28px; z-index:99990;
      background:#A22124; color:#fff; border:none; border-radius:50px;
      padding:12px 20px; cursor:pointer; font-family:Montserrat,sans-serif;
      font-weight:700; font-size:14px; display:flex; align-items:center; gap:8px;
      box-shadow:0 8px 24px rgba(162,33,36,0.5);
      animation: thCartFloat 2.8s ease-in-out infinite;
    }
    #th-cart-icon-btn:hover {
      animation: none;
      transform: scale(1.08);
      box-shadow:0 12px 30px rgba(162,33,36,0.6);
    }
    @keyframes thCartFloat {
      0%   { transform: translateY(0px);   box-shadow: 0 8px 24px rgba(162,33,36,0.5); }
      50%  { transform: translateY(-10px); box-shadow: 0 18px 32px rgba(162,33,36,0.3); }
      100% { transform: translateY(0px);   box-shadow: 0 8px 24px rgba(162,33,36,0.5); }
    }
    #th-cart-icon-btn:hover { background:#8a1a1d; }
    .th-cart-count {
      background:#fff; color:#A22124; border-radius:50%;
      width:20px; height:20px; display:flex; align-items:center;
      justify-content:center; font-size:11px; font-weight:800;
    }

    /* Cart Sidebar */
    #th-cart-sidebar {
      position:fixed; top:0; right:-420px; width:400px; max-width:95vw;
      height:100vh; background:#fff; z-index:99998;
      box-shadow:-4px 0 30px rgba(0,0,0,0.15);
      transition:right .3s ease; display:flex; flex-direction:column;
      font-family:Montserrat,sans-serif;
    }
    #th-cart-sidebar.open { right:0; }
    #th-cart-overlay-bg {
      display:none; position:fixed; inset:0; background:rgba(0,0,0,0.4);
      z-index:99997;
    }
    #th-cart-overlay-bg.open { display:block; }
    #th-cart-head {
      background:#A22124; color:#fff; padding:18px 20px;
      display:flex; align-items:center; justify-content:space-between;
    }
    #th-cart-head h3 { margin:0; font-size:16px; font-weight:700; }
    #th-cart-head span { font-size:13px; opacity:.8; }
    #th-cart-close { background:none;border:none;color:#fff;font-size:24px;cursor:pointer;padding:0; }
    #th-cart-items { flex:1; overflow-y:auto; padding:16px; }
    .th-cart-item {
      display:flex; gap:12px; padding:14px 0;
      border-bottom:1px solid #f0f0f0; align-items:flex-start;
    }
    .th-cart-item img { width:70px;height:52px;object-fit:cover;border-radius:8px;flex-shrink:0;background:#f5f5f5; }
    .th-ci-info { flex:1; min-width:0; }
    .th-ci-name { font-size:12px;font-weight:600;color:#222;margin:0 0 3px;line-height:1.4; }
    .th-ci-price { font-size:14px;font-weight:800;color:#A22124;margin:0 0 8px; }
    .th-ci-qty { display:flex;align-items:center;gap:8px; }
    .th-ci-qty button { width:26px;height:26px;border:1.5px solid #ddd;background:#fff;
      border-radius:6px;cursor:pointer;font-size:14px;font-weight:700;color:#333;
      display:flex;align-items:center;justify-content:center; }
    .th-ci-qty button:hover { background:#f5f5f5; }
    .th-ci-remove { border-color:#fee!important;background:#fff5f5!important;font-size:12px!important; }
    .th-ci-qty span { font-size:13px;font-weight:700;min-width:20px;text-align:center; }
    #th-cart-footer { padding:16px; border-top:2px solid #f0f0f0; background:#fafafa; }
    #th-cart-footer .th-total-row { display:flex;justify-content:space-between;align-items:center;margin-bottom:14px; }
    #th-cart-footer .th-total-label { font-size:14px;font-weight:600;color:#555; }
    #th-cart-total-val { font-size:22px;font-weight:900;color:#A22124; }
    #th-checkout-btn {
      width:100%; padding:14px; background:#25D366; color:#fff; border:none;
      border-radius:12px; font-size:14px; font-weight:700; cursor:pointer;
      font-family:Montserrat,sans-serif; text-transform:uppercase;
      letter-spacing:.5px; margin-bottom:10px; display:flex;
      align-items:center; justify-content:center; gap:8px;
    }
    #th-checkout-btn:hover { background:#1ebe5d; }
    #th-clear-cart { width:100%;padding:9px;background:none;border:1.5px solid #ddd;
      border-radius:10px;font-size:12px;color:#888;cursor:pointer;
      font-family:Montserrat,sans-serif; }
    #th-clear-cart:hover { border-color:#A22124;color:#A22124; }

    /* Shop Section */
    #th-shop-section {
      font-family:Montserrat,sans-serif; padding:60px 20px;
      background:#f7f8f9; border-top:3px solid #A22124;
    }
    .th-shop-inner { max-width:1200px; margin:0 auto; }
    .th-shop-header { text-align:center; margin-bottom:40px; }
    .th-shop-header h2 { font-size:32px;font-weight:800;color:#1a1a1a;margin:0 0 8px; }
    .th-shop-header p { color:#666;font-size:15px;margin:0 0 24px; }
    .th-shop-tabs { display:flex;gap:10px;justify-content:center;flex-wrap:wrap; }
    .th-tab { padding:10px 24px;border:2px solid #ddd;border-radius:50px;
      background:#fff;cursor:pointer;font-weight:600;font-size:13px;
      color:#555;transition:all .2s;font-family:Montserrat,sans-serif; }
    .th-tab:hover,.th-tab.active { background:#A22124;color:#fff;border-color:#A22124; }
    .th-products-grid {
      display:grid; grid-template-columns:repeat(auto-fill,minmax(260px,1fr)); gap:24px;
    }
    .th-product-card {
      background:#fff; border-radius:16px; overflow:hidden;
      box-shadow:0 2px 12px rgba(0,0,0,0.08); transition:transform .2s,box-shadow .2s;
    }
    .th-product-card:hover { transform:translateY(-4px);box-shadow:0 8px 28px rgba(0,0,0,0.13); }
    .th-pc-img { position:relative;height:180px;overflow:hidden;background:#f5f5f5; }
    .th-pc-img img { width:100%;height:100%;object-fit:cover; }
    .th-pc-badge {
      position:absolute;top:10px;left:10px;padding:4px 12px;border-radius:20px;
      font-size:11px;font-weight:700;text-transform:uppercase;
    }
    .th-pc-badge.New { background:#22c55e;color:#fff; }
    .th-pc-badge.Used { background:#f59e0b;color:#fff; }
    .th-pc-badge.Part { background:#3b82f6;color:#fff; }
    .th-pc-body { padding:16px; }
    .th-pc-name { font-size:14px;font-weight:700;color:#1a1a1a;margin:0 0 4px;line-height:1.4; }
    .th-pc-desc { font-size:11px;color:#888;margin:0 0 12px;line-height:1.5; }
    .th-pc-footer { display:flex;align-items:center;justify-content:space-between; }
    .th-pc-price { font-size:18px;font-weight:900;color:#A22124; }
    .th-add-btn {
      background:#A22124;color:#fff;border:none;padding:9px 16px;
      border-radius:10px;cursor:pointer;font-size:12px;font-weight:700;
      font-family:Montserrat,sans-serif;text-transform:uppercase;
      transition:background .2s; white-space:nowrap;
    }
    .th-add-btn:hover { background:#8a1a1d; }

    /* Toast */
    #th-cart-toast {
      position:fixed;bottom:110px;left:50%;transform:translateX(-50%) translateY(20px);
      background:#1a1a1a;color:#fff;padding:12px 24px;border-radius:50px;
      font-family:Montserrat,sans-serif;font-size:13px;font-weight:600;
      opacity:0;transition:all .3s;z-index:999999;white-space:nowrap;
      pointer-events:none;
    }
    #th-cart-toast.th-toast-show { opacity:1;transform:translateX(-50%) translateY(0); }

    @media(max-width:600px){
      #th-cart-icon-btn { right:80px; top:14px; padding:8px 12px; font-size:12px; }
      .th-products-grid { grid-template-columns:1fr 1fr; gap:12px; }
    }
    @media(max-width:400px){
      .th-products-grid { grid-template-columns:1fr; }
    }
  `;
  document.head.appendChild(s);
})();

// ── Build Cart UI ─────────────────────────────────────────────
(function buildCartUI() {
  // Cart icon button
  const btn = document.createElement('button');
  btn.id = 'th-cart-icon-btn';
  btn.innerHTML = `🛒 Cart <span class="th-cart-count" style="display:none">0</span>`;
  btn.onclick = () => openCart();
  document.body.appendChild(btn);

  // Overlay bg
  const bg = document.createElement('div');
  bg.id = 'th-cart-overlay-bg';
  bg.onclick = () => closeCart();
  document.body.appendChild(bg);

  // Sidebar
  const sidebar = document.createElement('div');
  sidebar.id = 'th-cart-sidebar';
  sidebar.innerHTML = `
    <div id="th-cart-head">
      <div>
        <h3>🛒 Your Cart</h3>
        <span class="th-cart-count">0 items</span>
      </div>
      <button id="th-cart-close" onclick="closeCart()">×</button>
    </div>
    <div id="th-cart-items"></div>
    <div id="th-cart-footer" style="display:none">
      <div class="th-total-row">
        <span class="th-total-label">Total</span>
        <span id="th-cart-total-val">£0.00</span>
      </div>
      <button id="th-checkout-btn" onclick="checkoutWhatsApp()">
        💬 Order via WhatsApp
      </button>
      <div style="font-size:11px;color:#888;text-align:center;margin-bottom:8px;">
        🏦 Payment by bank transfer · UK & USA accounts accepted
      </div>
      <button id="th-clear-cart" onclick="clearCart()">🗑 Clear Cart</button>
    </div>
  `;
  document.body.appendChild(sidebar);

  updateCartUI();
})();

function openCart() {
  document.getElementById('th-cart-sidebar').classList.add('open');
  document.getElementById('th-cart-overlay-bg').classList.add('open');
}
function closeCart() {
  document.getElementById('th-cart-sidebar').classList.remove('open');
  document.getElementById('th-cart-overlay-bg').classList.remove('open');
}
function clearCart() {
  cart = []; saveCart(); updateCartUI();
}

// ── Build Shop Section ────────────────────────────────────────
function buildShopSection() {
  const section = document.createElement('section');
  section.id = 'th-shop-section';

  function renderProducts(filter) {
    const filtered = filter === 'all' ? TH_PRODUCTS : TH_PRODUCTS.filter(p => p.cat === filter);
    return filtered.map(p => `
      <div class="th-product-card">
        <div class="th-pc-img">
          <img src="${p.img}" alt="${p.name}" onerror="this.src='../images/tractor.svg'" loading="lazy"/>
          <span class="th-pc-badge ${p.badge}">${p.badge}</span>
        </div>
        <div class="th-pc-body">
          <p class="th-pc-name">${p.name}</p>
          <p class="th-pc-desc">${p.desc}</p>
          <div class="th-pc-footer">
            <span class="th-pc-price">${fmt(p.price)}</span>
            <button class="th-add-btn" onclick="addToCart('${p.id}')">+ Add to Cart</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  section.innerHTML = `
    <div class="th-shop-inner">
      <div class="th-shop-header">
        <h2>🚜 Shop — Machinery & Parts</h2>
        <p>Quality tractors, combine harvesters, farm machinery and spare parts</p>
        <div class="th-shop-tabs">
          <button class="th-tab active" onclick="thFilterShop('all',this)">All Products</button>
          <button class="th-tab" onclick="thFilterShop('machinery',this)">🚜 Machinery</button>
          <button class="th-tab" onclick="thFilterShop('parts',this)">🔧 Spare Parts</button>
        </div>
      </div>
      <div class="th-products-grid" id="th-products-grid">
        ${renderProducts('all')}
      </div>
      <div style="text-align:center;margin-top:32px;font-size:13px;color:#888;">
        💬 Not seeing what you need? <a href="#" onclick="document.getElementById('th-contact-overlay').classList.add('active');return false;" style="color:#A22124;font-weight:700;">Send us an enquiry</a>
      </div>
    </div>
  `;

  // Insert before footer
  const footer = document.querySelector('.site-footer, footer, #colophon');
  if (footer) footer.parentNode.insertBefore(section, footer);
  else document.body.appendChild(section);
}

window.thFilterShop = function(filter, btn) {
  document.querySelectorAll('.th-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  const filtered = filter === 'all' ? TH_PRODUCTS : TH_PRODUCTS.filter(p => p.cat === filter);
  document.getElementById('th-products-grid').innerHTML = filtered.map(p => `
    <div class="th-product-card">
      <div class="th-pc-img">
        <img src="${p.img}" alt="${p.name}" onerror="this.src='../images/tractor.svg'" loading="lazy"/>
        <span class="th-pc-badge ${p.badge}">${p.badge}</span>
      </div>
      <div class="th-pc-body">
        <p class="th-pc-name">${p.name}</p>
        <p class="th-pc-desc">${p.desc}</p>
        <div class="th-pc-footer">
          <span class="th-pc-price">${fmt(p.price)}</span>
          <button class="th-add-btn" onclick="addToCart('${p.id}')">+ Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');
};

// Run on load
document.addEventListener('DOMContentLoaded', () => {
  buildShopSection();
  updateCartUI();
});
