/* HOTANI — animations & store extras */
(function(){
var root=location.pathname.indexOf('/pages/')>-1?'../':'';
var hdr=document.querySelector('.site-header');
function wa(){if(document.querySelector('.wa-float'))return;var a=document.createElement('a');a.className='wa-float';a.href='https://wa.me/923336461771?text='+encodeURIComponent('Assalam-o-Alaikum, I want to ask about a product.');a.target='_blank';a.rel='noopener';a.innerHTML='💬 <span>Chat on WhatsApp</span>';document.body.appendChild(a);
var t=document.createElement('button');t.className='to-top';t.setAttribute('aria-label','Back to top');t.textContent='↑';t.onclick=function(){scrollTo({top:0,behavior:'smooth'})};document.body.appendChild(t);}
wa();
addEventListener('scroll',function(){var y=scrollY;if(hdr)hdr.classList.toggle('scrolled',y>40);var t=document.querySelector('.to-top');if(t)t.classList.toggle('show',y>600)},{passive:true});
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12}):null;
var sel='.category-card,.product-card,.benefit-grid article,.steps li,.work-sector,.work-product-section,.custom-banner,.section-heading';
function scan(){document.querySelectorAll(sel).forEach(function(el,i){if(el.dataset.rv)return;el.dataset.rv=1;if(!io){return}el.classList.add('rv');el.style.transitionDelay=Math.min(i%6,5)*60+'ms';io.observe(el)})}
scan();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
})();
