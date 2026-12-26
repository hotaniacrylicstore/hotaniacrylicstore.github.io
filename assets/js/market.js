/* Home page marketplace category tabs and promotional panels. */
(function(){
'use strict';
var row=document.querySelector('[data-home-categories]');if(!row)return;
var sections=[].slice.call(row.querySelectorAll(':scope > section')).filter(function(s){return s.querySelector('.grid > .card');});
if(!sections.length)return;
var tabs=document.createElement('div');tabs.className='wrap mk-tabs';tabs.setAttribute('role','tablist');
function show(n){sections.forEach(function(s,i){s.hidden=i!==n;});tabs.querySelectorAll('button').forEach(function(b,i){b.setAttribute('aria-selected',i===n?'true':'false');});}
sections.forEach(function(s,i){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.textContent=s.querySelector('h2')?.textContent||'Collection';b.onclick=function(){show(i);};tabs.appendChild(b);});
row.insertBefore(tabs,row.firstChild);show(0);
if(!row.nextElementSibling||!row.nextElementSibling.classList.contains('mk-pair')){
var p=document.createElement('div');p.className='wrap mk-pair';
p.innerHTML='<a href="pages/shop.html?category=islamic-calligraphy"><img src="images/banners/banner-2.jpg" alt="Islamic calligraphy collection"><span>Shop calligraphy</span></a><a href="pages/shop.html?category=modern-wall-art"><img src="images/banners/banner-3.jpg" alt="Modern wall art collection"><span>Shop wall art</span></a>';
row.after(p);
}
})();