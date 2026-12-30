import {unitById} from './course.js';
import {getSession} from './encounters.js';
import {publicPage,publicRoute,publicSidebar} from './public-course.js';
import {conceptHtml,glossaryResults,libraryResults} from './render.js';
import {isAuthorView,setAuthorMode} from './visual-schemas.js';

const $=selector=>document.querySelector(selector);
const main=$('#main');
const sidebar=$('#sidebar');
const menu=$('#course-menu-toggle');
const conceptDialog=$('#concept-dialog');
let origin=null,dialogReturn=null,sectionFrame=null;

if(isAuthorView(location)){
 setAuthorMode(true);
 $('footer').insertAdjacentHTML('beforeend',' <a href="#galeria-visual">Galería visual · vista de autor</a>');
}

function setMenu(open){
 document.body.dataset.courseMenu=open?'open':'closed';
 menu.setAttribute('aria-expanded',String(open));
}

function activeSection(tone){
 for(const shortcut of main.querySelectorAll('.class-bar [data-section-tone]')){
  if(shortcut.dataset.sectionTone===tone)shortcut.setAttribute('aria-current','location');
  else shortcut.removeAttribute('aria-current');
 }
}

function observeSections(){
 const bar=main.querySelector('.class-bar'),sections=[...main.querySelectorAll('[data-class-section]')];
 if(!bar||!sections.length)return;
 const current=sections.findLast(section=>section.getBoundingClientRect().top<=Math.max(0,bar.getBoundingClientRect().bottom)+24)||sections[0];
 activeSection(current.dataset.classSection);
}

function focusSection(id){
 const target=document.getElementById(id);
 if(!target)return;
 target.tabIndex=-1;
 target.style.scrollMarginTop=`${(main.querySelector('.class-bar')?.getBoundingClientRect().height||0)+16}px`;
 target.focus({preventScroll:true});
 target.scrollIntoView({block:'start'});
 activeSection(target.closest('[data-class-section]')?.dataset.classSection);
}

function render(){
 const route=publicRoute(location.hash),scroll=sidebar.scrollTop;
 if(route.redirect)history.replaceState(null,'',route.redirect);
 if(route.page==='semana')origin=getSession(route.week,route.encounter);
 if(route.page==='inicio')origin=null;
 main.innerHTML=publicPage(route,origin);
 sidebar.innerHTML=publicSidebar(route,origin);
 sidebar.scrollTop=scroll;
 setMenu(false);
 const heading=main.querySelector('h1')||main;
 document.title=`${route.page==='semana'?origin.title:route.unit?unitById[route.unit].title:heading.textContent} · Alejandro Córdova`;
 if(route.section==='actividad')focusSection('activity-title');
 else{
  scrollTo(0,0);
  heading.tabIndex=-1;
  heading.focus({preventScroll:true});
 }
 observeSections();
}

function closeRecap(restoreFocus=false){
 const recap=main.querySelector('.class-recap[open]');
 if(!recap)return false;
 recap.open=false;
 if(restoreFocus)recap.querySelector('summary').focus();
 return true;
}

function openConcept(control){
 dialogReturn=control;
 conceptDialog.innerHTML=conceptHtml(control.dataset.concept);
 const body=document.createElement('div');
 body.className='dialog-body';
 while(conceptDialog.children.length>1)body.append(conceptDialog.children[1]);
 conceptDialog.append(body);
 conceptDialog.showModal();
 body.scrollTop=0;
}

function refreshLibrary(){
 const form=$('#library-filters');
 $('#library-results').innerHTML=libraryResults(Object.fromEntries(new FormData(form)));
}

function refreshGlossary(){
 const form=$('#glossary-filters');
 $('#glossary-results').innerHTML=glossaryResults(Object.fromEntries(new FormData(form)));
}

document.addEventListener('input',event=>{
 if(event.target.id==='library-query')refreshLibrary();
 if(event.target.id==='glossary-query')refreshGlossary();
});
document.addEventListener('change',event=>{
 if(event.target.matches('#library-filters select'))refreshLibrary();
 if(event.target.matches('#glossary-filters select'))refreshGlossary();
});
document.addEventListener('submit',event=>{
 if(event.target.getAttribute('id')==='library-filters'){event.preventDefault();refreshLibrary();return;}
 if(event.target.getAttribute('id')==='glossary-filters'){event.preventDefault();refreshGlossary();}
});

document.addEventListener('click',event=>{
 const {target}=event;
 if(!target.closest('.class-recap'))closeRecap();
 const concept=target.closest('[data-concept]');
 if(concept){openConcept(concept);return;}
 const link=target.closest('a[href^="#"]');
 if(link?.getAttribute('href')==='#main'){event.preventDefault();main.focus();return;}
 if(link&&link.getAttribute('href')===location.hash&&sidebar.contains(link))setMenu(false);
 const control=target.closest('[data-action]');
 if(!control)return;
 switch(control.dataset.action){
  case 'course-menu':setMenu(document.body.dataset.courseMenu!=='open');break;
  case 'show-index':{
   if(getComputedStyle(menu).display!=='none')setMenu(true);
   const summary=sidebar.querySelector('.side-unit[open]>summary')||sidebar.querySelector('.side-unit>summary');
   summary?.scrollIntoView({block:'nearest'});
   summary?.focus({preventScroll:true});
   break;
  }
  case 'focus-section':closeRecap();focusSection(control.dataset.target);break;
  case 'close-recap':closeRecap(true);break;
  case 'close-dialog':control.closest('dialog')?.close();break;
  case 'glossary-clear':{
   const form=$('#glossary-filters');
   for(const name of ['query','unit'])form.elements.namedItem(name).value='';
   refreshGlossary();
   form.elements.namedItem('query').focus();
   break;
  }
  case 'library-clear':{
   const form=$('#library-filters');
   const names=control.dataset.filter==='all'?['query','unit','kind','scope']:['scope'];
   for(const name of names)form.elements.namedItem(name).value='';
   refreshLibrary();
   form.elements.namedItem(names[0]).focus();
   break;
  }
 }
});

conceptDialog.addEventListener('close',()=>{if(dialogReturn?.isConnected)dialogReturn.focus({preventScroll:true});});
document.addEventListener('keydown',event=>{
 if(event.key!=='Escape'||conceptDialog.open)return;
 if(closeRecap(true)){event.preventDefault();return;}
 if(document.body.dataset.courseMenu==='open'){setMenu(false);menu.focus();}
});
window.addEventListener('scroll',()=>{
 if(sectionFrame!==null)return;
 sectionFrame=requestAnimationFrame(()=>{sectionFrame=null;observeSections();});
},{passive:true});
window.addEventListener('resize',observeSections);
window.addEventListener('hashchange',render);
render();
document.documentElement.dataset.appReady='true';
document.dispatchEvent(new Event('ad:ready'));
