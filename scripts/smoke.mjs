import {readFile} from 'node:fs/promises';
import {detectInkColor,INK_COLOR_SWATCHES} from '../src/utils/ink-colors.js';
import {startCatalogue} from '../src/catalogue/runtime.js';
const data=Object.fromEntries(await Promise.all(['products','photoAssets','glitterAssets','glitterReferenceAssets','glitterSwatchAssets'].map(async n=>[n,JSON.parse(await readFile(new URL('../src/data/'+n+'.json',import.meta.url)))])));
const nodes=new Map();function node(id){if(!nodes.has(id))nodes.set(id,{innerHTML:'',textContent:'',style:{},classList:{values:new Set(),add(k){this.values.add(k)},remove(k){this.values.delete(k)},toggle(k,force){if(force??!this.values.has(k))this.values.add(k);else this.values.delete(k)},contains(k){return this.values.has(k)}},addEventListener(){},insertAdjacentHTML(_,s){this.innerHTML+=s},querySelectorAll(){return []},querySelector(){return null},scrollIntoView(){}});return nodes.get(id)}
const listeners={};globalThis.window=globalThis;globalThis.addEventListener=(k,f)=>{listeners[k]=f};globalThis.document={getElementById:node,addEventListener(){},querySelectorAll(){return []},querySelector(){return null},body:node('body'),documentElement:node('html')};globalThis.location={hash:'#home',replace(h){this.hash=h;listeners.hashchange()}};globalThis.localStorage={getItem(){return null},setItem(){}};globalThis.scrollTo=()=>{};globalThis.requestAnimationFrame=f=>f();
startCatalogue(data);for(const route of ['home','effects','effect/Kim tuyến','ink/0','ink/1','ink/2','glitter','materials','chemicals','tools','blanks','products','review','p/'+data.products[0].id,'favorites','compare','quote/'+data.products[0].id]){location.hash='#'+route;listeners.hashchange();if(!node('app').innerHTML)throw Error(route);console.log('Rendered',route)}
location.hash='#review';listeners.hashchange();if(!node('results').innerHTML.includes(new Intl.NumberFormat('vi-VN').format(data.products.filter(p=>p.categoryId==='review').length)+' sản phẩm'))throw Error('review count');location.hash='#products';listeners.hashchange();if(!node('results').innerHTML.includes(new Intl.NumberFormat('vi-VN').format(data.products.filter(p=>p.categoryId!=='review').length)+' sản phẩm'))throw Error('A-Z count');setFilter('view','grid');if(!node('results').innerHTML.includes('grid products'))throw Error('grid');setFilter('q','zzzzzzzzzzzz');if(!node('results').innerHTML.includes('0 sản phẩm'))throw Error('search');console.log('Counts, grid and search passed');

const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
const route=r=>{location.hash='#'+r;listeners.hashchange()};
const markup=()=>node('results').innerHTML;
const ids=()=>[...markup().matchAll(/href="#p\/([^"]+)"/g)].map(m=>m[1]);
const sorted=a=>[...a].sort((a,b)=>a.name.localeCompare(b.name,'vi',{numeric:true}));
const official=data.products.filter(p=>p.category!=='Sản phẩm cần xác nhận');
for(const [r,c] of [['ink/0','Sản phẩm gốc nước'],['ink/1','Sản phẩm gốc dầu (dung môi)'],['ink/2','Mực in gốc UV'],['glitter','Kim tuyến (Glitter)'],['materials','Camai'],['chemicals','Keo & hóa chất phụ trợ'],['tools','Vật tư & dụng cụ ngành in'],['blanks','Phôi'],['review','Sản phẩm cần xác nhận'],['products',null]]){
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
route('glitter');const size=data.products.find(p=>p.category==='Kim tuyến (Glitter)'&&p.sizeHint).sizeHint;glitterSize(size);assert(ids().length&&ids().every(id=>data.products.find(p=>p.id===id).sizeHint===size),'size filter');
console.log('Combined filtering, reset, favorites, comparison limit and size filter passed');

for(const [name,color] of [['BLUE FFG','Xanh dương'],['Blue 701','Xanh dương'],['BROWN GRT','Nâu'],['Bordeaux FR','Đỏ Bordeaux'],['Dark Blue 32','Xanh navy'],['Navy Blue BB','Xanh navy'],['Xanh lá','Xanh lá'],['Mực in Đỏ','Đỏ'],['MAGENTA WF 86','Hồng'],['Cyan','Xanh Cyan'],['PBT 610 E - Bóng 58 67','']])assert(detectInkColor(name)===color,'color '+name);
for(const [i,cat] of ['Sản phẩm gốc nước','Sản phẩm gốc dầu (dung môi)','Mực in gốc UV'].entries()){
 const records=data.products.filter(p=>p.category===cat),counts=new Map();for(const p of records){const c=detectInkColor(p.name,p.color);if(c)counts.set(c,(counts.get(c)||0)+1)}
 route('ink/'+i);const app=node('app').innerHTML;
 assert((app.match(/data-water-color=/g)||[]).length===counts.size,'swatch total '+cat);
 for(const [color,count] of counts){assert(app.includes(`<strong>${color}</strong><span>${count} sản phẩm</span>`),'swatch count '+color);chooseWaterColor(color);const all=[];for(let page=0;page<Math.ceil(count/40);page++){if(page)changePage(1);all.push(...ids())}assert(all.length===count&&all.every(id=>{const p=records.find(x=>x.id===id);return p&&detectInkColor(p.name,p.color)===color}),'swatch filter '+color);clearProductFilters();setFilter('color',color);assert(markup().includes(new Intl.NumberFormat('vi-VN').format(count)+' sản phẩm'),'dropdown count '+color);clearProductFilters()}
 assert(markup().includes(new Intl.NumberFormat('vi-VN').format(records.length)+' sản phẩm'),'full count '+cat);
 console.log(cat,records.length,'recognized',Array.from(counts.values()).reduce((a,b)=>a+b,0),JSON.stringify(Object.fromEntries(counts)));
}
for(const p of data.products){route('p/'+p.id);const app=node('app').innerHTML;assert(!app.includes('Yêu cầu báo giá')&&!app.includes('href="#quote/'),'quote CTA '+p.id);assert(app.includes('Lưu sản phẩm')&&app.includes('So sánh'),'detail actions '+p.id)}
console.log('Color swatches, dropdown, pagination, and all product detail actions passed');

const mainChapters=['products','effects','printing','coating','chemicals','tools'];
route('home');assert(node('app').innerHTML.includes('href="#products"'),'cover CTA');assert(node('pageNum').textContent==='00 / 06','cover indicator');
for(const [i,r] of mainChapters.entries()){route(r);assert(node('pageNum').textContent===String(i+1).padStart(2,'0')+' / 06','chapter indicator '+r);assert(node('chapters').innerHTML.includes('class="active" href="#'+r+'"'),'active '+r);assert((node('chapters').innerHTML.match(/<a /g)||[]).length===7,'six main chapters plus cover');assert(!node('chapters').innerHTML.includes('finder'),'no finder link');turn(1);assert(location.hash==='#'+mainChapters[Math.min(i+1,5)],'next '+r);turn(-1);assert(location.hash==='#'+(mainChapters[i-1]||'home'),'previous '+r)}
for(const r of ['finder','wizard']){route(r);assert(location.hash==='#products','legacy route redirect');assert(node('pageNum').textContent==='01 / 06','legacy indicator')}
assert(typeof globalThis.setFinder==='undefined','obsolete handler');route('review');assert(node('pageNum').textContent==='— / 06','review indicator');console.log('Six chapters, cover, navigation and legacy redirects passed');

for(const [parent,subs] of [['printing',['water-based','solvent-based','uv-ink']],['coating',['glitter','camai','phoi']]]){
 for(const sub of subs){route(parent+'/'+sub);const expected=data.products.filter(p=>p.subcategoryId===sub);assert(markup().includes(new Intl.NumberFormat('vi-VN').format(expected.length)+' sản phẩm'),'new sub count '+sub);assert(node('app').innerHTML.includes('href="#'+parent+'/'+sub+'" aria-current="page"'),'active tab '+sub);assert(ids().every(id=>expected.some(p=>p.id===id)),'tab membership '+sub);}
 route('products');for(const id of [parent,...subs]){setFilter('cat',id);const expected=data.products.filter(p=>p.categoryId===id||p.subcategoryId===id);assert(markup().includes(new Intl.NumberFormat('vi-VN').format(expected.length)+' sản phẩm'),'AZ count '+id);assert(ids().every(id=>expected.some(p=>p.id===id)),'AZ filter '+id);}
}
for(const [old,now] of [['ink/0','printing/water-based'],['ink/1','printing/solvent-based'],['ink/2','printing/uv-ink'],['glitter','coating/glitter'],['materials','coating/camai'],['blanks','coating/phoi']]){route(old);assert(location.hash==='#'+now,'legacy '+old)}
console.log('Parent/subcategory filters, active tabs and legacy redirects passed');
import {taxonomy,categoryLabel,categoryRoute} from '../src/catalogue/taxonomy.js';
const {existsSync}=await import('node:fs');
assert(data.products.length===2821&&new Set(data.products.map(p=>p.id)).size===2821,'unique IDs');
for(const p of data.products){const c=taxonomy.find(t=>t.id===p.categoryId);assert(c&&(!c.children?p.subcategoryId===null:c.children.some(t=>t.id===p.subcategoryId)),'hierarchy '+p.id);assert(categoryLabel(p)===p.category,'label '+p.id);route('p/'+p.id);assert(node('app').innerHTML.includes('href="#'+categoryRoute(p)+'"'),'detail category '+p.id)}
for(const a of Object.values(data).filter(a=>a!==data.products).flat()){if(a.imageUrl)assert(existsSync(new URL('../public'+a.imageUrl,import.meta.url)),'asset '+a.imageUrl)}
route('effects');assert(node('app').innerHTML.includes('href="#coating/glitter"'),'glitter CTA');
for(const e of ['Dẻo','Bóng','Nổi 3D','Ép nhũ','Ép nhung','Dạ quang','Giả Discharge','Ánh kim']){route('effect/'+encodeURIComponent(e));assert(ids().every(id=>official.some(p=>p.id===id&&p.effects.includes(e))),'effect pool '+e)}
route('coating/glitter');for(const label of ['Bộ sưu tập màu sắc','So sánh kết cấu hạt','Hình dạng hạt kim tuyến','Các lựa chọn mã kích thước','Ứng dụng kim tuyến trên thành phẩm'])assert(node('app').innerHTML.includes(label),'glitter content '+label);
console.log('Hierarchy, detail links, effect recommendation exclusion, image files and glitter content passed');

const mainSidebarRoutes=['home','products','effects','printing','coating','chemicals','tools'];
const sidebar=()=>node('chapters').innerHTML;
const sidebarRoutes=()=>[...sidebar().matchAll(/href="#([^"]+)"/g)].map(m=>m[1]);
const activeSidebarRoutes=()=>[...sidebar().matchAll(/class="active" href="#([^"]+)"/g)].map(m=>m[1]);
const assertSidebar=expected=>{assert(JSON.stringify(sidebarRoutes())===JSON.stringify(mainSidebarRoutes),'flat sidebar routes');assert(JSON.stringify(activeSidebarRoutes())===JSON.stringify(expected==='review'?[]:[expected]),'single active chapter '+expected);assert(node('reviewLink').classList.contains('active')===(expected==='review'),'review state '+expected);assert(!/toc-sub|<details|<summary|aria-expanded/.test(sidebar()),'no nested sidebar UI')};
for(const r of ['home','products','effects','chemicals','tools','review']){route(r);assertSidebar(r)}
for(const [parent,subs] of [['printing',['water-based','solvent-based','uv-ink']],['coating',['glitter','camai','phoi']]]){
 for(const sub of subs){route(parent+'/'+sub);assertSidebar(parent);assert(node('app').innerHTML.includes('href="#'+parent+'/'+sub+'" aria-current="page"'),'active deep-link '+sub);assert((node('app').innerHTML.match(/aria-current="(?:page|false)"/g)||[]).length===3,'three content tabs '+parent)}
 route(parent);assert(location.hash==='#'+parent+'/'+subs[0],'parent sidebar default '+parent);assertSidebar(parent);assert(node('app').innerHTML.includes('href="#'+parent+'/'+subs[0]+'" aria-current="page"'),'default tab '+parent)
 const record=data.products.find(p=>p.subcategoryId===subs[2]);route('p/'+record.id);assertSidebar(parent);
}
console.log('Flat eight-item sidebar, single active state, defaults, direct links and all six tab transitions passed');

const sidebarCss=await readFile(new URL('../src/styles/editorial.css',import.meta.url),'utf8');
for(const selector of ['#toc #chapters .toc-sub','#toc #chapters a[href^="#printing/"]','#toc #chapters a[href^="#coating/"]'])assert(sidebarCss.includes(selector),'legacy sidebar fallback '+selector);
assert(/#toc #chapters a\[href\^="#coating\/"\]\{display:none!important\}/.test(sidebarCss),'fallback hide declaration');
console.log('Scoped sidebar CSS fallback verified');

assert(!Object.hasOwn(INK_COLOR_SWATCHES,'Hồng Magenta'),'no standalone Magenta swatch');
assert(detectInkColor('SKU','Hồng Magenta')==='Hồng','legacy Magenta metadata merged');
const magentaNames=['Mực in ZY PPG 309 ht Resisting Magenta','Mực in ZY SA 3038 ht Resisting Magenta','VIC INK 580 Magenta'];
route('printing/solvent-based');
assert(node('app').innerHTML.includes('<strong>Hồng</strong><span>10 sản phẩm</span>'),'solvent pink count 10');
assert(!node('app').innerHTML.includes('Hồng Magenta'),'no Magenta color option or card');
chooseWaterColor('Hồng');assert(ids().length===10,'10 filtered pink products');
for(const name of magentaNames){const p=data.products.find(p=>p.name===name);assert(p&&ids().includes(p.id),'pink list includes '+name);route('p/'+p.id);assert(node('app').innerHTML.includes('<dd>Hồng</dd>'),'pink detail '+name);route('printing/solvent-based');chooseWaterColor('Hồng')}
route('printing/water-based');assert(node('app').innerHTML.includes('<strong>Hồng</strong><span>9 sản phẩm</span>'),'water pink count 9');
assert(!node('app').innerHTML.includes('Hồng Magenta'),'water no Magenta color');
route('products');assert(!node('app').innerHTML.includes('Hồng Magenta'),'A-Z no Magenta color filter');
console.log('Magenta merged into Pink: solvent 10, water 9; original names and explicit other metadata retained');
