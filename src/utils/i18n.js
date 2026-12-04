import vi from '../locales/vi.js';
import en from '../locales/en.js';
import {esc} from './helpers.js';
const KEY='phuoc-ty-language', dictionaries={vi,en};
let selected='vi';
try { if(localStorage.getItem(KEY)==='en') selected='en'; } catch {}
export const language=()=>selected;
export function setLanguage(value){selected=value==='en'?'en':'vi';try{localStorage.setItem(KEY,selected)}catch{}}
export function t(key,params={},lang=selected){const text=dictionaries[lang]?.[key]??vi[key];if(text===undefined)throw new Error('Missing translation: '+key);return text.replace(/\{(\w+)\}/g,(_,k)=>String(params[k]??''));}
const valueKeys=new Map(Object.entries(vi).filter(([k])=>k.startsWith('color.')||k.startsWith('effect.')).map(([k,v])=>[v,k]));
export const localize=(value,lang=selected)=>valueKeys.has(value)?t(valueKeys.get(value),{},lang):value;
export const categoryLabel=item=>item?(selected==='en'?item.en:item.vi):'';
export const secondary=(en,cls='',tag='small')=>selected==='vi'&&en?`<${tag}${cls?' class="'+cls+'"':''}>${esc(en)}</${tag}>`:'';
export const countLabel=n=>new Intl.NumberFormat(selected==='en'?'en-US':'vi-VN').format(n)+(selected==='vi'?' sản phẩm':n===1?' product':' products');
export function applyStaticLanguage(){
 document.documentElement.lang=selected;
 document.title=t('meta.title');
 document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n)});
 document.querySelectorAll('[data-i18n-label]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.i18nLabel)));
 document.querySelectorAll('[data-language]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.language===selected)));
 const review=document.getElementById('reviewLink');if(review)review.innerHTML=esc(t('navigation.review'))+secondary('Products Requiring Confirmation','chapter-english');
 document.querySelector?.('meta[name="description"]')?.setAttribute('content',t('meta.description'));
 document.querySelector?.('meta[property="og:description"]')?.setAttribute('content',t('meta.ogDescription'));
}
