const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lkr=n=>'Rs. '+Number(n).toLocaleString('en-LK');
const ls={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const FALL="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='750'><rect width='100%25' height='100%25' fill='%23E8E4DC'/><text x='50%25' y='50%25' text-anchor='middle' fill='%23A8875A' font-size='26' font-family='serif' letter-spacing='6'>LANKA VOGUE</text></svg>";
const ic=p=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${p}</svg>`;
const HEART=ic('<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>');
const FREE=15000,COUPONS={WELCOME10:{pct:10,min:0},VOGUE15:{pct:15,min:10000}};
const DISTRICTS=['Ampara','Anuradhapura','Badulla','Batticaloa','Colombo','Galle','Gampaha','Hambantota','Jaffna','Kalutara','Kandy','Kegalle','Kilinochchi','Kurunegala','Mannar','Matale','Matara','Monaragala','Mullaitivu','Nuwara Eliya','Polonnaruwa','Puttalam','Ratnapura','Trincomalee','Vavuniya'];
const byId=id=>PRODUCTS.find(p=>p.id===+id);
const disc=p=>Math.round((1-p.price/p.orig)*100);
const cart=()=>ls.get('lv_cart',[]).filter(l=>byId(l.id)&&l.qty>0);
const wish=()=>ls.get('lv_wish',[]);
const row=(a,b)=>`<div class="srow"><span>${a}</span><span>${b}</span></div>`;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2600)}
function count(){const n=cart().reduce((s,l)=>s+l.qty,0);$$('[data-c]').forEach(e=>{e.textContent=n;e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')});$$('[data-wc]').forEach(e=>e.textContent=wish().length)}
function addToCart(id,size,color,qty=1){const p=byId(id);qty=Math.floor(+qty);
 if(!p)return toast('Product not found'),false;
 if(!p.stock)return toast('Sorry, this item is sold out'),false;
 if(!(qty>=1&&qty<=10))return toast('Invalid quantity'),false;
 if(p.sizes.length&&!p.sizes.includes(size))return toast('Please select a size'),false;
 if(!p.colors.includes(color))return toast('Please select a colour'),false;
 const c=cart(),l=c.find(x=>x.id===p.id&&x.size===size&&x.color===color),max=Math.min(p.stock,10);
 if(l){if(l.qty+qty>max)return toast('Maximum available quantity reached'),false;l.qty+=qty}else{if(qty>max)return toast('Only '+max+' available'),false;c.push({id:p.id,size,color,qty})}
 ls.set('lv_cart',c);count();toast(p.name+' added to your bag');return true}
const lines=()=>cart().map(l=>({...l,p:byId(l.id)}));
function totals(district){const L=lines(),sub=L.reduce((s,l)=>s+l.p.price*l.qty,0),code=ls.get('lv_coupon',''),c=COUPONS[code];
 const d=c&&sub>=c.min?Math.round(sub*c.pct/100):0;
 const ship=!L.length?0:sub>=FREE?0:district?(district==='Colombo'?350:500):null;
 return{sub,disc:d,code,ship,total:sub-d+(ship||0)}}
function applyCoupon(raw){const code=String(raw).trim().toUpperCase(),c=COUPONS[code],cur=ls.get('lv_coupon','');
 if(!code)return'Enter a coupon code';
 if(!c)return'That code is not valid';
 if(cur===code)return'This coupon is already applied';
 if(cur)return'Remove the current coupon first';
 if(totals().sub<c.min)return code+' needs a minimum order of '+lkr(c.min);
 ls.set('lv_coupon',code);return''}
function card(p){const w=wish().includes(p.id),u='product.html?id='+p.id;
 return`<article class="card reveal"><a href="${u}" class="im"><img src="${p.img[0]}" alt="${esc(p.name)}, ${p.cat}" loading="lazy">${p.orig&&p.stock?`<span class="badge">-${disc(p)}%</span>`:''}${p.stock?'':'<span class="badge dk">Sold out</span>'}</a><button class="wl${w?' on':''}" data-w="${p.id}" aria-pressed="${w}" aria-label="Wishlist: ${esc(p.name)}">${HEART}</button><div class="info"><small>${p.cat}</small><h3><a href="${u}">${esc(p.name)}</a></h3><p>${lkr(p.price)} ${p.orig?`<s>${lkr(p.orig)}</s>`:''}</p><button class="qa" data-q="${p.id}" ${p.stock?'':'disabled'}>${!p.stock?'Sold out':p.sizes.length?'Select options':'Quick add'}</button></div></article>`}
let io;function reveal(){if(!('IntersectionObserver'in window)){$$('.reveal').forEach(e=>e.classList.add('in'));return}io=io||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});$$('.reveal:not(.in)').forEach(e=>io.observe(e))}
function layout(){
 $('#hdr').innerHTML=`<div class="ann">ISLANDWIDE DELIVERY &nbsp;|&nbsp; FREE DELIVERY ON ORDERS ABOVE Rs. 15,000</div><header><div class="wrap nav"><a class="logo" href="index.html">LANKA VOGUE</a><nav class="links" id="links" aria-label="Main"><a href="index.html">Home</a><a href="shop.html?sort=new">New Arrivals</a><a href="shop.html?cat=women">Women</a><a href="shop.html?cat=men">Men</a><a href="shop.html">Collections</a><a href="about.html">About</a></nav><div class="ico"><button id="sbt" aria-label="Search">${ic('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>')}</button><button data-info="Customer accounts are coming soon." aria-label="Account">${ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>')}</button><a href="shop.html?wish=1" aria-label="Wishlist">${HEART}<span class="cnt" data-wc>0</span></a><a href="cart.html" aria-label="Shopping bag">${ic('<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"/>')}<span class="cnt" data-c>0</span></a><button class="burger" id="bg" aria-label="Menu" aria-expanded="false">${ic('<path d="M3 7h18M3 12h18M3 17h18"/>')}</button></div></div><form class="sb wrap" id="sb" action="shop.html" role="search"><input name="q" type="search" placeholder="Search dresses, shirts, bags…" aria-label="Search products"><button class="btn">Search</button></form></header>`;
 $('#ftr').innerHTML=`<footer><div class="wrap fg"><div><div class="logo">LANKA VOGUE</div><p>A contemporary fashion destination bringing timeless elegance and modern style to Sri Lanka.</p></div><div><h4>Shop</h4><a href="shop.html?cat=women">Women</a><a href="shop.html?cat=men">Men</a><a href="shop.html?cat=accessories">Accessories</a><a href="shop.html?sale=1">Sale</a></div><div><h4>Customer Service</h4><a href="contact.html">Contact Us</a><a href="cart.html">Shopping Bag</a><a href="about.html">Our Story</a><span>Islandwide delivery</span></div><div><h4>Visit Us</h4><span>No. 25, Galle Road, Colombo 03</span><span>+94 77 123 4567</span><span>hello@lankavogue.lk</span><div class="soc"><button data-info="Our social pages are coming soon.">Instagram</button><button data-info="Our social pages are coming soon.">Facebook</button><button data-info="Our social pages are coming soon.">TikTok</button></div></div></div><div class="wrap fb"><span>Payments: Cash on Delivery · Bank Transfer</span><span>© 2026 Lanka Vogue. All Rights Reserved.</span></div></footer>`}
document.addEventListener('DOMContentLoaded',()=>{
 document.documentElement.classList.add('js');layout();count();
 $('#bg').onclick=()=>{const o=$('#links').classList.toggle('open');$('#bg').setAttribute('aria-expanded',o)};
 $('#sbt').onclick=()=>{$('#sb').classList.toggle('on');$('#sb input').focus()};
 $$('img').forEach(i=>{if(i.complete&&!i.naturalWidth)i.src=FALL});
 const nl=$('#nl');if(nl)nl.onsubmit=e=>{e.preventDefault();const v=nl.email.value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))return $('#nlm').textContent='Please enter a valid email address.';
  const s=ls.get('lv_news',[]);if(!s.includes(v))s.push(v);ls.set('lv_news',s);nl.reset();$('#nlm').textContent='Thank you for subscribing!'};
 if(typeof pg!=='undefined'&&pg[document.body.dataset.page])pg[document.body.dataset.page]();reveal()});
document.addEventListener('error',e=>{if(e.target.tagName==='IMG'&&e.target.src!==FALL)e.target.src=FALL},true);
document.addEventListener('click',e=>{
 const w=e.target.closest('[data-w]'),q=e.target.closest('[data-q]'),d=e.target.closest('[data-info]');
 if(d)toast(d.dataset.info);
 if(w){const id=+w.dataset.w;let l=wish();const on=!l.includes(id);l=on?[...l,id]:l.filter(x=>x!==id);ls.set('lv_wish',l);
  $$(`[data-w="${id}"]`).forEach(b=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});count();toast(on?'Saved to wishlist':'Removed from wishlist')}
 if(q){const p=byId(q.dataset.q);if(p.sizes.length)location.href='product.html?id='+p.id;else addToCart(p.id,'',p.colors[0])}});
