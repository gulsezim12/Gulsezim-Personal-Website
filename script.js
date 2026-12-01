'use strict';
(() => {
 const supported = ['en','ru','kk'];
 const nav = document.getElementById('navigation');
 const menu = document.querySelector('.menu');
 const buttons = [...document.querySelectorAll('[data-lang]')];
 const setMenu = (open) => { nav.classList.toggle('open',open); menu.setAttribute('aria-expanded', String(open)); };
 function setLanguage(value, save = true) {
   const lang = supported.includes(value) ? value : 'en';
   const dict = TRANSLATIONS[lang];
   document.documentElement.lang = lang;
   document.title = (document.body.dataset.page === 'home' ? '' : dict[document.body.dataset.page] + ' — ') + dict.title;
   document.querySelectorAll('a[href]').forEach(a => { const h = a.getAttribute('href'); if (/^[a-z-]+\.html(?:\?lang=(?:en|ru|kk))?$/.test(h)) a.setAttribute('href',h.split('?')[0]+'?lang='+lang); });
   document.querySelector('meta[name="description"]').content = dict.description;
   document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = dict[el.dataset.i18n] ?? TRANSLATIONS.en[el.dataset.i18n] ?? ''; });
   document.querySelectorAll('[data-label]').forEach(el => el.setAttribute('aria-label',dict[el.dataset.label]));
   document.querySelectorAll('[data-alt]').forEach(el => el.alt = dict[el.dataset.alt]);
   buttons.forEach(b => b.setAttribute('aria-pressed',String(b.dataset.lang === lang)));
   if(save) {
     try { localStorage.setItem('gulsezim-language',lang); } catch { /* preference is optional */ }
     try {
       const url = new URL(location.href);
       url.searchParams.set('lang',lang);
       history.replaceState(history.state,'',url);
     } catch { /* links still carry the selected language */ }
   }
 }
 let saved = 'en';
 try { saved = localStorage.getItem('gulsezim-language') || 'en'; } catch { /* use English */ }
 const requested = new URLSearchParams(location.search).get('lang');
 setLanguage(supported.includes(requested) ? requested : saved,true);
 buttons.forEach(b => b.addEventListener('click',() => setLanguage(b.dataset.lang)));
 menu.addEventListener('click',() => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
 nav.querySelectorAll('a').forEach(a => a.addEventListener('click',() => setMenu(false)));
 document.addEventListener('keydown',e => { if(e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); } });
 const mq = window.matchMedia('(max-width: 850px)');
 mq.addEventListener('change',() => setMenu(false));
 const portrait = document.querySelector('.portrait-frame img');
 const fallback = () => { portrait.hidden = true; const el = document.querySelector('.portrait-fallback'); el.removeAttribute('aria-hidden'); el.setAttribute('role','img'); el.setAttribute('aria-label',TRANSLATIONS[document.documentElement.lang].photo); el.dataset.label = 'photo'; };
 if(portrait) { portrait.addEventListener('error',fallback); if(portrait.complete && !portrait.naturalWidth) fallback(); }
})();
