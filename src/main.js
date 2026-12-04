import {t,applyStaticLanguage} from './utils/i18n.js';
import {startCatalogue} from './catalogue/runtime.js';
import {loadCatalogueData} from './services/data.js';
applyStaticLanguage();
loadCatalogueData().then(startCatalogue).catch(error=>{console.error(error);document.getElementById('app').textContent=t('error.load')});
