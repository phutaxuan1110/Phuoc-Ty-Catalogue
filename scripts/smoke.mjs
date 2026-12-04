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
assert(data.products.length===2821&&official.length===2070&&new Set(data.products.map(p=>p.id)).size===2821,'database totals');
assert(data.taxonomy.length===8&&data.taxonomy.flatMap(t=>t.subcategories).length===27,'taxonomy');
for(const [i,r] of ['products','effects',...data.taxonomy.map(t=>t.route)].entries()){
 route(r);assert(node('pageNum').textContent===String(i+1).padStart(2,'0')+' / 10','chapter indicator '+r);assert((node('chapters').innerHTML.match(/<a /g)||[]).length===11,'flat sidebar');assert(node('chapters').innerHTML.includes('class="active" href="#'+r+'"'),'active chapter');
}
for(const t of data.taxonomy){for(const c of t.subcategories){route(t.route+'/'+c.id);const expected=sorted(official.filter(p=>p.subcategoryId===c.id));assert(node('app').innerHTML.includes(c.vi.replaceAll("&","&amp;")),'tab '+c.id);assert(node('pageNum').textContent===String(t.chapter).padStart(2,'0')+' / 10','tab parent');if(!expected.length){assert(markup().includes('Chưa có sản phẩm được xác nhận trong danh mục này.'),'empty category');continue}
assert(!markup().includes('<th scope="col">Nhóm</th>'),'category columns');const all=[];for(let i=0;i<Math.ceil(expected.length/40);i++){if(i)changePage(1);all.push(...ids())}assert(JSON.stringify(all)===JSON.stringify(expected.map(p=>p.id)),'pagination '+c.id);for(const mode of ['grid','list','table']){setFilter('view',mode);assert(JSON.stringify(ids())===JSON.stringify(expected.slice(0,40).map(p=>p.id)),'view '+mode)}
}console.log('All subcategories passed:',t.id)}
route('products');assert(markup().includes('2.070 sản phẩm'),'official count');assert(markup().includes('<th scope="col">Sản phẩm</th><th scope="col">Nhóm</th>'),'AZ columns');
for(const t of data.taxonomy){for(const id of [t.id,...t.subcategories.map(c=>c.id)]){setFilter('cat',id);const expected=sorted(official.filter(p=>p.categoryId===id||p.subcategoryId===id));assert(JSON.stringify(ids())===JSON.stringify(expected.slice(0,40).map(p=>p.id)),'AZ category filter '+id)}}
clearProductFilters();setFilter('q','Blue');assert(ids().length>0,'search');setFilter('color','Xanh dương');assert(ids().length>0,'combined color search');clearProductFilters();const first=ids()[0];toggle('favorites',first);assert(markup().includes(`aria-pressed="true" onclick="toggle('favorites','${first}')`),'favorite');globalThis.alert=()=>{};for(const id of ids().slice(0,5))toggle('compare',id);assert(node('tray').innerHTML.includes('4/4'),'compare limit');route('favorites');assert(node('app').innerHTML.includes(first),'favorites view');route('compare');assert(node('app').innerHTML.includes(first),'compare view');
route('glitter');assert(location.hash==='#cat-02/02.01','legacy glitter');assert(node('app').innerHTML.includes('Bộ sưu tập màu sắc'),'glitter gallery');const size=official.find(p=>p.subcategoryId==='02.01'&&p.sizeHint).sizeHint;glitterSize(size);assert(ids().length&&ids().every(id=>data.products.find(p=>p.id===id).sizeHint===size),'glitter size');
route('effects');assert(node('app').innerHTML.includes('href="#cat-02/02.01"'),'effect glitter link');route('effect/Ánh kim');assert(ids().every(id=>official.some(p=>p.id===id)),'effect recommendations');
for(const [old,target] of Object.entries({'ink/0':'cat-01/01.01','ink/1':'cat-01/01.03','ink/2':'cat-01/01.04',materials:'cat-02',chemicals:'cat-03',tools:'cat-04',blanks:'cat-04/04.03',finder:'products',wizard:'products'})){route(old);assert(location.hash==='#'+target,'legacy '+old)}
route('review');assert(markup().includes('751 sản phẩm'),'review count');assert(ids().every(id=>data.products.find(p=>p.id===id).categoryId==='review'),'review only');
for(const p of data.products){route('p/'+p.id);const app=node('app').innerHTML;assert(app.includes('Lưu sản phẩm')&&app.includes('So sánh')&&!app.includes('Yêu cầu báo giá'),'detail '+p.id);const dest=p.categoryId==='review'?'review':'cat-'+p.categoryId+'/'+p.subcategoryId;assert(app.includes('href="#'+dest+'"'),'breadcrumb '+p.id)}
route('cat-08');turn(-1);assert(location.hash==='#cat-07','previous chapter');route('products');turn(1);assert(location.hash==='#effects','next chapter');route('cat-01/bad');assert(node('app').innerHTML.includes('Mực gốc nước'),'invalid subcategory fallback');
console.log('PASS: 10 chapters, 27 subcategories, all 2821 product details, pagination, listing modes, category filters, search, favorites, compare, legacy routes, glitter and effect links. DOM simulation only.');
