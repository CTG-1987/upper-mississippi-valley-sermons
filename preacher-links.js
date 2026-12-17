/* Clickable preacher names (flag link_preacher_names). Links a sermon's preacher to preachers.html#<slug> on pages drawn by JavaScript. */
(function(){
var M={"g":{"Pastor J.T. Bean":"j-t-bean","Pastor J. T. Bean":"j-t-bean","Pastor Craig Sipes":"craig-sipes","Aubrey Krueger":"aubrey-krueger","Don Beebe":"don-beebe","Pastor Luke Schouten":"luke-schouten","Pastor Mark Morris":"mark-morris","Pastor Servant James McKinney":"servant-james-mckinney","Dr. Preston R. Winfrey":"preston-r-winfrey","Pastor Andy Smith":"andy-smith","Pastor Rick Williams":"rick-williams","Pastor Jeremy Van Genderen":"jeremy-van-genderen","Pastor Jeremy VanGenderen":"jeremy-van-genderen","Pastor Chris Meester":"chris-meester","Pastor Craig Harris":"craig-harris","Pastor Kyle Barton":"kyle-barton","Pastor Mike Brost":"mike-brost","Pastor Scott Summers":"scott-summers","Pastor Ron Lugten":"ron-lugten","Randy Aalderks":"randy-aalderks","Pastor Doug Evenhouse":"doug-evenhouse","Joel Rohde":"joel-rohde","Rev. Joel Rohde":"joel-rohde","Doug Petersma":"doug-petersma","Tim Schneckloth":"tim-schneckloth","Pamela Rohde":"pamela-rohde","Dave Goy":"dave-goy","Mark Bowers":"mark-bowers","Mandy Rahn":"mandy-rahn","Pastor Rod Dye":"rod-dye","Brian Akker":"brian-akker","Pastor Brian Akker":"brian-akker","Pastor Brion Brooks":"brion-brooks","Pastor Mike Durham":"mike-durham","Scott Stephan":"scott-stephan","Pastor Scott Stephan":"scott-stephan","Josh Furrow":"josh-furrow","Mike Ankrom":"mike-ankrom","John Dail":"john-dail","Nate Johnson":"nate-johnson","Laura Wessels":"laura-wessels","Pastor Kent Landhuis":"kent-landhuis","Rev. Kent Landhuis":"kent-landhuis","Pastor Steve Poole":"steve-poole","Pastor Leah Carolan":"leah-carolan","Wil Treftz":"wil-treftz","Pastor Wil Treftz":"wil-treftz","Dave Harms":"dave-harms","Kamdon Hoppenworth":"kamdon-hoppenworth","Ron Bartlett":"ron-bartlett","Erran Miller":"erran-miller","Kolbon Hoppenworth":"kolbon-hoppenworth","Chad Buss":"chad-buss","Jimmy Meyer":"jimmy-meyer","Alex Pollock":"alex-pollock","Colton Stephens":"colton-stephens","Klay Hoppenworth":"klay-hoppenworth","Daniel Shafer":"daniel-shafer","Pastor Ed Baker":"ed-baker","Pastor Matt Beers":"matt-beers","Pastor Treye Schupbach":"treye-schupbach","Rev. Christian Dove":"christian-dove","Rev. Marshaundus Robinson":"marshaundus-robinson","Rev. Dr. Marshaundus Robinson":"marshaundus-robinson","Pastor Emeritus Gary Van Heukelom":"emeritus-gary-van-heukelom","Rev. Dr. Joseph Lear":"joseph-lear","Pastor Jeff Knouse":"jeff-knouse","Meldon Vos":"meldon-vos"},"c":{"Thorn Creek Reformed Church":{"Pastor Mark":"mark-thorn-creek-reformed-church"},"Trinity Reformed Church (Allison)":{"Pastor Jeremy":"jeremy-trinity-reformed-church-allison","Pastor Chris":"chris-trinity-reformed-church-allison","Pastor Kyle":"kyle-trinity-reformed-church-allison","Pastor Craig":"craig-trinity-reformed-church-allison"},"North Ridge Community Church":{"Pastor Doug":"doug-north-ridge-community-church"},"Emmanuel Reformed Church":{"Pastor Luke":"luke-emmanuel-reformed-church","Pastor Ken":"ken-emmanuel-reformed-church"},"CrossView Church":{"Pastor Scott":"scott-crossview-church"},"Trinity Reformed Church (Pella)":{"Pastor Chris":"chris-trinity-reformed-church-pella"},"Cedar Hills Community Church":{"Pastor Kent":"kent-cedar-hills-community-church"},"Bethel Reformed Church":{"Pastor Wil":"wil-bethel-reformed-church","Pastor Treye":"treye-bethel-reformed-church","Pastor Scott":"scott-bethel-reformed-church"},"New Life Community Church":{"Pastor Thomas":"thomas-new-life-community-church"}},"n":["Morning Star Church","Spring Valley Reformed Church","Vida de Reino Church","Ebenezer Reformed Church","New Life Church (Fruitland Park)","New Life Church (Fenton)","First Reformed Church (Bristow)","Thorn Creek Reformed Church","Grace Community Church (Clinton)","New Life Community Church","Trinity Reformed Church (Allison)","Dumont Reformed Church","Wellsburg Reformed Church","North Ridge Community Church","Emmanuel Reformed Church","First Reformed Church (Fulton)","CrossView Church","Rolling Hills Community Church","First Reformed Church (Sully)","Trinity Reformed Church (Pella)","Cedar Hills Community Church","Washington Reformed Church","First Reformed Church (Aplington)","Bethel Reformed Church"]},G=M.g,C=M.c;
var BASE=/\/(churches|songs|s)\/[^\/]*$/.test(location.pathname)?'../':'';
function slug(church,name){name=String(name||'').replace(/\s+/g,' ').trim();if(!name)return '';var V=[name,name.replace(/\u2019/g,"'"),name.replace(/'/g,'\u2019')];for(var i=0;i<V.length;i++){var nm=V[i];if(church&&C[church]&&C[church][nm])return C[church][nm];if(G[nm])return G[nm];}return '';}
function mk(sl,text){var a=document.createElement('a');a.className='plink';a.href=BASE+'preachers.html#'+sl;a.textContent=text;
  a.addEventListener('click',function(e){e.stopPropagation();});return a;}
function h1(){var t=document.querySelector('header h1');return t?t.textContent.trim():'';}
function churchOf(elm){
  var card=elm.closest?elm.closest('.rc,tr,li'):null;
  if(card){var c=card.querySelector('.rch,td.church');if(c&&c.textContent.trim())return c.textContent.trim();
    var sm=card.querySelector('small');if(sm){var ps=sm.textContent.split(' \u00b7 ');if(ps.length>=3)return ps[1].trim();}
    var g=card.closest('details.calgrp');if(g){var sb=g.querySelector('summary b');if(sb)return sb.textContent.trim();}}
  var d=elm.closest?elm.closest('details.ser'):null;
  if(d){var h=d.previousElementSibling;while(h&&h.tagName!=='H2')h=h.previousElementSibling;if(h)return h.textContent.trim();}
  if(/\/churches\/[^\/]*$/.test(location.pathname))return h1();
  return '';}
function linkRm(d){
  if(d.querySelector('a.plink')||d.className!=='rm')return;
  var f=d.firstChild;if(!f||f.nodeType!==3)return;
  var v=f.nodeValue,name,pre='';
  if(v.indexOf('Pastor: ')===0){pre='Pastor: ';name=v.slice(8);}
  else{name=v;var cut=name.indexOf(' \u00b7 ');if(cut>=0)name=name.slice(0,cut);}
  if(!name.trim())return;
  var sl=slug(churchOf(d),name);if(!sl)return;
  var rest=v.slice(pre.length+name.length),a=mk(sl,name);
  f.nodeValue=pre;
  if(rest){var rn=document.createTextNode(rest);d.insertBefore(rn,f.nextSibling);d.insertBefore(a,rn);}else d.insertBefore(a,f.nextSibling);
}
function linkTd(td){if(td.querySelector('a.plink'))return;var name=td.textContent;if(!name.trim()||td.childNodes.length!==1)return;
  var tr=td.parentNode,c=tr.querySelector?tr.querySelector('td.church'):null;var sl=slug(c?c.textContent.trim():'',name);if(!sl)return;
  td.textContent='';td.appendChild(mk(sl,name));}
function linkTail(elm,needChurch){
  if(elm.querySelector('a.plink')||elm.querySelector('a[href*="preachers.html#"]'))return;
  var last=elm.lastChild;if(!last||last.nodeType!==3)return;var v=last.nodeValue,i=v.lastIndexOf(' \u00b7 ');if(i<0)return;
  var name=v.slice(i+3);if(!name.trim())return;
  var ch='';if(needChurch){var a0=elm.querySelector('a[href*="churches/"]');ch=a0?a0.textContent.trim():'';}else ch=churchOf(elm);
  var sl=slug(ch,name);if(!sl)return;last.nodeValue=v.slice(0,i+3);elm.appendChild(mk(sl,name));}
function scan(root){if(!root||!root.querySelectorAll)return;var n,i;
  n=root.querySelectorAll('td.pastor');for(i=0;i<n.length;i++)linkTd(n[i]);
  n=root.querySelectorAll('div.rm');for(i=0;i<n.length;i++)linkRm(n[i]);
  n=root.querySelectorAll('ul.sgx li small');for(i=0;i<n.length;i++)linkTail(n[i],false);
  n=root.querySelectorAll('p.meta');for(i=0;i<n.length;i++)linkTail(n[i],true);}
var pend=false;function later(){if(pend)return;pend=true;setTimeout(function(){pend=false;try{scan(document);}catch(e){}},0);}
function start(){var st=document.createElement('style');
  st.textContent='a.plink{color:var(--link);text-decoration:underline;text-decoration-style:dotted;text-underline-offset:2px;-webkit-tap-highlight-color:rgba(128,128,128,.25)}a.plink:hover,a.plink:focus-visible{text-decoration-style:solid}';
  (document.head||document.documentElement).appendChild(st);
  try{scan(document);}catch(e){}
  if(window.MutationObserver)new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var a=ms[i].addedNodes;for(var j=0;j<a.length;j++){if(a[j].nodeType===1&&!(a[j].classList&&a[j].classList.contains('plink'))){later();return;}}}}).observe(document.body,{childList:true,subtree:true});}
function reveal(){if(!/preachers\.html$/.test(location.pathname)||!location.hash||location.hash.length<2)return;setTimeout(function(){var v=document.getElementById('view'),h=v&&v.querySelector('h2');
  if(!h||!/\u2014/.test(h.textContent))return;var r=h.getBoundingClientRect();if(r.top>window.innerHeight*0.4||r.top<0){try{h.scrollIntoView({block:'start'});window.scrollBy(0,-12);}catch(e){h.scrollIntoView();}}
  h.style.scrollMarginTop='12px';h.style.background='var(--soft)';h.style.borderRadius='8px';h.style.padding='4px 8px';h.style.marginLeft='-8px';h.setAttribute('tabindex','-1');},60);}
window.addEventListener('hashchange',reveal);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){start();reveal();});else{start();reveal();}
})();
