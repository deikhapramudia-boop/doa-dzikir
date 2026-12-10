(()=>{
const D=window.DOA_DATA,$=s=>document.querySelector(s);
const MK=/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(MK,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/[’'`ʻʿʾ‘]/g,'').replace(/[-–]/g,' ').replace(/\s+/g,' ').trim();
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const byN={},secOf={},bySec={};
D.doa.forEach(d=>{byN[d.n]=d;d._s=norm([d.j,d.bb,d.gr,(d.kk||[]).join(' '),d.sg.map(s=>[s.sj,s.la,s.tr,s.ar.join(' ')].join(' ')).join(' '),d.ct.join(' '),d.sm,d.dr].join(' '))});
D.sec.forEach(s=>{bySec[s.id]=s;s.n.forEach(n=>secOf[n]=s.id)});
let pref={ar:34,la:1,tr:1};try{Object.assign(pref,JSON.parse(localStorage.getItem('doa-pref')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('doa-pref',JSON.stringify(pref))}catch(e){}};
function applyPref(){document.documentElement.style.setProperty('--ar',pref.ar+'px');document.body.classList.toggle('hide-la',!pref.la);document.body.classList.toggle('hide-tr',!pref.tr);$('#tl').checked=!!pref.la;$('#tt').checked=!!pref.tr}
function hl(t,terms){let h=esc(t);terms.filter(x=>x.length>1).forEach(x=>{try{h=h.replace(new RegExp('('+x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![^<]*>)','ig'),'<mark>$1</mark>')}catch(e){}});return h}
function card(d,terms){terms=terms||[];
 const segs=d.sg.map(s=>`<section class="seg">${s.sj?`<p class="sj">${esc(s.sj)}</p>`:''}${s.pn?`<span class="pn">${esc(s.pn)}</span>`:''}${s.ar.map(a=>`<div class="ar" lang="ar" dir="rtl">${esc(a)}</div>`).join('')}${s.la?`<p class="la">${hl(s.la,terms)}</p>`:''}${s.tr?`<p class="tr">${hl(s.tr,terms)}</p>`:''}</section>`).join('');
 return `<article class="card" id="d${d.n}"><h3>${hl(d.j,terms)}</h3><p class="path">${esc(d.bb)}${d.gr?' – '+esc(d.gr):''}</p>${segs}<div class="src">${d.sm?`<span>${esc(d.sm)}</span>`:''}${d.dr?`<span class="bdg">${esc(d.dr)}</span>`:''}${d.tb?'<span class="bdg tb">Tambahan</span>':''}</div>${d.ct.map(n=>`<p class="note">${hl(n,terms)}</p>`).join('')}<div class="acts"><button type="button" data-cp="${d.n}">Salin</button>${navigator.share?`<button type="button" data-sh="${d.n}">Bagikan</button>`:''}</div></article>`}
const tile=s=>`<a class="tile" href="#/s/${s.id}"><span class="ic">${s.e}</span><b>${esc(s.t)}</b><small>${s.n.length} doa</small>${s.pv?`<span class="pv" lang="ar" dir="rtl">${esc(s.pv)}</span>`:''}</a>`;
const feelTile=`<a class="tile" href="#/perasaan"><span class="ic">💭</span><b>Lagi ngerasain apa?</b><small>${D.pr.length} perasaan</small></a>`;
function groups(){return D.bagian.map((b,i)=>`<section class="grp g${i}"><h2><small>Bagian ${b.r}</small>${esc(b.t)}<span>${esc(b.i)}</span></h2><div class="grid">${D.sec.filter(s=>s.b==i).map(tile).join('')}${i==2?feelTile:''}</div></section>`).join('')}
let q='',homeY=0,cur='';
function setBar(title,back){$('#ttl').textContent=title;$('#back').hidden=!back}
function home(){setBar(D.app,false);
 $('#view').innerHTML=`<p class="lead">${D.doa.length} doa. Semua bisa dibuka tanpa internet.</p><input class="q" id="q" type="search" placeholder="Cari doa: utang, sakit, hujan..." autocomplete="off" aria-label="Cari doa" value="${esc(q)}"><div id="res"></div>`;
 $('#q').oninput=e=>{q=e.target.value;results()};results()}
function results(){const terms=norm(q).split(' ').filter(Boolean),r=$('#res');
 if(!terms.length){r.innerHTML=groups();return}
 const f=D.doa.filter(d=>terms.every(t=>d._s.includes(t)));
 r.innerHTML=`<p class="count">${f.length} doa ditemukan</p>`+(f.length?f.map(d=>card(d,terms)).join(''):'<p class="empty">Tidak ada yang cocok. Coba kata yang lebih umum, misalnya sakit atau takut.</p>')}
function section(id,n){const s=bySec[id];if(!s)return home();setBar(s.t,true);
 $('#view').innerHTML=(s.w?`<p class="sw">${esc(s.w)}${s.r?' '+s.r.map(x=>`<a href="#/s/${secOf[x]}/${x}">${esc(byN[x].j)}</a>`).join(' · '):''}</p>`:'')+s.n.map(x=>card(byN[x])).join('');
 if(n)setTimeout(()=>{const el=document.getElementById('d'+n);if(el){el.scrollIntoView({block:'start'});el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1800)}},30)}
function feel(){setBar('Lagi ngerasain apa?',true);
 $('#view').innerHTML=D.pr.map(p=>`<div class="fb"><h3>${esc(p.p)}</h3><p>${esc(p.d)}</p>${p.n.map(n=>`<a href="#/s/${secOf[n]}/${n}">${esc(byN[n].j)}</a>`).join('')}</div>`).join('')}
function route(){const h=location.hash.replace(/^#\/?/,'').split('/'),key=location.hash;
 if(cur===''||cur==='#/'||cur==='#')homeY=cur===''?0:scrollY;
 cur=key||'#/';
 if(h[0]=='s')section(h[1],+h[2]||0);else if(h[0]=='perasaan')feel();else{home();scrollTo(0,homeY);return}
 if(!(h[0]=='s'&&h[2]))scrollTo(0,0)}
function text(d){return d.j+'\n\n'+d.sg.map(s=>[s.sj,s.ar.join('\n'),s.la,s.tr].filter(Boolean).join('\n')).join('\n\n')+'\n\n'+(d.sm||'')+(d.dr?' ('+d.dr+')':'')}
document.addEventListener('click',e=>{const c=e.target.closest('[data-cp]'),s=e.target.closest('[data-sh]');
 if(c){const d=byN[c.dataset.cp],t=text(d),ok=()=>{c.textContent='Tersalin';setTimeout(()=>c.textContent='Salin',1500)};
  const fb=()=>{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(x){}a.remove()};
  navigator.clipboard?navigator.clipboard.writeText(t).then(ok,fb):fb()}
 if(s){const d=byN[s.dataset.sh];navigator.share({title:d.j,text:text(d)}).catch(()=>{})}});
$('#back').onclick=()=>history.length>1?history.back():(location.hash='#/');
$('#gear').onclick=()=>{$('#set').hidden=!$('#set').hidden};
const sz=v=>{pref.ar=Math.max(24,Math.min(56,pref.ar+v));save();applyPref()};
$('#am').onclick=()=>sz(-4);$('#ap').onclick=()=>sz(4);
$('#tl').onchange=e=>{pref.la=e.target.checked?1:0;save();applyPref()};$('#tt').onchange=e=>{pref.tr=e.target.checked?1:0;save();applyPref()};
addEventListener('scroll',()=>{$('#up').hidden=scrollY<700},{passive:true});$('#up').onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('hashchange',route);applyPref();route();
})();
