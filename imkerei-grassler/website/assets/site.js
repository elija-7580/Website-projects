const BIENE='<svg viewBox="-20 -16 40 30" aria-hidden="true"><g class="fluegel"><ellipse cx="-3" cy="-8" rx="7" ry="5" fill="#fff" fill-opacity=".8" stroke="#3a2410" stroke-width="1"/><ellipse cx="4" cy="-8.5" rx="6" ry="4.5" fill="#fff" fill-opacity=".8" stroke="#3a2410" stroke-width="1"/></g><path d="M-12 2l-5 1 5 1z" fill="#3a2410"/><ellipse cx="0" cy="2" rx="12" ry="8" fill="#efa51a" stroke="#3a2410" stroke-width="1.4"/><path d="M-4.5-5v14.5M2.5-5.5v15" stroke="#3a2410" stroke-width="3"/><circle cx="12" cy="1" r="5" fill="#3a2410"/><circle cx="13.6" cy="-.4" r="1.3" fill="#fff"/></svg>';
const BLUETE=(x,y,s,c)=>`<g class="bl"><path d="M${x} ${y+40}q-2-24 0-40" stroke="#6f7f34" stroke-width="2.2" fill="none"/><path d="M${x} ${y+28}q-14-4-16-14q12 0 16 14z" fill="#8a9a45"/><g transform="translate(${x} ${y}) scale(${s})">${[0,72,144,216,288].map(r=>`<ellipse cx="0" cy="-9" rx="5.5" ry="9" transform="rotate(${r})" fill="${c}" stroke="#3a2410" stroke-opacity=".35"/>`).join('')}<circle r="5" fill="#efa51a" stroke="#3a2410" stroke-opacity=".5"/></g></g>`;
function bienenFuellen(main,ruhig){
 if(ruhig)return;
 main.querySelectorAll('[data-bienen]').forEach(el=>{if(el.querySelector('.flugraum'))return;const f=document.createElement('div');f.className='flugraum';f.setAttribute('aria-hidden','true');f.innerHTML=el.dataset.bienen.split(',').map(b=>`<div class="biene ${b}"><span>${BIENE}</span></div>`).join('');el.prepend(f);});
}
function parallax(main,ruhig){
 const band=main.querySelector('.landschaft');if(!band||ruhig)return;
 const ebenen=[...band.querySelectorAll('.ebene')];let lauf=false;
 const rechne=()=>{lauf=false;const r=band.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const d=(innerHeight-r.top)/(innerHeight+r.height)-.5;ebenen.forEach(e=>{e.style.transform=`translateY(${(d*(+e.dataset.tiefe||0)).toFixed(1)}px)`;});};
 addEventListener('scroll',()=>{if(!lauf){lauf=true;requestAnimationFrame(rechne);}},{passive:true});rechne();
}
function hoverBienen(main,ruhig){
 if(ruhig||!matchMedia('(hover: hover)').matches)return;
 main.querySelectorAll('.product-teaser .text-link,.product-request,.neu-streifen,.paket .text-link').forEach(a=>{
  a.classList.add('hb-wirt');
  a.addEventListener('mouseenter',()=>{if(a.querySelector('.hb'))return;const w=a.offsetWidth,h=a.offsetHeight;const zx=Math.max(w-14,20),zy=Math.min(h/2-12,-4);
   const b=document.createElement('span');b.className='hb';b.setAttribute('aria-hidden','true');b.innerHTML=BIENE;
   b.style.offsetPath=`path("M -40 ${h+10} C ${w*.2} -60, ${w*.55} ${h+30}, ${w*.7} ${-24} S ${zx+30} ${zy-30}, ${zx} ${zy}")`;
   a.append(b);b.addEventListener('animationend',()=>b.remove());});
 });
}
function zaehler(){
 const bar=document.querySelector('.preview-bar');if(!bar)return;bar.querySelector('.zaehler')?.remove();
 const n=document.querySelectorAll('main .platzhalter, main .fehlt').length;if(!n)return;
 const z=document.createElement('span');z.className='zaehler';z.innerHTML=`· <a href="fuer-thiemo.html">${n} Platzhalter auf dieser Seite</a>`;bar.append(z);
}
function karte(main){
 const pins=main.querySelectorAll('.karte .pin');if(!pins.length)return;
 const waehle=id=>{main.querySelectorAll('.karte .pin,.orte-liste>li').forEach(e=>e.classList.toggle('aktiv',e.dataset.ort===id));};
 pins.forEach(p=>{p.addEventListener('click',()=>{waehle(p.dataset.ort);const li=main.querySelector(`.orte-liste>li[data-ort="${p.dataset.ort}"]`);if(li&&matchMedia('(max-width:800px)').matches)li.scrollIntoView({behavior:'smooth',block:'center'});});p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();p.dispatchEvent(new Event('click'));}});});
 main.querySelectorAll('.orte-liste>li[data-ort]').forEach(li=>li.addEventListener('mouseenter',()=>waehle(li.dataset.ort)));
}
/* Zeiger (Maus oder Finger) – gemeinsam für Bienen und Bär */
const zeiger={x:-1e4,y:-1e4,v:0,t:0,maus:false,drin:false};
(()=>{let lx=0,ly=0,lt=0;const neu=e=>{const n=performance.now(),dt=Math.max(n-lt,1);zeiger.v=Math.hypot(e.clientX-lx,e.clientY-ly)/dt;lx=zeiger.x=e.clientX;ly=zeiger.y=e.clientY;lt=zeiger.t=n;zeiger.maus=e.pointerType==='mouse';zeiger.drin=true;};
 addEventListener('pointermove',neu,{passive:true});addEventListener('pointerdown',e=>{neu(e);antippen(e.clientX,e.clientY);},{passive:true});
 document.documentElement.addEventListener('mouseleave',()=>{zeiger.drin=false;});})();
function antippen(x,y){const n=performance.now();for(const b of bienen){const R=b.r.getBoundingClientRect(),bx=R.left+b.x,by=R.top+b.y,d=Math.hypot(bx-x,by-y);if(d<48){const w=Math.atan2(by-y,bx-x)||-1.2;b.tx=b.x+Math.cos(w)*220;b.ty=b.y+Math.sin(w)*220-60;b.flucht=n+1100;b.el.classList.remove('kreisel');void b.el.offsetWidth;b.el.classList.add('kreisel');setTimeout(()=>b.el.classList.remove('kreisel'),800);}}}
function zeigerAktiv(){return zeiger.drin&&(zeiger.maus||performance.now()-zeiger.t<3000);}
/* Bienen: wandern frei, schauen in Flugrichtung, umkreisen neugierig den Zeiger, weichen schnellen Bewegungen aus */
let schwarmLaeuft=false;const bienen=[];
function schwarm(main,ruhig){
 if(ruhig)return;
 main.querySelectorAll('.flugraum').forEach(r=>{if(r.dataset.schwarm)return;r.dataset.schwarm='1';const rr=r.getBoundingClientRect();
  r.querySelectorAll('.biene').forEach((el,i)=>bienen.push({el,r,i,x:(r.parentElement.classList.contains('hero')&&rr.width>800?.55+Math.random()*.4:Math.random())*Math.max(rr.width,200),y:Math.random()*Math.max(rr.height,120),vx:0,vy:0,tx:0,ty:0,neu:0,flucht:0,blick:1,ph:Math.random()*6}));
  if('IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(e=>{e.target._sicht=e.isIntersecting;})).observe(r);else r._sicht=true;});
 for(let k=bienen.length-1;k>=0;k--)if(!document.contains(bienen[k].el))bienen.splice(k,1);
 if(schwarmLaeuft)return;schwarmLaeuft=true;let lt=performance.now();
 const takt=ts=>{const f=Math.min((ts-lt)/16.7,3);lt=ts;const aktiv=zeigerAktiv();
  for(const b of bienen){if(!b.r._sicht)continue;const R=b.r.getBoundingClientRect(),w=R.width,h=R.height;const px=zeiger.x-R.left,py=zeiger.y-R.top;
   const nah=aktiv&&px>-160&&px<w+160&&py>-160&&py<h+160;let spd=1.5;
   const dz=Math.hypot(b.x-px,b.y-py);
   if(nah&&zeiger.v>1.4&&dz<90&&ts>b.flucht){b.tx=b.x+(b.x-px)/(dz||1)*190;b.ty=b.y+(b.y-py)/(dz||1)*190;b.flucht=ts+800;}
   if(ts<b.flucht){spd=5;}
   else if(nah){const a=ts/950*(b.i%2?1:-1)+b.i*2.2,rad=44+b.i*20;b.tx=px+Math.cos(a)*rad;b.ty=py+Math.sin(a)*rad*.7;spd=3;}
   else if(ts>b.neu||Math.hypot(b.tx-b.x,b.ty-b.y)<18){const x0=b.r.parentElement.classList.contains('hero')&&w>800?.5:.06;b.tx=w*(x0+Math.random()*(.94-x0));b.ty=h*(.08+Math.random()*.84);b.neu=ts+2200+Math.random()*3200;}
   b.tx=Math.max(-24,Math.min(w+24,b.tx));b.ty=Math.max(-24,Math.min(h+24,b.ty));
   const dx=b.tx-b.x,dy=b.ty-b.y,d=Math.hypot(dx,dy)||1,s=Math.min(spd,d*.06+.25);
   b.vx+=((dx/d)*s-b.vx)*.06*f;b.vy+=((dy/d)*s-b.vy)*.06*f+Math.sin(ts/170+b.ph)*.05*f;
   b.x+=b.vx*f;b.y+=b.vy*f;
   if(b.vx<-.5)b.blick=-1;else if(b.vx>.5)b.blick=1;
   b.sx=(b.sx??b.blick)+(b.blick-(b.sx??b.blick))*.09*f;
   const sx=Math.sign(b.sx||1)*Math.max(Math.abs(b.sx),.18);
   b.rot=(b.rot||0)+(Math.max(-20,Math.min(20,b.vy*7))-(b.rot||0))*.08*f;
   b.el.style.transform=`translate(${(b.x-17).toFixed(1)}px,${(b.y-12).toFixed(1)}px) scaleX(${sx.toFixed(3)}) rotate(${b.rot.toFixed(1)}deg)`;}
  requestAnimationFrame(takt);};
 requestAnimationFrame(takt);
}
/* Bär: schaut dem Zeiger nach, hüpft und redet, wenn man ihn antippt */
const BAER_SAETZE=['Nur zum Kosten …','Pfoten weg, des is meins!','Na guat, a Löfferl für di.','Mmh … Waldhonig!','Hast die Bienen gsehn?','Kitzelt!'];
function baerSpiel(main){
 const b=main.querySelector('.baer');if(!b||b.dataset.spiel)return;b.dataset.spiel='1';
 const svg=b.querySelector('svg'),blick=b.querySelector('.blick'),blase=main.querySelector('.sprechblase');let satz=0,uhr;
 const schau=()=>{if(!zeigerAktiv()){blick.style.transform='';return;}const r=svg.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  const cx=r.left+r.width*110/280,cy=r.top+r.height*104/200,dx=zeiger.x-cx,dy=zeiger.y-cy,d=Math.hypot(dx,dy)||1,k=Math.min(1,d/160)*4;
  blick.style.transform=`translate(${(dx/d*k).toFixed(2)}px,${(dy/d*k*.8).toFixed(2)}px)`;};
 addEventListener('pointermove',schau,{passive:true});addEventListener('scroll',schau,{passive:true});
 svg.addEventListener('pointerdown',e=>{if(!b.classList.contains('da'))return;b.classList.remove('huepf');void b.offsetWidth;b.classList.add('huepf');
  satz=(satz+1)%BAER_SAETZE.length;if(blase){blase.textContent=BAER_SAETZE[satz];blase.classList.add('zeigen');clearTimeout(uhr);uhr=setTimeout(()=>blase.classList.remove('zeigen'),2600);}});
 b.addEventListener('animationend',e=>{if(e.animationName==='huepf')b.classList.remove('huepf');});
}
function wabenGlut(main){
 main.querySelectorAll('.wabe-illu').forEach(svg=>{if(svg.dataset.glut)return;svg.dataset.glut='1';const z=[...svg.querySelectorAll('.glut')].map(el=>({el,x:+el.dataset.x,y:+el.dataset.y}));
  const pt=svg.createSVGPoint();
  const bewege=e=>{const m=svg.getScreenCTM();if(!m)return;pt.x=e.clientX;pt.y=e.clientY;const p=pt.matrixTransform(m.inverse());
   z.forEach(c=>{const d=Math.hypot(c.x-p.x,c.y-p.y),o=Math.max(0,1-d/120);c.el.style.opacity=Math.min(1,o*1.3).toFixed(2);c.el.classList.toggle('an',o>0);});};
  const aus=()=>z.forEach(c=>{c.el.classList.remove('an');c.el.style.opacity=0;});
  svg.addEventListener('pointermove',bewege);svg.addEventListener('pointerdown',bewege);svg.addEventListener('pointerleave',aus);svg.addEventListener('pointercancel',aus);
  svg.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')setTimeout(aus,700);});});
}
function leben(){
 const ruhig=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const main=document.querySelector('main');
 bienenFuellen(main,ruhig);parallax(main,ruhig);hoverBienen(main,ruhig);zaehler();karte(main);
 const raum=main.querySelector('.hero,.page-intro');
 if(raum&&!raum.querySelector('.flugraum')&&!ruhig){const f=document.createElement('div');f.className='flugraum';f.setAttribute('aria-hidden','true');const n=raum.classList.contains('hero')?['b1','b2']:['b1'];f.innerHTML=n.map(b=>`<div class="biene ${b}"><span>${BIENE}</span></div>`).join('');raum.prepend(f);}
 schwarm(main,ruhig);baerSpiel(main);wabenGlut(main);
 const baer=main.querySelector('.baer');
 const ziele=main.querySelectorAll('.section-head,.product-teaser,.split>*,.call-strip,.product-detail,.plain-list li,.region-panel,.contact-aside,.form-grid,.vorteil,.idee,.tabelle-rahmen,.schritte li');
 if(ruhig||!('IntersectionObserver' in window)){baer?.classList.add('da');return;}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('sichtbar');io.unobserve(e.target);}}),{rootMargin:'0px 0px -8% 0px'});
 ziele.forEach(el=>{const g=[...el.parentElement.children].filter(c=>c.matches?.('.product-teaser,.split>*,.plain-list li,.vorteil,.idee,.schritte li')).indexOf(el);el.style.setProperty('--d',(g>0?g*.12:0)+'s');el.classList.add('reveal');io.observe(el);});
 if(baer){const bo=new IntersectionObserver(es=>{if(es[0].isIntersecting){setTimeout(()=>{baer.classList.add('da');baer.closest('.call-strip').classList.add('bereit');},350);bo.disconnect();}},{threshold:.2});bo.observe(baer.closest('.call-strip'));}
}


// ref c336a3ed924c
document.documentElement.classList.add('js');
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);toggle.innerHTML=open?'Menü <span aria-hidden="true">−</span>':'Menü <span aria-hidden="true">＋</span>';});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle.click();toggle.focus();}});
const preview=document.body.dataset.preview==='true';
function params(){return new URLSearchParams(preview?location.hash.split('?')[1]?.split('#')[0]:location.search);}
function init(){leben();
 const route=document.querySelector('main').dataset.route;
 document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===route)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 document.querySelectorAll('.choice-box').forEach(box=>{const update=()=>{const size=box.querySelector('input:checked').value;box.querySelector('a').href=(preview?'#/kontakt?':'kontakt.html?')+new URLSearchParams({produkt:box.dataset.product,groesse:size});};box.addEventListener('change',update);update();});
 const form=document.querySelector('#request-form');if(!form)return;
 form.querySelector('button[type=submit]').disabled=false;const p=params(),prod=document.querySelector('#product'),size=document.querySelector('#size');
 if([...prod.options].some(o=>o.value===p.get('produkt')))prod.value=p.get('produkt');
 function sizes(){const g=prod.selectedOptions[0]?.dataset.groessen;const allowed=g?g.split('|'):[...size.options].map(o=>o.value).filter(v=>!['Kennenlernen','Ganzes Volk','Für Betriebe','Gutschein'].includes(v));[...size.options].forEach(o=>{o.disabled=!!o.value&&!allowed.includes(o.value);o.hidden=o.disabled;});if(size.selectedOptions[0]?.disabled)size.value='';}sizes();
 if([...size.options].some(o=>o.value===p.get('groesse')&&!o.disabled))size.value=p.get('groesse');prod.addEventListener('change',sizes);
 const reply=document.querySelector('#reply');reply.addEventListener('input',()=>reply.setCustomValidity(''));
 form.addEventListener('submit',e=>{e.preventDefault();const nameField=document.querySelector('#name');if(!nameField.value.trim()){nameField.setCustomValidity('Bitte deinen Namen eintragen.');nameField.reportValidity();nameField.addEventListener('input',()=>nameField.setCustomValidity(''),{once:true});return;}const v=reply.value.trim();const valid=v.includes('@')?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v):/^[+\d\s()/.-]+$/.test(v)&&v.replace(/\D/g,'').length>=6;if(!valid){reply.setCustomValidity('Bitte eine gültige E-Mail-Adresse oder Telefonnummer eintragen.');reply.reportValidity();return;}const f=new FormData(form);const text=`Hallo Thiemo,\n\nich möchte folgenden Honig anfragen:\n\nProdukt: ${f.get('product')||'noch offen'}\nGröße/Paket: ${f.get('size')||'noch offen'}\nMenge: ${String(f.get('quantity')).trim()||'noch offen'}\nLieferung: ${f.get('delivery')||'noch offen'}\n\n${String(f.get('message')).trim()}\n\nBitte gib mir Bescheid, ob alles da ist und wann Abholung bzw. Versand möglich wären.\n\n${String(f.get('name')).trim()}\nRückmeldung an: ${v}`;document.querySelector('#draft-text').value=text.replace(/\n{3,}/g,'\n\n');{const t=document.querySelector('#draft-text').value;const m=document.querySelector('#per-mail'),w=document.querySelector('#per-wa');if(m)m.href='mailto:honig.grassler@gmail.com?subject='+encodeURIComponent('Honig-Anfrage: '+(f.get('product')||'Imkerei Grassler'))+'&body='+encodeURIComponent(t);if(w)w.href='https://wa.me/4367762751813?text='+encodeURIComponent(t);}document.querySelector('#draft').hidden=false;document.querySelector('#draft-heading').focus();});
 document.querySelector('#copy').onclick=async()=>{const el=document.querySelector('#draft-text'),s=document.querySelector('#copy-status');try{if(!navigator.clipboard)throw new Error();await navigator.clipboard.writeText(el.value);s.textContent='Kopiert. Noch nicht verschickt.';}catch{el.focus();el.select();s.textContent='Bitte den markierten Text mit Strg+C bzw. ⌘C kopieren. Noch nicht verschickt.';}};
 document.querySelector('#save').onclick=()=>{const u=URL.createObjectURL(new Blob([document.querySelector('#draft-text').value],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download='Anfrage-Imkerei-Grassler.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);document.querySelector('#copy-status').textContent='Textdatei vorbereitet. Noch nicht verschickt.';};
}
if(preview){const templates=JSON.parse(document.querySelector('#page-data').textContent);const titles=JSON.parse(document.querySelector('#title-data').textContent);function route(first=false){const raw=location.hash.slice(2)||document.body.dataset.initial;const name=raw.split(/[?#]/)[0];const r=templates[name]?name:'index';const main=document.querySelector('main');main.innerHTML=templates[r];main.dataset.route=r;document.title=titles[r]+' | Imkerei Grassler';nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.innerHTML='Menü <span aria-hidden="true">＋</span>';init();const anchor=raw.includes('#')?raw.split('#')[1]:null;if(anchor)document.getElementById(anchor)?.scrollIntoView();else{window.scrollTo(0,0);if(!first)main.querySelector('h1')?.focus({preventScroll:true});}}window.addEventListener('hashchange',()=>route());route(true);}else init();

/* Fassung 11: Laden mit Mollie – Hütte Wolfshof (kanal=wolfshof) und Versand (kanal=online).
   Mit Server: Preise und Lager kommen von /api/produkte, Bezahlung über /api/zahlung.
   Ohne Server (z. B. Vorschau auf GitHub Pages): Hütte fällt auf den festen Mollie-Zahllink zurück. */
(()=>{
const meta=document.querySelector('meta[name="api-basis"]');
const API=meta?(meta.content?meta.content.replace(/\/$/,''):(/github\.io$/.test(location.hostname)||location.protocol==='file:'?null:'')):null;
const eur=c=>(c/100).toLocaleString('de-AT',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function holen(pfad,opt={}){const r=await fetch(API+pfad,{headers:{'content-type':'application/json'},...opt});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.fehler||'Gerade nicht erreichbar. Bitte später nochmal probieren.');return d;}

/* ---------- Danke-Seite ---------- */
const danke=document.querySelector('#danke-status');
if(danke){const q=new URLSearchParams(location.search);const b=q.get('b'),t=q.get('t');
 const h=document.querySelector('#danke-titel'),txt=document.querySelector('#danke-text'),liste=document.querySelector('#danke-liste');
 if(!b||!t||API===null){h.textContent='Danke!';txt.textContent='Wenn du gerade bezahlt hast, bekommst du die Bestätigung von Mollie per E-Mail.';}
 else{let n=0;const pruefe=async()=>{try{const d=await holen(`/api/bestellung?b=${encodeURIComponent(b)}&t=${encodeURIComponent(t)}`);
   liste.innerHTML=d.positionen.map(p=>`<li>${p.menge} × ${esc(p.name)}${p.groesse?' '+esc(p.groesse):''}</li>`).join('')+(d.versand_cent?`<li>Versand ${eur(d.versand_cent)}</li>`:'');
   document.querySelector('#danke-nr').textContent=`Bestellung ${d.bestellung} · ${eur(d.summe_cent)}`;
   if(['bezahlt','versendet','erledigt'].includes(d.status)){h.textContent='Danke, ist bezahlt!';txt.textContent=d.kanal==='online'?'Thiemo packt deinen Honig ein und schickt ihn dir. Die Bestätigung von Mollie kommt per E-Mail.':'Guten Appetit! Du kannst deinen Honig jetzt mitnehmen.';danke.dataset.status='bezahlt';}
   else if(d.status==='abgebrochen'){h.textContent='Nicht bezahlt';txt.innerHTML=`Die Zahlung wurde abgebrochen. <a href="${d.kanal==='online'?'bestellen.html':d.kanal==='partner'?'partnerschaft.html#abschliessen':'wolfshof.html'}">Nochmal versuchen</a>`;danke.dataset.status='abgebrochen';}
   else{h.textContent='Zahlung wird geprüft …';txt.textContent='Das dauert meist nur ein paar Sekunden.';if(++n<20)setTimeout(pruefe,3000);else txt.textContent='Das dauert länger als sonst. Die Bestätigung kommt per E-Mail, sobald die Zahlung durch ist.';}
  }catch(e){h.textContent='Danke!';txt.textContent=e.message;}};pruefe();}
}

/* ---------- Laden (Hütte & Versand) ---------- */
const sb=document.querySelector('.sb');if(!sb)return;
const kanal=sb.dataset.kanal||'wolfshof';
const total=sb.querySelector('#sb-total'),btn=sb.querySelector('#sb-zahlen'),hint=sb.querySelector('#sb-hinweis'),frei=sb.querySelector('#sb-frei'),listen=sb.querySelector('.sb-produkte');
const zeileVersand=sb.querySelector('#sb-versand');
let versand={mindestCent:1000,freiAbCent:5000,kostenCent:460},sende=false;
const TITEL={rein:'Blüten-, Akazien- & Waldhonig',waben:'Waben',misch:'Mischhonige'};
function zeile(p){const aus=p.ausverkauft;return `<li class="sb-zeile${aus?' aus':''}" data-id="${esc(p.id)}" data-preis="${p.preis_cent/100}"><div><b>${esc(p.name)}</b><span>${esc(p.groesse)} · ${eur(p.preis_cent)}${aus?' · ausverkauft':p.nur_noch?` · nur noch ${p.nur_noch}`:''}</span></div>`+
 `<div class="sb-stepper"><button type="button" class="sb-minus" aria-label="${esc(p.name)} ${esc(p.groesse)}: eins weniger">−</button><output aria-live="polite">0</output>`+
 `<button type="button" class="sb-plus" aria-label="${esc(p.name)} ${esc(p.groesse)}: eins mehr"${aus?' disabled':''}>+</button></div></li>`;}
function render(produkte){const gruppen={};produkte.filter(p=>p.preis_cent!==null&&(kanal!=='online'||p.online)).forEach(p=>(gruppen[p.kategorie]??=[]).push(p));
 listen.innerHTML=Object.keys(TITEL).filter(k=>gruppen[k]).map(k=>`<section><h2 class="sb-titel">${TITEL[k]}</h2><ul class="sb-liste">${gruppen[k].map(zeile).join('')}</ul></section>`).join('');verbinde();}
function verbinde(){sb.querySelectorAll('.sb-zeile').forEach(z=>{const o=z.querySelector('output');o.value=o.value||0;
 z.querySelector('.sb-plus').addEventListener('click',()=>{o.value=Math.min(20,(+o.value||0)+1);calc();});
 z.querySelector('.sb-minus').addEventListener('click',()=>{o.value=Math.max(0,(+o.value||0)-1);calc();});});calc();}
function positionen(){return[...sb.querySelectorAll('.sb-zeile')].map(z=>({id:z.dataset.id,menge:+z.querySelector('output').value||0,preis:Math.round(parseFloat(z.dataset.preis)*100)})).filter(p=>p.menge>0);}
function etikett(){if(!frei)return 0;const f=parseFloat((frei.value||'').replace(/\s/g,'').replace(',','.'));return f>0&&f<200?Math.round(f*100):0;}
const zahllink=sb.dataset.zahllink||'';
function calc(){sb.querySelectorAll('.sb-zeile').forEach(z=>{const n=+z.querySelector('output').value||0;z.classList.toggle('aktiv',n>0);z.querySelector('.sb-minus').disabled=n===0;});
 const waren=positionen().reduce((s,p)=>s+p.menge*p.preis,0)+etikett();
 let summe=waren,ok=waren>0,text='';
 if(kanal==='online'){const v=waren===0?0:waren>=versand.freiAbCent?0:versand.kostenCent;summe=waren+v;
  if(zeileVersand)zeileVersand.textContent=waren===0?'':v?`inkl. ${eur(v)} Versand · ab ${eur(versand.freiAbCent)} versandkostenfrei`:'versandkostenfrei';
  if(waren>0&&waren<versand.mindestCent){ok=false;text=`Der Mindestbestellwert ist ${eur(versand.mindestCent)}.`;}}
 total.textContent=eur(summe);
 if(API===null&&kanal==='wolfshof'){if(!zahllink){ok=false;text=summe?'Die Bezahlung ist noch nicht eingerichtet.':'';}else if(summe>0&&summe<500){ok=false;text='Der Mindestbetrag ist 5 €.';}else if(ok)text=`Auf der Bezahlseite bitte genau <b>${eur(summe)}</b> eingeben.`;}
 else if(API===null){ok=false;}
 else if(ok&&!text)text=kanal==='online'?'Weiter geht’s zur sicheren Bezahlseite von Mollie.':'Der Betrag ist auf der Bezahlseite schon eingetragen.';
 hint.innerHTML=summe===0?'Wähl zuerst aus, was du mitnimmst.':text;
 btn.setAttribute('aria-disabled',ok&&!sende?'false':'true');
 btn.innerHTML=kanal==='online'?'Zahlungspflichtig bestellen'+(summe>0?' · '+eur(summe):''):(summe>0?eur(summe)+' bezahlen':'Bezahlen')+' <span aria-hidden="true">↗</span>';
 if(API===null&&kanal==='wolfshof'){btn.href=ok?zahllink:'#';btn.target=ok?'_blank':'';btn.rel=ok?'noopener':'';}}
frei?.addEventListener('input',calc);
const fehlerBox=sb.querySelector('#sb-fehler');
function zeigeFehler(t){if(fehlerBox){fehlerBox.textContent=t;fehlerBox.hidden=!t;if(t)fehlerBox.scrollIntoView({block:'nearest'});}else hint.textContent=t;}
btn.addEventListener('click',async e=>{if(btn.getAttribute('aria-disabled')==='true'){e.preventDefault();return;}if(API===null)return;e.preventDefault();zeigeFehler('');
 const daten={kanal,positionen:positionen().map(({id,menge})=>({id,menge}))};
 if(kanal==='wolfshof')daten.etikett_cent=etikett();
 if(kanal==='online'){const form=document.querySelector('#sb-kunde');if(form&&!form.reportValidity()){zeigeFehler(document.querySelector('#k-agb')?.checked===false?'Bitte bestätige, dass du AGB und Widerrufsbelehrung gelesen hast, und fülle alle Pflichtfelder aus.':'Bitte fülle alle Pflichtfelder aus.');return;}const f=new FormData(form);daten.kunde=Object.fromEntries(['name','email','telefon','strasse','plz','ort','notiz'].map(k=>[k,f.get(k)||'']));}
 sende=true;calc();btn.innerHTML='Einen Moment …';
 try{const d=await holen('/api/zahlung',{method:'POST',body:JSON.stringify(daten)});if(!d.checkout)throw new Error('Keine Bezahlseite bekommen.');location.href=d.checkout;}
 catch(err){sende=false;calc();zeigeFehler(err.message);}});
if(API!==null){holen('/api/produkte').then(d=>{versand=d.versand||versand;render(d.produkte);sb.classList.add('live');}).catch(()=>{if(kanal==='online')zeigeFehler('Das Sortiment konnte gerade nicht geladen werden.');verbinde();});}
else{if(kanal==='online'){sb.hidden=true;document.querySelector('#sb-bald')?.removeAttribute('hidden');}verbinde();}
})();

/* Fassung 12: Rücktrittsfunktion „Vertrag widerrufen“ (§ 13a FAGG) */
(()=>{const f=document.querySelector('#widerruf-form');if(!f)return;
const meta=document.querySelector('meta[name="api-basis"]');
const API=meta?(meta.content?meta.content.replace(/\/$/,''):(/github\.io$/.test(location.hostname)||location.protocol==='file:'?null:'')):null;
const q=new URLSearchParams(location.search);if(q.get('b'))f.elements.bestellung.value=q.get('b');
const fehl=document.querySelector('#widerruf-fehler'),ok=document.querySelector('#widerruf-ok'),btn=document.querySelector('#widerruf-senden');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
if(API===null){document.querySelector('#widerruf-ohne').hidden=false;}
f.addEventListener('submit',async e=>{e.preventDefault();fehl.hidden=true;
 const d=Object.fromEntries(new FormData(f));
 if(!d.name||!d.bestellung||!d.email){fehl.textContent='Bitte Name, Bestellnummer und E-Mail angeben.';fehl.hidden=false;return;}
 if(d.umfang==='teil'&&!d.text){fehl.textContent='Bitte angeben, welche Artikel du zurückgeben möchtest.';fehl.hidden=false;return;}
 if(API===null){location.href='mailto:honig.grassler@gmail.com?subject='+encodeURIComponent('Widerruf '+d.bestellung)+'&body='+encodeURIComponent(`Hiermit widerrufe ich den Vertrag zur Bestellung ${d.bestellung} (${d.umfang==='teil'?'teilweise: '+d.text:'ganze Bestellung'}).\n\nName: ${d.name}\nE-Mail: ${d.email}`);return;}
 btn.disabled=true;btn.textContent='Einen Moment …';
 try{const r=await fetch(API+'/api/widerruf',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(d)});const a=await r.json().catch(()=>({}));if(!r.ok)throw new Error(a.fehler||'Gerade nicht erreichbar. Bitte schick den Widerruf per E-Mail an honig.grassler@gmail.com.');
  const zeit=new Date(a.eingang).toLocaleString('de-AT',{timeZone:'Europe/Vienna',dateStyle:'long',timeStyle:'medium'});
  f.hidden=true;ok.hidden=false;ok.innerHTML=`<h3>Widerruf eingegangen ✓</h3><p>Eingegangen am <b>${esc(zeit)}</b> zur Bestellung <b>${esc(a.bestellung)}</b> (${a.umfang==='teil'?'teilweise':'ganze Bestellung'}).</p><p>${a.bestaetigung_gesendet?'Die Eingangsbestätigung ist an '+esc(a.email)+' unterwegs.':'Die Bestätigungs-E-Mail konnte gerade nicht verschickt werden. Bitte mach einen Screenshot dieser Seite als Nachweis; wir melden uns bei dir.'}</p>`;ok.focus?.();}
 catch(err){fehl.textContent=err.message;fehl.hidden=false;btn.disabled=false;btn.textContent='Widerruf bestätigen';}});
})();

/* Fassung 13: Bienenstock-Partnerschaft online abschließen (kanal=partner) und Gutschein */
(()=>{
const meta=document.querySelector('meta[name="api-basis"]');
const API=meta?(meta.content?meta.content.replace(/\/$/,''):(/github\.io$/.test(location.hostname)||location.protocol==='file:'?null:'')):null;
const eur=c=>(c/100).toLocaleString('de-AT',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
async function holen(pfad,opt={}){const r=await fetch(API+pfad,{headers:{'content-type':'application/json'},...opt});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.fehler||'Gerade nicht erreichbar. Bitte später nochmal probieren.');return d;}
const PREIS={'partner-kennenlernen':11999,'partner-volk':34999};

/* Formular auf partnerschaft.html */
const f=document.querySelector('#pk-form');
if(f){
 const total=document.querySelector('#pk-total'),btn=document.querySelector('#pk-zahlen'),fehl=document.querySelector('#pk-fehler'),geschenk=f.elements.geschenk;
 const zeige=t=>{fehl.textContent=t;fehl.hidden=!t;if(t)fehl.scrollIntoView({block:'nearest'});};
 const calc=()=>{total.textContent=eur(PREIS[f.elements.paket.value]||0);};
 const gs=()=>{f.querySelectorAll('[data-geschenk]').forEach(el=>el.hidden=!geschenk.checked);f.elements.beschenkt.required=geschenk.checked;};
 f.addEventListener('change',()=>{calc();gs();});calc();gs();
 document.querySelectorAll('[data-paket]').forEach(a=>a.addEventListener('click',()=>{const r=f.querySelector(`input[name="paket"][value="${a.dataset.paket}"]`);if(r){r.checked=true;calc();}}));
 if(API===null){f.hidden=true;document.querySelector('#pk-bald').hidden=false;
  document.querySelectorAll('[data-paket]').forEach(a=>{a.href='kontakt.html?produkt=Bienenstock-Partnerschaft&groesse='+encodeURIComponent(a.dataset.paket==='partner-volk'?'Ganzes Volk':'Kennenlernen');a.innerHTML='Anfragen <span aria-hidden="true">↗</span>';});}
 else holen('/api/produkte').then(d=>{for(const p of d.produkte)if(p.kategorie==='partner')PREIS[p.id]=p.preis_cent;
   f.querySelectorAll('input[name="paket"]').forEach(r=>{if(!d.produkte.some(p=>p.id===r.value)){r.disabled=true;r.closest('label').style.opacity=.45;}});calc();}).catch(()=>{});
 f.addEventListener('submit',async e=>{e.preventDefault();zeige('');
  if(!f.reportValidity()){zeige(!f.elements.agb.checked?'Bitte bestätige, dass du AGB und Widerrufsbelehrung gelesen hast, und fülle alle Pflichtfelder aus.':'Bitte fülle alle Pflichtfelder aus.');return;}
  const d=new FormData(f);
  const daten={kanal:'partner',positionen:[{id:d.get('paket'),menge:1}],
   kunde:Object.fromEntries(['name','email','telefon','strasse','plz','ort','notiz'].map(k=>[k,d.get(k)||''])),
   partner:{rhythmus:d.get('rhythmus'),tafel:d.get('tafel')||'',geschenk:!!d.get('geschenk'),beschenkt:d.get('beschenkt')||'',widmung:d.get('widmung')||''}};
  btn.disabled=true;btn.textContent='Einen Moment …';
  try{const r=await holen('/api/zahlung',{method:'POST',body:JSON.stringify(daten)});if(!r.checkout)throw new Error('Keine Bezahlseite bekommen.');location.href=r.checkout;}
  catch(err){btn.disabled=false;btn.innerHTML='Zahlungspflichtig bestellen <span aria-hidden="true">↗</span>';zeige(err.message);}});
}

/* Gutschein (gutschein.html?b=…&t=…) */
const g=document.querySelector('#gutschein');
if(g){const q=new URLSearchParams(location.search),b=q.get('b'),t=q.get('t'),st=document.querySelector('#gs-status');
 const INHALT={'partner-kennenlernen':['8 kg Honig im Jahr, abgefüllt und als Wabenhonig','Name auf der Tafel beim Stand','Patenschaftsurkunde','Updates aus der Saison mit Fotos'],
  'partner-volk':['18 kg Honig im Jahr, abgefüllt und als Wabenhonig','Willkommensbox mit 6 × 150 g Honig','Stock und Bienenkönigin bekommen einen Namen','Patenschaftsurkunde','Updates aus der Saison mit Fotos und Videos']};
 if(!b||!t||API===null){st.textContent='Den Gutschein-Link findest du in deiner Bestätigungs-E-Mail.';}
 else holen(`/api/bestellung?b=${encodeURIComponent(b)}&t=${encodeURIComponent(t)}`).then(d=>{
  if(!d.partner){st.textContent=d.status==='offen'?'Die Zahlung ist noch nicht bestätigt. Bitte in ein paar Minuten nochmal öffnen.':'Zu dieser Bestellung gibt es keinen Gutschein.';return;}
  const pos=d.positionen[0]||{},p=d.partner;
  document.querySelector('#gs-beschenkt').textContent=p.beschenkt||p.von||'';
  document.querySelector('#gs-paket').textContent=(pos.name||'').replace('Bienenstock-Partnerschaft ','Paket „')+'“ · 1 Jahr';
  document.querySelector('#gs-inhalt').innerHTML=(INHALT[pos.id]||[]).map(x=>`<li>${x.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}</li>`).join('');
  if(p.widmung){const w=document.querySelector('#gs-widmung');w.textContent='„'+p.widmung+'“';w.hidden=false;}
  document.querySelector('#gs-von').textContent=p.von?'Von '+p.von:'';
  document.querySelector('#gs-nr').textContent=d.bestellung;
  st.textContent='Tipp: Mit „Drucken“ kannst du den Gutschein auch als PDF speichern und verschicken.';
  g.hidden=false;const k=document.querySelector('#gs-drucken');k.hidden=false;k.onclick=()=>window.print();
 }).catch(e=>{st.textContent=e.message;});
}

/* Danke-Seite: eigener Text für Partnerschaften */
const danke=document.querySelector('#danke-status');
if(danke&&API!==null){const q=new URLSearchParams(location.search);const b=q.get('b'),t=q.get('t');
 if(b&&t){const mo=new MutationObserver(()=>{if(danke.dataset.status!=='bezahlt')return;mo.disconnect();
  holen(`/api/bestellung?b=${encodeURIComponent(b)}&t=${encodeURIComponent(t)}`).then(d=>{if(d.kanal!=='partner')return;
   document.querySelector('#danke-text').innerHTML='Willkommen bei den Bienen! Die Bestätigung kommt per E-Mail, Thiemo meldet sich wegen Urkunde und erster Lieferung.'+(d.partner?.geschenk?` <a href="gutschein.html?b=${encodeURIComponent(b)}&t=${encodeURIComponent(t)}">Gutschein öffnen</a>`:'');}).catch(()=>{});});
  mo.observe(danke,{attributes:true,attributeFilter:['data-status']});}}
})();
