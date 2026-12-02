const products=fetch('products.json').then(r=>{if(!r.ok)throw new Error('Could not load products');return r.json()});
const grid=document.getElementById('product-grid');const modal=document.getElementById('modal');let all=[];
function render(filter='All'){
 grid.innerHTML='';const shown=all.filter(p=>filter==='All'||p.category===filter);
 shown.forEach(p=>{const card=document.createElement('article');card.className='product';card.innerHTML=`<img src="${p.image}" alt="${p.name}" loading="lazy"><div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><p>${p.description}</p><div class="product-bottom"><span>PRICE ON REQUEST</span><span>↗</span></div></div>`;card.addEventListener('click',()=>openProduct(p));grid.append(card)});
 if(!shown.length)grid.innerHTML='<p class="empty-state">No furniture in this category yet. Please contact us for more options.</p>';
}
function openProduct(p){document.getElementById('modal-img').src=p.image;document.getElementById('modal-img').alt=p.name;document.getElementById('modal-title').textContent=p.name;document.getElementById('modal-desc').textContent=p.description;document.getElementById('modal-wa').href='https://wa.me/251927364028?text='+encodeURIComponent('Hello TINA, I would like to enquire about '+p.name+'. Please share the current price and details.');modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
products.then(p=>{all=p;render()}).catch(()=>{grid.innerHTML='<p class="empty-state">Furniture products could not be loaded. Please refresh the page or contact us on WhatsApp.</p>'});
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{document.querySelector('.filters .active')?.classList.remove('active');b.classList.add('active');render(b.dataset.filter)}));
document.querySelectorAll('[data-jump]').forEach(a=>a.addEventListener('click',()=>{const category=a.dataset.jump;document.querySelectorAll('.filters button').forEach(b=>{b.classList.toggle('active',b.dataset.filter===category)});render(category)}));
document.querySelector('.close').addEventListener('click',closeModal);document.querySelector('.modal-backdrop').addEventListener('click',closeModal);document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
document.querySelector('.menu-toggle').addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('nav').classList.remove('open')));document.getElementById('year').textContent=new Date().getFullYear();
