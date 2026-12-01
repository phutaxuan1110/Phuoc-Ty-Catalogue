// Derived display values only: never mutate approved product records.
export const INK_COLOR_SWATCHES=Object.freeze({'Đen':'#23282b','Trắng':'#f4f3ed','Xanh dương':'#3067a6','Đỏ':'#bb3440','Vàng':'#dfb82c','Xanh lá':'#36815c','Cam':'#e8783c','Hồng':'#d15c97','Tím':'#7450a1','Nâu':'#85583e','Đỏ Bordeaux':'#70283f','Xám':'#85858a','Xanh navy':'#182b55','Xanh Cyan':'#00a9cb','Bạc':'#b9bec5'});
const normalize=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/gi,'d').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
// Specific compound names first. Explicit existing metadata is authoritative.
const rules=[
 ['Đỏ Bordeaux', ['bordeaux','burgundy','do bordeaux','do ruou vang']],
 ['Xanh navy',['navy blue','dark blue','xanh navy','xanh duong dam','navy']],
 ['Xanh Cyan',['cyan','xanh cyan']],['Hồng',['magenta','hong magenta']],
 ['Tím',['xanh tim','violet reddish']],['Cam',['do cam','orange red']],['Đỏ',['rose red','rosy red','ruby red','dark red','deep red','do co']],
 ['Hồng',['hong canh sen','hong sen','candy pink','light pink','rose pink']],
 ['Xanh dương',['xanh duong','xanh lam','sky blue','royal blue','sea blue','emerald blue','ultramarine blue','ultramarine','sapphire','blue']],
 ['Xanh lá',['xanh la','xanh luc','emerald green','green']],
 ['Vàng',['vang chanh','vang nghe','golden yellow','lemon yellow','deep yellow','yellow','vang']],
 ['Trắng',['trang','white']],['Đen',['den','black']],['Xám',['xam','grey','gray']],
 ['Nâu',['nau','brown']],['Tím',['tim','purple','violet']],['Cam',['orange','organge','tangerine','cam']],
 ['Hồng',['pink','rose','hong']],['Đỏ',['red','rubine','do']],['Bạc',['silver','bac']]
];
export function detectInkColor(name,existing=''){
 if(existing && String(existing).trim()){const value=String(existing).trim();return ['magenta','hong magenta'].includes(normalize(value))?'Hồng':value;}
 const text=' '+normalize(name)+' ';
 for(const [color,terms] of rules)if(terms.some(term=>text.includes(' '+term+' ')))return color;
 return '';
}
