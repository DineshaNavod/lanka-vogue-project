const M=$('#main');
const empty=(t,b='Shop the collection',h='shop.html')=>`<section class="wrap empty"><h1>${t}</h1><a class="btn" href="${h}">${b}</a></section>`;
const pg={
home(){$('#newArr').innerHTML=[...PRODUCTS].sort((a,b)=>b.id-a.id).slice(0,8).map(card).join('');$('#best').innerHTML=[...PRODUCTS].sort((a,b)=>b.pop-a.pop).slice(0,4).map(card).join('')},
shop(){const u=new URLSearchParams(location.search);
 const f={q:u.get('q')||'',cat:['women','men','accessories'].includes(u.get('cat'))?u.get('cat'):'all',max:+u.get('max')||30000,sale:u.get('sale')==='1',wish:u.get('wish')==='1',sort:['pop','new','lo','hi'].includes(u.get('sort'))?u.get('sort'):'pop'};
 const set=()=>{$('#fq').value=f.q;$('#fc').value=f.cat;$('#fm').value=f.max;$('#fs').checked=f.sale;$('#fw').checked=f.wish;$('#so').value=f.sort;$('#mv').textContent=lkr(f.max)};
 const run=()=>{const r=PRODUCTS.filter(p=>(f.cat==='all'||p.cat===f.cat)&&p.price<=f.max&&(!f.sale||p.orig)&&(!f.wish||wish().includes(p.id))&&(p.name+' '+p.desc+' '+p.cat).toLowerCase().includes(f.q.trim().toLowerCase()));
  r.sort({pop:(a,b)=>b.pop-a.pop,new:(a,b)=>b.id-a.id,lo:(a,b)=>a.price-b.price,hi:(a,b)=>b.price-a.price}[f.sort]);
  $('#grid').innerHTML=r.map(card).join('')||'<p class="empty">No pieces match your filters. Try clearing them.</p>';$('#count').textContent=r.length+' of '+PRODUCTS.length+' products';$('#mv').textContent=lkr(f.max);reveal()};
 set();run();
 $('#fq').oninput=e=>{f.q=e.target.value;run()};$('#fc').onchange=e=>{f.cat=e.target.value;run()};$('#fm').oninput=e=>{f.max=+e.target.value;run()};
 $('#fs').onchange=e=>{f.sale=e.target.checked;run()};$('#fw').onchange=e=>{f.wish=e.target.checked;run()};$('#so').onchange=e=>{f.sort=e.target.value;run()};
 $('#clr').onclick=()=>{Object.assign(f,{q:'',cat:'all',max:30000,sale:false,wish:false,sort:'pop'});set();run()};
 $('#fo').onclick=()=>$('#side').classList.add('open');$('#fx').onclick=()=>$('#side').classList.remove('open')},
product(){const p=byId(new URLSearchParams(location.search).get('id'));
 if(!p){M.innerHTML=empty('Product not found');return}
 document.title=p.name+' | Lanka Vogue';let size='',color='',qty=1;const max=Math.min(p.stock,10);
 const stock=!p.stock?'<b class="out">Out of stock</b>':p.stock<=5?`<b class="low">Only ${p.stock} left</b>`:'<b class="ok">In stock</b>';
 M.innerHTML=`<section class="wrap pd"><div class="gal"><div class="im big"><img id="mi" src="${p.img[0]}" alt="${esc(p.name)}"></div><div class="th">${p.img.map((s,i)=>`<button data-i="${i}" aria-label="View image ${i+1}"><img src="${s}" alt=""></button>`).join('')}</div></div>
 <div class="pi"><small>${p.cat}</small><h1>${esc(p.name)}</h1><p class="pr">${lkr(p.price)} ${p.orig?`<s>${lkr(p.orig)}</s> <span class="badge s">-${disc(p)}%</span>`:''}</p><p>${esc(p.desc)}</p>
 <h4>Colour: <span id="cn">select</span></h4><div class="chips" id="cc">${p.colors.map(c=>`<button class="chip" data-c="${c}">${c}</button>`).join('')}</div>
 ${p.sizes.length?`<h4>Size: <span id="sn">select</span></h4><div class="chips" id="sc">${p.sizes.map(s=>`<button class="chip" data-s="${s}">${s}</button>`).join('')}</div>`:''}
 <div class="qrow"><div class="qty"><button id="m" aria-label="Decrease">−</button><span id="qv">1</span><button id="pl" aria-label="Increase">+</button></div>${stock}</div>
 <div class="acts"><button class="btn" id="add" ${p.stock?'':'disabled'}>${p.stock?'Add to bag':'Sold out'}</button><button class="btn o wl2" data-w="${p.id}" aria-label="Wishlist">${HEART} Wishlist</button></div>
 <details open><summary>Delivery</summary><p>Islandwide delivery in 2–5 working days. Rs. 350 within Colombo, Rs. 500 elsewhere, free above Rs. 15,000.</p></details>
 <details><summary>Product details</summary><p>${esc(p.desc)} Care: gentle machine wash, cool iron. Colours: ${p.colors.join(', ')}.</p></details>
 ${p.sizes.length?`<details><summary>Size guide</summary><table class="sg"><tr><th>Size</th><th>Chest (cm)</th><th>Waist (cm)</th></tr><tr><td>XS</td><td>82–86</td><td>66–70</td></tr><tr><td>S</td><td>87–91</td><td>71–75</td></tr><tr><td>M</td><td>92–97</td><td>76–81</td></tr><tr><td>L</td><td>98–103</td><td>82–88</td></tr><tr><td>XL</td><td>104–110</td><td>89–96</td></tr><tr><td>XXL</td><td>111–118</td><td>97–105</td></tr></table></details>`:''}</div></section>
 <section class="wrap sec"><h2>You may also like</h2><div class="grid" id="rel"></div></section>`;
 $('#rel').innerHTML=PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4).map(card).join('');
 $$('.th button').forEach(b=>b.onclick=()=>$('#mi').src=p.img[b.dataset.i]);
 const pick=(sel,attr,fn)=>{const w=$(sel);if(w)w.onclick=e=>{const b=e.target.closest('.chip');if(!b)return;$$('.chip',w).forEach(x=>x.classList.remove('on'));b.classList.add('on');fn(b.dataset[attr])}};
 pick('#cc','c',v=>{color=v;$('#cn').textContent=v});pick('#sc','s',v=>{size=v;$('#sn').textContent=v});
 const q=d=>{qty=Math.min(Math.max(1,qty+d),max||1);$('#qv').textContent=qty};$('#m').onclick=()=>q(-1);$('#pl').onclick=()=>q(1);
 $('#add').onclick=()=>addToCart(p.id,size,color,qty);reveal()},
cart(){const R=()=>{const L=lines(),t=totals();
 if(!L.length){M.innerHTML=empty('Your bag is empty');return}
 M.innerHTML=`<section class="wrap sec"><h1>Shopping Bag</h1><div class="two"><div>${L.map((l,i)=>`<div class="ci"><a href="product.html?id=${l.p.id}"><img src="${l.p.img[0]}" alt="${esc(l.p.name)}"></a><div><h3>${esc(l.p.name)}</h3><small>${l.size?'Size '+esc(l.size)+' · ':''}${esc(l.color)}</small><p>${lkr(l.p.price)}</p><div class="qty"><button data-d="${i}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-i="${i}" aria-label="Increase">+</button></div></div><div class="rt"><b>${lkr(l.p.price*l.qty)}</b><button class="lk" data-r="${i}">Remove</button></div></div>`).join('')}</div>
 <aside class="box"><h3>Order Summary</h3>${row('Subtotal',lkr(t.sub))}${t.disc?row('Discount ('+esc(t.code)+') <button class="lk" id="rc">Remove</button>','− '+lkr(t.disc)):''}${row('Delivery',t.sub>=FREE?'Free':'Calculated at checkout')}<div class="srow tot"><span>Total</span><span>${lkr(t.total)}</span></div>
 <form id="cf" class="cp"><input id="cc" placeholder="Coupon code" aria-label="Coupon code"><button class="btn o">Apply</button></form><small id="cm" class="err">${t.code&&!t.disc?esc(t.code)+' needs a higher order value.':''}</small><small>Try WELCOME10 or VOGUE15 (min. Rs. 10,000).</small><a class="btn full" href="checkout.html">Proceed to checkout</a></aside></div></section>`;
 const ch=(i,d)=>{const c=ls.get('lv_cart',[]).filter(l=>byId(l.id)),l=c[i],mx=Math.min(byId(l.id).stock,10);if(d>0&&l.qty>=mx)return toast('Maximum available quantity reached');l.qty+=d;ls.set('lv_cart',c.filter(x=>x.qty>0));count();R()};
 $$('[data-i]').forEach(b=>b.onclick=()=>ch(+b.dataset.i,1));$$('[data-d]').forEach(b=>b.onclick=()=>ch(+b.dataset.d,-1));
 $$('[data-r]').forEach(b=>b.onclick=()=>{const c=ls.get('lv_cart',[]).filter(l=>byId(l.id));c.splice(+b.dataset.r,1);ls.set('lv_cart',c);count();R()});
 const rc=$('#rc');if(rc)rc.onclick=()=>{localStorage.removeItem('lv_coupon');R()};
 $('#cf').onsubmit=e=>{e.preventDefault();const m=applyCoupon($('#cc').value);if(m){$('#cm').textContent=m}else{toast('Coupon applied');R()}}};R()},
checkout(){if(!lines().length){M.innerHTML=empty('Your bag is empty');return}
 $('#dist').innerHTML='<option value="">Select district</option>'+DISTRICTS.map(d=>`<option>${d}</option>`).join('');
 const sum=()=>{const t=totals($('#dist').value);$('#sum').innerHTML=lines().map(l=>row(esc(l.p.name)+(l.size?' ('+esc(l.size)+')':'')+' × '+l.qty,lkr(l.p.price*l.qty))).join('')+row('Subtotal',lkr(t.sub))+(t.disc?row('Discount ('+esc(t.code)+')','− '+lkr(t.disc)):'')+row('Delivery',t.ship===null?'Select district':t.ship?lkr(t.ship):'Free')+`<div class="srow tot"><span>Total</span><span>${lkr(t.total)}</span></div>`};
 sum();$('#dist').onchange=sum;
 $$('[name=pay]').forEach(r=>r.onchange=()=>$('#bank').hidden=$('[name=pay]:checked').value!=='bank');
 const V={fn:v=>v.trim().length>=2,ln:v=>v.trim().length>=2,email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),phone:v=>/^(\+94|0)\d{9}$/.test(v.replace(/[\s-]/g,'')),dist:v=>!!v,city:v=>v.trim().length>=2,street:v=>v.trim().length>=5,postal:v=>/^\d{5}$/.test(v.trim())};
 const f=$('#cof');let busy=false;
 f.onsubmit=e=>{e.preventDefault();if(busy)return;
  const bad=Object.keys(V).filter(k=>{const el=f.elements[k],ok=V[k](el.value);el.setAttribute('aria-invalid',!ok);el.parentElement.querySelector('.err').textContent=ok?'':el.dataset.m;return!ok});
  if(bad.length){f.elements[bad[0]].focus();return toast('Please correct the highlighted fields')}
  const L=lines();if(!L.length)return toast('Your bag is empty');
  busy=true;$('#place').disabled=true;$('#place').textContent='Placing order…';
  const d=Object.fromEntries(new FormData(f)),t=totals(d.dist);
  const o={ref:'LV-'+Date.now().toString(36).toUpperCase()+Math.random().toString(36).slice(2,5).toUpperCase(),date:new Date().toISOString(),name:d.fn.trim()+' '+d.ln.trim(),email:d.email.trim(),phone:d.phone.trim(),address:[d.street,d.city,d.dist,d.postal].map(s=>s.trim()).join(', '),notes:(d.notes||'').trim(),pay:d.pay==='cod'?'Cash on Delivery':'Bank Transfer',items:L.map(l=>({name:l.p.name,size:l.size,color:l.color,qty:l.qty,price:l.p.price})),sub:t.sub,disc:t.disc,ship:t.ship||0,total:t.total,status:'ORDER CONFIRMED'};
  ls.set('lv_orders',[...ls.get('lv_orders',[]),o]);ls.set('lv_last',o);ls.set('lv_cart',[]);localStorage.removeItem('lv_coupon');setTimeout(()=>location.href='order-success.html',500)}},
success(){const o=ls.get('lv_last',null);if(!o){M.innerHTML=empty('No recent order found');return}
 M.innerHTML=`<section class="wrap sec ok-p"><small>ORDER CONFIRMED</small><h1>THANK YOU FOR YOUR ORDER!</h1><div class="box">${row('Order reference','<b>'+esc(o.ref)+'</b>')}${row('Customer',esc(o.name))}${row('Payment method',esc(String(o.pay).replace(' (Demo)','')))}${row('Delivery address',esc(o.address))}<hr>${o.items.map(i=>row(esc(i.name)+' ('+(i.size?esc(i.size)+', ':'')+esc(i.color)+') × '+i.qty,lkr(i.price*i.qty))).join('')}${row('Subtotal',lkr(o.sub))}${o.disc?row('Discount','− '+lkr(o.disc)):''}${row('Delivery',o.ship?lkr(o.ship):'Free')}<div class="srow tot"><span>Total</span><span>${lkr(o.total)}</span></div></div><div class="acts c"><a class="btn" href="shop.html">Continue shopping</a><a class="btn o" href="index.html">Back to homepage</a></div></section>`},
contact(){const f=$('#ctf');f.onsubmit=e=>{e.preventDefault();const V={n:v=>v.trim().length>=2,e:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),m:v=>v.trim().length>=10};
 const bad=Object.keys(V).filter(k=>{const el=f.elements[k],ok=V[k](el.value);el.setAttribute('aria-invalid',!ok);el.parentElement.querySelector('.err').textContent=ok?'':el.dataset.m;return!ok});
 if(bad.length)return f.elements[bad[0]].focus();f.reset();toast('Thank you! Your message has been received.')}}
};
