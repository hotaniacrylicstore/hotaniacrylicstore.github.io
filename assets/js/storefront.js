(()=>{"use strict";
const WA="923336461771";
const productFiles=[
"products/islamic-calligraphy/99 Names of Allah – Asma Ul Husna Gold Acrylic Islamic Wall Art/product.js",
"products/islamic-calligraphy/gold-acrylic-bismillah/product.js","products/islamic-calligraphy/round-ayatul-kursi/product.js","products/islamic-calligraphy/mashaallah-gold-acrylic/product.js","products/islamic-calligraphy/mashaallah-la-quwwata/product.js?v=20261212-gallery-fix-1","products/islamic-calligraphy/horizontal-kalma-tayyiba/product.js","products/islamic-calligraphy/hasbunallahu-wa-nimal-wakeel/product.js","products/islamic-calligraphy/islamic-kitchen-bismillah-alhamdulillah/product.js","products/islamic-calligraphy/islamic-3-frame-vertical-wall-art/product.js","products/islamic-calligraphy/fabi-ayyi-ala-i-rabbikuma-tukazziban/product.js","products/islamic-calligraphy/round-kalma-tayyiba/product.js","products/islamic-calligraphy/mashaallah-islamic-wall-art/product.js",
"products/wall-clocks/luxury-gold-black-roman-numeral/product.js","products/modern-wall-art/kashmiri-leaf-wall-decor/product.js","products/modern-wall-art/gold-acrylic-flower-wall-decor/product.js",
"products/acrylic-mirrors/acrylic-mirrors-wall-decor/product.js","products/acrylic-mirrors/silver-gold-leaf-mirror-wall-decor/product.js","products/acrylic-mirrors/zz-mirrors-wall-decor/product.js","products/acrylic-mirrors/acrylic-big-circle-decor-mirrors-set/product.js","products/acrylic-mirrors/self-adhesive-unbreakable-imported-oval-shape-acrylic-mirror/product.js",
"products/custom-plates/name-plates/black-white-acrylic-house-name-plate/product.js","products/custom-plates/name-plates/Premium Black & White Acrylic 3D House Number Plate/product.js","products/custom-plates/name-plates/3D Custom Acrylic House Name Plate – Black & Yellow Premium Design/product.js",
"products/custom-led-frames/custom-led-wall-frame/product.js","products/wall-sign-boards/personalized-name-acrylic-wall-sign/product.js","products/Wall Sign Board/Acrylic Letter Stainless Steel Sign Board/product.js",
"products/school-signs/simple-class-sign-10x4/product.js","products/school-signs/class-sign-with-logo-10x4/product.js","products/school-signs/class-sign-with-section-10x4/product.js","products/school-signs/large-simple-class-sign-12x4-5/product.js","products/school-signs/large-class-sign-with-logo-12x4-5/product.js","products/school-signs/logo-section-sign-12x4-5/product.js","products/school-signs/changeable-class-name-sign-12x4-5/product.js","products/school-signs/double-sided-class-sign-13x4-5/product.js","products/school-signs/changeable-double-sided-sign-13x4-5/product.js"];
const $=s=>document.querySelector(s);const money=n=>"Rs. "+Number(n||0).toLocaleString("en-PK");const pageParams=new URLSearchParams(location.search);let products=[],active=pageParams.get("category")||"all",activeWork=pageParams.get("work")||"",activeAcrylicCategory=activeWork==="acrylic"?active:"all",activeWoodenCategory=activeWork==="wooden"?active:"all",cart=(()=>{try{const legacy=JSON.parse(localStorage.getItem("hotani_cart")||"[]");if(Array.isArray(legacy)&&legacy.length)return legacy;const old=JSON.parse(localStorage.getItem("hotani-cart-v2")||"[]");return Array.isArray(old)?old.map(x=>({id:x.id,productId:x.id,quantity:x.qty||1})):[]}catch(e){return[]}})();
const categoryNames={"islamic-calligraphy":"Islamic Calligraphy","modern-wall-art":"Modern Wall Art","acrylic-mirrors":"Acrylic Mirrors","wall-clocks":"Wall Clocks","custom-plates":"Custom Name & Number Plates","custom-led-frames":"Custom LED Frames","wall-sign-boards":"Wall Sign Boards","school-signs":"School Signs","accessories":"Acrylic Accessories","wall-decor":"Wall Decor"};
const categoryIcons={"islamic-calligraphy":"☪","modern-wall-art":"✧","acrylic-mirrors":"◇","wall-clocks":"◷","custom-plates":"⌂","custom-led-frames":"▣","wall-sign-boards":"▤","school-signs":"✎","accessories":"✦","wall-decor":"❖"};
function load(src){return new Promise(resolve=>{const s=document.createElement("script");s.src=src;s.onload=resolve;s.onerror=resolve;document.head.appendChild(s)})}
function imageOf(p){const prefix=location.pathname.includes("/pages/")?"../":"";const src=p.image||p.images?.[0]||"images/logo/Logo.jpg";return /^(https?:|data:)/.test(src)?src:prefix+src}
function priceOf(p){if(p.asmaUlHusnaCustomizer?.pricing){const base=p.asmaUlHusnaCustomizer.pricing["12x24"]?.["1"];if(base?.salePrice)return Number(base.salePrice)}return Number(p.offerPrice)>0?Number(p.offerPrice):Number(p.price)||0}
function categoryOf(p){return categoryNames[p.category]||p.category||"Other"}
function renderCategories(){
const cats=Object.keys(categoryNames);
const px=location.pathname.includes("/pages/")?"../":"";const card=(id,work)=>'<button class="category-card" data-pick="'+id+'" data-work="'+work+'"><img loading="lazy" src="'+px+'images/categories/'+id+'.jpg" alt="" onerror="this.remove()"><span class="category-icon">'+(categoryIcons[id]||"✦")+'</span><strong>'+categoryOf({category:id})+'</strong><small>Browse category →</small></button>';
const acrylic=cats.map(id=>card(id,"acrylic")).join("");
const wooden=cats.filter(id=>id!=="acrylic-mirrors").map(id=>card(id,"wooden")).join("");
$("#category-grid").innerHTML='<section class="work-sector"><div class="work-sector-heading"><span class="eyebrow">PREMIUM ACRYLIC COLLECTION</span><h2>Acrylic Work</h2><p>Choose a category to explore acrylic products.</p></div><div class="work-category-grid">'+acrylic+'</div></section><section class="work-sector"><div class="work-sector-heading"><span class="eyebrow">TIMELESS WOODEN COLLECTION</span><h2>Wooden Work</h2><p>Choose a category to explore wooden products.</p></div><div class="work-category-grid">'+wooden+'</div></section>';
$("#filter-row").innerHTML='<button class="filter-chip '+(active==="all"?"active":"")+'" data-category="all">All products</button>'+cats.map(id=>'<button class="filter-chip '+(active===id?"active":"")+'" data-category="'+id+'">'+categoryOf({category:id})+'</button>').join("");
}
function visibleProducts(){let q=$("#product-search").value.trim().toLowerCase();let list=products.filter(p=>(active==="all"||p.category===active)&&(!activeWork||p.workType===activeWork)&&(!q||[p.name,p.description,categoryOf(p)].join(" ").toLowerCase().includes(q)));let sort=$("#sort-products").value;if(sort==="low")list.sort((a,b)=>priceOf(a)-priceOf(b));if(sort==="high")list.sort((a,b)=>priceOf(b)-priceOf(a));if(sort==="az")list.sort((a,b)=>a.name.localeCompare(b.name));return list}
function productCard(p){const isAsma=!!p.asmaUlHusnaCustomizer;let offer=isAsma||Number(p.offerPrice)>0;const homePage=document.body.dataset.page==="home";const imageClick=homePage?"":' data-detail="'+p.id+'" role="link" tabindex="0" aria-label="View '+(p.name||"product").replace(/"/g,"&quot;")+'"';const titleClick=homePage?"":' data-detail="'+p.id+'" class="product-title-link"';return '<article class="product-card"><div class="product-image"'+imageClick+'><img loading="lazy" src="'+imageOf(p)+'" alt="'+(p.name||"Acrylic decor product").replace(/"/g,"&quot;")+'" onerror="this.onerror=null;this.src=&quot;/images/logo/Logo.jpg&quot;">'+(offer?'<span class="product-tag">'+(isAsma?"FROM PRICE":"SPECIAL PRICE")+'</span>':"")+'</div><div class="product-info"><span class="product-category">'+categoryOf(p)+'</span><h3'+titleClick+'>'+(p.name||"HOTANI Product")+'</h3><div class="price-line"><span class="price-now">'+(isAsma?"From ":"")+money(priceOf(p))+'</span>'+(offer?'<span class="price-old">'+money(isAsma?4000:p.price)+'</span>':"")+'</div><div class="card-actions"><button class="details-btn"'+(homePage?' data-browse-category="'+(p.category||"")+'" data-browse-work="'+(p.workType||"acrylic")+'"':' data-detail="'+p.id+'"')+'>Choose Options</button></div></div></article>'}
function renderProducts(){
  const grid=$("#product-grid");
  if(!grid)return;
  const page=document.body.dataset.page;
  if(page==="products"||page==="home"){
    const q=$("#product-search").value.trim().toLowerCase();
    const sort=$("#sort-products").value;
    const base=products.filter(p=>!q||[p.name,p.description,categoryOf(p)].join(" ").toLowerCase().includes(q));
    const order=list=>{
      if(sort==="low")list.sort((a,b)=>priceOf(a)-priceOf(b));
      if(sort==="high")list.sort((a,b)=>priceOf(b)-priceOf(a));
      if(sort==="az")list.sort((a,b)=>(a.name||"").localeCompare(b.name||""));
      return list;
    };
    const buildSection=(type,title,subtitle)=>{
      const selected=type==="acrylic"?activeAcrylicCategory:activeWoodenCategory;
      const allowed=type==="wooden"?Object.keys(categoryNames).filter(id=>id!=="acrylic-mirrors"):Object.keys(categoryNames);
      const workList=base.filter(p=>type==="wooden"?p.workType==="wooden":p.workType!=="wooden");
      const list=order(workList.filter(p=>selected==="all"||p.category===selected));
      const chips='<div class="work-filter-row"><button class="filter-chip '+(selected==="all"?"active":"")+'" data-work-filter="'+type+'" data-category="all">All products</button>'+allowed.map(id=>'<button class="filter-chip '+(selected===id?"active":"")+'" data-work-filter="'+type+'" data-category="'+id+'">'+categoryOf({category:id})+'</button>').join("")+'</div>';
      const groups=[...new Set(list.map(p=>p.category))];
      const cards=groups.map(id=>'<section class="product-group"><h3>'+categoryOf({category:id})+'</h3><div class="product-group-grid">'+list.filter(p=>p.category===id).map(productCard).join("")+'</div></section>').join("");
      return '<section class="work-product-section '+type+'-product-section"><div class="work-products-heading"><span class="eyebrow">'+(type==="acrylic"?"PREMIUM ACRYLIC COLLECTION":"TIMELESS WOODEN COLLECTION")+'</span><h2>'+title+'</h2><p>'+subtitle+'</p></div>'+chips+(list.length?cards:'<div class="empty-state">No '+type+' products have been assigned yet.</div>')+'</section>';
    };
    const acrylic=base.filter(p=>p.workType!=="wooden"&&(activeAcrylicCategory==="all"||p.category===activeAcrylicCategory)).length;
    const wooden=base.filter(p=>p.workType==="wooden"&&(activeWoodenCategory==="all"||p.category===activeWoodenCategory)).length;
    $("#result-count").textContent=(acrylic+wooden)+" assigned products";
    $("#filter-row").style.display="none";
    if(activeWork){
      const title=activeWork==="wooden"?"Wooden Work":"Acrylic Work";
      grid.innerHTML=buildSection(activeWork,title,"Explore "+(categoryNames[active]||"all")+" products.");
    }else{
      grid.innerHTML=buildSection("acrylic","Acrylic Work","Explore products crafted from acrylic.")+buildSection("wooden","Wooden Work","Explore products crafted from wood.");
    }
    grid.style.display="grid";
    grid.style.gridTemplateColumns="minmax(0,1fr)";
    grid.style.gap="34px";
    return;
  }
  const list=visibleProducts();
  $("#result-count").textContent=list.length+" products";
  grid.innerHTML=list.length?list.map(productCard).join(""):'<div class="empty-state">No products match your search. Try another keyword or category.</div>';
}
function escapeHTML(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
function saveCart(){localStorage.setItem("hotani_cart",JSON.stringify(cart));renderCart()}
function addCart(id){const p=products.find(x=>x.id===id);if(!p)return;let item=cart.find(x=>(x.productId||x.id)===id&&!x.customSize&&!x.customOptions&&!x.personalisation);if(item)item.quantity=Math.max(1,Number(item.quantity)||1)+1;else cart.push({id:id,productId:id,name:p.name,price:priceOf(p),image:p.image||p.images?.[0]||"",quantity:1,productUrl:location.origin+"/pages/product-details.html?id="+encodeURIComponent(id)});saveCart();openCart()}
function renderCart(){const count=cart.reduce((sum,x)=>sum+Math.max(1,Number(x.quantity||x.qty)||1),0);$("#cart-count").textContent=count;let total=0;$("#cart-items").innerHTML=cart.length?cart.map((x,index)=>{const pid=x.productId||x.id;const p=products.find(z=>z.id===pid);const name=x.name||p?.name||"HOTANI Product";const price=x.price!=null&&Number.isFinite(Number(x.price))?Number(x.price):priceOf(p);const quantity=Math.max(1,Number(x.quantity||x.qty)||1);total+=price*quantity;const image=imageOf({image:x.image||p?.image||p?.images?.[0]});const optionText=[x.customSize,x.customOptions?(typeof x.customOptions==="string"?x.customOptions:JSON.stringify(x.customOptions)): "",x.personalisation?[x.personalisation.name,x.personalisation.message].filter(Boolean).join(" · "):""].filter(Boolean).join(" | ");return '<div class="cart-item"><img src="'+image+'" alt="'+escapeHTML(name)+'"><div><h4>'+escapeHTML(name)+'</h4><p>'+money(price)+'</p>'+(optionText?'<small>'+escapeHTML(optionText)+'</small>':"")+'<div class="qty-controls"><button data-qty-index="'+index+'" data-delta="-1" aria-label="Decrease quantity">−</button><span>'+quantity+'</span><button data-qty-index="'+index+'" data-delta="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove-index="'+index+'">Remove</button></div>'}).join(""):'<p class="empty-cart">Your cart is waiting for something beautiful.</p>';$("#cart-total").textContent=money(total)}
function openCart(){$("#overlay").classList.add("open");$("#cart-drawer").classList.add("open")}
function closeCart(){$("#overlay").classList.remove("open");$("#cart-drawer").classList.remove("open")}
function checkout(){if(!cart.length){openCart();return}let lines=["Assalam-o-Alaikum HOTANI ACRYLIC STORE, I would like to place an order:"];let total=0;cart.forEach(x=>{const quantity=Math.max(1,Number(x.quantity||x.qty)||1);const price=x.price!=null&&Number.isFinite(Number(x.price))?Number(x.price):0;total+=price*quantity;lines.push("- "+(x.name||"HOTANI Product")+" x "+quantity+" = "+money(price*quantity));if(x.customSize)lines.push("  Selected size/options: "+x.customSize);if(x.customOptions)lines.push("  Custom options: "+(typeof x.customOptions==="string"?x.customOptions:JSON.stringify(x.customOptions)));if(x.personalisation){if(x.personalisation.name)lines.push("  Name: "+x.personalisation.name);if(x.personalisation.message)lines.push("  Message: "+x.personalisation.message)}if(x.productUrl)lines.push("  Product: "+x.productUrl)});lines.push("Estimated subtotal: "+money(total),"Please confirm availability, delivery charges and payment details.");window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(lines.join("\n")),"_blank","noopener")}
function showDetails(id){const p=products.find(x=>x.id===id);if(!p)return;const prefix=location.pathname.includes("/pages/")?"":"pages/";location.href=prefix+"product-details.html?id="+encodeURIComponent(p.id)}
function checkout(){if(!cart.length){openCart();return}let lines=["Assalam-o-Alaikum HOTANI ACRYLIC STORE, I would like to place an order:"];let total=0;cart.forEach(x=>{let p=products.find(z=>z.id===x.id);if(p){total+=priceOf(p)*x.qty;lines.push("- "+p.name+" x "+x.qty+" = "+money(priceOf(p)*x.qty))}});lines.push("Estimated subtotal: "+money(total),"Please confirm availability, delivery charges and payment details.");window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(lines.join("\n")),"_blank","noopener");if(window.fbq)fbq("track","InitiateCheckout",{value:total,currency:"PKR",num_items:cart.reduce((s,x)=>s+x.qty,0)})}
document.addEventListener("click",e=>{let browse=e.target.closest("[data-browse-category]");if(browse){const category=browse.dataset.browseCategory;const work=browse.dataset.browseWork||"acrylic";location.href="pages/products.html?category="+encodeURIComponent(category)+"&work="+encodeURIComponent(work)+"#shop";return}let a=e.target.closest("[data-category]");if(a){if(a.dataset.workFilter){if(a.dataset.workFilter==="acrylic")activeAcrylicCategory=a.dataset.category;else if(a.dataset.workFilter==="wooden")activeWoodenCategory=a.dataset.category;active="all";activeWork="";}else{active=a.dataset.category;activeWork="";}if(document.body.dataset.page!=="products")renderCategories();renderProducts()}let pick=e.target.closest("[data-pick]");if(pick){active=pick.dataset.pick;activeWork=pick.dataset.work||"";if(document.body.dataset.page==="categories"){location.href="products.html?category="+encodeURIComponent(active)+"&work="+encodeURIComponent(activeWork);return}renderCategories();renderProducts();$("#shop").scrollIntoView({behavior:"smooth"})}let add=e.target.closest("[data-add]");if(add)addCart(add.dataset.add);let detail=e.target.closest("[data-detail]");if(detail)showDetails(detail.dataset.detail);let qty=e.target.closest("[data-qty-index]");if(qty){const index=Number(qty.dataset.qtyIndex);const item=cart[index];if(item){item.quantity=Math.max(0,Number(item.quantity||item.qty)||1)+Number(qty.dataset.delta);if(item.quantity<1)cart.splice(index,1);saveCart()}}let remove=e.target.closest("[data-remove-index]");if(remove){cart.splice(Number(remove.dataset.removeIndex),1);saveCart()}});
$("#search-toggle").addEventListener("click",()=>{$("#product-search").focus();$("#shop").scrollIntoView({behavior:"smooth"})});$("#product-search").addEventListener("input",renderProducts);$("#sort-products").addEventListener("change",renderProducts);$("#cart-open").addEventListener("click",openCart);$("#cart-close").addEventListener("click",closeCart);$("#overlay").addEventListener("click",closeCart);$("#dialog-close").addEventListener("click",()=>$("#product-dialog").close());$("#whatsapp-checkout").addEventListener("click",checkout);$("#menu-toggle").addEventListener("click",()=>$("#mobile-nav").classList.toggle("open"));$("#mobile-nav").addEventListener("click",e=>{if(e.target.closest("a"))$("#mobile-nav").classList.remove("open")});$("#year").textContent=new Date().getFullYear();
(async()=>{const prefix=location.pathname.includes("/pages/")?"../":"";await load(prefix+"data/products.js?v=20261212-asma-size-details-1");await Promise.all(productFiles.map(p=>load(prefix+p)));products=window.HOTANI_PRODUCTS_DATA?.products||[];const unique=new Map();products.forEach(p=>{if(p&&p.id)unique.set(p.id,p)});products=[...unique.values()];const woodenProductIds=new Set(["horizontal-kalma-tayyiba","premium-black-white-acrylic-3d-house-number-plate","black-white-acrylic-house-name-plate","3d-custom-acrylic-house-name-plate-black-yellow-premium-design","custom-led-wall-frame"]);products.forEach(p=>{p.workType=woodenProductIds.has(p.id)?"wooden":"acrylic"});cart=cart.map(x=>{const pid=x.productId||x.id;const p=products.find(z=>z.id===pid);return{...x,productId:pid,name:x.name||p?.name||"HOTANI Product",price:x.price!=null&&Number.isFinite(Number(x.price))?Number(x.price):priceOf(p),image:x.image||p?.image||p?.images?.[0]||"",quantity:Math.max(1,Number(x.quantity||x.qty)||1)}});saveCart();renderCategories();renderProducts();renderCart()})();
})();

/* Mobile touch-sweep support for the site-wide liquid button animation. */
(function(){
  if(!window.matchMedia || !window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
  let active=null;
  let clearTimer=null;
  function updateTouchTarget(x,y){
    const el=document.elementFromPoint(x,y);
    const target=el&&el.closest("button, a.button, .filter-chip");
    if(target===active) return;
    if(active) active.classList.remove("hotani-touch-hover");
    active=target;
    if(active) active.classList.add("hotani-touch-hover");
  }
  function clearTouchTarget(){
    if(clearTimer) window.clearTimeout(clearTimer);
    clearTimer=window.setTimeout(()=>{
      if(active) active.classList.remove("hotani-touch-hover");
      active=null;
    },180);
  }
  document.addEventListener("touchstart",e=>{
    if(e.touches&&e.touches[0]) updateTouchTarget(e.touches[0].clientX,e.touches[0].clientY);
  },{passive:true});
  document.addEventListener("touchmove",e=>{
    if(e.touches&&e.touches[0]) updateTouchTarget(e.touches[0].clientX,e.touches[0].clientY);
  },{passive:true});
  document.addEventListener("touchend",clearTouchTarget,{passive:true});
  document.addEventListener("touchcancel",clearTouchTarget,{passive:true});
})();
