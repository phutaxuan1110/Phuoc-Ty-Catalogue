import {readFile} from 'node:fs/promises';
import {detectInkColor} from '../src/utils/ink-colors.js';
import {startCatalogue} from '../src/catalogue/runtime.js';
const data=Object.fromEntries(await Promise.all(['products','taxonomy','photoAssets','glitterAssets','glitterReferenceAssets','glitterSwatchAssets'].map(async n=>[n,JSON.parse(await readFile(new URL('../src/data/'+n+'.json',import.meta.url)))])));
const nodes=new Map();function node(id){if(!nodes.has(id))nodes.set(id,{innerHTML:'',textContent:'',style:{},classList:{add(){},remove(){},toggle(){}},addEventListener(){},insertAdjacentHTML(_,s){this.innerHTML+=s},querySelectorAll(){return []},querySelector(){return null},scrollIntoView(){}});return nodes.get(id)}
const listeners={};globalThis.window=globalThis;globalThis.addEventListener=(k,f)=>{listeners[k]=f};globalThis.document={getElementById:node,addEventListener(){},querySelectorAll(){return []},querySelector(){return null},body:node('body'),documentElement:node('html')};globalThis.location={hash:'#home',replace(h){this.hash=h;listeners.hashchange()}};globalThis.localStorage={getItem(){return null},setItem(){}};globalThis.scrollTo=()=>{};globalThis.requestAnimationFrame=f=>f();
startCatalogue(data);
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
const route=r=>{location.hash='#'+r;listeners.hashchange()};
const markup=()=>node('results').innerHTML;
const ids=()=>[...markup().matchAll(/href="#p\/([^"]+)"/g)].map(m=>m[1]);
const sorted=a=>[...a].sort((a,b)=>a.name.localeCompare(b.name,'vi',{numeric:true}));
const official=data.products.filter(p=>p.categoryId!=='review');
// Reconciled public row counts by Excel assignment, including empty tabs.
const expectedCounts = {
  "01.01": 258,
  "01.02": 0,
  "01.03": 570,
  "01.04": 28,
  "01.05": 0,
  "01.06": 0,
  "02.01": 601,
  "02.02": 263,
  "02.03": 24,
  "02.04": 54,
  "02.05": 10,
  "02.06": 0,
  "02.07": 69,
  "03.01": 50,
  "03.02": 1,
  "03.03": 201,
  "03.04": 0,
  "04.01": 161,
  "04.02": 0,
  "04.03": 72,
  "04.04": 0,
  "04.05": 15,
  "05.01": 1,
  "05.02": 0,
  "06.01": 44,
  "07.01": 0,
  "07.02": 0,
  "07.03": 0,
  "08.01": 0
};
const expectedTotal = Object.values(expectedCounts).reduce((a,b)=>a+b,0);
const subs = data.taxonomy.flatMap(t=>t.subcategories);
assert(data.taxonomy.length===8 && subs.length===Object.keys(expectedCounts).length &&
  new Set(subs.map(s=>s.id)).size===subs.length,'taxonomy');
assert(data.products.length===expectedTotal && official.length===expectedTotal &&
  new Set(official.map(p=>p.id)).size===expectedTotal &&
  new Set(official.map(p=>p.name)).size===expectedTotal,'public totals');
for(const t of data.taxonomy) for(const s of t.subcategories){
  const rows=official.filter(p=>p.subcategoryId===s.id);
  assert(s.parentId===t.id && rows.length===expectedCounts[s.id] &&
    rows.every(p=>p.categoryId===t.id && p.category===s.vi && p.verificationStatus==='Đã duyệt phân loại'),'assignment '+s.id);
}
assert(official.some(p=>p.name==='B 1100 1/64' && p.subcategoryId==='02.01'),'active duplicate');
assert(official.every(p=>typeof p.name==='string' && p.name.trim()),'names');
route('p/unknown-id');
assert(node('app').innerHTML.includes('href="#products"') && !node('app').innerHTML.includes('detail-actions'),'invalid product');
route('cat-01/01.01');
chooseWaterColor('Xanh dương');
const blues=sorted(official.filter(p=>p.subcategoryId==='01.01' && detectInkColor(p.name,p.color)==='Xanh dương'));
assert(blues.length && JSON.stringify(ids())===JSON.stringify(blues.slice(0,40).map(p=>p.id)),'water colors');
for(const [i,r] of ['products','effects',...data.taxonomy.map(t=>t.route)].entries()){
 route(r);assert(node('pageNum').textContent===String(i+1).padStart(2,'0')+' / 10','chapter indicator '+r);assert((node('chapters').innerHTML.match(/<a /g)||[]).length===11,'flat sidebar');assert(node('chapters').innerHTML.includes('class="active" href="#'+r+'"'),'active chapter');
}
for(const t of data.taxonomy){for(const c of t.subcategories){route(t.route+'/'+c.id);const expected=sorted(official.filter(p=>p.subcategoryId===c.id));assert(node('app').innerHTML.includes(c.vi.replaceAll("&","&amp;")),'tab '+c.id);assert(node('pageNum').textContent===String(t.chapter).padStart(2,'0')+' / 10','tab parent');if(!expected.length){assert(markup().includes('Chưa có sản phẩm được xác nhận trong danh mục này.'),'empty category');continue}
assert(!markup().includes('<th scope="col">Nhóm</th>'),'category columns');const all=[];for(let i=0;i<Math.ceil(expected.length/40);i++){if(i)changePage(1);all.push(...ids())}assert(JSON.stringify(all)===JSON.stringify(expected.map(p=>p.id)),'pagination '+c.id);for(const mode of ['grid','list','table']){setFilter('view',mode);assert(JSON.stringify(ids())===JSON.stringify(expected.slice(0,40).map(p=>p.id)),'view '+mode)}
}console.log('All subcategories passed:',t.id)}
route('products');assert(markup().includes(expectedTotal.toLocaleString('vi-VN')+' sản phẩm'),'official count');assert(markup().includes('<th scope="col">Sản phẩm</th><th scope="col">Nhóm</th>'),'AZ columns');
for(const t of data.taxonomy){for(const id of [t.id,...t.subcategories.map(c=>c.id)]){setFilter('cat',id);const expected=sorted(official.filter(p=>p.categoryId===id||p.subcategoryId===id));assert(JSON.stringify(ids())===JSON.stringify(expected.slice(0,40).map(p=>p.id)),'AZ category filter '+id)}}
clearProductFilters();setFilter('q','Blue');assert(ids().length>0,'search');setFilter('color','Xanh dương');assert(ids().length>0,'combined color search');clearProductFilters();const first=ids()[0];toggle('favorites',first);assert(markup().includes(`aria-pressed="true" onclick="toggle('favorites','${first}')`),'favorite');globalThis.alert=()=>{};for(const id of ids().slice(0,5))toggle('compare',id);assert(node('tray').innerHTML.includes('4/4'),'compare limit');route('favorites');assert(node('app').innerHTML.includes(first),'favorites view');route('compare');assert(node('app').innerHTML.includes(first),'compare view');
route('glitter');assert(location.hash==='#cat-02/02.01','legacy glitter');assert(node('app').innerHTML.includes('Bộ sưu tập màu sắc'),'glitter gallery');const size=official.find(p=>p.subcategoryId==='02.01'&&p.sizeHint).sizeHint;glitterSize(size);assert(ids().length&&ids().every(id=>data.products.find(p=>p.id===id).sizeHint===size),'glitter size');
route('effects');assert(node('app').innerHTML.includes('href="#cat-02/02.01"'),'effect glitter link');route('effect/Ánh kim');assert(ids().every(id=>official.some(p=>p.id===id)),'effect recommendations');
for(const [old,target] of Object.entries({'ink/0':'cat-01/01.01','ink/1':'cat-01/01.03','ink/2':'cat-01/01.04',materials:'cat-02',chemicals:'cat-03',tools:'cat-04',blanks:'cat-04/04.03',finder:'products',wizard:'products'})){route(old);assert(location.hash==='#'+target,'legacy '+old)}
route('review');assert(node('app').innerHTML.includes((await import('../src/locales/vi.js')).default['review.empty'])&&!node('app').innerHTML.includes('id="product-list"'),'empty review vi');
for(const p of data.products){route('p/'+p.id);const app=node('app').innerHTML;assert((app.includes('Lưu sản phẩm')||app.includes('Bỏ lưu sản phẩm'))&&(app.includes('So sánh')||app.includes('Xóa khỏi so sánh'))&&!app.includes('Yêu cầu báo giá'),'detail '+p.id);const dest=p.categoryId==='review'?'review':'cat-'+p.categoryId+'/'+p.subcategoryId;assert(app.includes('href="#'+dest+'"'),'breadcrumb '+p.id)}
route('cat-08');turn(-1);assert(location.hash==='#cat-07','previous chapter');route('products');turn(1);assert(location.hash==='#effects','next chapter');route('cat-01/bad');assert(node('app').innerHTML.includes('Mực gốc nước'),'invalid subcategory fallback');
console.log('PASS: 10 chapters, all subcategories, all product details, pagination, listing modes, category filters, search, favorites, compare, legacy routes, glitter and effect links. DOM simulation only.');
// Bilingual UI, stable state and approved taxonomy labels.
const vi=(await import('../src/locales/vi.js')).default,en=(await import('../src/locales/en.js')).default;
assert(JSON.stringify(Object.keys(vi).sort())===JSON.stringify(Object.keys(en).sort()),'locale keys match');
let savedLang;localStorage.setItem=(key,value)=>{if(key==='phuoc-ty-language')savedLang=value};
route('cat-02/02.01');changePage(1);changePage(1);const page3=ids();const hash=location.hash;switchLanguage('en');assert(savedLang==='en'&&document.documentElement.lang==='en'&&location.hash===hash,'language persisted without route change');assert(JSON.stringify(page3)===JSON.stringify(ids())&&markup().includes('Page 3 /'),'page preserved');assert(node('app').innerHTML.includes('Color Collection'),'glitter EN');
switchLanguage('vi');assert(JSON.stringify(page3)===JSON.stringify(ids())&&savedLang==='vi','VI restore');
route('products');setFilter('cat','01');setFilter('q','Blue');setFilter('color','Xanh dương');setFilter('view','grid');const filtered=ids();assert(filtered.length>0,'filtered set');switchLanguage('en');assert(JSON.stringify(filtered)===JSON.stringify(ids())&&markup().includes('flat-product-items')&&node('app').innerHTML.includes('All Categories'),'state preserved');
assert(node('fc').textContent===1&&node('tray').innerHTML.includes('4/4'),'saved state preserved');
for(const c of data.taxonomy){for(const sub of c.subcategories){route(c.route+'/'+sub.id);const expected=official.filter(p=>p.subcategoryId===sub.id);assert(node('app').innerHTML.includes(sub.en.replaceAll('&','&amp;')),'EN subcategory '+sub.id);assert(markup().includes(new Intl.NumberFormat('en-US').format(expected.length)+(expected.length===1?' product':' products')),'EN count '+sub.id);if(!expected.length)assert(markup().includes('No confirmed products in this category yet.'),'EN empty');}}
route('products');assert(markup().includes(expectedTotal.toLocaleString('en-US')+' products')&&markup().includes('<th scope="col">Products</th><th scope="col">Category</th>'),'EN A-Z');setFilter('q','zzzzzzzzz');assert(markup().includes('No matching products found.'),'EN empty search');clearProductFilters();setFilter('q','Fluorescent Pigments');assert(ids().length>0,'EN taxonomy search');
route('review');assert(node('app').innerHTML.includes((await import('../src/locales/en.js')).default['review.empty'])&&!node('app').innerHTML.includes('id="product-list"'),'empty review en');
for(const p of data.products){route('p/'+p.id);const app=node('app').innerHTML;assert(app.includes('PRODUCT INFORMATION')&&app.includes(p.name.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')),'EN detail '+p.id);}
route('effects');assert(node('app').innerHTML.includes('Reflective particles create a sparkling effect.'),'EN effect description');route('favorites');assert(node('app').innerHTML.includes('Saved Products'),'EN saved');route('compare');assert(node('app').innerHTML.includes('Compare Products'),'EN comparison');switchLanguage('vi');assert(document.documentElement.lang==='vi','VI document language');
console.log('PASS: VI/EN locale parity, all English subcategories, counts, all English details, page/filter/view/route/Favorites/Compare preservation, English taxonomy search and empty states. DOM simulation only.');

// Sidebar labels must be single-language in both modes; other headings remain bilingual in VI.
for(const lang of ['vi','en']){switchLanguage(lang);route('home');const nav=node('chapters').innerHTML;assert(!nav.includes('chapter-english')&&!node('reviewLink').innerHTML.includes('chapter-english'),'no sidebar subtitles '+lang);assert(nav.includes(lang==='vi'?'Bìa catalogue':'Catalogue Cover'),'sidebar label '+lang);assert(!nav.includes(lang==='vi'?'Catalogue Cover':'Bìa catalogue'),'no duplicate language '+lang);assert(node('reviewLink').innerHTML===(lang==='vi'?'Sản phẩm cần xác nhận':'Products Requiring Confirmation'),'review label '+lang);}
console.log('PASS: single-language sidebar labels and verification link in VI and EN.');
