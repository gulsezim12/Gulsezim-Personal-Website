const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=require('node:path').resolve(__dirname,'..')+'/';
const source=fs.readFileSync(root+'translations.js','utf8')+'\n'+fs.readFileSync(root+'script.js','utf8');
function boot(href, store, blocked=false){
 const node=(dataset={})=>({dataset,attrs:{},textContent:'',setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]},addEventListener(k,fn){this[k]=fn},classList:{toggle(){}},querySelectorAll(){return[]}});
 const buttons=['en','ru','kk'].map(lang=>node({lang})); const link=node();link.attrs.href='portfolio.html'; const nav=node(),menu=node(),html=node(),meta=node(),label=node({i18n:'skill_networks'});
 const loc=new URL(href);const context={URL,URLSearchParams,location:loc,history:{state:null,replaceState(s,t,url){loc.href=url.href}},localStorage:{getItem(){if(blocked)throw Error('blocked');return store.lang},setItem(k,v){if(blocked)throw Error('blocked');store.lang=v}},document:{documentElement:html,body:{dataset:{page:'home'}},getElementById(){return nav},querySelector(s){return s==='.menu'?menu:s.startsWith('meta')?meta:null},querySelectorAll(s){return s==='[data-lang]'?buttons:s==='a[href]'?[link]:s==='[data-i18n]'?[label]:[]},addEventListener(){}},window:{matchMedia(){return {addEventListener(){}}}}};
 vm.runInNewContext(source,context);return {html,buttons,link,loc,label};
}
let store={};let a=boot('https://example.test/index.html?lang=en',store);a.buttons[1].click();assert.equal(a.loc.search,'?lang=ru');assert.equal(a.link.attrs.href,'portfolio.html?lang=ru');assert.equal(store.lang,'ru');a=boot(a.loc.href,store);assert.equal(a.html.lang,'ru');assert.equal(a.label.textContent,'Компьютерные сети');a=boot('https://example.test/'+a.link.attrs.href,store);assert.equal(a.html.lang,'ru');console.log('PASS | Mocked JavaScript regression | switch, URL update, refresh and navigation');
a=boot('https://example.test/index.html?lang=ru',{},true);a.buttons[2].click();a=boot(a.loc.href,{},true);assert.equal(a.html.lang,'kk');console.log('PASS | Mocked storage failure | URL retains Kazakh with storage blocked');
a=boot('https://example.test/index.html?lang=invalid',{lang:'ru'});assert.equal(a.html.lang,'ru');console.log('PASS | Mocked invalid language | saved supported language used');
