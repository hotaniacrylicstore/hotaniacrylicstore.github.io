(function(){
var d=document,R=/\/pages\//.test(location.pathname)?'../':'',V=d.body.dataset.view||'';
var D=window.HOTANI_PRODUCTS_DATA||{products:[]},PH='https://wa.me/923336461771';
var CT=[['islamic-calligraphy','Islamic Calligraphy'],['modern-wall-art','Modern Wall Art'],['acrylic-mirrors','Acrylic Mirrors'],['wall-clocks','Wall Clocks'],['custom-plates','Custom Name & Number Plates'],['custom-led-frames','LED Frame'],['accessories','Acrylic Accessories'],['wall-decor','Wall Decor'],['wall-sign-boards','Wall Sign Boards'],['school-signs','School Signs']];
var $=function(s){return d.querySelector(s)},esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})};
var money=function(n){return'Rs. '+Number(n).toLocaleString('en-PK')},src=function(p){return R+encodeURI(p)};
function count(){var n=0;try{JSON.parse(localStorage.getItem('hotani_cart')||'[]').forEach(function(i){n+=Number(i.quantity||i.qty||1)})}catch(e){}return n}
var link=function(c){return R+'pages/shop.html?category='+c};
var IC={'islamic-calligraphy':'&#9770;','modern-wall-art':'&#127800;','acrylic-mirrors':'&#129694;','wall-clocks':'&#128339;','custom-plates':'&#127968;','custom-led-frames':'&#128161;','accessories':'&#10024;','wall-decor':'&#127912;','wall-sign-boards':'&#129707;','school-signs':'&#127979;'};
var RICON={
 'islamic-calligraphy':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 5.5c3.2-1.4 6-.8 8.5 1.2v12c-2.5-2-5.3-2.6-8.5-1.2z"/><path d="M20.5 5.5c-3.2-1.4-6-.8-8.5 1.2v12c2.5-2 5.3-2.6 8.5-1.2zM12 6.7v12"/></svg>',
 'modern-wall-art':'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4" width="17" height="16" rx="1.5"/><circle cx="9" cy="9" r="1.6"/><path d="m5 17 5-4 3 2 3-4 3 6"/></svg>',
 'acrylic-mirrors':'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/></svg>',
 'wall-clocks':'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/></svg>',
 'custom-plates':'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M7 9h10M7 12h6M7 15h8"/></svg>',
 'custom-led-frames':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M8.2 14.5a7 7 0 1 1 7.6 0c-.9.6-1.3 1.5-1.5 2.5h-4.6c-.2-1-.6-1.9-1.5-2.5z"/></svg>',
 'accessories':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>',
 'wall-decor':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11 9-7 9 7v9H3z"/><path d="M9 20v-6h6v6"/></svg>',
 'wall-sign-boards':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V3M12 5h8l-2.5 3L20 11h-8M12 13H4l2.5 3L4 19h8"/></svg>',
 'school-signs':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2.5 9 9.5-5 9.5 5-9.5 5zM6 11v5.5c3.7 2.7 8.3 2.7 12 0V11M21.5 9v6"/></svg>'
};
var railMenuIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
var h=$('#site-header');
if(h){
var cart='<button class="wm-cart" id="open-cart" type="button">&#128722; Cart <b class="cnt" id="cart-count">'+count()+'</b></button>';
var M=window.WM_MENU||{},of=function(c){var x=D.products.filter(function(p){return p.category===c});return x.length?x:M[c]||[]};
var cats=CT.filter(function(c){return of(c[0]).length});
var mega=cats.map(function(c){var x=of(c[0]),u=function(p){return R+'pages/product-details.html?id='+encodeURIComponent(p.id)};return'<div class="wm-item"><button class="wm-cat-toggle" type="button" aria-expanded="false"><i>'+(RICON[c[0]]||RICON['accessories'])+'</i><span>'+c[1]+'</span><u>&rsaquo;</u></button><div class="wm-panel"><div><b>'+c[1]+'</b>'+x.slice(0,12).map(function(p){return'<a href="'+u(p)+'">'+esc(p.name)+'</a>'}).join('')+'<a class="all" href="'+link(c[0])+'">View all &rsaquo;</a></div><div><b>Featured</b>'+x.slice(0,3).map(function(p){return'<a class="ft-p" href="'+u(p)+'"><img loading="lazy" src="'+src(p.image)+'" alt="">'+esc(p.name)+'</a>'}).join('')+'</div></div></div>'}).join('');
var at=location.pathname.split('/').pop(),nl=[['promotions','Promotions'],['stores','Stores'],['contact','Our Contacts'],['shipping-policy','Delivery &amp; Return'],['outlet','Outlet'],['custom-order','Custom Order']].map(function(x){return'<a class="'+(at===x[0]+'.html'?'on':'')+'" href="'+R+'pages/'+x[0]+'.html">'+x[1]+'</a>'}).join('');
h.className='';h.innerHTML='<header class="wm-hd"><div class="wm-wrap wm-top"><button class="burger" type="button" aria-label="Open categories">&#9776;</button><a class="wm-logo" href="'+R+'index.html"><img src="'+R+'images/logo/Logo.jpg" alt="HOTANI ACRYLIC STORE"><span>HOTANI<small>ACRYLIC STORE</small></span></a><form class="wm-search wm-search-collapsed" action="'+R+'pages/shop.html">><button class="wm-search-toggle" type="button" aria-label="Open search" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg></button><input name="q" type="search" placeholder="Search products or categories" aria-label="Search products or categories" autocomplete="off"><button class="wm-search-submit" type="submit" aria-label="Submit search">&#10148;</button><div class="wm-search-results" aria-live="polite"></div></form><a class="wm-info wm-support-info" href="'+PH+'"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 26v-5a16 16 0 0 1 32 0v5"/><rect x="6" y="23" width="9" height="14" rx="4"/><rect x="33" y="23" width="9" height="14" rx="4"/><path d="M38 37c-2 5-7 7-14 7"/></svg><span class="wm-info-text"><b>24 Support</b><small>+92 333-6461771</small></span></a><a class="wm-info wm-shipping-info" href="'+R+'pages/shipping-policy.html"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="18"/><path d="M6.5 24h35M24 6c5 5 7 11 7 18s-2 13-7 18M24 6c-5 5-7 11-7 18s2 13 7 18"/></svg><span class="wm-info-text"><b>All Pakistan</b><small>Free Shipping</small></span></a></div><div class="wm-wrap wm-bar"><button class="wm-all-trigger" type="button" aria-expanded="false"><span>&#9776;</span> All Categories</button>'+nl+cart+'</div></header><aside class="wm-side"><button class="wm-rail-menu" type="button" aria-label="Open all categories">'+railMenuIcon+'</button><a class="wm-rail-logo" href="'+R+'index.html" title="HOTANI ACRYLIC STORE"><img src="'+R+'images/logo/Logo.jpg" alt="HOTANI"></a>'+cats.map(function(c){return'<a href="'+link(c[0])+'" title="'+c[1]+'">'+(RICON[c[0]]||RICON['accessories'])+'</a>'}).join('')+'</aside><nav class="nav wm-drawer" id="main-navigation"><div class="wm-drawer-brand"><a href="'+R+'index.html"><img src="'+R+'images/logo/Logo.jpg" alt="HOTANI ACRYLIC STORE"><span>HOTANI<small>ACRYLIC STORE</small></span></a><button class="x" type="button" aria-label="Close menu">&times;</button></div><div class="wm-drawer-title">All Categories</div>'+mega+'<a class="wm-drawer-shopall" href="'+R+'pages/shop.html">Shop All Products</a>'+nl+'</nav><div class="ov"></div>';

/* Expandable live search: products and product categories. */
var searchForm=h.querySelector('.wm-search'),searchInput=searchForm&&searchForm.querySelector('input'),searchToggle=searchForm&&searchForm.querySelector('.wm-search-toggle'),searchResults=searchForm&&searchForm.querySelector('.wm-search-results');
if(searchForm&&searchInput&&searchToggle&&searchResults){
 var searchClose=function(){searchForm.classList.add('wm-search-collapsed');searchToggle.setAttribute('aria-expanded','false');searchToggle.setAttribute('aria-label','Open search');searchResults.classList.remove('show')};
 var searchOpen=function(){searchForm.classList.remove('wm-search-collapsed');searchForm.classList.add('wm-search-expanding');searchToggle.setAttribute('aria-expanded','true');searchToggle.setAttribute('aria-label','Close search');window.setTimeout(function(){searchInput.focus();searchForm.classList.remove('wm-search-expanding')},560)};
 searchToggle.addEventListener('click',function(){if(searchForm.classList.contains('wm-search-collapsed'))searchOpen();else searchClose()});
 var searchNorm=function(v){return String(v||'').toLowerCase().trim().replace(/\\s+/g,' ')};
 var searchDraw=function(){
  var q=searchNorm(searchInput.value);
  if(q.length<2){searchResults.innerHTML='';searchResults.classList.remove('show');return}
  var catsFound=CT.filter(function(c){return searchNorm(c[1]+' '+c[0]).indexOf(q)>-1}).slice(0,4);
  var productsFound=(D.products||[]).filter(function(p){var c=CT.filter(function(x){return x[0]===p.category})[0];return searchNorm(p.name+' '+(c?c[1]:'')+' '+p.category).indexOf(q)>-1}).slice(0,6);
  var html='';
  if(catsFound.length)html+='<div class="wm-search-group"><b>Categories</b>'+catsFound.map(function(c){return'<a class="wm-search-category" href="'+link(c[0])+'"><span>▦</span><span>'+esc(c[1])+'</span><small>View category</small></a>'}).join('')+'</div>';
  if(productsFound.length)html+='<div class="wm-search-group"><b>Products</b>'+productsFound.map(function(p){var c=CT.filter(function(x){return x[0]===p.category})[0];return'<a class="wm-search-product" href="'+R+'pages/product-details.html?id='+encodeURIComponent(p.id)+'"><img src="'+src(p.image)+'" alt=""><span><strong>'+esc(p.name)+'</strong><small>'+esc(c?c[1]:'Product')+'</small></span></a>'}).join('')+'</div>';
  searchResults.innerHTML=html||'<p class="wm-search-empty">No matching products or categories found.</p>';
  searchResults.classList.add('show');
 };
 searchInput.addEventListener('input',searchDraw);
 searchForm.addEventListener('submit',function(e){if(!searchInput.value.trim()){e.preventDefault();searchInput.focus()}});
 d.addEventListener('click',function(e){if(!searchForm.contains(e.target))searchClose()});
 searchInput.addEventListener('keydown',function(e){if(e.key==='Escape'){searchClose();searchToggle.focus()}});
}
/* Desktop navigation Tab Pill Glide: a single blue pill follows the hovered page link. */
var pageBar=h.querySelector('.wm-bar');
if(pageBar&&!pageBar.querySelector('.wm-tab-pill')){
 var pageLinks=Array.prototype.slice.call(pageBar.querySelectorAll(':scope > a:not(.wm-cart)'));
 if(pageLinks.length){
  var tabPill=d.createElement('span');
  tabPill.className='wm-tab-pill';
  tabPill.setAttribute('aria-hidden','true');
  pageBar.insertBefore(tabPill,pageBar.firstChild);
  var activePageLink=pageLinks.filter(function(a){return a.classList.contains('on')})[0]||null;
  var glideToPageLink=function(a){
   if(!a)return;
   var pr=pageBar.getBoundingClientRect(),ar=a.getBoundingClientRect();
   tabPill.style.width=ar.width+'px';
   tabPill.style.height=ar.height+'px';
   tabPill.style.transform='translate3d('+(ar.left-pr.left)+'px,'+(ar.top-pr.top)+'px,0)';
   tabPill.style.opacity='1';
   pageLinks.forEach(function(x){x.classList.toggle('wm-tab-pill-current',x===a)});
  };
  var resetPagePill=function(){
   if(activePageLink)glideToPageLink(activePageLink);
   else{tabPill.style.opacity='0';pageLinks.forEach(function(x){x.classList.remove('wm-tab-pill-current')})}
  };
  pageLinks.forEach(function(a){
   a.addEventListener('mouseenter',function(){glideToPageLink(a)});
   a.addEventListener('focus',function(){glideToPageLink(a)});
  });
  pageBar.addEventListener('mouseleave',resetPagePill);
  pageBar.addEventListener('focusout',function(e){if(!pageBar.contains(e.relatedTarget))resetPagePill()});
  if(activePageLink)window.requestAnimationFrame(function(){glideToPageLink(activePageLink)});
 }
}
var tabPillStyle=d.createElement('style');
tabPillStyle.id='wm-tab-pill-glide-style';
tabPillStyle.textContent='.wm-bar{position:relative;isolation:isolate}.wm-bar>.wm-tab-pill{position:absolute;left:0;top:0;z-index:0;display:block;border-radius:30px;background:#1557d5;opacity:0;pointer-events:none;transform:translate3d(0,0,0);transition:transform .42s cubic-bezier(.22,.8,.25,1),width .32s cubic-bezier(.22,.8,.25,1),height .32s ease,opacity .18s ease;box-shadow:0 5px 14px rgba(21,87,213,.18)}.wm-bar>a:not(.wm-cart){position:relative;z-index:1;padding:6px 12px!important;border-radius:30px!important;transition:color .18s ease!important}.wm-bar>a.wm-tab-pill-current,.wm-bar>a.wm-tab-pill-current.on{color:#fff!important;background:transparent!important}.wm-bar>.wm-all-trigger,.wm-bar>.wm-cart{position:relative;z-index:2}@media(max-width:700px){.wm-bar>.wm-tab-pill{display:none!important}}@media(prefers-reduced-motion:reduce){.wm-bar>.wm-tab-pill{transition:none!important}}';
if(!d.getElementById('wm-tab-pill-glide-style'))d.head.appendChild(tabPillStyle);



/* Phone-only WoodMart navigation: desktop rail and navigation remain unchanged. */
var topRow=h.querySelector('.wm-top');
if(topRow&&!topRow.querySelector('.wm-mobile-account')){
 var accountLink=d.createElement('a');
 accountLink.className='wm-mobile-account';
 accountLink.href=R+'pages/contact.html';
 accountLink.setAttribute('aria-label','Contact HOTANI');
 accountLink.title='Contact HOTANI';
 accountLink.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.5" r="3.5"/><path d="M4.5 20c.8-4 3.2-6 7.5-6s6.7 2 7.5 6"/></svg>';
 topRow.appendChild(accountLink);
}
if(!d.querySelector('.wm-mobile-nav')){
 var mobileNav=d.createElement('nav');
 mobileNav.className='wm-mobile-nav';
 mobileNav.setAttribute('aria-label','Mobile quick navigation');
 mobileNav.innerHTML=
  '<button type="button" class="wm-mobile-menu-trigger" aria-label="Open menu"><span class="wm-mobile-nav-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></span><span>Menu</span></button>'+
  '<a href="'+R+'pages/shop.html"><span class="wm-mobile-nav-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/></svg></span><span>Shop</span></a>'+
  '<button type="button" class="wm-mobile-cart" aria-label="Open cart"><span class="wm-mobile-nav-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.1 11.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L21 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg><b class="wm-mobile-cart-count">'+count()+'</b></span><span>Cart</span></button>'+
  '<a href="'+R+'pages/contact.html"><span class="wm-mobile-nav-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.5" r="3.5"/><path d="M4.5 20c.8-4 3.2-6 7.5-6s6.7 2 7.5 6"/></svg></span><span>Contact</span></a>';
 d.body.appendChild(mobileNav);
}

/* WoodMart-style shopping cart side drawer with free shipping progress */
var cartRoot=$('#cart-drawer');
if(!cartRoot){cartRoot=d.createElement('div');cartRoot.id='cart-drawer';d.body.appendChild(cartRoot)}
cartRoot.innerHTML='<div class="wm-cart-overlay" id="wm-cart-overlay"></div><aside class="wm-cart-panel" aria-label="Shopping cart" aria-hidden="true"><div class="wm-cart-head"><h2>Shopping cart</h2><button type="button" id="wm-cart-close">× <span>Close</span></button></div><div class="wm-cart-items" id="wm-cart-items"></div><div class="wm-cart-bottom"><div class="wm-cart-subtotal"><b>Subtotal:</b><strong id="wm-cart-total">Rs. 0</strong></div><div class="wm-free-ship"><p id="wm-free-ship-text"></p><div class="wm-free-track"><span id="wm-free-ship-bar"></span></div></div><a class="wm-cart-view" href="'+R+'pages/cart.html">View Cart</a><a class="wm-cart-checkout" href="'+R+'pages/checkout.html">Checkout</a></div></aside>';
var CART_LIMIT=19999,cartRead=function(){try{var x=JSON.parse(localStorage.getItem('hotani_cart')||'[]');return Array.isArray(x)?x:[]}catch(e){return[]}};
var cartMoney=function(n){return'Rs. '+Number(n||0).toLocaleString('en-PK')};
var cartDraw=function(){
 var items=cartRead(),sum=items.reduce(function(t,x){return t+Number(x.price||0)*Number(x.quantity||1)},0),qty=items.reduce(function(t,x){return t+Number(x.quantity||1)},0);
 var countNode=$('#cart-count');if(countNode)countNode.textContent=qty;
 var list=$('#wm-cart-items'),total=$('#wm-cart-total'),msg=$('#wm-free-ship-text'),bar=$('#wm-free-ship-bar'),mobileCount=$('.wm-mobile-cart-count');
 if(mobileCount)mobileCount.textContent=qty;
 if(total)total.textContent=cartMoney(sum);
 if(list)list.innerHTML=items.length?items.map(function(x){return'<div class="wm-cart-item"><img src="'+src(x.image||'')+'" alt=""><div class="wm-cart-item-info"><b>'+esc(x.name||'Product')+'</b><small>'+cartMoney(x.price)+'</small>'+(x.customSize?'<small>'+esc(x.customSize)+'</small>':'')+'<div class="wm-cart-qty"><button type="button" data-wm-cart="minus" data-id="'+esc(x.id)+'">−</button><span>'+Number(x.quantity||1)+'</span><button type="button" data-wm-cart="plus" data-id="'+esc(x.id)+'">+</button></div></div><button class="wm-cart-remove hold-remove" type="button" data-wm-cart="remove" data-id="'+esc(x.id)+'" aria-label="Hold to remove item"><span class="hold-label">Hold to remove</span></button></div>'}).join(''):'<div class="wm-cart-empty"><b>Your cart is empty</b><p>Add products to see them here.</p></div>';
 if(msg)msg.textContent=sum>=CART_LIMIT?'Congratulations! Your order qualifies for free shipping.':'Add '+cartMoney(CART_LIMIT-sum)+' to cart and get free shipping!';
 if(bar)bar.style.width=Math.min(100,sum/CART_LIMIT*100)+'%';
};
var cartOpen=function(){cartDraw();cartRoot.classList.add('wm-cart-open');var p=cartRoot.querySelector('.wm-cart-panel');if(p)p.setAttribute('aria-hidden','false');d.body.classList.add('wm-cart-lock')};
var cartClose=function(){cartRoot.classList.remove('wm-cart-open');var p=cartRoot.querySelector('.wm-cart-panel');if(p)p.setAttribute('aria-hidden','true');d.body.classList.remove('wm-cart-lock')};
cartDraw();
var holdRemove=null;
var stopHoldRemove=function(reset){
 if(!holdRemove)return;
 window.clearInterval(holdRemove.timer);
 if(reset&&holdRemove.button&&holdRemove.button.isConnected){
  holdRemove.button.style.setProperty('--hold-progress','0');
  holdRemove.button.classList.remove('holding');
  var label=holdRemove.button.querySelector('.hold-label');if(label)label.textContent='Hold to remove';
 }
 holdRemove=null;
};
var beginHoldRemove=function(button){
 if(holdRemove)stopHoldRemove(true);
 var started=Date.now(),id=button.getAttribute('data-id');
 button.classList.add('holding');
 var label=button.querySelector('.hold-label');if(label)label.textContent='Keep holding…';
 holdRemove={button:button,timer:0};
 holdRemove.timer=window.setInterval(function(){
  var progress=Math.min(1,(Date.now()-started)/1100);
  button.style.setProperty('--hold-progress',String(progress));
  if(progress>=1){
   stopHoldRemove(false);
   var items=cartRead(),index=items.findIndex(function(x){return String(x.id)===id});
   if(index>-1){items.splice(index,1);localStorage.setItem('hotani_cart',JSON.stringify(items));cartDraw()}
  }
 },16);
};
cartRoot.addEventListener('pointerdown',function(e){
 var b=e.target.closest('[data-wm-cart="remove"]');if(!b)return;
 e.preventDefault();beginHoldRemove(b);
});
d.addEventListener('pointerup',function(){stopHoldRemove(true)});
d.addEventListener('pointercancel',function(){stopHoldRemove(true)});
d.addEventListener('click',function(e){
 if(e.target.closest('#open-cart')||e.target.closest('.wm-mobile-cart')){e.preventDefault();cartOpen();return}
 if(e.target.closest('#wm-cart-close')||e.target.closest('#wm-cart-overlay')){cartClose();return}
 var b=e.target.closest('[data-wm-cart]');if(!b)return;
 var act=b.getAttribute('data-wm-cart');if(act==='remove')return;
 var a=cartRead(),i=a.findIndex(function(x){return String(x.id)===b.getAttribute('data-id')});if(i<0)return;
 if(act==='plus')a[i].quantity=Number(a[i].quantity||1)+1;
 if(act==='minus'){a[i].quantity=Number(a[i].quantity||1)-1;if(a[i].quantity<1)a.splice(i,1)}
 localStorage.setItem('hotani_cart',JSON.stringify(a));cartDraw();
});
window.addEventListener('storage',cartDraw);

var lastScrollY=window.scrollY||0,scrollBusy=false;
window.addEventListener('scroll',function(){
 if(scrollBusy)return;
 scrollBusy=true;
 window.requestAnimationFrame(function(){
  var y=window.scrollY||0;
  if(y<8){h.querySelector('.wm-hd').classList.remove('wm-hidden-on-scroll')}
  else if(y>lastScrollY+3){h.querySelector('.wm-hd').classList.add('wm-hidden-on-scroll')}
  else if(y<lastScrollY-3){h.querySelector('.wm-hd').classList.remove('wm-hidden-on-scroll')}
  lastScrollY=y;scrollBusy=false;
 });
},{passive:true});
var nv=h.querySelector('.nav'),tg=function(){var open=nv.classList.toggle('open');d.body.classList.toggle('lock',open);h.querySelectorAll('.wm-all-trigger,.burger,.wm-rail-menu').forEach(function(e){e.setAttribute('aria-expanded',String(open))})};
[h.querySelector('.burger'),h.querySelector('.wm-all-trigger'),h.querySelector('.wm-rail-menu'),d.querySelector('.wm-mobile-menu-trigger'),h.querySelector('.x'),h.querySelector('.ov')].forEach(function(e){if(e)e.onclick=tg});
nv.addEventListener('click',function(e){var b=e.target.closest('.wm-cat-toggle');if(!b)return;var item=b.closest('.wm-item'),open=item.classList.toggle('open');b.setAttribute('aria-expanded',String(open))});

/* Desktop WoodMart interaction: open the category drawer on hover, then reveal flyouts on category hover. */
var menuHoverTimer=null,desktopMenuHover=window.matchMedia&&window.matchMedia('(min-width: 1001px)').matches;
function menuHoverOpen(){
 if(!desktopMenuHover)return;
 if(menuHoverTimer){window.clearTimeout(menuHoverTimer);menuHoverTimer=null}
 nv.classList.add('open');d.body.classList.add('lock');
 h.querySelectorAll('.wm-all-trigger,.burger,.wm-rail-menu').forEach(function(e){e.setAttribute('aria-expanded','true')});
}
function menuHoverClose(){
 if(!desktopMenuHover)return;
 if(menuHoverTimer)window.clearTimeout(menuHoverTimer);
 menuHoverTimer=window.setTimeout(function(){
  nv.classList.remove('open');d.body.classList.remove('lock');
  nv.querySelectorAll('.wm-item.open').forEach(function(item){item.classList.remove('open');var b=item.querySelector('.wm-cat-toggle');if(b)b.setAttribute('aria-expanded','false')});
  h.querySelectorAll('.wm-all-trigger,.burger,.wm-rail-menu').forEach(function(e){e.setAttribute('aria-expanded','false')});
  menuHoverTimer=null;
 },800);
}
if(desktopMenuHover){
 [h.querySelector('.wm-all-trigger'),h.querySelector('.wm-rail-menu')].forEach(function(e){
  if(!e)return;e.addEventListener('mouseenter',menuHoverOpen);e.addEventListener('mouseleave',menuHoverClose);
 });
 nv.addEventListener('mouseenter',menuHoverOpen);nv.addEventListener('mouseleave',menuHoverClose);
 nv.querySelectorAll('.wm-item').forEach(function(item){
  item.addEventListener('mouseenter',function(){
   menuHoverOpen();
   nv.querySelectorAll('.wm-item.open').forEach(function(other){if(other!==item){other.classList.remove('open');var ob=other.querySelector('.wm-cat-toggle');if(ob)ob.setAttribute('aria-expanded','false')}});
   item.classList.add('open');var b=item.querySelector('.wm-cat-toggle');if(b)b.setAttribute('aria-expanded','true');
  });
  item.addEventListener('mouseleave',function(){item.classList.remove('open');var b=item.querySelector('.wm-cat-toggle');if(b)b.setAttribute('aria-expanded','false')});
 });
}
nv.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){if(a.closest('.wm-panel')||a.classList.contains('wm-drawer-shopall')||!a.closest('.wm-item')){nv.classList.remove('open');d.body.classList.remove('lock')}})});
}
/* Per-button liquid colour fill. Each button gets its own palette colour and matching contrast. */
var liquidButtonSelector='button:not(:disabled):not([aria-disabled="true"]),a.btn,a.button,a.buy,a.wm-btn,a.wm-cart,a.wm-all-trigger,a.wm-drawer-shopall,a.wm-cart-view,a.wm-cart-checkout,[role="button"]';
var liquidPalette=[['#17191f','#ffffff'],['#1557d5','#ffffff'],['#ffffff','#17191f'],['#087f8c','#ffffff'],['#e8b84a','#17191f'],['#6c4bb6','#ffffff'],['#d95d39','#ffffff'],['#1e8060','#ffffff']];
var liquidCount=0;
var liquidAssign=function(b){
 if(!b||b.hasAttribute('data-no-liquid')||b.disabled||b.getAttribute('aria-disabled')==='true')return;
 if(b.dataset.liquidReady)return;
 var p=liquidPalette[liquidCount++%liquidPalette.length];
 b.style.setProperty('--liquid-fill',p[0]);b.style.setProperty('--liquid-ink',p[1]);b.dataset.liquidReady='1';
};
var liquidScan=function(root){
 if(!root||root.nodeType!==1&&root.nodeType!==9)return;
 if(root.matches&&root.matches(liquidButtonSelector))liquidAssign(root);
 if(root.querySelectorAll)root.querySelectorAll(liquidButtonSelector).forEach(liquidAssign);
};
liquidScan(d);
var liquidObserver=new MutationObserver(function(records){
 records.forEach(function(rec){rec.addedNodes.forEach(function(node){if(node.nodeType===1)liquidScan(node)})});
});
liquidObserver.observe(d.body,{childList:true,subtree:true});
d.addEventListener('pointerover',function(e){var b=e.target.closest&&e.target.closest(liquidButtonSelector);if(b)liquidAssign(b)});
d.addEventListener('focusin',function(e){var b=e.target.closest&&e.target.closest(liquidButtonSelector);if(b)liquidAssign(b)});
/* Site-wide magnetic button interaction: button surface and its label move together. */
var magneticButtonSelector='button:not(:disabled):not([aria-disabled="true"]),a.btn,a.button,a.buy,a.wm-btn,a.wm-cart,a.wm-all-trigger,a.wm-drawer-shopall,a.wm-cart-view,a.wm-cart-checkout,[role="button"]';
var magneticReset=function(b){
 if(!b)return;
 b.style.setProperty('--mag-x','0px');b.style.setProperty('--mag-y','0px');
 b.classList.remove('magnetic-button-active','magnetic-button-pressed');
};
d.addEventListener('pointermove',function(e){
 if(e.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var b=e.target.closest(magneticButtonSelector);
 if(!b||b.hasAttribute('data-no-magnetic')||b.disabled||b.getAttribute('aria-disabled')==='true')return;
 var r=b.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
 b.style.setProperty('--mag-x',(dx*.18)+'px');
 b.style.setProperty('--mag-y',(dy*.18)+'px');
 b.classList.add('magnetic-button-active');
});
d.addEventListener('pointerout',function(e){
 var b=e.target.closest&&e.target.closest(magneticButtonSelector);
 if(!b||e.relatedTarget&&b.contains(e.relatedTarget))return;
 magneticReset(b);
});
d.addEventListener('pointerdown',function(e){
 var b=e.target.closest&&e.target.closest(magneticButtonSelector);
 if(b)b.classList.add('magnetic-button-pressed');
});
['pointerup','pointercancel'].forEach(function(type){
 d.addEventListener(type,function(e){
  var b=e.target.closest&&e.target.closest(magneticButtonSelector);
  if(b)b.classList.remove('magnetic-button-pressed');
 });
});

var f=$('#site-footer');
if(f){f.className='';f.innerHTML='<footer class="ft"><div class="wrap"><div class="cols"><div><h3>HOTANI ACRYLIC STORE</h3><p>Acrylic wall art, mirrors, name plates and signs.</p></div><div><h3>Shop</h3>'+CT.map(function(c){return'<a href="'+link(c[0])+'">'+c[1]+'</a>'}).join('')+'</div><div><h3>Customer care</h3>'+[['contact','Contact'],['about','About us'],['shipping-policy','Shipping policy'],['refund-policy','Refund policy'],['privacy-policy','Privacy policy'],['terms','Terms']].map(function(x){return'<a href="'+R+'pages/'+x[0]+'.html">'+x[1]+'</a>'}).join('')+'</div><div><h3>Contact</h3><a href="'+PH+'">WhatsApp +92 333 6461771</a><a href="mailto:hotaniacrylic@gmail.com">hotaniacrylic@gmail.com</a><a href="https://www.instagram.com/hotani.acrylic.store/">Instagram</a><a href="https://www.facebook.com/profile.php?id=61597167480489">Facebook</a><a href="https://www.tiktok.com/@hotaniacrylicstore">TikTok</a></div></div><p class="cp">&copy; '+new Date().getFullYear()+' HOTANI ACRYLIC STORE</p></div></footer>'}
/* prices match the product page: discount only while the offer runs, or per-size offers */
var o=D.offer||{},live=Date.now()>=Date.parse(o.startDate)&&Date.now()<=Date.parse(o.endDate);
function price(p){var z=p.sizes&&p.sizes[0];if(p.asmaUlHusnaCustomizer)return{n:3000,from:1};
if(z&&z.offerPrice&&(live||!p.isCustomLEDFrame))return{n:z.offerPrice,o:z.price,from:1};
if(/black-white-acrylic-house|premium-black/.test(p.id)&&p.offerPrice)return{n:p.offerPrice,o:p.price};
if(live&&p.offerPrice)return{n:p.offerPrice,o:p.price};return{n:z&&z.price||p.price}}
function card(p){var r=price(p),a=(p.images||[]).filter(function(i){return i!==p.image})[0],off=r.o>r.n?Math.round((1-r.n/r.o)*100):0;var c=CT.filter(function(x){return x[0]===p.category})[0];return'<a class="card" href="'+R+'pages/product-details.html?id='+encodeURIComponent(p.id)+'"><div class="ph">'+(off?'<span class="bdg">-'+off+'%</span>':'')+'<img loading="lazy" src="'+src(p.image)+'" alt="'+esc(p.name)+'">'+(a?'<img class="alt" loading="lazy" src="'+src(a)+'" alt="">':'')+'</div><h3>'+esc(p.name)+'</h3><span class="ct">'+esc(c?c[1]:'')+'</span>'+(p.stock>0?'<span class="st">&#10003; In stock</span>':'')+'<p class="pr">'+(r.from?'From ':'')+(r.o>r.n?'<s>'+money(r.o)+'</s> ':'')+'<b>'+money(r.n)+'</b></p><span class="buy">Select options</span></a>'}
var P=D.products,inC=function(c){return P.filter(function(p){return p.category===c})};
var hg=$('.hang');if(hg)hg.innerHTML=CT.map(function(c){return inC(c[0])[0]}).filter(Boolean).map(function(p){return'<a href="pages/product-details.html?id='+encodeURIComponent(p.id)+'"><img src="'+src(p.image)+'" alt=""><span>'+esc(p.name)+'</span></a>'}).join('');
var t=$('[data-tiles]');if(t)t.innerHTML=CT.map(function(c){var p=inC(c[0])[0];return p?'<a class="tile" href="'+link(c[0])+'"><img loading="lazy" src="'+src(p.image)+'" alt=""><span>'+c[1]+'</span></a>':''}).join('');var hc=$('[data-home-categories]');if(hc)hc.innerHTML=CT.map(function(c,i){var products=inC(c[0]);if(!products.length)return'';return'<section class="sec '+(i%2?'alt':'')+'"><div class="wrap"><div class="sh"><h2>'+esc(c[1])+'</h2><a href="'+link(c[0])+'">View all</a></div><div class="grid" data-home-cat="'+c[0]+'">'+products.slice(0,4).map(card).join('')+'</div></div></section>'}).join('');
[].forEach.call(d.querySelectorAll('[data-cat]'),function(e){e.innerHTML=inC(e.dataset.cat).slice(0,4).map(card).join('')});
var W=$('[data-wm-home]');if(W){
var url=function(p){return'pages/product-details.html?id='+encodeURIComponent(p.id)},img=function(p){return'<img src="'+src(p.image)+'" alt="'+esc(p.name)+'">'};
var cats=CT.filter(function(c){return inC(c[0]).length}),first=function(c){return inC(c)[0]||P[0]};
var slide=function(c,t,x,k){return'<a class="wm-slide '+k+'" href="'+link(c)+'"><h2>'+t+'</h2><p>'+x+'</p><em>Shop Now</em>'+img(first(c))+'</a>'};
var tile=function(c,t,x,k){return'<a class="wm-tile '+k+'" href="'+link(c)+'"><div><h3>'+t+'</h3><p>'+x+'</p><em>View Details</em></div>'+img(first(c))+'</a>'};
var sec=function(t,list,more){return list.length?'<section class="wm-sec"><div class="wm-head"><h2>'+t+'</h2><a href="'+more+'">More Products &rsaquo;</a></div><div class="wm-row">'+list.map(card).join('')+'</div></section>':''};
var sale=P.filter(function(p){var r=price(p);return r.o>r.n});
var best=sale.concat(P.filter(function(p){return sale.indexOf(p)<0})).slice(0,10);
var feat=first('wall-clocks');
var featuredMain=first('islamic-calligraphy');
var featuredSmall=[first('modern-wall-art'),first('acrylic-mirrors'),first('custom-plates')].filter(function(p,i,a){return p&&p.id!==featuredMain.id&&a.findIndex(function(q){return q.id===p.id})===i});
var showcaseCard=function(p,big){
 var r=price(p),c=CT.filter(function(x){return x[0]===p.category})[0],off=r.o>r.n?Math.round((1-r.n/r.o)*100):0;
 return '<a class="wm-showcase-card '+(big?'is-featured':'is-compact')+'" href="'+url(p)+'"><div class="wm-showcase-image">'+(off?'<span class="wm-showcase-badge">-'+off+'%</span>':'')+img(p)+'</div><div class="wm-showcase-copy"><span class="wm-showcase-category">'+esc(c?c[1]:'HOTANI COLLECTION')+'</span><h3>'+esc(p.name)+'</h3><span class="wm-showcase-stock">'+(p.stock>0?'✓ In stock':'Made to order')+'</span><p class="wm-showcase-price">'+(r.from?'From ':'')+(r.o>r.n?'<s>'+money(r.o)+'</s> ':'')+'<b>'+money(r.n)+'</b></p><span class="wm-showcase-cta">View Product</span></div></a>';
};
var categoryShowcase=function(id,title){
 var items=inC(id).slice(0,4);
 if(!items.length)return'';
 var big=showcaseCard(items[0],true);
 var small=items.slice(1).map(function(p){return showcaseCard(p,false)}).join('');
 return '<section class="wm-sec wm-category-section"><div class="wm-category-layout">'+big+'<div class="wm-category-right"><div class="wm-category-subhead"><h2>'+esc(title)+'</h2><a href="'+link(id)+'">More Products &rsaquo;</a></div><div class="wm-category-small-grid">'+small+'</div></div></div></section>';
};
var popularCats=cats;
var bestOffers=P.map(function(p){var r=price(p);return{p:p,off:r.o>r.n?Math.round((1-r.n/r.o)*100):0}}).filter(function(x){return x.off>0}).sort(function(a,b){return b.off-a.off}).slice(0,5).map(function(x){return x.p});
var showcase='<section class="wm-sec wm-showcase-section"><div class="wm-category-layout wm-best-offers-layout">'+(bestOffers.length?showcaseCard(bestOffers[0],true):'')+'<div class="wm-category-right"><div class="wm-category-subhead"><h2>Best Offers</h2><a href="pages/outlet.html">More Products &rsaquo;</a></div><div class="wm-category-small-grid">'+bestOffers.slice(1,5).map(function(p){return showcaseCard(p,false)}).join('')+'</div></div></div></section>';
W.innerHTML='<div class="wm-hero"><div class="wm-slider">'+slide('islamic-calligraphy','Islamic Calligraphy Collection','Gold acrylic wall art for your home.','s1 on')+slide('acrylic-mirrors','Acrylic Mirror Wall Decor','Modern mirror sets for any room.','s2')+slide('custom-plates','Custom Name Plates','Your name, your design.','s3')+'<div class="wm-dots"></div></div>'
+'<div class="wm-side-tiles"><div class="wm-deal"></div>'+tile('school-signs','School Signs','For every classroom','blue')+tile('custom-led-frames','LED Frames','Custom made','yellow')+'</div></div>'
+'<section class="wm-sec wm-popular-categories"><div class="wm-head"><h2>Popular Categories</h2></div><div class="wm-cats">'+popularCats.map(function(c){var n=inC(c[0]).length;return'<a href="'+link(c[0])+'">'+img(first(c[0]))+'<b>'+c[1]+'</b><span>'+n+' product'+(n>1?'s':'')+'</span></a>'}).join('')+'</div></section>'
+showcase
+'<div class="wm-feature"><a class="wm-tall" href="'+url(feat)+'"><h3>'+esc(feat.name)+'</h3><em>Shop Now</em>'+img(feat)+'</a><div class="wm-row">'+inC('modern-wall-art').concat(inC('acrylic-mirrors')).slice(0,4).map(card).join('')+'</div></div>'
+cats.map(function(c){return categoryShowcase(c[0],c[1])}).join('')
+'<div class="wm-promos">'+tile('custom-plates','Name Plates','Made to order','blue')+tile('wall-sign-boards','Sign Boards','For shops and offices','pink')+tile('acrylic-mirrors','Mirrors','Decor sets','red')+'</div>'
+'<div class="wm-perks"><div><b>Custom Sizes</b><span>Send us your measurements</span></div><div><b>Your Wording</b><span>Names and text made for you</span></div><div><b>WhatsApp Support</b><span>+92 333 6461771</span></div><div><b>Across Pakistan</b><span>See our shipping policy</span></div></div>';
var end=Date.parse(o.endDate),deal=W.querySelector('.wm-deal');
var tick=function(){var t=Math.max(0,end-Date.now()),v=[t/864e5,t/36e5%24,t/6e4%60,t/1e3%60],l=['Days','Hr','Min','Sc'];deal.querySelector('.wm-time').innerHTML=v.map(function(x,i){return'<span><b>'+Math.floor(x)+'</b>'+l[i]+'</span>'}).join('')};
if(live){deal.innerHTML='<h3>'+esc(o.name)+'</h3><div class="wm-time"></div><a class="wm-btn" href="pages/shop.html">Buy Now</a>';tick();setInterval(tick,1000)}else deal.innerHTML='<h3>Custom Acrylic Design</h3><p>Your size, your wording</p><a class="wm-btn" href="pages/custom-order.html">Order Now</a>';
deal.insertAdjacentHTML('beforeend',img(first('wall-decor')));
var sl=W.querySelectorAll('.wm-slide'),dt=W.querySelector('.wm-dots'),n=0;
var go=function(i){sl[n].classList.remove('on');dt.children[n].classList.remove('on');n=i%sl.length;sl[n].classList.add('on');dt.children[n].classList.add('on')};
[].forEach.call(sl,function(_,i){var b=d.createElement('button');b.type='button';b.setAttribute('aria-label','Slide '+(i+1));b.onclick=function(){go(i)};dt.appendChild(b)});go(0);setInterval(function(){go(n+1)},5000);
}
var OU=$('[data-outlet]');if(OU){var h2='';CT.forEach(function(c){var x=inC(c[0]).filter(function(p){var r=price(p);return r.o>r.n});if(x.length)h2+='<section class="wm-sec"><div class="wm-head"><h2>'+c[1]+'</h2><a href="'+link(c[0])+'">More Products &rsaquo;</a></div><div class="wm-row">'+x.map(card).join('')+'</div></section>'});OU.innerHTML=h2||'<p>No discounted products right now. <a href="shop.html">See all products</a></p>'}
var PR=$('[data-promos]');if(PR){var k=['s1','s2','s3','pink','blue','yellow','red','s1'];PR.innerHTML=CT.filter(function(c){return inC(c[0]).length}).map(function(c,i){return'<a class="wm-promo '+k[i%8]+'" href="'+link(c[0])+'"><img loading="lazy" src="'+src(inC(c[0])[0].image)+'" alt=""><div><h3>'+c[1]+'</h3><em>Shop Now</em></div></a>'}).join('')}
var L=$('#listing');if(L){var q=new URLSearchParams(location.search),cat=q.get('category')||V;
L.innerHTML='<div class="hz-tools"><input type="search" placeholder="Search" aria-label="Search"><select aria-label="Category"><option value="">All categories</option>'+CT.map(function(c){return'<option value="'+c[0]+'">'+c[1]+'</option>'}).join('')+'</select><select aria-label="Sort"><option value="">Featured</option><option value="1">Price: low to high</option><option value="-1">Price: high to low</option></select></div><div class="grid"></div>';
var i=L.querySelector('input'),s=L.querySelectorAll('select'),g=L.querySelector('.grid');i.value=q.get('q')||q.get('search')||'';s[0].value=cat;
var draw=function(){var c=s[0].value,k=i.value.toLowerCase(),x=P.filter(function(p){return(!c||p.category===c)&&(p.name+' '+p.category).toLowerCase().indexOf(k)>-1});if(s[1].value)x.sort(function(a,b){return(price(a).n-price(b).n)*s[1].value});g.innerHTML=x.length?x.map(card).join(''):'<p>No products found. Try another search or category.</p>'};
L.insertAdjacentHTML('afterbegin','<aside class="wm-filter"><h3>Categories</h3><a href="'+R+'pages/shop.html">All products<span>'+P.length+'</span></a>'+CT.filter(function(c){return inC(c[0]).length}).map(function(c){return'<a class="'+(c[0]===cat?'on':'')+'" href="'+link(c[0])+'">'+c[1]+'<span>'+inC(c[0]).length+'</span></a>'}).join('')+'</aside>');L.oninput=draw;draw()}
})();