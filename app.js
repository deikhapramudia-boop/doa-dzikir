(()=>{
const D=window.DOA_DATA,$=s=>document.querySelector(s);
const MK=/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(MK,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/[’'`ʻʿʾ‘]/g,'').replace(/[-–]/g,' ').replace(/\s+/g,' ').trim();
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mem={},store={get(k){try{return localStorage.getItem(k)}catch(e){return mem[k]||null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){mem[k]=v}}};
const jget=(k,d)=>{try{return JSON.parse(store.get(k))||d}catch(e){return d}};
let pref=Object.assign({ar:34,la:1,tr:1},jget('doa-pref',{})),fav=jget('doa-fav',[]),last=jget('doa-last',null);
const byN={},secOf={},bySec={};
D.doa.forEach(d=>{byN[d.n]=d;d._s=norm([d.j,d.bb,d.gr,(d.kk||[]).join(' '),d.sg.map(s=>[s.sj,s.la,s.tr,s.ar.join(' ')].join(' ')).join(' '),d.ct.join(' '),d.sm,d.dr].join(' '))});
D.sec.forEach(s=>{bySec[s.id]=s;s.n.forEach(n=>secOf[n]=s.id)});
fav=fav.filter(n=>byN[n]);
const saveFav=()=>store.set('doa-fav',JSON.stringify(fav)),saveLast=()=>store.set('doa-last',JSON.stringify(last));
function applyPref(){document.documentElement.style.setProperty('--ar',pref.ar+'px');document.body.classList.toggle('hide-la',!pref.la);document.body.classList.toggle('hide-tr',!pref.tr);$('#tl').checked=!!pref.la;$('#tt').checked=!!pref.tr}
function hl(t,terms){let h=esc(t);terms.filter(x=>x.length>1).forEach(x=>{try{h=h.replace(new RegExp('('+x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![^<]*>)','ig'),'<mark>$1</mark>')}catch(e){}});return h}
function card(d,terms){terms=terms||[];const f=fav.includes(d.n);
 const segs=d.sg.map(s=>`<section class="seg">${s.sj?`<p class="sj">${esc(s.sj)}</p>`:''}${s.pn?`<span class="pn">${esc(s.pn)}</span>`:''}${s.ar.map(a=>`<div class="ar" lang="ar" dir="rtl">${esc(a)}</div>`).join('')}${s.la?`<p class="la">${hl(s.la,terms)}</p>`:''}${s.tr?`<p class="tr">${hl(s.tr,terms)}</p>`:''}</section>`).join('');
 return `<article class="card" id="d${d.n}"><div class="ch"><div><h3>${hl(d.j,terms)}</h3><p class="path">${esc(d.bb)}${d.gr?' – '+esc(d.gr):''}</p></div><button type="button" class="star${f?' on':''}" data-fav="${d.n}" aria-pressed="${f}" aria-label="Favorit">${f?'★':'☆'}</button></div>${segs}<div class="src">${d.sm?`<span>${esc(d.sm)}</span>`:''}${d.dr?`<span class="bdg">${esc(d.dr)}</span>`:''}${d.tb?'<span class="bdg tb">Tambahan</span>':''}</div>${d.ct.map(n=>`<p class="note">${hl(n,terms)}</p>`).join('')}<div class="acts"><button type="button" data-cp="${d.n}">Salin</button>${navigator.share?`<button type="button" data-sh="${d.n}">Bagikan</button>`:''}</div></article>`}
const tile=s=>`<a class="tile" href="#/s/${s.id}"><span class="ic">${s.e}</span><b>${esc(s.t)}</b><small>${s.n.length} doa</small></a>`;
const feelTile=`<a class="tile" href="#/perasaan"><span class="ic">💭</span><b>Lagi ngerasain apa?</b><small>${D.pr.length} perasaan</small></a>`;
const secsOf=i=>D.sec.filter(s=>s.b==i);
function quick(){const s=last&&bySec[last.s],n=s&&last.n&&byN[last.n];
 return `<div class="quick">${s?`<a class="qk" href="#/s/${s.id}${last.n?'/'+last.n:''}"><small>Terakhir dibuka</small><b>${s.e} ${esc(s.t)}</b>${n?`<span>${esc(n.j)}</span>`:''}</a>`:`<div class="qk off"><small>Terakhir dibuka</small><b>Belum ada</b><span>Buka salah satu bagian di bawah</span></div>`}<a class="qk fv" href="#/fav"><small>Favorit</small><b>★ ${fav.length}</b><span>${fav.length?'doa tersimpan':'ketuk ☆ pada doa'}</span></a></div>`}
function bagian(){return D.bagian.map((b,i)=>{const s=secsOf(i),n=s.reduce((a,x)=>a+x.n.length,0);return `<a class="bg g${i}" href="#/b/${i}"><div class="bt"><small>Bagian ${b.r}</small><b>${esc(b.t)}</b><span>${esc(b.i)}</span></div><div class="em" aria-hidden="true">${s.slice(0,7).map(x=>x.e).join('')}</div><div class="bc">${s.length} seksi · ${n} doa</div></a>`}).join('')}
let q='',homeY=0,cur='',curSec=null;
const setBar=(t,b)=>{$('#ttl').textContent=t;$('#back').hidden=!b};
function home(){setBar(D.app,false);
 $('#view').innerHTML=`<input class="q" id="q" type="search" placeholder="Cari doa: utang, sakit, hujan..." autocomplete="off" aria-label="Cari doa" value="${esc(q)}"><div id="res"></div>`;
 $('#q').oninput=e=>{q=e.target.value;results()};results()}
function results(){const terms=norm(q).split(' ').filter(Boolean),r=$('#res');
 if(!terms.length){r.innerHTML=quick()+bagian();return}
 const f=D.doa.filter(d=>terms.every(t=>d._s.includes(t)));
 r.innerHTML=`<p class="count">${f.length} doa ditemukan</p>`+(f.length?f.map(d=>card(d,terms)).join(''):'<p class="empty">Tidak ada yang cocok. Coba kata yang lebih umum, misalnya sakit atau takut.</p>')}
function bag(i){const b=D.bagian[i];if(!b)return home();setBar('Bagian '+b.r+': '+b.t,true);
 $('#view').innerHTML=`<section class="grp g${i}"><p class="lead">${esc(b.i)}</p><div class="grid">${secsOf(i).map(tile).join('')}${i==2?feelTile:''}</div></section>`}
function section(id,n){const s=bySec[id];if(!s)return home();curSec=id;setBar(s.t,true);last={s:id,n:n||null};saveLast();
 $('#view').innerHTML=(s.w?`<p class="sw">${esc(s.w)}${s.r?' '+s.r.map(x=>`<a href="#/s/${secOf[x]}/${x}">${esc(byN[x].j)}</a>`).join(' · '):''}</p>`:'')+s.n.map(x=>card(byN[x])).join('');
 if(n)setTimeout(()=>{const el=document.getElementById('d'+n);if(el){el.scrollIntoView({block:'start'});el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1800)}},30)}
function favs(){setBar('Favorit',true);
 $('#view').innerHTML=fav.length?fav.map(n=>card(byN[n])).join(''):'<p class="empty">Belum ada favorit.<br>Ketuk ☆ di pojok kanan atas sebuah doa untuk menyimpannya di sini.</p>'}
function feel(){setBar('Lagi ngerasain apa?',true);
 $('#view').innerHTML=D.pr.map(p=>`<div class="fb"><h3>${esc(p.p)}</h3><p>${esc(p.d)}</p>${p.n.map(n=>`<a href="#/s/${secOf[n]}/${n}">${esc(byN[n].j)}</a>`).join('')}</div>`).join('')}
function route(){const h=location.hash.replace(/^#\/?/,'').split('/');if(cur=='home')homeY=scrollY;curSec=null;
 if(h[0]=='s'){cur='s';section(h[1],+h[2]||0);if(!h[2])scrollTo(0,0)}
 else if(h[0]=='b'){cur='b';bag(+h[1]);scrollTo(0,0)}
 else if(h[0]=='fav'){cur='fav';favs();scrollTo(0,0)}
 else if(h[0]=='perasaan'){cur='p';feel();scrollTo(0,0)}
 else{cur='home';home();scrollTo(0,homeY)}}
const text=d=>d.j+'\n\n'+d.sg.map(s=>[s.sj,s.ar.join('\n'),s.la,s.tr].filter(Boolean).join('\n')).join('\n\n')+'\n\n'+(d.sm||'')+(d.dr?' ('+d.dr+')':'');
document.addEventListener('click',e=>{const c=e.target.closest('[data-cp]'),s=e.target.closest('[data-sh]'),f=e.target.closest('[data-fav]');
 if(f){const n=+f.dataset.fav,i=fav.indexOf(n);if(i<0)fav.unshift(n);else fav.splice(i,1);saveFav();
  document.querySelectorAll(`[data-fav="${n}"]`).forEach(b=>{const on=fav.includes(n);b.classList.toggle('on',on);b.textContent=on?'★':'☆';b.setAttribute('aria-pressed',on)});
  if(cur=='fav')setTimeout(favs,150)}
 if(c){const d=byN[c.dataset.cp],t=text(d),ok=()=>{c.textContent='Tersalin';setTimeout(()=>c.textContent='Salin',1500)};
  const fb=()=>{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(x){}a.remove()};
  navigator.clipboard?navigator.clipboard.writeText(t).then(ok,fb):fb()}
 if(s){const d=byN[s.dataset.sh];navigator.share({title:d.j,text:text(d)}).catch(()=>{})}});
let tm;addEventListener('scroll',()=>{$('#up').hidden=scrollY<700;if(!curSec)return;clearTimeout(tm);tm=setTimeout(()=>{const c=[...document.querySelectorAll('.card')].find(x=>x.getBoundingClientRect().bottom>140);if(c&&last&&last.s==curSec){last.n=+c.id.slice(1);saveLast()}},400)},{passive:true});
$('#back').onclick=()=>history.length>1?history.back():(location.hash='#/');
$('#gear').onclick=()=>{$('#set').hidden=!$('#set').hidden};
const sz=v=>{pref.ar=Math.max(24,Math.min(56,pref.ar+v));store.set('doa-pref',JSON.stringify(pref));applyPref()};
$('#am').onclick=()=>sz(-4);$('#ap').onclick=()=>sz(4);
$('#tl').onchange=e=>{pref.la=e.target.checked?1:0;store.set('doa-pref',JSON.stringify(pref));applyPref()};$('#tt').onchange=e=>{pref.tr=e.target.checked?1:0;store.set('doa-pref',JSON.stringify(pref));applyPref()};
$('#up').onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('hashchange',route);applyPref();route();
})();
