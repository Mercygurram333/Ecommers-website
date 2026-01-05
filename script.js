// Clean, working product list, filters, pagination and modal
const products = [
  {id:1,name:"Classic White T-Shirt",price:19.99,category:"Clothing",image:"https://source.unsplash.com/800x600/?tshirt,clothing",description:"Comfortable cotton tee, great for everyday wear."},
  {id:2,name:"Running Sneakers",price:89.99,category:"Footwear",image:"https://source.unsplash.com/800x600/?sneakers,running-shoes",description:"Lightweight running shoes with breathable mesh."},
  {id:3,name:"Leather Wallet",price:39.5,category:"Accessories",image:"https://source.unsplash.com/800x600/?leather-wallet,wallet",description:"Slim wallet with multiple card slots."},
  {id:4,name:"Denim Jacket",price:79.0,category:"Clothing",image:"https://source.unsplash.com/800x600/?denim-jacket,denim",description:"Classic denim jacket with a modern fit."},
  {id:5,name:"Sports Watch",price:129.99,category:"Accessories",image:"https://source.unsplash.com/800x600/?smartwatch,sports-watch",description:"Tracks your runs, heart rate and sleep."},
  {id:6,name:"Casual Loafers",price:59.0,category:"Footwear",image:"https://source.unsplash.com/800x600/?loafers,casual-shoes",description:"Comfortable loafers for office or outings."},
  {id:7,name:"Bluetooth Earbuds",price:49.99,category:"Electronics",image:"https://source.unsplash.com/800x600/?earbuds,wireless-headphones",description:"Noise-isolating wireless earbuds with great battery."},
  {id:8,name:"Ceramic Mug",price:12.5,category:"Home",image:"https://source.unsplash.com/800x600/?ceramic-mug,mug",description:"Handmade ceramic mug, dishwasher safe."},
  {id:9,name:"Scented Candle",price:15.0,category:"Home",image:"https://source.unsplash.com/800x600/?scented-candle,candle",description:"Long-burning soy candle with subtle fragrance."},
  {id:10,name:"Sunglasses",price:69.0,category:"Accessories",image:"https://source.unsplash.com/800x600/?sunglasses,shades",description:"UV400 polarized lenses with modern frames."},
  {id:11,name:"Yoga Mat",price:29.99,category:"Sports",image:"https://source.unsplash.com/800x600/?yoga-mat,fitness",description:"Non-slip, durable yoga mat for daily practice."},
  {id:12,name:"Backpack",price:99.0,category:"Accessories",image:"https://source.unsplash.com/800x600/?backpack,bag",description:"Water-resistant backpack with laptop sleeve."},
  {id:13,name:"LED Desk Lamp",price:34.5,category:"Electronics",image:"https://source.unsplash.com/800x600/?desk-lamp,led-lamp",description:"Adjustable light temperature and brightness."},
  {id:14,name:"Jogger Pants",price:45.0,category:"Clothing",image:"https://source.unsplash.com/800x600/?jogger-pants,athleisure",description:"Soft joggers with tapered fit."},
  {id:15,name:"Kitchen Knife Set",price:89.99,category:"Home",image:"https://source.unsplash.com/800x600/?kitchen-knives,knife-set",description:"Professional stainless steel knife set."},
  {id:16,name:"Lip Balm Trio",price:9.99,category:"Beauty",image:"https://source.unsplash.com/800x600/?lip-balm,cosmetics",description:"Hydrating natural lip balms."},
  {id:17,name:"Formal Oxfords",price:119.0,category:"Footwear",image:"https://source.unsplash.com/800x600/?formal-shoes,oxfords",description:"Classic leather oxfords for formal wear."},
  {id:18,name:"Smart Plug",price:22.5,category:"Electronics",image:"https://source.unsplash.com/800x600/?smart-plug,smart-home",description:"WiFi smart plug compatible with voice assistants."}
];

const $ = id => document.getElementById(id);

let state = { q:'', categories: new Set(), minPrice:null, maxPrice:null, sort:'relevance', page:1, perPage:6 };

// Local category images (SVG files in /images)
const localImages = {
  Clothing: 'images/clothing.svg',
  Footwear: 'images/footwear.svg',
  Accessories: 'images/accessories.svg',
  Electronics: 'images/electronics.svg',
  Home: 'images/home.svg',
  Sports: 'images/sports.svg',
  Beauty: 'images/beauty.svg'
};

// Generate a simple SVG placeholder when remote images fail.
function generatePlaceholderSVG(category, name){
  const colors = {
    Clothing:'#FFDDE6', Footwear:'#E6F2FF', Accessories:'#FFF4E6', Electronics:'#EEF8FF', Home:'#FFF8EA', Sports:'#F0FFF4', Beauty:'#FFF0F6'
  };
  const bg = colors[category] || '#f4f6fb';
  const title = (name||'Product').slice(0,40);
  const cat = category || 'Item';
  const svg = `
    <svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'>
      <rect width='100%' height='100%' fill='${bg}' />
      <text x='50%' y='45%' text-anchor='middle' font-family='Arial, Helvetica, sans-serif' font-size='28' fill='#2b3b4d'>${escapeHtml(cat)}</text>
      <text x='50%' y='60%' text-anchor='middle' font-family='Arial, Helvetica, sans-serif' font-size='20' fill='#234'>${escapeHtml(title)}</text>
    </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function imageFallback(imgEl, category, name){
  try{ imgEl.onerror = null; imgEl.src = generatePlaceholderSVG(category,name); }catch(e){ imgEl.src = 'https://via.placeholder.com/800x600?text=No+Image'; }
}

function init(){
  console.log('e-commerce script init');
  setPriceInputs();
  renderCategoryFilters();
  attachListeners();
  setPerPage();
  renderProducts();
  attachModalListeners();
}

function uniqueCategories(){
  return Array.from(new Set(products.map(p=>p.category))).sort();
}

function renderCategoryFilters(){
  const container = $('categories');
  container.innerHTML = '';
  uniqueCategories().forEach(cat=>{
    const id = 'cat-'+cat.replace(/\s+/g,'');
    const label = document.createElement('label');
    label.innerHTML = `<input type="checkbox" value="${cat}" id="${id}" /> ${cat}`;
    container.appendChild(label);
  });
}

function setPriceInputs(){
  const prices = products.map(p=>p.price);
  const min = Math.floor(Math.min(...prices));
  const max = Math.ceil(Math.max(...prices));
  $('minPrice').value = min;
  $('maxPrice').value = max;
}

function attachListeners(){
  $('searchInput').addEventListener('input', debounce(e=>{ state.q = e.target.value.trim().toLowerCase(); state.page=1; renderProducts(); }, 250));
  $('sortSelect').addEventListener('change', e=>{ state.sort = e.target.value; renderProducts(); });

  if(!$('perPage')){
    const sel = document.createElement('select'); sel.id='perPage'; sel.innerHTML = '<option value="6">6 / page</option><option value="9">9 / page</option><option value="12">12 / page</option>'; document.querySelector('.control-row').appendChild(sel);
  }
  $('perPage').addEventListener('change', e=>{ state.perPage = Number(e.target.value); state.page=1; renderProducts(); });

  $('minPrice').addEventListener('change', e=>{ state.minPrice = Number(e.target.value)||0; renderProducts(); });
  $('maxPrice').addEventListener('change', e=>{ state.maxPrice = Number(e.target.value)||Infinity; renderProducts(); });
  $('clearFilters').addEventListener('click', clearFilters);

  // category checkboxes
  uniqueCategories().forEach(cat=>{
    const checkbox = document.querySelector(`#cat-${cat.replace(/\s+/g,'')}`);
    if(checkbox) checkbox.addEventListener('change', e=>{
      if(e.target.checked) state.categories.add(e.target.value);
      else state.categories.delete(e.target.value);
      state.page = 1;
      renderProducts();
    });
  });
}

function clearFilters(){
  state = { q:'', categories:new Set(), minPrice:null, maxPrice:null, sort:'relevance', page:1, perPage: state.perPage };
  $('searchInput').value = '';
  $('sortSelect').value = 'relevance';
  setPriceInputs();
  document.querySelectorAll('#categories input[type=checkbox]').forEach(cb=>cb.checked=false);
  renderProducts();
}

function renderProducts(){
  try{
    if(!$('productList')){ console.error('Missing #productList element'); return; }
  }catch(e){ console.error(e); }
  let out = products.slice();
  // search
  if(state.q){
    out = out.filter(p=> (p.name+" "+p.description+" "+p.category).toLowerCase().includes(state.q));
  }
  // categories
  if(state.categories.size>0){
    out = out.filter(p=> state.categories.has(p.category));
  }
  // price
  if($('minPrice').value) out = out.filter(p=> p.price >= Number($('minPrice').value));
  if($('maxPrice').value) out = out.filter(p=> p.price <= Number($('maxPrice').value));
  // sort
  if(state.sort==='price-asc') out.sort((a,b)=>a.price-b.price);
  else if(state.sort==='price-desc') out.sort((a,b)=>b.price-a.price);

  const list = $('productList');
  $('productCount').textContent = `${out.length} product${out.length!==1?'s':''} found`;

  // pagination
  const total = out.length;
  const per = state.perPage || 6;
  const totalPages = Math.max(1, Math.ceil(total / per));
  if(state.page > totalPages) state.page = totalPages;
  const start = (state.page - 1) * per;
  const pageItems = out.slice(start, start + per);

  if(pageItems.length===0){
    list.innerHTML = `<div class="no-results">No products match your filters.</div>`;
  } else {
    list.innerHTML = pageItems.map(p=>productCard(p)).join('');
  }
  renderPagination(totalPages);
}

function renderPagination(totalPages){
  const wrap = $('pagination');
  if(!wrap) return;
  wrap.innerHTML = '';
  const addBtn = (text, disabled, cls, cb) => {
    const b = document.createElement('button'); b.className='page-btn '+(cls||''); b.textContent = text; if(disabled) b.disabled=true; b.addEventListener('click', cb); wrap.appendChild(b);
  };
  addBtn('Prev', state.page<=1, '', ()=>{ if(state.page>1){ state.page--; renderProducts(); } });
  const windowSize = 5; const half = Math.floor(windowSize/2);
  let start = Math.max(1, state.page - half);
  let end = Math.min(totalPages, start + windowSize -1);
  if(end - start < windowSize -1) start = Math.max(1, end - windowSize +1);
  for(let i=start;i<=end;i++){
    addBtn(i, false, (i===state.page?'active':''), ()=>{ state.page=i; renderProducts(); });
  }
  addBtn('Next', state.page>=totalPages, '', ()=>{ if(state.page<totalPages){ state.page++; renderProducts(); } });
}

function setPerPage(){ if($('perPage')) $('perPage').value = state.perPage; }

function productCard(p){
  const imgSrc = localImages[p.category] || p.image || 'images/default.svg';
  return `
    <article class="card">
      <img src="${imgSrc}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="imageFallback(this,'${escapeHtml(p.category)}','${escapeHtml(p.name)}')" />
      <div class="card-body">
        <h4>${escapeHtml(p.name)}</h4>
        <p>${escapeHtml(p.description)}</p>
      </div>
      <div class="card-footer">
        <div>
          <span class="badge">${escapeHtml(p.category)}</span>
        </div>
        <div class="card-actions">
          <div class="price">$${p.price.toFixed(2)}</div>
          <button class="btn secondary" onclick="alert('Added ${escapeHtml(p.name)} to cart')">Add</button>
          <button class="btn product-quickview" data-id="${p.id}" onclick="showProductModal(${p.id})">View</button>
        </div>
      </div>
    </article>
  `;
}

function showProductModal(id){
  const p = products.find(x=>x.id===id); if(!p) return;
  $('modalImage').src = localImages[p.category] || p.image || 'images/default.svg';
  $('modalTitle').textContent = p.name;
  $('modalDesc').textContent = p.description;
  $('modalCategory').textContent = p.category;
  $('modalPrice').textContent = `$${p.price.toFixed(2)}`;
  $('productModal').setAttribute('aria-hidden','false');
  $('modalAdd').onclick = ()=>{ alert('Added '+p.name+' to cart'); };
}

function closeModal(){ $('productModal').setAttribute('aria-hidden','true'); }

function attachModalListeners(){
  if($('modalClose')) $('modalClose').addEventListener('click', closeModal);
  if($('modalBackdrop')) $('modalBackdrop').addEventListener('click', closeModal);
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });
}

function escapeHtml(s){ return String(s).replace(/[&<>\"]/g,c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' })[c]||c); }

function debounce(fn,ms){ let t; return (...a)=>{ clearTimeout(t); t=setTimeout(()=>fn(...a),ms); } }

// init on DOM ready
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init);
else init();