(function(){
var d=document,R=/\/pages\//.test(location.pathname)?'../':'',V=d.body.dataset.view||'';
var D=window.HOTANI_PRODUCTS_DATA||{products:[]},PH='https://wa.me/923336461771';
var CT=[['islamic-calligraphy','Islamic Calligraphy'],['modern-wall-art','Modern Wall Art'],['acrylic-mirrors','Acrylic Mirrors'],['wall-clocks','Wall Clocks'],['custom-plates','Custom Name & Number Plates'],['custom-led-frames','Custom LED Frames'],['accessories','Acrylic Accessories'],['wall-decor','Wall Decor'],['wall-sign-boards','Wall Sign Boards'],['school-signs','School Signs']];
var $=function(s){return d.querySelector(s)},esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})};
var money=function(n){return'Rs. '+Number(n).toLocaleString('en-PK')},src=function(p){return R+encodeURI(p)};
function count(){var n=0;try{JSON.parse(localStorage.getItem('hotani_cart')||'[]').forEach(function(i){n+=Number(i.quantity||i.qty||1)})}catch(e){}return n}
var link=function(c){return R+'pages/shop.html?category='+c};
var h=$('#site-header');
if(h){
var cart=$('#cart-drawer')?'<button class="cartlink" id="open-cart" type="button">Cart <b class="cnt" id="cart-count">'+count()+'</b></button>':'<a class="cartlink" href="'+R+'pages/cart.html">Cart <b class="cnt" id="cart-count">'+count()+'</b></a>';
var msg='<span>Welcome to HOTANI ACRYLIC STORE</span><span>Order on WhatsApp +92 333 6461771</span><span>Custom sizes and names available</span>';
h.className='';h.innerHTML='<div class="ann"><div class="trk">'+msg+msg+msg+msg+'</div></div><header class="hd"><div class="wrap hd-in"><button class="burger" aria-label="Open menu">&#9776;</button><a class="logo" href="'+R+'index.html">HOTANI<span>ACRYLIC STORE</span></a>'+cart+'</div><nav class="nav" id="main-navigation"><button class="x" type="button" aria-label="Close menu">&times;</button><div class="wrap"><a href="'+R+'pages/shop.html">Shop All</a>'+CT.map(function(c){return'<a href="'+link(c[0])+'">'+c[1]+'</a>'}).join('')+'<a href="'+R+'pages/custom-order.html">Custom Order</a><form class="sf" action="'+R+'pages/shop.html"><input name="q" type="search" placeholder="Search products" aria-label="Search products"></form></div></nav></header><div class="ov"></div>';
var nv=h.querySelector('.nav'),tg=function(){d.body.classList.toggle('lock',nv.classList.toggle('open'))};
[h.querySelector('.burger'),h.querySelector('.x'),h.querySelector('.ov')].forEach(function(e){e.onclick=tg});
}
var f=$('#site-footer');
if(f){f.className='';f.innerHTML='<footer class="ft"><div class="wrap"><div class="cols"><div><h3>HOTANI ACRYLIC STORE</h3><p>Acrylic wall art, mirrors, name plates and signs.</p></div><div><h3>Shop</h3>'+CT.map(function(c){return'<a href="'+link(c[0])+'">'+c[1]+'</a>'}).join('')+'</div><div><h3>Customer care</h3>'+[['contact','Contact'],['about','About us'],['shipping-policy','Shipping policy'],['refund-policy','Refund policy'],['privacy-policy','Privacy policy'],['terms','Terms']].map(function(x){return'<a href="'+R+'pages/'+x[0]+'.html">'+x[1]+'</a>'}).join('')+'</div><div><h3>Contact</h3><a href="'+PH+'">WhatsApp +92 333 6461771</a><a href="mailto:hotaniacrylic@gmail.com">hotaniacrylic@gmail.com</a><a href="https://www.instagram.com/hotani.acrylic.store/">Instagram</a><a href="https://www.facebook.com/profile.php?id=61597167480489">Facebook</a><a href="https://www.tiktok.com/@hotaniacrylicstore">TikTok</a></div></div><p class="cp">&copy; '+new Date().getFullYear()+' HOTANI ACRYLIC STORE</p></div></footer>'}
/* prices match the product page: discount only while the offer runs, or per-size offers */
var o=D.offer||{},live=Date.now()>=Date.parse(o.startDate)&&Date.now()<=Date.parse(o.endDate);
function price(p){var z=p.sizes&&p.sizes[0];if(p.asmaUlHusnaCustomizer)return{n:3000,from:1};
if(z&&z.offerPrice&&(live||!p.isCustomLEDFrame))return{n:z.offerPrice,o:z.price,from:1};
if(/black-white-acrylic-house|premium-black/.test(p.id)&&p.offerPrice)return{n:p.offerPrice,o:p.price};
if(live&&p.offerPrice)return{n:p.offerPrice,o:p.price};return{n:z&&z.price||p.price}}
function card(p){var r=price(p),a=(p.images||[]).filter(function(i){return i!==p.image})[0];return'<a class="card" href="'+R+'pages/product-details.html?id='+encodeURIComponent(p.id)+'"><div class="ph"><img loading="lazy" src="'+src(p.image)+'" alt="'+esc(p.name)+'">'+(a?'<img class="alt" loading="lazy" src="'+src(a)+'" alt="">':'')+'<span class="vw">View details</span></div><h3>'+esc(p.name)+'</h3><p class="pr">'+(r.from?'From ':'')+money(r.n)+(r.o>r.n?'<s>'+money(r.o)+'</s>':'')+'</p></a>'}
var P=D.products,inC=function(c){return P.filter(function(p){return p.category===c})};
var hg=$('.hang');if(hg)hg.innerHTML=CT.map(function(c){return inC(c[0])[0]}).filter(Boolean).map(function(p){return'<a href="pages/product-details.html?id='+encodeURIComponent(p.id)+'"><img src="'+src(p.image)+'" alt=""><span>'+esc(p.name)+'</span></a>'}).join('');
var t=$('[data-tiles]');if(t)t.innerHTML=CT.map(function(c){var p=inC(c[0])[0];return p?'<a class="tile" href="'+link(c[0])+'"><img loading="lazy" src="'+src(p.image)+'" alt=""><span>'+c[1]+'</span></a>':''}).join('');var hc=$('[data-home-categories]');if(hc)hc.innerHTML=CT.map(function(c,i){var products=inC(c[0]);if(!products.length)return'';return'<section class="sec '+(i%2?'alt':'')+'"><div class="wrap"><div class="sh"><h2>'+esc(c[1])+'</h2><a href="'+link(c[0])+'">View all</a></div><div class="grid" data-home-cat="'+c[0]+'">'+products.slice(0,4).map(card).join('')+'</div></div></section>'}).join('');
[].forEach.call(d.querySelectorAll('[data-cat]'),function(e){e.innerHTML=inC(e.dataset.cat).slice(0,4).map(card).join('')});
var L=$('#listing');if(L){var q=new URLSearchParams(location.search),cat=q.get('category')||V;
L.innerHTML='<div class="hz-tools"><input type="search" placeholder="Search" aria-label="Search"><select aria-label="Category"><option value="">All categories</option>'+CT.map(function(c){return'<option value="'+c[0]+'">'+c[1]+'</option>'}).join('')+'</select><select aria-label="Sort"><option value="">Featured</option><option value="1">Price: low to high</option><option value="-1">Price: high to low</option></select></div><div class="grid"></div>';
var i=L.querySelector('input'),s=L.querySelectorAll('select'),g=L.querySelector('.grid');i.value=q.get('q')||q.get('search')||'';s[0].value=cat;
var draw=function(){var c=s[0].value,k=i.value.toLowerCase(),x=P.filter(function(p){return(!c||p.category===c)&&(p.name+' '+p.category).toLowerCase().indexOf(k)>-1});if(s[1].value)x.sort(function(a,b){return(price(a).n-price(b).n)*s[1].value});g.innerHTML=x.length?x.map(card).join(''):'<p>No products found. Try another search or category.</p>'};
L.oninput=draw;draw()}
})();