(function(){
var d=document,D=window.HOTANI_PRODUCTS_DATA;
var row=d.querySelector('[data-home-categories]'),hd=d.querySelector('.hd-in'),side=d.querySelectorAll('.mk-side a');
if(hd){var f=d.createElement('form');f.className='mk-search';f.action='pages/shop.html';
f.innerHTML='<select name="category" aria-label="Category"><option value="">All categories</option></select><input type="search" name="q" placeholder="Search products" aria-label="Search products"><button>Search</button>';
[].forEach.call(side,function(a){var o=d.createElement('option');o.value=a.href.split('category=')[1];o.textContent=a.textContent;f.firstChild.appendChild(o)});
hd.insertBefore(f,hd.querySelector('.cartlink'))}
if(!row||!D)return;
/* Tabs reuse the product cards already drawn by hz.js */
var secs=[].slice.call(row.querySelectorAll('section')).filter(function(s){return s.querySelector('.grid > *')});
if(!secs.length)return;
var box=d.createElement('div');box.className='wrap mk-tabs';box.setAttribute('role','tablist');
function show(n){secs.forEach(function(s,i){s.hidden=i!==n});[].forEach.call(box.children,function(b,i){b.setAttribute('aria-selected',i===n)})}
secs.forEach(function(s,i){var b=d.createElement('button');b.type='button';b.setAttribute('role','tab');b.textContent=s.querySelector('h2').textContent;b.onclick=function(){show(i)};box.appendChild(b)});
row.insertBefore(box,row.firstChild);show(0);
var p=d.createElement('div');p.className='wrap mk-pair';
p.innerHTML=[['banner-2','islamic-calligraphy','Shop calligraphy'],['banner-3','modern-wall-art','Shop wall art']].map(function(x){return'<a class="mk-promo" href="pages/shop.html?category='+x[1]+'"><img src="images/banners/'+x[0]+'.jpg" alt=""><span>'+x[2]+'</span></a>'}).join('');
row.after(p);
})();
