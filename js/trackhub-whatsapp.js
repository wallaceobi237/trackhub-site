// TrackHub & Sons - WhatsApp Integration
const WHATSAPP_NUMBER = '4477353880906'; // +44 77 35 380906

// ── 1. WhatsApp Floating Button ──────────────────────────────────────────────
(function() {
  const style = document.createElement('style');
  style.textContent = `
    #th-whatsapp-btn {
      position: fixed;
      bottom: 28px;
      right: 28px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 10px;
    }
    #th-wa-bubble {
      background: #fff;
      border-radius: 16px;
      box-shadow: 0 4px 24px rgba(0,0,0,0.15);
      padding: 14px 18px;
      max-width: 260px;
      font-family: Montserrat, sans-serif;
      font-size: 13px;
      color: #333;
      display: none;
      position: relative;
      animation: thFadeIn .25s ease;
    }
    #th-wa-bubble::after {
      content:'';
      position:absolute;
      bottom:-10px;
      right:22px;
      border:6px solid transparent;
      border-top-color:#fff;
    }
    #th-wa-bubble strong { display:block; margin-bottom:4px; color:#111; font-size:14px; }
    #th-wa-bubble span { color:#666; }
    #th-wa-circle {
      width: 60px;
      height: 60px;
      background: #25D366;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 16px rgba(37,211,102,0.5);
      cursor: pointer;
      transition: transform .2s, box-shadow .2s;
      animation: thPulse 2s infinite;
    }
    #th-wa-circle:hover { transform: scale(1.1); box-shadow: 0 6px 24px rgba(37,211,102,0.6); }
    #th-wa-circle svg { width: 32px; height: 32px; fill: #fff; }
    #th-wa-close {
      position:absolute; top:8px; right:10px; cursor:pointer;
      font-size:16px; color:#aaa; font-weight:bold; line-height:1;
    }
    #th-wa-close:hover { color:#333; }
    @keyframes thPulse {
      0%,100% { box-shadow: 0 4px 16px rgba(37,211,102,0.5); }
      50% { box-shadow: 0 4px 28px rgba(37,211,102,0.8); }
    }
    @keyframes thFadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }

    /* ── Contact form overlay ── */
    #th-contact-overlay {
      display:none; position:fixed; inset:0; background:rgba(0,0,0,0.55);
      z-index:99999; align-items:center; justify-content:center;
    }
    #th-contact-overlay.active { display:flex; }
    #th-contact-modal {
      background:#fff; border-radius:20px; width:92%; max-width:480px;
      box-shadow:0 8px 40px rgba(0,0,0,0.2); overflow:hidden;
      font-family:Montserrat,sans-serif;
    }
    #th-contact-modal .th-modal-head {
      background:#25D366; color:#fff; padding:20px 24px;
      display:flex; align-items:center; gap:12px;
    }
    #th-contact-modal .th-modal-head svg { width:28px; height:28px; fill:#fff; flex-shrink:0; }
    #th-contact-modal .th-modal-head h3 { margin:0; font-size:17px; font-weight:700; }
    #th-contact-modal .th-modal-head p { margin:2px 0 0; font-size:12px; opacity:.85; }
    #th-modal-close {
      margin-left:auto; cursor:pointer; font-size:22px;
      line-height:1; opacity:.8;
    }
    #th-modal-close:hover { opacity:1; }
    #th-contact-modal .th-modal-body { padding:24px; }
    #th-contact-modal label { display:block; font-size:12px; font-weight:600; color:#555; margin-bottom:5px; }
    #th-contact-modal input, #th-contact-modal textarea, #th-contact-modal select {
      width:100%; box-sizing:border-box;
      padding:10px 14px; border:1.5px solid #e0e0e0; border-radius:10px;
      font-family:Montserrat,sans-serif; font-size:13px; color:#333;
      margin-bottom:14px; outline:none; transition:border-color .2s;
    }
    #th-contact-modal input:focus, #th-contact-modal textarea:focus, #th-contact-modal select:focus {
      border-color:#25D366;
    }
    #th-contact-modal textarea { resize:vertical; min-height:90px; }
    #th-send-wa-btn {
      width:100%; background:#25D366; color:#fff; border:none;
      padding:13px; border-radius:12px; font-size:14px; font-weight:700;
      cursor:pointer; display:flex; align-items:center; justify-content:center;
      gap:10px; transition:background .2s; font-family:Montserrat,sans-serif;
      text-transform:uppercase; letter-spacing:.5px;
    }
    #th-send-wa-btn:hover { background:#1ebe5d; }
    #th-send-wa-btn svg { width:20px; height:20px; fill:#fff; }
    .th-grid-2 { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
    @media(max-width:480px){ .th-grid-2 { grid-template-columns:1fr; } }
  `;
  document.head.appendChild(style);

  // WhatsApp SVG icon
  const waSVG = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`;

  // ── Floating button ──
  const wrap = document.createElement('div');
  wrap.id = 'th-whatsapp-btn';
  wrap.innerHTML = `
    <div id="th-wa-bubble">
      <span id="th-wa-close">×</span>
      <strong>👋 Chat with us!</strong>
      <span>We're online — ask us anything about our machinery.</span>
    </div>
    <div id="th-wa-circle" title="Chat on WhatsApp">${waSVG}</div>
  `;
  document.body.appendChild(wrap);

  // Show bubble after 3s
  setTimeout(() => {
    document.getElementById('th-wa-bubble').style.display = 'block';
  }, 3000);

  document.getElementById('th-wa-close').onclick = (e) => {
    e.stopPropagation();
    document.getElementById('th-wa-bubble').style.display = 'none';
  };

  document.getElementById('th-wa-circle').onclick = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20TrackHub%20%26%20Sons%2C%20I%27m%20interested%20in%20your%20machinery.`, '_blank');
  };

  // ── Contact Form Modal ──
  const overlay = document.createElement('div');
  overlay.id = 'th-contact-overlay';
  overlay.innerHTML = `
    <div id="th-contact-modal">
      <div class="th-modal-head">
        ${waSVG}
        <div>
          <h3>Contact TrackHub & Sons</h3>
          <p>Message sent directly to WhatsApp</p>
        </div>
        <span id="th-modal-close">×</span>
      </div>
      <div class="th-modal-body">
        <div class="th-grid-2">
          <div>
            <label>Your Name *</label>
            <input type="text" id="th-name" placeholder="John Smith" required />
          </div>
          <div>
            <label>Phone Number</label>
            <input type="tel" id="th-phone" placeholder="+44 700 000 000" />
          </div>
        </div>
        <label>Email Address</label>
        <input type="email" id="th-email" placeholder="you@email.com" />
        <label>Subject</label>
        <select id="th-subject">
          <option value="General Enquiry">General Enquiry</option>
          <option value="Tractor Enquiry">Tractor Enquiry</option>
          <option value="Combine Harvester">Combine Harvester Enquiry</option>
          <option value="Farm Machinery">Farm Machinery Enquiry</option>
          <option value="Truck Enquiry">Truck Enquiry</option>
          <option value="Export / Shipping">Export / Shipping</option>
          <option value="Price Quote">Price Quote Request</option>
        </select>
        <label>Message *</label>
        <textarea id="th-message" placeholder="Tell us what you're looking for..."></textarea>
        <button id="th-send-wa-btn">
          ${waSVG} Send via WhatsApp
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  // Close modal
  document.getElementById('th-modal-close').onclick = () => overlay.classList.remove('active');
  overlay.onclick = (e) => { if(e.target === overlay) overlay.classList.remove('active'); };

  // Send to WhatsApp
  document.getElementById('th-send-wa-btn').onclick = () => {
    const name    = document.getElementById('th-name').value.trim();
    const phone   = document.getElementById('th-phone').value.trim();
    const email   = document.getElementById('th-email').value.trim();
    const subject = document.getElementById('th-subject').value;
    const message = document.getElementById('th-message').value.trim();

    if (!name || !message) {
      alert('Please fill in your name and message.');
      return;
    }

    // Save to localStorage db
    const db = JSON.parse(localStorage.getItem('th_enquiries') || '[]');
    db.push({ name, phone, email, subject, message, date: new Date().toISOString() });
    localStorage.setItem('th_enquiries', JSON.stringify(db));

    // Build WhatsApp message
    const waText = `*New Enquiry — TrackHub & Sons*\n\n` +
      `*Name:* ${name}\n` +
      `*Phone:* ${phone || 'Not provided'}\n` +
      `*Email:* ${email || 'Not provided'}\n` +
      `*Subject:* ${subject}\n\n` +
      `*Message:*\n${message}\n\n` +
      `_Sent from trackhub-sons.com_`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`, '_blank');
    overlay.classList.remove('active');

    // Reset form
    ['th-name','th-phone','th-email','th-message'].forEach(id => document.getElementById(id).value = '');
  };

  // ── Hook all "Contact Us" links to open modal ──
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (href.includes('contact') || a.textContent.trim().toLowerCase() === 'contact us') {
      e.preventDefault();
      overlay.classList.add('active');
    }
  });

  // ── Replace any existing CF7 forms with WhatsApp form ──
  document.querySelectorAll('.wpcf7, .wpcf7-form, [class*="contact-form"]').forEach(el => {
    el.innerHTML = `
      <div style="background:#f0fdf4;border:2px solid #25D366;border-radius:16px;padding:28px;text-align:center;font-family:Montserrat,sans-serif;">
        <div style="font-size:40px;margin-bottom:12px;">💬</div>
        <h3 style="margin:0 0 8px;color:#111;font-size:18px;">Get in Touch via WhatsApp</h3>
        <p style="color:#555;font-size:13px;margin:0 0 18px;">Fill in a quick form and we'll receive it instantly on WhatsApp.</p>
        <button onclick="document.getElementById('th-contact-overlay').classList.add('active')" style="background:#25D366;color:#fff;border:none;padding:13px 28px;border-radius:10px;font-size:14px;font-weight:700;cursor:pointer;font-family:Montserrat,sans-serif;text-transform:uppercase;letter-spacing:.5px;">
          📲 Open Contact Form
        </button>
      </div>
    `;
  });

})();
