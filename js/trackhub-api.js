// TrackHub & Sons — Frontend API Connector
// Update TRACKHUB_API_URL after deploying to Railway

const TRACKHUB_API_URL = window.TRACKHUB_API || 'https://trackhub-backend-k9r0.onrender.com';

window.TrackHubAPI = {
  // ── Products ────────────────────────────────────────────────
  async getProducts(filters = {}) {
    const params = new URLSearchParams(filters);
    const res = await fetch(`${TRACKHUB_API_URL}/api/products?${params}`);
    return res.json();
  },

  async getFeatured() {
    const res = await fetch(`${TRACKHUB_API_URL}/api/products/featured`);
    return res.json();
  },

  async getProduct(id) {
    const res = await fetch(`${TRACKHUB_API_URL}/api/products/${id}`);
    return res.json();
  },

  async getCategories() {
    const res = await fetch(`${TRACKHUB_API_URL}/api/products/categories`);
    return res.json();
  },

  // ── Enquiries ───────────────────────────────────────────────
  async submitEnquiry(data) {
    const res = await fetch(`${TRACKHUB_API_URL}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  // ── Settings ────────────────────────────────────────────────
  async getSettings() {
    const res = await fetch(`${TRACKHUB_API_URL}/api/settings`);
    return res.json();
  }
};

// ── Dynamic Product Shop Section ────────────────────────────────
async function loadShopSection() {
  const container = document.getElementById('th-shop-section');
  if (!container) return;

  try {
    const [productsData, categories] = await Promise.all([
      TrackHubAPI.getProducts({ limit: 20 }),
      TrackHubAPI.getCategories()
    ]);

    const products = productsData.products;

    const catTabs = ['All', ...categories.map(c => c.name)];

    container.innerHTML = `
      <div style="max-width:1200px;margin:0 auto;padding:40px 20px;">
        <h2 style="text-align:center;font-size:32px;font-weight:800;margin-bottom:8px;">Our Products</h2>
        <p style="text-align:center;color:#666;margin-bottom:28px;">Browse our full range of tractors, machinery and spare parts</p>

        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-bottom:28px;" id="th-cat-tabs">
          ${catTabs.map((c, i) => `
            <button onclick="filterShop('${i === 0 ? '' : categories[i-1].slug}')" 
              class="th-cat-btn" data-cat="${i === 0 ? '' : categories[i-1].slug}"
              style="padding:8px 20px;border-radius:50px;border:2px solid ${i===0?'#A22124':'#ddd'};
              background:${i===0?'#A22124':'#fff'};color:${i===0?'#fff':'#333'};
              font-weight:600;font-size:13px;cursor:pointer;transition:all .2s;">
              ${c}
            </button>
          `).join('')}
        </div>

        <div id="th-products-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:24px;">
          ${products.map(p => renderProductCard(p)).join('')}
        </div>
      </div>
    `;

    window._thAllProducts = products;
    window._thAllCategories = categories;

  } catch(e) {
    container.innerHTML = '<p style="text-align:center;padding:40px;color:#888;">Unable to load products. Please try again later.</p>';
  }
}

function renderProductCard(p) {
  const img = p.image_url
    ? `<img src="${TRACKHUB_API_URL}${p.image_url}" alt="${p.name}" style="width:100%;height:200px;object-fit:cover;"/>`
    : `<div style="width:100%;height:200px;background:linear-gradient(135deg,#f5f5f5,#e0e0e0);display:flex;align-items:center;justify-content:center;font-size:48px;">🚜</div>`;

  const price = p.price ? `£${Number(p.price).toLocaleString()}` : 'Price on Application';
  const badge = p.condition === 'used'
    ? '<span style="background:#e65100;color:#fff;padding:3px 10px;border-radius:50px;font-size:11px;font-weight:700;">USED</span>'
    : '<span style="background:#2e7d32;color:#fff;padding:3px 10px;border-radius:50px;font-size:11px;font-weight:700;">NEW</span>';

  return `
    <div style="background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 2px 16px rgba(0,0,0,0.08);transition:transform .2s,box-shadow .2s;"
      onmouseover="this.style.transform='translateY(-4px)';this.style.boxShadow='0 8px 32px rgba(0,0,0,0.15)'"
      onmouseout="this.style.transform='translateY(0)';this.style.boxShadow='0 2px 16px rgba(0,0,0,0.08)'">
      <div style="position:relative;">${img}
        <div style="position:absolute;top:12px;left:12px;">${badge}</div>
        ${p.featured ? '<div style="position:absolute;top:12px;right:12px;background:#A22124;color:#fff;padding:3px 10px;border-radius:50px;font-size:11px;font-weight:700;">⭐ FEATURED</div>' : ''}
      </div>
      <div style="padding:18px;">
        <div style="color:#888;font-size:12px;text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px;">${p.category_name || ''}</div>
        <h3 style="font-size:18px;font-weight:700;margin-bottom:6px;">${p.name}</h3>
        <p style="color:#666;font-size:13px;line-height:1.5;margin-bottom:14px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${p.description || ''}</p>
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <span style="font-size:22px;font-weight:800;color:#A22124;">${price}</span>
        </div>
        <button onclick="enquireProduct(${p.id}, '${p.name.replace(/'/g, "\\'")}')"
          style="width:100%;margin-top:14px;padding:11px;background:#A22124;color:#fff;border:none;border-radius:8px;font-weight:700;font-size:14px;cursor:pointer;transition:background .2s;"
          onmouseover="this.style.background='#8a1a1d'"
          onmouseout="this.style.background='#A22124'">
          💬 Enquire Now
        </button>
      </div>
    </div>
  `;
}

async function filterShop(categorySlug) {
  document.querySelectorAll('.th-cat-btn').forEach(btn => {
    const active = btn.dataset.cat === categorySlug;
    btn.style.background = active ? '#A22124' : '#fff';
    btn.style.color = active ? '#fff' : '#333';
    btn.style.borderColor = active ? '#A22124' : '#ddd';
  });

  const grid = document.getElementById('th-products-grid');
  grid.style.opacity = '0.5';

  try {
    const filters = categorySlug ? { category: categorySlug, limit: 20 } : { limit: 20 };
    const data = await TrackHubAPI.getProducts(filters);
    grid.innerHTML = data.products.map(p => renderProductCard(p)).join('');
  } catch(e) {}

  grid.style.opacity = '1';
}

function enquireProduct(productId, productName) {
  // Opens WhatsApp contact modal pre-filled with product
  const overlay = document.getElementById('th-contact-overlay');
  if (overlay) {
    overlay.classList.add('active');
    const subjectEl = document.getElementById('th-contact-subject');
    const msgEl = document.getElementById('th-contact-message');
    if (subjectEl) subjectEl.value = 'Product Enquiry';
    if (msgEl) msgEl.value = `I am interested in the ${productName}. Please provide more information.`;
  }
  window._enquiryProductId = productId;
}

// ── Dynamic image carousel (replaces broken WordPress one) ──────
async function loadDynamicCarousel(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  try {
    const products = await TrackHubAPI.getFeatured();
    const images = products.filter(p => p.image_url);

    if (!images.length) return;

    let current = 0;
    container.innerHTML = `
      <div style="position:relative;overflow:hidden;border-radius:12px;background:#f0f0f0;">
        <div id="th-carousel-track" style="display:flex;transition:transform .4s ease;">
          ${images.map(p => `
            <div style="min-width:100%;position:relative;">
              <img src="${TRACKHUB_API_URL}${p.image_url}" alt="${p.name}"
                style="width:100%;height:420px;object-fit:cover;display:block;"/>
              <div style="position:absolute;bottom:0;left:0;right:0;background:linear-gradient(transparent,rgba(0,0,0,.6));padding:20px;color:#fff;">
                <div style="font-weight:700;font-size:20px;">${p.name}</div>
                <div style="font-size:14px;opacity:.9;">${p.price ? '£'+Number(p.price).toLocaleString() : 'Price on Application'}</div>
              </div>
            </div>
          `).join('')}
        </div>
        <button onclick="moveCarousel(-1)" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);background:rgba(255,255,255,.9);border:none;border-radius:50%;width:40px;height:40px;font-size:18px;cursor:pointer;z-index:10;">‹</button>
        <button onclick="moveCarousel(1)" style="position:absolute;right:12px;top:50%;transform:translateY(-50%);background:rgba(255,255,255,.9);border:none;border-radius:50%;width:40px;height:40px;font-size:18px;cursor:pointer;z-index:10;">›</button>
        <div style="position:absolute;bottom:12px;right:16px;display:flex;gap:6px;" id="th-carousel-dots">
          ${images.map((_, i) => `<div onclick="goToSlide(${i})" style="width:8px;height:8px;border-radius:50%;background:${i===0?'#fff':'rgba(255,255,255,.5)'};cursor:pointer;transition:background .2s;"></div>`).join('')}
        </div>
      </div>
    `;

    window._carouselImages = images;
    window._carouselCurrent = 0;

    // Auto-advance
    setInterval(() => moveCarousel(1), 5000);

  } catch(e) { console.log('Carousel load failed:', e); }
}

window.moveCarousel = function(dir) {
  const images = window._carouselImages || [];
  if (!images.length) return;
  window._carouselCurrent = (window._carouselCurrent + dir + images.length) % images.length;
  updateCarousel();
};

window.goToSlide = function(i) {
  window._carouselCurrent = i;
  updateCarousel();
};

function updateCarousel() {
  const track = document.getElementById('th-carousel-track');
  const dots = document.querySelectorAll('#th-carousel-dots div');
  if (track) track.style.transform = `translateX(-${window._carouselCurrent * 100}%)`;
  dots.forEach((d, i) => d.style.background = i === window._carouselCurrent ? '#fff' : 'rgba(255,255,255,.5)');
}

// ── Auto-init on DOM ready ──────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadShopSection();
  loadDynamicCarousel('th-dynamic-carousel');
});
