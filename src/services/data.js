const sources = import.meta.glob('../data/{products,taxonomy,photoAssets,glitterAssets,glitterReferenceAssets,glitterSwatchAssets}.json', { eager:true, import:'default' });
export async function loadCatalogueData(){return Object.fromEntries(Object.entries(sources).map(([path,data])=>[path.split('/').pop().replace('.json',''),data]));}
