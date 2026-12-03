/* Grupy i harmonogram – RB IT Academy */
const PUBLIC_URL='https://claude.ai/artifact/XQ8DbKPwwL7vtzvvTzZPao';
const HRS={p100:{1:14,2:18,3:14,4:16,5:16,6:22},s100:{1:12,2:14,3:12,4:14,5:14,7:34},p40:{1:4,2:6,3:4,4:4,5:6,6:16},s40:{1:4,2:6,3:4,4:4,5:6,7:16}};
const WEIGHT={1:13,2:16,3:13,4:15,5:15,6:22,7:34};
const CORE={1:[2,4,10,13,16,20],2:[1,2,4,5,6,7,8,16],3:[2,7,12,13],4:[1,2,4,5,8,9],5:[1,2,7,9,13,14],6:[1,2,3,4,5,6,7,8,9,10,11],7:[1,5,8,9,13,17]};
const CH={1:["Przeglądanie, szukanie i filtrowanie informacji","Ocena wiarygodności informacji","Zapisywanie plików i organizacja danych"],2:["Komunikacja z wykorzystaniem narzędzi cyfrowych","Dzielenie się informacjami i zasobami","Aktywność obywatelska online","Współpraca z wykorzystaniem narzędzi cyfrowych","Netykieta","Zarządzanie tożsamością cyfrową"],3:["Tworzenie treści cyfrowych","Integracja i przetwarzanie treści","Treści tworzone z pomocą AI","Przestrzeganie prawa autorskiego i licencji"],4:["Narzędzia służące ochronie","Rozpoznawanie zagrożeń i oszustw","Ochrona danych osobowych","Ochrona zdrowia fizycznego i psychicznego","Ochrona środowiska"],5:["Rozwiązywanie problemów technicznych","Rozpoznawanie potrzeb i narzędzi","Innowacyjność i twórcze wykorzystanie technologii","Rozpoznanie braków w kompetencjach cyfrowych","Wykorzystanie AI do pisania tekstów i nauki"],6:["Efektywne posługiwanie się komputerem i innymi urządzeniami","Korzystanie z internetu, aplikacji i oprogramowania","Edytor tekstu – podstawy","Arkusz kalkulacyjny – podstawy","Program do prezentacji – podstawy","Składanie dokumentów aplikacyjnych przez internet"],7:["Edytor tekstu","Arkusz kalkulacyjny","Program do prezentacji","Podstawy programowania","Efektywna praca zdalna","Dokumenty aplikacyjne i grafika","Ochrona cyfrowa – urządzenia i sieci","Digital marketing"]};
const MGAME={1:'✅ Prawda/Fałsz · 🧩 Dopasuj',2:'🧩 Dopasuj i ułóż',3:'🧩 Dopasuj i ułóż',4:'🔐 Tester hasła · 🎣 Phishing',5:'🎭 Co byś zrobił? · 🧩 Dopasuj',6:'🧩 Dopasuj i ułóż',7:'🧩 Dopasuj i ułóż'};
const WD=['nd','pn','wt','śr','czw','pt','sb'];
const DEF_GROUP={id:'ceipm4',n:'Grupa IV',p:'CEIPM Lublin',h:100,lv:'p',m:[1,2,3,4,5,6,7],H:{1:10,2:14,3:12,4:12,5:12,6:12,7:28},
 d:['2026-11-25','2026-11-26','2026-11-27','2026-11-30','2026-12-01','2026-12-02','2026-12-03','2026-12-04','2026-12-07','2026-12-08'].map(x=>[x,'08:00','16:00',10]),dr:'',tr:'',fixed:1};
let G=DEF_GROUP,DAYS0=null,TOT0=null;
const lvName=l=>l==='s'?'średniozaawansowany':'podstawowy';
function defHours(lv,h,mods){const base=HRS[lv+(h==40?'40':'100')];let w={};mods.forEach(n=>w[n]=base[n]||WEIGHT[n]*h/100);
 const s=Object.values(w).reduce((a,b)=>a+b,0)||1;let H={};let acc=0;mods.forEach(n=>{H[n]=Math.max(1,Math.round(w[n]*h/s));acc+=H[n]});
 const last=mods[mods.length-1];if(last)H[last]+=h-acc;return H}
function lessonsFor(s,e){const t=(+e.slice(0,2)*60+ +e.slice(3))-(+s.slice(0,2)*60+ +s.slice(3));return Math.max(1,Math.floor((t-(t>=360?30:t>=180?10:0))/45))}
function isCore(n,k){return G.h!=40||(CORE[n]||[]).includes(k)}
function totFor(n){return G.h==40?(CORE[n]||[]).length:(TOT0||TOT)[n]}
/* --- kodowanie linku --- */
const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const ub64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function encG(g){const o={n:g.n,p:g.p,h:g.h,lv:g.lv,m:g.m,H:g.H,d:g.d,dr:g.dr,tr:g.tr};const raw=new TextEncoder().encode(JSON.stringify(o));
 try{const cs=new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'));return 'z'+b64u(await new Response(cs).arrayBuffer())}catch(e){return 'j'+b64u(raw)}}
async function decG(c){let raw=ub64(c.slice(1));if(c[0]==='z'){const ds=new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'));raw=new Uint8Array(await new Response(ds).arrayBuffer())}
 const o=JSON.parse(new TextDecoder().decode(raw));o.id='g'+Date.now();return o}
/* --- plan dni --- */
function planDays(g){const seq=[];g.m.forEach(n=>{for(let i=0;i<(g.H[n]||0);i++)seq.push([n,i,g.H[n]])});
 let p=0;return g.d.map((x,di)=>{const [dt,s,e,L]=x;const seg=[];for(let i=0;i<L;i++){const it=seq[p++];if(!it){seg.push([0,1]);continue}const last=seg[seg.length-1];if(last&&last[0]===it[0]){last[1]++;last[3]=it[1]}else seg.push([it[0],1,it[1],it[1]])}
  return {dt,s,e,L,seg,last:di===g.d.length-1}})}
function segTopics(n,from,to,tot){const c=CH[n]||[];if(!c.length)return[];const a=Math.floor(from/tot*c.length),b=Math.min(c.length-1,Math.floor(to/tot*c.length));return c.slice(a,b+1)}
function buildDAYS(g){return planDays(g).map(x=>{const [Y,M,D]=x.dt.split('-');const w=WD[new Date(x.dt+'T12:00').getDay()];
 const ms=x.seg.filter(s=>s[0]);const code=ms.map(s=>MODS[s[0]-1].code).filter((v,i,a)=>a.indexOf(v)===i).join(' i ')||'Powtórka';
 const t=ms.map(s=>segTopics(s[0],s[2],s[3],g.H[s[0]]).join(', ')).join('; ')||'Powtórka i rezerwa';
 const gm=x.last?'🏁 Quiz · 🗝️ Gra terenowa':(ms.length?MGAME[ms[ms.length-1][0]]:'🏁 Quiz drużynowy');
 return [D+'.'+M,w,code,t,ms.length?ms[0][0]:1,gm,x.s,x.e]})}
function applyGroup(){if(!DAYS0){DAYS0=DAYS;TOT0=Object.assign({},TOT)}
 const id=store.get('grp');const L=store.get('groups')||[];G=(id&&L.find(x=>x.id===id))||DEF_GROUP;
 DAYS=G.fixed?DAYS0:buildDAYS(G);if(G.dr)DRIVE=G.dr;if(G.tr)TRAINER=G.tr;
 TOT=Object.assign({},TOT0);if(G.h==40)Object.keys(CORE).forEach(n=>TOT[n]=CORE[n].length);
 GM=MODS.filter(m=>G.m.includes(m.n))}
function groupLine(){return G.p+' · '+G.n+' · '+G.h+' godzin · poziom '+lvName(G.lv)}
function blocksFor(s,e){if(s==='08:00'&&e==='16:00')return BLOCKS;const toM=t=>+t.split(':')[0]*60+ +t.split(':')[1],f=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0');
 let t=toM(s),end=toM(e),k=1,B=[];while(t<end){const len=Math.min(90,end-t);B.push([f(t),f(t+len),'Blok '+k++]);t+=len;if(t<end-30){B.push([f(t),f(t+10),'Przerwa']);t+=10}}return B}
/* --- strona: grupy --- */
function grupy(){nav(-1);document.title='Grupy i harmonogram';const L=store.get('groups')||[];const act=store.get('grp')||'ceipm4';
 $('#app').innerHTML='<h1>Grupy i harmonogram</h1><p class="lead">Panel trenera. Aktywna grupa decyduje, jakie moduły, plan dni, godziny i ćwiczenia widać na stronie. Uczestnicy dostają link lub kod QR swojej grupy.</p>'+
 '<div class="cards">'+[DEF_GROUP].concat(L).map(g=>'<div class="card" style="--mc:'+(g.id===act?'#2e7d32':'#1f3864')+'"><b style="font-size:19px">'+esc(g.p+' – '+g.n)+'</b><p style="margin:6px 0;color:var(--muted)">'+g.h+' h · '+lvName(g.lv)+' · moduły '+g.m.map(n=>MODS[n-1].code).join(', ')+'<br>'+g.d.length+' dni: '+fmtD(g.d[0]&&g.d[0][0])+' – '+fmtD(g.d.length&&g.d[g.d.length-1][0])+'</p>'+
 (g.id===act?'<p style="color:var(--g);font-weight:700;margin:4px 0">✔ Aktywna na tym urządzeniu</p>':'<button class="btn" data-act="'+g.id+'">Ustaw jako aktywną</button> ')+
 '<button class="btn ghost" data-link="'+g.id+'">🔗 Link i QR</button> <a class="btn ghost" href="#plan-'+g.id+'">📅 Plan</a>'+(g.fixed?'':' <button class="btn ghost" data-ed="'+g.id+'">✏️ Edytuj</button> <button class="btn ghost" data-del="'+g.id+'">🗑</button>')+'</div>').join('')+'</div>'+
 '<p style="margin-top:18px"><button class="btn" id="gnew">➕ Nowa grupa</button> <button class="btn ghost" id="gcode">Mam kod grupy</button></p><div id="gform"></div><div id="glink"></div>';
 const all=()=>[DEF_GROUP].concat(store.get('groups')||[]);
 $('#app').querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{store.set('grp',b.dataset.act);applyGroup();grupy()});
 $('#app').querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{if(!confirm('Usunąć tę grupę?'))return;store.set('groups',(store.get('groups')||[]).filter(x=>x.id!==b.dataset.del));if(store.get('grp')===b.dataset.del)store.set('grp',null);applyGroup();grupy()});
 $('#app').querySelectorAll('[data-ed]').forEach(b=>b.onclick=()=>gForm(all().find(x=>x.id===b.dataset.ed)));
 $('#app').querySelectorAll('[data-link]').forEach(b=>b.onclick=()=>gLink(all().find(x=>x.id===b.dataset.link)));
 $('#gnew').onclick=()=>gForm(null);
 $('#gcode').onclick=()=>{$('#gform').innerHTML='<div class="gbox tool"><label for="gc" style="font-weight:700">Wklej kod lub link grupy</label><textarea id="gc" style="min-height:70px"></textarea><p><button class="btn" id="gcok">Dodaj grupę</button> <span id="gcm"></span></p></div>';
  $('#gcok').onclick=async()=>{try{let c=$('#gc').value.trim();const m=c.match(/[#?&]g=([A-Za-z0-9_-]+)/);if(m)c=m[1];const g=await decG(c);saveGroup(g,true);grupy()}catch(e){$('#gcm').textContent='Nie rozpoznano kodu.'}}};
 scrollTo(0,0)}
const fmtD=s=>s?s.split('-').reverse().join('.'):'';
function saveGroup(g,activate){const L=(store.get('groups')||[]).filter(x=>x.id!==g.id);L.push(g);store.set('groups',L);if(activate)store.set('grp',g.id);applyGroup()}
function gForm(g){const nw=!g;g=g||{id:'g'+Date.now(),n:'',p:'',h:100,lv:'p',m:[1,2,3,4,5,6],H:defHours('p',100,[1,2,3,4,5,6]),d:[],dr:DRIVE,tr:TRAINER};
 const box=$('#gform');
 box.innerHTML='<div class="gbox tool"><h2 style="margin-top:0">'+(nw?'Nowa grupa':'Edycja grupy')+'</h2>'+
 '<p><label>Miejsce / organizator<br><input id="fp" class="search" value="'+esc(g.p)+'" placeholder="np. CEIPM Lublin"></label></p><p><label>Nazwa grupy<br><input id="fn" class="search" value="'+esc(g.n)+'" placeholder="np. Grupa V"></label></p>'+
 '<p><b>Liczba godzin dydaktycznych:</b> <label><input type="radio" name="fh" value="100"'+(g.h==100?' checked':'')+'> 100 h</label> <label><input type="radio" name="fh" value="40"'+(g.h==40?' checked':'')+'> 40 h</label></p>'+
 '<p><b>Poziom:</b> <label><input type="radio" name="fl" value="p"'+(g.lv==='p'?' checked':'')+'> podstawowy (moduły I–VI)</label> <label><input type="radio" name="fl" value="s"'+(g.lv==='s'?' checked':'')+'> średniozaawansowany (I–V i VII)</label></p>'+
 '<p><b>Moduły i godziny</b> (wypełniają się same według programu – możesz zmienić):</p><div id="fm" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px"></div><p id="fsum" style="font-weight:700"></p>'+
 '<p><label for="fd" style="font-weight:700">Dni zajęć – każdy dzień w osobnej linii: data i godziny</label><textarea id="fd" style="min-height:150px" placeholder="25.11.2026 8:00-16:00&#10;26.11.2026 8:00-16:00">'+esc(g.d.map(x=>fmtD(x[0])+' '+x[1]+'-'+x[2]).join('\n'))+'</textarea></p><p id="fdi" style="color:var(--muted)"></p>'+
 '<p><label>Link do materiałów (Dysk Google)<br><input id="fdr" class="search" value="'+esc(g.dr||'')+'"></label></p><p><label>E-mail trenera<br><input id="ftr" class="search" value="'+esc(g.tr||'')+'"></label></p>'+
 '<p><button class="btn" id="fsave">💾 Zapisz i ustaw jako aktywną</button> <button class="btn ghost" id="fcancel">Anuluj</button></p></div>';
 let H=Object.assign({},g.H),mods=g.m.slice();
 const radio=n=>box.querySelector('input[name='+n+']:checked').value;
 const drawM=()=>{$('#fm').innerHTML=MODS.map(m=>'<label class="opt" style="margin:0"><input type="checkbox" data-mm="'+m.n+'"'+(mods.includes(m.n)?' checked':'')+'> '+esc(m.code)+'<input type="number" min="1" max="60" data-hh="'+m.n+'" value="'+(H[m.n]||'')+'" style="width:64px;margin-left:auto"'+(mods.includes(m.n)?'':' disabled')+'> h</label>').join('');
  $('#fm').querySelectorAll('[data-mm]').forEach(c=>c.onchange=()=>{mods=MODS.map(m=>m.n).filter(n=>$('#fm').querySelector('[data-mm="'+n+'"]').checked);H=defHours(radio('fl'),+radio('fh'),mods);drawM()});
  $('#fm').querySelectorAll('[data-hh]').forEach(c=>c.oninput=()=>{H[+c.dataset.hh]=+c.value||0;sum()});sum()};
 const parseD=()=>$('#fd').value.split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const m=l.match(/(\d{1,2})\.(\d{1,2})\.(\d{4})\D+(\d{1,2})[:.](\d{2})\s*[-–]\s*(\d{1,2})[:.](\d{2})/);if(!m)return null;
  const p=v=>String(v).padStart(2,'0');const s=p(m[4])+':'+m[5],e=p(m[6])+':'+m[7];return [m[3]+'-'+p(m[2])+'-'+p(m[1]),s,e,lessonsFor(s,e)]});
 const sum=()=>{const t=mods.reduce((a,n)=>a+(H[n]||0),0),D=parseD(),bad=D.filter(x=>!x).length,L=D.filter(Boolean).reduce((a,x)=>a+x[3],0);
  $('#fsum').textContent='Suma godzin modułów: '+t+' / '+radio('fh');$('#fsum').style.color=t==+radio('fh')?'var(--g)':'var(--r)';
  $('#fdi').innerHTML=(bad?'<span style="color:var(--r)">Nie rozumiem '+bad+' linii – wpisz np. 25.11.2026 8:00-16:00.</span> ':'')+'Dni: '+D.filter(Boolean).length+', lekcji po 45 min: '+L+(L<t?' – <span style="color:var(--r)">brakuje '+(t-L)+' lekcji</span>':L>t?' – '+(L-t)+' lekcji zostanie na powtórkę':' – zgadza się ✔')};
 box.querySelectorAll('input[name=fh],input[name=fl]').forEach(r=>r.onchange=()=>{const lv=radio('fl');mods=lv==='s'?[1,2,3,4,5,7]:[1,2,3,4,5,6];H=defHours(lv,+radio('fh'),mods);drawM()});
 $('#fd').oninput=sum;drawM();
 $('#fcancel').onclick=()=>box.innerHTML='';
 $('#fsave').onclick=()=>{const D=parseD().filter(Boolean);if(!D.length){alert('Wpisz co najmniej jeden dzień zajęć.');return}if(!mods.length){alert('Zaznacz moduły.');return}
  D.sort((a,b)=>a[0]<b[0]?-1:1);const H2={};mods.forEach(n=>H2[n]=H[n]||1);
  saveGroup({id:g.id,n:$('#fn').value.trim()||'Grupa',p:$('#fp').value.trim()||'Szkolenie',h:+radio('fh'),lv:radio('fl'),m:mods,H:H2,d:D,dr:$('#fdr').value.trim(),tr:$('#ftr').value.trim()},true);grupy()};
 box.scrollIntoView({behavior:'smooth'})}
function loadQR(){return new Promise((ok,err)=>{if(window.qrcode)return ok();const s=document.createElement('script');s.src='qr.js';s.onload=ok;s.onerror=err;document.head.appendChild(s)})}
async function gLink(g){const box=$('#glink');let url=PUBLIC_URL;if(!g.fixed)url+='#g='+await encG(g);
 box.innerHTML='<div class="gbox tool"><h2 style="margin-top:0">Link dla uczestników: '+esc(g.p+' – '+g.n)+'</h2><p>Uczestnicy otwierają link lub skanują kod QR – strona sama ustawi ich grupę.</p><textarea readonly style="min-height:70px">'+esc(url)+'</textarea><p><button class="btn ghost" id="lcopy">📋 Kopiuj link</button></p><div id="lqr" style="background:#fff;padding:14px;display:inline-block;border-radius:12px"></div>'+
 (g.fixed?'':'<p style="color:var(--muted)">Jeśli po otwarciu linku strona pokazuje inną grupę, uczestnik wchodzi w Grupy → „Mam kod grupy” i wkleja ten link.</p>')+'</div>';
 $('#lcopy').onclick=()=>{try{navigator.clipboard.writeText(url);$('#lcopy').textContent='✓ Skopiowano'}catch(e){}};
 try{await loadQR();const q=qrcode(0,'L');q.addData(url);q.make();$('#lqr').innerHTML=q.createImgTag(Math.max(2,Math.floor(300/q.getModuleCount())),8)}catch(e){$('#lqr').textContent='Nie udało się wczytać generatora kodu QR (brak internetu?).'}
 box.scrollIntoView({behavior:'smooth'})}
/* --- plan szczegółowy --- */
async function planPage(id){nav(-1);const g=[DEF_GROUP].concat(store.get('groups')||[]).find(x=>x.id===id)||G;document.title='Plan zajęć – '+g.p+' '+g.n;
 const ex={};for(const n of g.m){try{const md=await load(MODS[n-1].f);ex[n]=md.split('\n').filter(l=>l.startsWith(':::cwiczenie')).map(l=>l.slice(13).trim())}catch(e){ex[n]=[]}}
 const core=(n,k)=>g.h!=40||(CORE[n]||[]).includes(k);
 const P=planDays(g);
 const html='<h1>Plan zajęć: '+esc(g.p+' – '+g.n)+'</h1><p class="lead">'+g.h+' godzin dydaktycznych · poziom '+lvName(g.lv)+' · '+g.d.length+' dni · moduły: '+g.m.map(n=>esc(MODS[n-1].code)+' ('+g.H[n]+' h)').join(', ')+'</p>'+
 P.map((x,i)=>'<div class="gbox"><h2 style="margin-top:0">Dzień '+(i+1)+' – '+fmtD(x.dt)+' ('+WD[new Date(x.dt+'T12:00').getDay()]+'), '+x.s+'–'+x.e+', '+x.L+' lekcji</h2>'+
  x.seg.map(s=>{if(!s[0])return '<p><b>Powtórka i rezerwa</b> – '+s[1]+' lekcji: quiz drużynowy, dokończenie ćwiczeń, pytania.</p>';const n=s[0],tot=g.H[n],E=ex[n]||[];
   const a=Math.floor(s[2]/tot*E.length),b=Math.floor((s[3]+1)/tot*E.length);const list=E.map((t,k)=>[t,k+1]).slice(a,b).filter(([t,k])=>core(n,k));
   return '<p><b>Moduł '+esc(MODS[n-1].code)+' – '+esc(MODS[n-1].t)+'</b>, lekcje '+(s[2]+1)+'–'+(s[3]+1)+' z '+tot+' ('+s[1]+' h)<br>Tematy: '+esc(segTopics(n,s[2],s[3],tot).join('; '))+'</p>'+(list.length?'<ul>'+list.map(([t])=>'<li>Ćwiczenie: '+esc(t)+'</li>').join('')+'</ul>':'')}).join('')+
  '<p>🎮 Gra: '+esc(x.last?'Quiz drużynowy (wszystkie moduły) i Cyfrowa gra terenowa':(MGAME[(x.seg.filter(s=>s[0]).pop()||[0])[0]]||'Quiz drużynowy'))+'</p></div>').join('')+
 (g.h==40?'<p style="color:var(--muted)">Grupa 40 h: w planie są tylko ćwiczenia obowiązkowe. Pozostałe są w skrypcie jako „dla chętnych”.</p>':'')+
 (g.fixed?'<p>Dla tej grupy są też szczegółowe scenariusze dni w Wordzie (folder „Scenariusze zajęć”).</p>':'');
 $('#app').innerHTML='<p class="noprint"><a href="#grupy">← Grupy i harmonogram</a></p><p class="noprint" style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" id="ppr">🖨 Drukuj / zapisz PDF</button><button class="btn ghost" id="pdoc">⬇ Pobierz jako Word</button></p><div id="planx">'+html+'</div>';
 $('#ppr').onclick=()=>print();
 $('#pdoc').onclick=()=>{const doc='<html><head><meta charset="utf-8"><title>Plan</title><style>body{font-family:Calibri,Arial;font-size:11pt}h1{font-size:18pt;color:#1f3864}h2{font-size:13pt;color:#2e75b6}</style></head><body>'+$('#planx').innerHTML+'</body></html>';
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['﻿'+doc],{type:'application/msword'}));a.download='Plan zajęć - '+(g.p+' '+g.n).replace(/[\\/:*?"<>|]/g,'')+'.doc';document.body.appendChild(a);a.click();a.remove()};
 scrollTo(0,0)}
/* link grupy w adresie */
async function groupFromUrl(){const m=(location.hash+location.search).match(/[#?&]g=([A-Za-z0-9_-]+)/);if(!m)return;
 try{const g=await decG(m[1]);const L=store.get('groups')||[];const same=L.find(x=>x.n===g.n&&x.p===g.p&&JSON.stringify(x.d)===JSON.stringify(g.d));if(same)g.id=same.id;saveGroup(g,true)}catch(e){}
 history.replaceState(null,'',location.pathname+'#start')}
