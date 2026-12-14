{
  /* =========================================================
     Datos de ejemplo
     ========================================================= */
  const products = [
    { id: 'v1', name: 'Vestido Lucía', cat: 'Vestidos', price: 48000, type: 'dress', color: '#f08fb2', bg: '#fde6ef', tag: 'Nuevo',
      desc: 'Vestido midi de lino con cintura marcada y falda evasé. Fresco, con caída suave y bolsillos laterales.' },
    { id: 'b1', name: 'Blusa Inés', cat: 'Blusas', price: 24000, type: 'top', color: '#b99be6', bg: '#efe7fb',
      desc: 'Blusa de algodón orgánico con cuello redondo y manga corta. Un básico que combina con todo.' },
    { id: 'f1', name: 'Pollera Marta', cat: 'Polleras', price: 29000, type: 'skirt', color: '#7dbbe6', bg: '#e3f2fc',
      desc: 'Pollera midi acampanada de lino, con pretina ancha y cierre lateral invisible.' },
    { id: 'p1', name: 'Jean Clara', cat: 'Pantalones', price: 35000, type: 'pants', color: '#6f97cf', bg: '#eaf0fb',
      desc: 'Jean mom de tiro alto en denim liviano de algodón. Lavado claro y largo al tobillo.' },
    { id: 'a1', name: 'Kimono Elena', cat: 'Kimonos', price: 42000, type: 'coat', color: '#d9b8ee', bg: '#f6eefc', tag: 'Más vendido',
      desc: 'Kimono largo de gasa liviana para usar abierto sobre una musculosa o la malla. Ideal para las noches de verano.' },
    { id: 'v2', name: 'Vestido Noa', cat: 'Vestidos', price: 52000, type: 'dress', color: '#8fd0e8', bg: '#e1f3f9',
      desc: 'Vestido largo de viscosa con escote en V. Ideal para casamientos y eventos de día.' },
    { id: 'b2', name: 'Blusa Vera', cat: 'Blusas', price: 22000, type: 'top', color: '#f5a9c4', bg: '#fdebf2', tag: 'Nuevo',
      desc: 'Blusa ligera de popelina con mangas amplias. Se lleva por dentro o por fuera.' },
    { id: 'c1', name: 'Cartera Rita', cat: 'Accesorios', price: 38000, type: 'bag', color: '#9d82d6', bg: '#efe8fa',
      desc: 'Cartera de mano de cuero vegetal con manija corta y bolsillo interior con cierre.' },
  ];
  const categories = ['Todo', ...new Set(products.map(p => p.cat))];
  const sizes = ['XS', 'S', 'M', 'L', 'XL'];
  const FREE_SHIPPING = 80000;
  const CUOTAS = 3;

  /* =========================================================
     Ilustraciones de prendas (SVG, viewBox 200 × 250)
     ========================================================= */
  const shapes = {
    dress: 'M82 28 L118 28 L128 66 L120 92 L168 236 Q100 248 32 236 L80 92 L72 66 Z',
    top:   'M78 34 Q100 54 122 34 L150 44 L184 94 L162 110 L148 94 L148 208 L52 208 L52 94 L38 110 L16 94 L50 44 Z',
    skirt: 'M66 40 L134 40 L136 58 L172 216 Q100 232 28 216 L64 58 Z',
    pants: 'M62 24 L138 24 L150 236 L110 236 L100 98 L90 236 L50 236 Z',
    coat:  'M72 22 L100 40 L128 22 L158 36 L184 198 L156 204 L150 112 L150 238 L50 238 L50 112 L44 204 L16 198 L42 36 Z',
    bag:   'M38 92 H162 L174 220 Q175 232 163 232 H37 Q25 232 26 220 Z',
  };
  const details = {
    dress: '<path d="M78 90 Q100 98 122 90" stroke="#0003" stroke-width="5" fill="none"/><path d="M82 28 L86 6 M118 28 L114 6" stroke="COLOR" stroke-width="4"/>',
    top:   '<path d="M78 34 Q100 54 122 34" stroke="#0002" stroke-width="5" fill="none"/><path d="M52 196 H148" stroke="#0002" stroke-width="4"/>',
    skirt: '<path d="M64 58 H136" stroke="#0003" stroke-width="4"/><path d="M84 62 L72 220 M116 62 L128 220" stroke="#0001" stroke-width="3"/>',
    pants: '<path d="M60 40 H140" stroke="#0003" stroke-width="4"/><path d="M80 44 L76 232 M120 44 L124 232" stroke="#0001" stroke-width="3"/>',
    coat:  '<path d="M72 22 L100 40 L86 104 L58 48 Z" fill="#ffffff22"/><path d="M128 22 L100 40 L114 104 L142 48 Z" fill="#0000001a"/><path d="M100 40 V238" stroke="#0003" stroke-width="3"/><circle cx="110" cy="130" r="5" fill="#0004"/><circle cx="110" cy="170" r="5" fill="#0004"/><path d="M58 150 h26 M116 150 h26" stroke="#0002" stroke-width="4"/>',
    bag:   '<path d="M72 92 Q72 34 100 34 Q128 34 128 92" stroke="COLOR" stroke-width="10" fill="none"/><path d="M38 92 H162 L160 128 Q100 150 40 128 Z" fill="#ffffff1f"/><rect x="92" y="128" width="16" height="12" rx="3" fill="#a9d8f5"/>',
  };
  let uid = 0;
  function garmentInner(type, color) {
    const id = 'g' + (uid++);
    return `
      <defs><clipPath id="${id}"><path d="${shapes[type]}"/></clipPath></defs>
      <path d="${shapes[type]}" fill="${color}"/>
      <g clip-path="url(#${id})">
        <rect x="104" y="0" width="100" height="250" fill="#000" opacity=".13"/>
        <rect x="0" y="0" width="34" height="250" fill="#fff" opacity=".12"/>
      </g>
      ${details[type].replaceAll('COLOR', color)}`;
  }
  function garment(type, color) {
    return `<svg viewBox="0 0 200 250" role="img" aria-hidden="true">
      <ellipse cx="100" cy="244" rx="70" ry="5" fill="#0000001a"/>${garmentInner(type, color)}</svg>`;
  }

  /* ---------- Ilustración del hero: perchero ---------- */
  function heroArt() {
    const items = [
      { x: 118, type: 'coat', color: '#d9b8ee' },
      { x: 238, type: 'dress', color: '#f08fb2' },
      { x: 358, type: 'top', color: '#8cc6ec' },
      { x: 478, type: 'skirt', color: '#b99be6' },
    ];
    const s = .58;
    const hung = items.map(({ x, type, color }) => `
      <path d="M${x - 6} 58 a7 7 0 1 1 6 8 v14" stroke="#7656b3" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M${x - 50} 108 L${x} 80 L${x + 50} 108 Z" stroke="#7656b3" stroke-width="4" fill="none" stroke-linejoin="round"/>
      <g transform="translate(${x - 100 * s} ${type === 'coat' ? 86 : 92}) scale(${s})">${garmentInner(type, color)}</g>`).join('');
    return `<svg viewBox="0 0 600 520" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="arch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient>
        <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fa35a"/><stop offset="1" stop-color="#4d7a3a"/></linearGradient>
      </defs>
      <path d="M90 520 V200 Q90 30 300 30 Q510 30 510 200 V520 Z" fill="url(#arch)"/>
      <rect x="0" y="482" width="600" height="38" fill="#7656b3" opacity=".14"/>
      <!-- perchero -->
      <path d="M48 52 H552" stroke="#7656b3" stroke-width="8" stroke-linecap="round"/>
      <path d="M56 52 V478 M544 52 V478" stroke="#7656b3" stroke-width="8"/>
      <path d="M28 480 H86 M514 480 H572" stroke="#7656b3" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="300" cy="488" rx="250" ry="6" fill="#7656b3" opacity=".12"/>
      ${hung}
      <!-- caja de zapatos y zapatos -->
      <rect x="120" y="424" width="120" height="56" rx="4" fill="#fff8fb"/>
      <rect x="120" y="424" width="120" height="14" rx="4" fill="#a9d8f5"/>
      <rect x="180" y="424" width="60" height="56" fill="#000" opacity=".06"/>
      <path d="M282 478 Q282 452 302 450 L312 450 Q316 468 346 470 Q356 472 356 480 Z" fill="#f08fb2"/>
      <path d="M352 480 Q352 454 372 452 L382 452 Q386 470 416 472 Q426 474 426 482 Z" fill="#d9739a"/>
      <!-- planta -->
      <path d="M462 480 L470 420 H520 L528 480 Z" fill="#f5c6a5"/>
      <path d="M466 420 H524" stroke="#e0a986" stroke-width="6"/>
      <path d="M495 418 Q470 360 440 350 Q470 380 486 418 Z M495 418 Q500 340 530 320 Q512 370 502 418 Z M495 418 Q530 380 560 384 Q526 396 505 420 Z" fill="url(#leaf)"/>
    </svg>`;
  }

  function aboutArt() {
    return `<svg viewBox="0 0 400 320" role="img" aria-hidden="true">
      <rect x="20" y="20" width="360" height="280" rx="10" fill="#fff8fb"/>
      <path d="M40 60 H360 M40 100 H360 M40 140 H360 M40 180 H360 M40 220 H360 M40 260 H360" stroke="#eedcea"/>
      <g transform="translate(40 34) scale(1.05)"><path d="${shapes.dress}" fill="none" stroke="#7656b3" stroke-width="3" stroke-dasharray="8 6"/></g>
      <g transform="translate(200 46) scale(.9)">${garmentInner('top', '#f5a9c4')}</g>
      <!-- cinta métrica -->
      <path d="M30 292 Q140 250 260 286 T390 270" stroke="#a9d8f5" stroke-width="14" fill="none"/>
      <path d="M30 292 Q140 250 260 286 T390 270" stroke="#7656b3" stroke-width="14" fill="none" stroke-dasharray="1.5 10" opacity=".55"/>
      <!-- carrete -->
      <rect x="318" y="190" width="44" height="8" rx="3" fill="#f5c6a5"/>
      <rect x="322" y="198" width="36" height="34" fill="#b99be6"/>
      <rect x="318" y="232" width="44" height="8" rx="3" fill="#f5c6a5"/>
    </svg>`;
  }

  /* =========================================================
     Utilidades
     ========================================================= */
  const $ = sel => document.querySelector(sel);
  const money = n => '$' + Math.round(n).toLocaleString('es-AR');
  const byId = id => products.find(p => p.id === id);

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* =========================================================
     Catálogo y filtros
     ========================================================= */
  let currentCat = 'Todo';

  function renderFilters() {
    $('#filters').innerHTML = categories.map(c =>
      `<button role="tab" data-cat="${c}" aria-selected="${c === currentCat}">${c}</button>`).join('');
  }

  function renderGrid() {
    const list = currentCat === 'Todo' ? products : products.filter(p => p.cat === currentCat);
    $('#grid').innerHTML = list.map(p => `
      <button class="card" data-id="${p.id}" aria-label="${p.name}, ${money(p.price)}">
        <div class="art" style="background:${p.bg}">
          ${p.tag ? `<span class="tag">${p.tag}</span>` : ''}
          ${garment(p.type, p.color)}
        </div>
        <div class="meta">
          <div><span>${p.cat}</span><b>${p.name}</b></div>
          <strong>${money(p.price)}</strong>
        </div>
      </button>`).join('');
  }

  /* =========================================================
     Ficha de producto
     ========================================================= */
  const dialog = $('#product');
  let selected = null;
  let selectedSize = 'M';

  function openProduct(id) {
    selected = byId(id);
    selectedSize = 'M';
    $('#productArt').style.background = selected.bg;
    $('#productArt').innerHTML = garment(selected.type, selected.color);
    $('#productCat').textContent = selected.cat;
    $('#productName').textContent = selected.name;
    $('#productPrice').textContent = money(selected.price);
    $('#productCuotas').textContent = `${CUOTAS} cuotas sin interés de ${money(selected.price / CUOTAS)}`;
    $('#productDesc').textContent = selected.desc;
    const hasSizes = selected.type !== 'bag';
    $('.label').hidden = !hasSizes;
    $('#sizes').hidden = !hasSizes;
    renderSizes();
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }
  function closeProduct() {
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }
  function renderSizes() {
    $('#sizes').innerHTML = sizes.map(s =>
      `<button data-size="${s}" aria-pressed="${s === selectedSize}">${s}</button>`).join('');
  }

  /* =========================================================
     Carrito (se guarda en localStorage si está disponible)
     ========================================================= */
  const KEY = 'alba-cart';
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch { cart = []; }
  cart = cart.filter(i => byId(i.id));

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* sin almacenamiento */ }
  }

  function addToCart(id, size) {
    const line = cart.find(i => i.id === id && i.size === size);
    if (line) line.qty++;
    else cart.push({ id, size, qty: 1 });
    save();
    renderCart();
    const btn = $('#cartOpen');
    btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
  }

  function changeQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    save();
    renderCart();
  }

  function renderCart() {
    const count = cart.reduce((n, i) => n + i.qty, 0);
    const total = cart.reduce((n, i) => n + byId(i.id).price * i.qty, 0);
    $('#cartCount').textContent = count;
    $('#cartTotal').textContent = money(total);
    $('#checkout').disabled = count === 0;
    $('#checkoutMsg').textContent = '';

    const missing = FREE_SHIPPING - total;
    $('#shipMsg').textContent = count === 0 ? `Envío gratis desde ${money(FREE_SHIPPING)}`
      : missing > 0 ? `Te faltan ${money(missing)} para el envío gratis`
      : '¡Tu envío es gratis!';
    $('#shipBar').style.width = Math.min(100, total / FREE_SHIPPING * 100) + '%';

    $('#cartList').innerHTML = cart.length === 0
      ? '<li class="empty" style="display:block">Tu carrito está vacío.<br>Elegí algo lindo de la colección.</li>'
      : cart.map((i, idx) => {
          const p = byId(i.id);
          return `<li>
            <div class="thumb" style="background:${p.bg}">${garment(p.type, p.color)}</div>
            <div>
              <div class="name">${p.name}</div>
              <div class="sub">${p.type === 'bag' ? 'Talle único' : 'Talle ' + i.size}</div>
              <div class="qty">
                <button data-idx="${idx}" data-d="-1" aria-label="Quitar uno">−</button>
                <span>${i.qty}</span>
                <button data-idx="${idx}" data-d="1" aria-label="Agregar uno">+</button>
              </div>
            </div>
            <div class="line-price">${money(p.price * i.qty)}</div>
          </li>`;
        }).join('');
  }

  const drawer = $('#drawer');
  const scrim = $('#scrim');
  function openCart() {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    scrim.hidden = false;
    $('#cartClose').focus();
  }
  function closeCart() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    scrim.hidden = true;
  }

  /* =========================================================
     Eventos
     ========================================================= */
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    currentCat = b.dataset.cat;
    renderFilters();
    renderGrid();
  });

  $('#grid').addEventListener('click', e => {
    const card = e.target.closest('.card');
    if (card) openProduct(card.dataset.id);
  });

  $('#sizes').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    selectedSize = b.dataset.size;
    renderSizes();
  });

  $('#addToCart').addEventListener('click', () => {
    const size = selected.type === 'bag' ? 'Única' : selectedSize;
    addToCart(selected.id, size);
    closeProduct();
    toast(`${selected.name} se agregó al carrito`);
  });
  $('#productClose').addEventListener('click', closeProduct);
  dialog.addEventListener('click', e => { if (e.target === dialog) closeProduct(); });

  $('#cartOpen').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });

  $('#cartList').addEventListener('click', e => {
    const b = e.target.closest('button[data-idx]');
    if (b) changeQty(+b.dataset.idx, +b.dataset.d);
  });

  $('#checkout').addEventListener('click', () => {
    $('#checkoutMsg').textContent = 'Esta es una tienda de demostración: acá iría la pasarela de pago.';
  });

  $('#newsForm').addEventListener('submit', e => {
    e.preventDefault();
    $('#newsMsg').textContent = '¡Gracias! Te vamos a escribir con la próxima colección.';
    e.target.reset();
  });

  /* =========================================================
     Inicio
     ========================================================= */
  $('#heroArt').innerHTML = heroArt();
  $('#aboutArt').innerHTML = aboutArt();
  renderFilters();
  renderGrid();
  renderCart();
}
