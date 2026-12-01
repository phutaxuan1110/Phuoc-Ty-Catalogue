import {readFile} from 'node:fs/promises';
import {detectInkColor} from '../src/utils/ink-colors.js';
import {startCatalogue} from '../src/catalogue/runtime.js';
const data=Object.fromEntries(await Promise.all(['products','photoAssets','glitterAssets','glitterReferenceAssets','glitterSwatchAssets'].map(async n=>[n,JSON.parse(await readFile(new URL('../src/data/'+n+'.json',import.meta.url)))])));
const nodes=new Map();function node(id){if(!nodes.has(id))nodes.set(id,{innerHTML:'',textContent:'',style:{},classList:{add(){},remove(){},toggle(){}},addEventListener(){},insertAdjacentHTML(_,s){this.innerHTML+=s},querySelectorAll(){return []},querySelector(){return null},scrollIntoView(){}});return nodes.get(id)}
const listeners={};globalThis.window=globalThis;globalThis.addEventListener=(k,f)=>{listeners[k]=f};globalThis.document={getElementById:node,addEventListener(){},querySelectorAll(){return []},querySelector(){return null},body:node('body'),documentElement:node('html')};globalThis.location={hash:'#home',replace(h){this.hash=h;listeners.hashchange()}};globalThis.localStorage={getItem(){return null},setItem(){}};globalThis.scrollTo=()=>{};globalThis.requestAnimationFrame=f=>f();
startCatalogue(data);for(const route of ['home','effects','effect/Kim tuyến','ink/0','ink/1','ink/2','glitter','materials','chemicals','tools','blanks','products','review','p/'+data.products[0].id,'favorites','compare','quote/'+data.products[0].id]){location.hash='#'+route;listeners.hashchange();if(!node('app').innerHTML)throw Error(route);console.log('Rendered',route)}
location.hash='#review';listeners.hashchange();if(!node('results').innerHTML.includes('380 sản phẩm'))throw Error('review count');location.hash='#products';listeners.hashchange();if(!node('results').innerHTML.includes('2.441 sản phẩm'))throw Error('A-Z count');setFilter('view','grid');if(!node('results').innerHTML.includes('grid products'))throw Error('grid');setFilter('q','zzzzzzzzzzzz');if(!node('results').innerHTML.includes('0 sản phẩm'))throw Error('search');console.log('Counts, grid and search passed');

const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
const route=r=>{location.hash='#'+r;listeners.hashchange()};
const markup=()=>node('results').innerHTML;
const ids=()=>[...markup().matchAll(/href="#p\/([^"]+)"/g)].map(m=>m[1]);
const sorted=a=>[...a].sort((a,b)=>a.name.localeCompare(b.name,'vi',{numeric:true}));
const official=data.products.filter(p=>p.category!=='Sản phẩm cần xác nhận');
for(const [r,c] of [['ink/0','Mực in gốc nước'],['ink/1','Mực in gốc dầu'],['ink/2','Mực UV'],['glitter','Kim tuyến'],['materials','Camai, nhũ & vật liệu tạo hiệu ứng'],['chemicals','Keo & hóa chất phụ trợ'],['tools','Vật tư & dụng cụ ngành in'],['blanks','Phôi & bán thành phẩm'],['review','Sản phẩm cần xác nhận'],['products',null]]){
 route(r);const expected=sorted(c?data.products.filter(p=>p.category===c):official);const all=[];
 assert(markup().includes(c?'<th scope="col">Sản phẩm</th><th scope="col" class="product-action-cell">Thao tác</th>':'<th scope="col">Sản phẩm</th><th scope="col">Nhóm</th>'),r+' columns');
 assert(!c||!markup().includes('<th scope="col">Nhóm</th>'),r+' category column');
 assert(c||/<tr><td class="product-name-cell">[\s\S]*?<\/td><td class="product-category-cell">[\s\S]*?<\/td><td class="product-action-cell">/.test(markup()),r+' row order');
 assert(markup().includes('class="product-name"'),r+' name class');
 for(let i=0;i<Math.ceil(expected.length/40);i++){if(i)changePage(1);all.push(...ids());assert(!/<details|<summary|dòng \/ nhóm biến thể/.test(markup()),r+' grouping');}
 assert(JSON.stringify(all)===JSON.stringify(expected.map(p=>p.id)),r+' pagination');
 for(const v of ['grid','list']){setFilter('view',v);assert(JSON.stringify(ids())===JSON.stringify(expected.slice(0,40).map(p=>p.id)),r+' '+v);assert(!markup().includes('<details'),r+' flat');}
 console.log('Flat listing and all pages passed:',r,all.length);
}
route('ink/0');setFilter('q','Blue');assert(ids().length>0,'query');setFilter('color','Xanh dương');assert(ids().every(id=>detectInkColor(data.products.find(p=>p.id===id).name,data.products.find(p=>p.id===id).color)==='Xanh dương'),'combined filter');clearProductFilters();assert(markup().includes('91 sản phẩm'),'reset');
const first=ids()[0];toggle('favorites',first);assert(markup().includes(`aria-pressed="true" onclick="toggle('favorites','${first}')`),'favorite');
globalThis.alert=()=>{};for(const id of ids().slice(0,5))toggle('compare',id);assert(node('tray').innerHTML.includes('4/4'),'compare limit');
route('glitter');const size=data.products.find(p=>p.category==='Kim tuyến'&&p.sizeHint).sizeHint;glitterSize(size);assert(ids().length&&ids().every(id=>data.products.find(p=>p.id===id).sizeHint===size),'size filter');
console.log('Combined filtering, reset, favorites, comparison limit and size filter passed');

for(const [name,color] of [['BLUE FFG','Xanh dương'],['Blue 701','Xanh dương'],['BROWN GRT','Nâu'],['Bordeaux FR','Đỏ Bordeaux'],['Dark Blue 32','Xanh navy'],['Navy Blue BB','Xanh navy'],['Xanh lá','Xanh lá'],['Mực in Đỏ','Đỏ'],['MAGENTA WF 86','Hồng Magenta'],['Cyan','Xanh Cyan'],['PBT 610 E - Bóng 58 67','']])assert(detectInkColor(name)===color,'color '+name);
for(const [i,cat] of ['Mực in gốc nước','Mực in gốc dầu','Mực UV'].entries()){
 const records=data.products.filter(p=>p.category===cat),counts=new Map();for(const p of records){const c=detectInkColor(p.name,p.color);if(c)counts.set(c,(counts.get(c)||0)+1)}
 route('ink/'+i);const app=node('app').innerHTML;
 assert((app.match(/data-water-color=/g)||[]).length===counts.size,'swatch total '+cat);
 for(const [color,count] of counts){assert(app.includes(`<strong>${color}</strong><span>${count} sản phẩm</span>`),'swatch count '+color);chooseWaterColor(color);const all=[];for(let page=0;page<Math.ceil(count/40);page++){if(page)changePage(1);all.push(...ids())}assert(all.length===count&&all.every(id=>{const p=records.find(x=>x.id===id);return p&&detectInkColor(p.name,p.color)===color}),'swatch filter '+color);clearProductFilters();setFilter('color',color);assert(markup().includes(new Intl.NumberFormat('vi-VN').format(count)+' sản phẩm'),'dropdown count '+color);clearProductFilters()}
 assert(markup().includes(new Intl.NumberFormat('vi-VN').format(records.length)+' sản phẩm'),'full count '+cat);
 console.log(cat,records.length,'recognized',Array.from(counts.values()).reduce((a,b)=>a+b,0),JSON.stringify(Object.fromEntries(counts)));
}
for(const p of data.products){route('p/'+p.id);const app=node('app').innerHTML;assert(!app.includes('Yêu cầu báo giá')&&!app.includes('href="#quote/'),'quote CTA '+p.id);assert(app.includes('Lưu sản phẩm')&&app.includes('So sánh'),'detail actions '+p.id)}
console.log('Color swatches, dropdown, pagination, and all product detail actions passed');

const mainChapters=['products','effects','ink','glitter','materials','chemicals','tools','blanks'];
route('home');assert(node('app').innerHTML.includes('href="#products"'),'cover CTA');assert(node('pageNum').textContent==='00 / 08','cover indicator');
for(const [i,r] of mainChapters.entries()){route(r);assert(node('pageNum').textContent===String(i+1).padStart(2,'0')+' / 08','chapter indicator '+r);assert(node('chapters').innerHTML.includes('class="active" href="#'+r+'"'),'active '+r);assert((node('chapters').innerHTML.match(/<a /g)||[]).length===9,'eight chapters plus cover');assert(!node('chapters').innerHTML.includes('finder'),'no finder link');turn(1);assert(location.hash==='#'+mainChapters[Math.min(i+1,7)],'next '+r);turn(-1);assert(location.hash==='#'+(mainChapters[i-1]||'home'),'previous '+r)}
for(const r of ['finder','wizard']){route(r);assert(location.hash==='#products','legacy route redirect');assert(node('pageNum').textContent==='01 / 08','legacy indicator')}
assert(typeof globalThis.setFinder==='undefined','obsolete handler');route('review');assert(node('pageNum').textContent==='— / 08','review indicator');console.log('Eight chapters, cover, navigation and legacy redirects passed');
