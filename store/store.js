/* MH Global Store — shared store engine */
const CATS = ['Men','Women','Fashion & Clothing','Watches','Perfumes','Accessories','Electronics','Home & Lifestyle'];
const PRODUCTS = [
 {id:'watch-gold', name:'Luxury Chronograph Watch', cat:'Watches', sub:'Men', mrp:8000, price:6800, rating:5, reviews:120, img:'watch-hd.jpg', tag:'best', desc:'A luxury chronograph watch with a gold-tone metal strap, precision quartz movement and a bold dial that completes any formal or casual look.'},
 {id:'perfume', name:'Luxury Fragrance', cat:'Perfumes', sub:'Men', mrp:8500, price:6800, rating:5, reviews:98, img:'perfume-hd.jpg', tag:'best', desc:'A long-lasting luxury fragrance in the signature MH bottle. Rich, warm notes that stay with you from morning to night.'},
 {id:'shirt-black', name:'Premium Shirt', cat:'Fashion & Clothing', sub:'Men', mrp:8000, price:6800, rating:5, reviews:76, img:'shirt-hd.jpg', tag:'new', sizes:true, desc:'A premium black shirt with the MH emblem, tailored fit and breathable fabric for all-day comfort.'},
 {id:'shirt-black2', name:'Classic Black Shirt', cat:'Fashion & Clothing', sub:'Men', mrp:9000, price:6800, rating:4, reviews:54, img:'shirt2-hd.jpg', tag:'feat', sizes:true, desc:'Classic black shirt with a clean collar and the MH emblem on the chest. Easy to pair with trousers or jeans.'},
 {id:'handbag-pink', name:'Leather Handbag', cat:'Accessories', sub:'Women', mrp:9000, price:6800, rating:5, reviews:143, img:'handbag-hd.jpg', tag:'best', desc:'An elegant leather handbag with a structured shape, gold-tone clasp and room for everything you carry daily.'},
 {id:'sunglasses', name:'Luxury Sunglasses', cat:'Accessories', sub:'Men', mrp:8000, price:6800, rating:5, reviews:88, img:'sunglasses-hd.jpg', tag:'offer', desc:'Luxury sunglasses with dark UV-protected lenses and a strong, stylish frame for everyday wear.'},
 {id:'jacket-brown', name:'Premium Men\u2019s Jacket', cat:'Fashion & Clothing', sub:'Men', mrp:12000, price:9600, rating:5, reviews:41, img:'jacket-hd.jpg', tag:'new', sizes:true, desc:'A premium buttoned jacket in a warm tone, made for a sharp layered look in the cool season.'},
 {id:'handbag-pink2', name:'Leather Handbag \u2014 Pink', cat:'Accessories', sub:'Women', mrp:8600, price:6800, rating:4, reviews:67, img:'handbag2-hd.jpg', tag:'feat', desc:'The soft pink edition of our leather handbag, with twin handles and a secure gold-tone lock.'},
 {id:'sunglasses2', name:'Luxury Sunglasses \u2014 Round', cat:'Accessories', sub:'Women', mrp:7500, price:6000, rating:4, reviews:39, img:'sunglasses2-hd.jpg', tag:'offer', desc:'Round-frame luxury sunglasses with dark lenses, a light frame and full UV protection.'},
 {id:'headphones', name:'Premium Headphones', cat:'Electronics', sub:'Men', mrp:10000, price:8000, rating:5, reviews:112, img:'headphones-hd.jpg', tag:'best', desc:'Premium over-ear headphones with deep bass, soft cushions and long battery life for music all day.'},
 {id:'earbuds', name:'Wireless Earbuds', cat:'Electronics', sub:'Men', mrp:8000, price:6500, rating:5, reviews:164, img:'earbuds-hd.jpg', tag:'offer', desc:'Wireless earbuds in a charging case with the MH mark. Clear sound, strong bass and a snug fit.'},
 {id:'earbuds2', name:'Wireless Earbuds Pro', cat:'Electronics', sub:'Women', mrp:8500, price:6800, rating:5, reviews:91, img:'earbuds2-hd.jpg', tag:'new', desc:'The Pro edition of our wireless earbuds with faster pairing, clearer calls and longer play time.'},
];
const IMG = '../assets/products/';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const fmt = n => 'Rs. ' + n.toLocaleString('en-PK');
const byId = id => PRODUCTS.find(p=>p.id===id);
const getCart = () => { const raw = JSON.parse(localStorage.getItem('mh_cart')||'[]'); const clean = raw.filter(i=>byId(i.id)); if(clean.length!==raw.length) localStorage.setItem('mh_cart', JSON.stringify(clean)); return clean; };
const setCart = c => { localStorage.setItem('mh_cart', JSON.stringify(c)); updateCounts(); };
const getWish = () => { const raw = JSON.parse(localStorage.getItem('mh_wish')||'[]'); const clean = raw.filter(id=>byId(id)); if(clean.length!==raw.length) localStorage.setItem('mh_wish', JSON.stringify(clean)); return clean; };
const setWish = w => { localStorage.setItem('mh_wish', JSON.stringify(w)); updateCounts(); };
function toast(msg, cartBtn){ const t=$('#toast'); if(!t) return; t.innerHTML = cartBtn ? msg + ' <a class="toast-btn" href="cart.html">VIEW CART</a>' : msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(()=>t.classList.remove('on'), cartBtn ? 3200 : 2200); }
function updateCounts(){
  const cc = getCart().reduce((a,i)=>a+i.qty,0), wc = getWish().length;
  $$('.cart-count').forEach(e=>e.textContent=cc);
  $$('.wish-count').forEach(e=>e.textContent=wc);
}
function addToCart(id, qty=1, silent=false){
  const c = getCart(); const line = c.find(i=>i.id===id);
  if(line) line.qty += qty; else c.push({id, qty});
  setCart(c); if(!silent) toast('Added to cart', true);
}
function toggleWish(id, btn){
  let w = getWish();
  if(w.includes(id)){ w = w.filter(x=>x!==id); toast('Removed from wishlist'); }
  else { w.push(id); toast('Added to wishlist'); }
  setWish(w);
  $$(`.heart[data-id="${id}"]`).forEach(h=>h.classList.toggle('on', w.includes(id)));
}
const starStr = r => '\u2605'.repeat(r) + '\u2606'.repeat(5-r);
function cardHTML(p){
  const off = Math.round((1 - p.price/p.mrp)*100);
  const wished = getWish().includes(p.id) ? ' on' : '';
  return `<article class="card">
    <a class="imgbox" href="product.html?id=${p.id}">
      ${off>0?`<span class="badge">-${off}%</span>`:''}
      <img src="${IMG}${p.img}" alt="${p.name}" loading="lazy" data-cycle="${p.id}">
    </a>
    <button class="heart${wished}" data-id="${p.id}" aria-label="Add to wishlist"><svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.9-10-9.3C.4 8.6 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.4h4C15 6.1 16.4 5 18.4 5c3.4 0 5.3 3.6 3.6 6.7C19.5 16.1 12 21 12 21z" transform="scale(0.92) translate(1,0)"/></svg></button>
    <div class="cbody">
      <a href="product.html?id=${p.id}"><h3>${p.name}</h3></a>
      <div class="stars">${starStr(p.rating)}<span class="n">(${p.reviews})</span></div>
      <div class="price"><span class="old">${fmt(p.mrp)}</span><span class="new">${fmt(p.price)}</span></div>
      <div class="btns">
        <button class="btn btn-gold" data-add="${p.id}">${ICONS.cart} Add to Cart</button>
        <button class="btn btn-dark" data-buy="${p.id}">Buy Now</button>
      </div>
    </div></article>`;
}
function bindCards(root=document){
  root.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>addToCart(b.dataset.add));
  root.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{ addToCart(b.dataset.buy,1,true); location.href='checkout.html'; });
  root.querySelectorAll('.heart').forEach(h=>h.onclick=e=>{ e.preventDefault(); toggleWish(h.dataset.id, h); });
  /* hover slideshow on card images (client requirement) */
  root.querySelectorAll('img[data-cycle]').forEach(img=>{
    const p = byId(img.dataset.cycle); if(!p) return;
    const frames = [p.img, ...PRODUCTS.filter(x=>x.cat===p.cat && x.id!==p.id).slice(0,2).map(x=>x.img)];
    if(frames.length<2) return;
    let t=null, i=0;
    img.closest('.imgbox').addEventListener('mouseenter',()=>{ t=setInterval(()=>{ i=(i+1)%frames.length; img.src=IMG+frames[i]; },900); });
    img.closest('.imgbox').addEventListener('mouseleave',()=>{ clearInterval(t); i=0; img.src=IMG+p.img; });
  });
}
const ICONS = {
 search:'<svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79l5 4.99L20.49 19zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z"/></svg>',
 user:'<svg viewBox="0 0 24 24"><path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-3.31 0-10 1.67-10 5v3h20v-3c0-3.33-6.69-5-10-5z"/></svg>',
 heart:'<svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"/></svg>',
 cart:'<svg viewBox="0 0 24 24"><path d="M7 18a2 2 0 1 0 2 2 2 2 0 0 0-2-2zm10 0a2 2 0 1 0 2 2 2 2 0 0 0-2-2zM7.16 14h9.69a2 2 0 0 0 1.93-1.36L21 6H5.21L4.27 3H1v2h2l3.6 7.59L5.25 16A2 2 0 0 0 7 19h12v-2H7.42z"/></svg>',
 menu:'<svg viewBox="0 0 24 24"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>',
 crown:'<svg class="crown" viewBox="0 0 24 24" fill="#c9a24b"><path d="M2.5 18h19l-1.7-9.2L14 13l-2-6.4L10 13 4.2 8.8zM3 19.5h18V21H3z"/></svg>',
 truck:'<svg viewBox="0 0 24 24"><path d="M20 8h-3V4H3a1 1 0 0 0-1 1v11h2a3 3 0 0 0 6 0h4a3 3 0 0 0 6 0h2v-5zm-1.5 1L21 13h-3.5zM7 18.5A1.5 1.5 0 1 1 8.5 17 1.5 1.5 0 0 1 7 18.5zm10 0A1.5 1.5 0 1 1 18.5 17 1.5 1.5 0 0 1 17 18.5z" transform="scale(0.95)"/></svg>',
 shield:'<svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5z"/></svg>',
 ret:'<svg viewBox="0 0 24 24"><path d="M12 5V1L6 7l6 6V9a6 6 0 1 1-6 6H4a8 8 0 1 0 8-10z"/></svg>',
 headset:'<svg viewBox="0 0 24 24"><path d="M12 1a9 9 0 0 0-9 9v7a3 3 0 0 0 3 3h1v-8H4.5A7.5 7.5 0 0 1 12 3.5 7.5 7.5 0 0 1 19.5 11H17v8h1a3 3 0 0 0 3-3v-6a9 9 0 0 0-9-9zM6 13v5H5a1 1 0 0 1-1-1v-4zm13 5h-1v-5h1v4a1 1 0 0 1-1 1z" transform="scale(0.96)"/></svg>',
 star:'<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>',
 check:'<svg viewBox="0 0 24 24"><path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>',
 box:'<svg viewBox="0 0 24 24"><path d="M20 2H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm-9 9H5V9h6zm8 0h-6V9h6z" opacity="0"/><path d="M21 8l-9-5-9 5v8l9 5 9-5zm-9 11l-7-3.9V9l7 3.9zM11 11L4.3 7.3 12 3.1l7.7 4.2zM20 15.1L13 19v-6.1l7-3.9z"/></svg>',
 fb:'<svg viewBox="0 0 24 24"><path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.7c0-.9.3-1.6 1.7-1.6h1.5V3.2c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.7H7.8V13h2.7v8z"/></svg>',
 ig:'<svg viewBox="0 0 24 24"><path d="M12 8.8A3.2 3.2 0 1 0 15.2 12 3.2 3.2 0 0 0 12 8.8zm0-2.1a5.3 5.3 0 1 1-5.3 5.3A5.3 5.3 0 0 1 12 6.7zm6.8-.3a1.2 1.2 0 1 1-1.2-1.2 1.2 1.2 0 0 1 1.2 1.2zM12 4.2c2.5 0 2.8 0 3.8.1a5 5 0 0 1 1.7.3 3.4 3.4 0 0 1 2 2 5 5 0 0 1 .3 1.7c0 1 .1 1.3.1 3.7s0 2.8-.1 3.8a5 5 0 0 1-.3 1.7 3.4 3.4 0 0 1-2 2 5 5 0 0 1-1.7.3c-1 .1-1.3.1-3.8.1s-2.8 0-3.8-.1a5 5 0 0 1-1.7-.3 3.4 3.4 0 0 1-2-2 5 5 0 0 1-.3-1.7c-.1-1-.1-1.3-.1-3.8s0-2.8.1-3.8a5 5 0 0 1 .3-1.7 3.4 3.4 0 0 1 2-2 5 5 0 0 1 1.7-.3c1-.1 1.3-.1 3.8-.1z"/></svg>',
 yt:'<svg viewBox="0 0 24 24"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z"/></svg>',
 tt:'<svg viewBox="0 0 24 24"><path d="M16.6 3c.4 2 1.8 3.6 3.9 3.9v3c-1.5 0-2.9-.5-3.9-1.3v6.6a5.9 5.9 0 1 1-5.9-5.9c.3 0 .7 0 1 .1v3.1a2.8 2.8 0 1 0 1.9 2.7V3z"/></svg>',
 wa:'<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z"/></svg>',
};
function headerHTML(active){
  const drop = CATS.map(c=>`<a href="category.html?cat=${encodeURIComponent(c)}">${c}</a>`).join('');
  return `
  <div class="topbar"><div class="wrap">
    <span class="tb-side">${ICONS.truck} Free Shipping All Over Pakistan</span>
    <span class="tb-mid">${ICONS.crown.replace('class="crown"','width="14" height="14"')} Premium Quality &nbsp;|&nbsp; Trusted Store</span>
    <span class="tb-side">${ICONS.headset} Customer Support: 24/7</span>
    <span class="tb-social"><span aria-label="Facebook">${ICONS.fb}</span><span aria-label="Instagram">${ICONS.ig}</span><span aria-label="YouTube">${ICONS.yt}</span><span aria-label="TikTok">${ICONS.tt}</span></span>
  </div></div>
  <header class="site"><div class="wrap header-in">
    <button class="burger" id="burger" aria-label="Menu">${ICONS.menu}</button>
    <a class="logo" href="home.html"><img src="../assets/logo3d-sm.webp" alt="MH">
      <span><span class="logo-name">M.H GLOBAL STORE</span><br><span class="logo-tag">Style That Defines You.</span></span></a>
    <nav class="main">
      <a href="home.html" class="${active==='home'?'active':''}">Home</a>
      <a href="shop.html" class="${active==='shop'?'active':''}">Shop</a>
      <span class="has-drop"><a href="shop.html">Categories \u25BE</a><span class="drop">${drop}</span></span>
      <a href="shop.html?tag=new" class="${active==='new'?'active':''}">New Arrivals</a>
      <a href="about.html" class="${active==='about'?'active':''}">About Us</a>
      <a href="contact.html" class="${active==='contact'?'active':''}">Contact Us</a>
      <a href="track.html" class="${active==='track'?'active':''}">Track Order</a>
    </nav>
    <div class="header-actions">
      <form class="searchbox" id="searchForm"><input id="searchInput" placeholder="Search products..."><button aria-label="Search">${ICONS.search}</button></form>
      <a class="iconbtn" href="wishlist.html" aria-label="Wishlist">${ICONS.heart}<span class="count wish-count">0</span></a>
      <a class="iconbtn" href="cart.html" aria-label="Cart">${ICONS.cart}<span class="count cart-count">0</span></a>
    </div>
  </div></header>
  <div class="scrim" id="scrim"></div>
  <aside class="drawer" id="drawer">
    <div class="drawer-head"><strong style="font-family:var(--serif);color:var(--gold-2)">MENU</strong><button class="iconbtn" id="drawerClose">\u2715</button></div>
    <form class="searchbox" id="searchFormM" style="display:flex;margin-bottom:12px"><input id="searchInputM" placeholder="Search products..."><button aria-label="Search">${ICONS.search}</button></form>
    <a href="home.html">Home</a><a href="shop.html">Shop</a>
    ${CATS.map(c=>`<a href="category.html?cat=${encodeURIComponent(c)}">${c}</a>`).join('')}
    <a href="shop.html?tag=new">New Arrivals</a><a href="about.html">About Us</a><a href="contact.html">Contact Us</a>
    <a href="track.html">Track Order</a><a href="wishlist.html">Wishlist</a><a href="cart.html">Cart</a>
    <a href="reviews.html">Reviews</a><a href="faq.html">FAQ</a>
  </aside>`;
}
function footerHTML(){
  return `
  <div class="trustbar"><div class="wrap">
    <span class="t">${ICONS.shield} Secure Payment</span>
    <span class="t">${ICONS.truck} Fast Delivery</span>
    <span class="t">${ICONS.ret} Easy Return</span>
    <span class="t">${ICONS.headset} 24/7 Support</span>
    <span class="t">${ICONS.star} Trusted by Millions</span>
    <span class="follow">Follow Us: <span aria-label="Facebook">${ICONS.fb}</span><span aria-label="Instagram">${ICONS.ig}</span><span aria-label="YouTube">${ICONS.yt}</span><span aria-label="TikTok">${ICONS.tt}</span></span>
  </div></div>
  <footer class="site"><div class="wrap">
    <div class="foot-grid">
      <div>
        <a class="logo" href="home.html"><img src="../assets/logo3d-sm.webp" alt="MH"><span><span class="logo-name">M.H GLOBAL STORE</span><br><span class="logo-tag">Style That Defines You.</span></span></a>
        <p style="color:var(--muted);font-size:14.5px;margin-top:14px;max-width:320px">Premium products from every category, delivered all over Pakistan with trusted quality and 24/7 customer support.</p>
      </div>
      <div><h4>QUICK LINKS</h4><ul>
        <li><a href="home.html">Home</a></li><li><a href="shop.html">Shop</a></li>
        <li><a href="shop.html?tag=new">New Arrivals</a></li><li><a href="about.html">About Us</a></li>
        <li><a href="contact.html">Contact Us</a></li><li><a href="track.html">Track Order</a></li></ul></div>
      <div><h4>CUSTOMER CARE</h4><ul>
        <li><a href="faq.html">FAQ</a></li><li><a href="reviews.html">Customer Reviews</a></li>
        <li><a href="policies.html#privacy">Privacy Policy</a></li><li><a href="policies.html#terms">Terms &amp; Conditions</a></li>
        <li><a href="policies.html#shipping">Shipping Policy</a></li><li><a href="policies.html#returns">Return &amp; Refund Policy</a></li>
        <li><a href="policies.html#cancel">Cancellation Policy</a></li></ul></div>
      <div><h4>GET IN TOUCH</h4>
        <p style="color:var(--muted);font-size:14.5px;margin-top:16px">WhatsApp: +92 300 1234567<br>Email: support@mhglobalstore.pk</p>
      </div>
    </div>
    <div class="foot-bottom">\u00A9 2026 M.H GLOBAL STORE. All rights reserved. &nbsp;|&nbsp; Crafted by <a href="https://abizglobalservices.com" target="_blank" rel="noopener"><b>ABIZ Global Services</b></a></div>
  </div></footer>
  <div class="toast" id="toast"></div>`;
}
function mountChrome(active){
  $('#chrome-top').innerHTML = headerHTML(active);
  $('#chrome-bottom').innerHTML = footerHTML();
  updateCounts();
  const go = q => { if(q.trim()) location.href = 'search.html?q=' + encodeURIComponent(q.trim()); };
  $('#searchForm').onsubmit = e => { e.preventDefault(); go($('#searchInput').value); };
  const fm = $('#searchFormM'); if(fm) fm.onsubmit = e => { e.preventDefault(); go($('#searchInputM').value); };
  const drawer = $('#drawer'), scrim = $('#scrim');
  const openD = o => { drawer.classList.toggle('open',o); scrim.classList.toggle('on',o); };
  $('#burger').onclick = () => openD(true);
  $('#drawerClose').onclick = () => openD(false);
  scrim.onclick = () => openD(false);
  const nf=$('#newsForm'); if(nf) nf.onsubmit = e => { e.preventDefault(); e.target.reset(); toast('Subscribed. Welcome to M.H GLOBAL STORE'); };
}
function heroHTML(title, sub){
  return `<div class="hero page-hero"><div class="hero-in"><div class="hero-crown">${ICONS.crown}</div><h1>${title}</h1><p>${sub}</p></div></div>`;
}
function gridInto(sel, list){ const el=$(sel); if(!el) return; el.innerHTML = list.map(cardHTML).join('') || '<div class="empty-box"><h3>No products found</h3><p>Try another category or search.</p></div>'; bindCards(el); }

/* Scroll reveal: each element animates once, then stays. No reduced-motion gate. */
document.addEventListener('DOMContentLoaded', () => {
  const els = document.querySelectorAll('.sec-head, .card, .cat-tile, .review-card, .feature, .light-card, .video-panel, .hero-in > *');
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.06 });
  els.forEach((el, i) => { el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 60 + 'ms'; io.observe(el); });
  const sweep = () => els.forEach(el => { const r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) el.classList.add('in'); });
  addEventListener('scroll', sweep, { passive: true });
  setTimeout(() => els.forEach(el => el.classList.add('in')), 6000);
});

/* Animation layer helpers (12 Dec 2026) */
document.addEventListener('DOMContentLoaded', () => {
  const bar = document.createElement('div'); bar.id = 'mhProgress'; document.body.appendChild(bar);
  const top = document.createElement('button'); top.id = 'mhTop'; top.textContent = '↑'; top.setAttribute('aria-label','Back to top');
  top.onclick = () => scrollTo({ top: 0, behavior: 'smooth' }); document.body.appendChild(top);
  const hdr = document.querySelector('header.site');
  addEventListener('scroll', () => {
    const h = document.documentElement;
    bar.style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + '%';
    top.classList.toggle('show', h.scrollTop > 600);
    if (hdr) hdr.classList.toggle('scrolled', h.scrollTop > 10);
  }, { passive: true });
  document.querySelectorAll('.hero').forEach(hero => {
    for (let i = 0; i < 22; i++) {
      const s = document.createElement('span'); s.className = 'spark';
      s.style.left = Math.random() * 100 + '%'; s.style.top = (55 + Math.random() * 45) + '%';
      s.style.animationDuration = (3.5 + Math.random() * 4) + 's';
      s.style.animationDelay = (Math.random() * 5) + 's';
      hero.appendChild(s);
    }
  });
  document.addEventListener('click', e => {
    const heart = e.target.closest('.heart');
    if (heart) { heart.classList.remove('pop'); void heart.offsetWidth; heart.classList.add('pop'); }
  });
});

/* Audit improvements (12 Dec 2026): bottom nav, dropdown touch, crumbs,
   sticky buy, stock line, countdown, search suggestions */
document.addEventListener('DOMContentLoaded', () => {
  const page = location.pathname.split('/').pop();
  /* mobile bottom navigation */
  const nav = document.createElement('nav'); nav.id = 'mhBottomNav';
  nav.innerHTML = [['home.html','__home','Home'],['shop.html','box','Shop'],['wishlist.html','heart','Wishlist'],['cart.html','cart','Cart'],['track.html','truck','Track']]
    .map(x => `<a href="${x[0]}">${x[1]==='__home' ? '<svg viewBox="0 0 24 24"><path d="M12 3l9 8h-3v9h-4v-6H10v6H6v-9H3z"/></svg>' : (ICONS[x[1]] || '')}${x[2]}${x[0]==='cart.html'?'<span class="count cart-count">0</span>':''}${x[0]==='wishlist.html'?'<span class="count wish-count">0</span>':''}</a>`).join('');
  document.body.appendChild(nav);
  if (typeof refreshCounts === 'function') refreshCounts();
  /* categories dropdown: tap/click toggles (touch laptops, tablets) */
  document.querySelectorAll('.has-drop > a').forEach(a => a.addEventListener('click', e => {
    if (matchMedia('(hover:none)').matches) { e.preventDefault(); a.parentElement.classList.toggle('open'); }
  }));
  /* breadcrumbs */
  const hero = document.querySelector('.hero');
  const crumbFor = { 'shop.html':'Shop', 'search.html':'Search', 'cart.html':'Cart', 'checkout.html':'Checkout', 'wishlist.html':'Wishlist' };
  if (hero && (crumbFor[page] || page === 'product.html' || page === 'category.html')) {
    let label = crumbFor[page] || '';
    if (page === 'category.html') label = new URLSearchParams(location.search).get('cat') || 'Category';
    if (page === 'product.html') { const p = byId(new URLSearchParams(location.search).get('id')); label = p ? p.name : 'Product'; }
    const c = document.createElement('div'); c.className = 'wrap crumbs';
    c.innerHTML = `<a href="home.html">Home</a><span>/</span>${page==='product.html' ? '<a href="shop.html">Shop</a><span>/</span>' : ''}${label}`;
    hero.after(c);
  }
  /* product: stock + delivery estimate + sticky buy bar (mobile) */
  if (page === 'product.html') {
    const p = byId(new URLSearchParams(location.search).get('id'));
    const info = document.querySelector('.pd-info');
    if (p && info) {
      const d1 = new Date(Date.now() + 2*864e5), d2 = new Date(Date.now() + 4*864e5);
      const f = d => d.toLocaleDateString('en-GB', { day:'numeric', month:'short' });
      const line = document.createElement('div'); line.className = 'stock-line';
      line.innerHTML = `<span><b>In Stock</b></span><span>Order today, delivery ${f(d1)} to ${f(d2)}</span><span>Free delivery</span>`;
      info.querySelector('.desc')?.after(line);
      const bar = document.createElement('div'); bar.className = 'sticky-buy';
      bar.innerHTML = `<button class="btn btn-gold" id="stickyAdd">ADD TO CART</button><button class="btn btn-dark" id="stickyBuy">BUY NOW</button>`;
      document.body.appendChild(bar);
      bar.querySelector('#stickyAdd').onclick = () => document.querySelector('#addBtn')?.click();
      bar.querySelector('#stickyBuy').onclick = () => document.querySelector('#buyBtn')?.click();
    }
  }
  /* special offers countdown to midnight */
  document.querySelectorAll('.sec-head').forEach(h => {
    if (!/SPECIAL OFFERS/.test(h.textContent)) return;
    const cd = document.createElement('div'); cd.className = 'countdown'; h.appendChild(cd);
    const tick = () => { const now = new Date(); const end = new Date(now); end.setHours(23,59,59,999);
      let s = Math.max(0, Math.floor((end - now)/1000));
      cd.textContent = 'Ends in ' + String(Math.floor(s/3600)).padStart(2,'0') + ':' + String(Math.floor(s%3600/60)).padStart(2,'0') + ':' + String(s%60).padStart(2,'0'); };
    tick(); setInterval(tick, 1000);
  });
  /* search suggestions */
  const sb = document.querySelector('.searchbox input');
  if (sb && typeof PRODUCTS !== 'undefined') {
    const dl = document.createElement('datalist'); dl.id = 'mhSuggest';
    dl.innerHTML = PRODUCTS.map(p => `<option value="${p.name}">`).join('') + CATS.map(c => `<option value="${c}">`).join('');
    document.body.appendChild(dl); sb.setAttribute('list','mhSuggest');
  }
});

/* Smoothness extras: hero parallax + card tilt (12 Dec 2026) */
document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  if (hero) addEventListener('scroll', () => {
    const y = scrollY;
    if (y < innerHeight) hero.style.backgroundPosition = 'center ' + (y * 0.28) + 'px';
  }, { passive: true });
  if (matchMedia('(hover:hover)').matches) {
    document.addEventListener('mousemove', e => {
      const card = e.target.closest('.card');
      document.querySelectorAll('.card.tilted').forEach(c => { if (c !== card) { c.style.transform = ''; c.classList.remove('tilted'); } });
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.classList.add('tilted');
      card.style.transform = `perspective(800px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-6px)`;
    }, { passive: true });
  }
});
