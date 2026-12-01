export const taxonomy = [
 {id:'printing',label:'Sản phẩm in (Printing)',route:'printing',children:[{id:'water-based',label:'Sản phẩm gốc nước'},{id:'solvent-based',label:'Sản phẩm gốc dầu (dung môi)'},{id:'uv-ink',label:'Mực in gốc UV'}]},
 {id:'coating',label:'Sản phẩm phủ & tạo hiệu ứng (Coating)',route:'coating',children:[{id:'glitter',label:'Kim tuyến (Glitter)'},{id:'camai',label:'Camai'},{id:'phoi',label:'Phôi'}]},
 {id:'adhesives',label:'Keo & hóa chất phụ trợ',route:'chemicals'},
 {id:'printing-supplies',label:'Vật tư & dụng cụ ngành in',route:'tools'},
 {id:'review',label:'Sản phẩm cần xác nhận',route:'review'}
];
export const chapters=[['home','Bìa catalogue'],['products','Tổng hợp sản phẩm A–Z'],['effects','Thư viện hiệu ứng thành phẩm'],...taxonomy.filter(c=>c.id!=='review').map(c=>[c.route,c.label])];
export const category = id=>taxonomy.find(c=>c.id===id);
export function categoryLabel(p){const c=category(p.categoryId);return (c?.children?.find(t=>t.id===p.subcategoryId)?.label||c?.label||category('review').label)}
export function categoryRoute(p){const c=category(p?.categoryId);return c?(p.subcategoryId?c.route+'/'+p.subcategoryId:c.route):'products'}
export function matchesCategory(p,id){return !id||p.categoryId===id||p.subcategoryId===id}
export function canonicalRoute(route){
 const [r,v]=route.split('/');
 if(r==='finder'||r==='wizard')return 'products';
 if(r==='ink'||r==='colors')return 'printing/'+(category('printing').children[Number(v)||0]?.id||'water-based');
 if(r==='glitter')return 'coating/glitter';
 if(r==='materials')return 'coating/camai';
 if(r==='blanks')return 'coating/phoi';
 const c=taxonomy.find(c=>c.route===r&&c.children);
 if(c)return c.route+'/'+(c.children.find(s=>s.id===v)||c.children[0]).id;
 return route;
}
