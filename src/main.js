import {startCatalogue} from './catalogue/runtime.js';
import {loadCatalogueData} from './services/data.js';
loadCatalogueData().then(startCatalogue).catch(error=>{console.error(error);document.getElementById('app').textContent='Không thể tải catalogue. Vui lòng tải lại trang.'});
