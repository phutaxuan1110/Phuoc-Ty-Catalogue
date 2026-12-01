import {readFile} from 'node:fs/promises';
import {startCatalogue} from '../src/catalogue/runtime.js';
const data=Object.fromEntries(await Promise.all(['products','photoAssets','glitterAssets','glitterReferenceAssets','glitterSwatchAssets'].map(async n=>[n,JSON.parse(await readFile(new URL('../src/data/'+n+'.json',import.meta.url)))])));
const nodes=new Map();function node(id){if(!nodes.has(id))nodes.set(id,{innerHTML:'',textContent:'',style:{},classList:{add(){},remove(){},toggle(){}},addEventListener(){},insertAdjacentHTML(_,s){this.innerHTML+=s},querySelectorAll(){return []},querySelector(){return null},scrollIntoView(){}});return nodes.get(id)}
const listeners={};globalThis.window=globalThis;globalThis.addEventListener=(k,f)=>{listeners[k]=f};globalThis.document={getElementById:node,addEventListener(){},querySelectorAll(){return []},querySelector(){return null},body:node('body'),documentElement:node('html')};globalThis.location={hash:'#home'};globalThis.localStorage={getItem(){return null},setItem(){}};globalThis.scrollTo=()=>{};globalThis.requestAnimationFrame=f=>f();
startCatalogue(data);for(const route of ['home','finder','effects','effect/Kim tuyến','ink/0','ink/1','ink/2','glitter','materials','chemicals','tools','blanks','products','review','p/'+data.products[0].id,'favorites','compare','quote/'+data.products[0].id]){location.hash='#'+route;listeners.hashchange();if(!node('app').innerHTML)throw Error(route);console.log('Rendered',route)}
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
route('ink/0');setFilter('q','Blue');assert(ids().length>0,'query');setFilter('color','Xanh dương');assert(ids().every(id=>data.products.find(p=>p.id===id).color==='Xanh dương'),'combined filter');clearProductFilters();assert(markup().includes('91 sản phẩm'),'reset');
const first=ids()[0];toggle('favorites',first);assert(markup().includes(`aria-pressed="true" onclick="toggle('favorites','${first}')`),'favorite');
globalThis.alert=()=>{};for(const id of ids().slice(0,5))toggle('compare',id);assert(node('tray').innerHTML.includes('4/4'),'compare limit');
route('glitter');const size=data.products.find(p=>p.category==='Kim tuyến'&&p.sizeHint).sizeHint;glitterSize(size);assert(ids().length&&ids().every(id=>data.products.find(p=>p.id===id).sizeHint===size),'size filter');
console.log('Combined filtering, reset, favorites, comparison limit and size filter passed');
