/* Animowane schematy – RB IT Academy */
const ANCSS=(()=>{let k='';for(let i=0;i<10;i++){const a=i*9,b=a+5;
 k+=`@keyframes ans${i}{0%,${a}%{opacity:0;transform:translateY(8px)}${b}%,92%{opacity:1;transform:none}100%{opacity:0}}.an .s${i}{animation:ans${i} 11s infinite both}`;
 k+=`@keyframes anm${i}{0%,${a}%{opacity:0;transform:translate(var(--x,0px),var(--y,0px))}${a+2}%{opacity:1}${b+3}%,92%{opacity:1;transform:none}100%{opacity:0}}.an .m${i}{animation:anm${i} 11s infinite both}`;}
 return k+`.an{margin:18px 0;padding:14px;border:1px solid var(--line);border-radius:14px;background:var(--bg)}.an svg{width:100%;height:auto;display:block}.an .cap{display:flex;justify-content:space-between;align-items:center;gap:10px;font-weight:700;margin-bottom:6px}
.an.paused *{animation-play-state:paused!important}.an text{font-family:"Source Sans 3",sans-serif;fill:var(--ink);font-size:15px}.an .w{fill:#fff!important}.an .t{font-size:13px;fill:var(--muted)}
.an .bx{fill:var(--paper);stroke:var(--line);stroke-width:2}.an .bl{fill:var(--blue)}.an .gr{fill:var(--g)}.an .rd{fill:var(--r)}.an .or{fill:var(--o)}.an .ln{stroke:var(--muted);stroke-width:2;fill:none;stroke-dasharray:5 5}
@media (prefers-reduced-motion:reduce){.an *{animation-duration:0s!important;animation-delay:0s!important;opacity:1!important;transform:none!important}}`})();
const aT=(x,y,s,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const aB=(x,y,w,h,c='bx',r=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}"/>`;
const ANIM={
1:[['1.1.','Jak działa wyszukiwarka',`<svg viewBox="0 0 680 250">
 ${aB(20,95,170,50)}${aT(105,125,'„mapa Lublina”')}
 <g class="s1">${aT(105,80,'1. Wpisujesz pytanie','t')}</g>
 <g class="m2" style="--x:-160px">${aB(250,70,170,110,'bx')}${aT(335,100,'📚 INDEKS')}${aT(335,125,'spis miliardów','t')}${aT(335,143,'stron','t')}</g>
 <g class="s2"><path d="M190 120 H250" class="ln"/></g>
 <g class="s3">${aT(335,200,'2. Szuka w spisie, nie w całym internecie','t')}</g>
 <g class="s4"><path d="M420 120 H470" class="ln"/></g>
 <g class="s4">${aB(470,40,190,36,'or')}${aT(565,63,'Sponsorowane','w')}</g>
 <g class="s5">${aB(470,84,190,36,'bl')}${aT(565,107,'1. mapa.lublin.eu','w')}</g>
 <g class="s6">${aB(470,128,190,36,'bl')}${aT(565,151,'2. Google Maps','w')}</g>
 <g class="s7">${aB(470,172,190,36,'bl')}${aT(565,195,'3. Wikipedia','w')}</g>
 <g class="s8">${aT(565,232,'3. Układa wyniki – reklamy są oznaczone','t')}</g></svg>`],
 ['3.4.','Kopia zapasowa 3-2-1',`<svg viewBox="0 0 680 240">
 ${aB(285,20,110,60,'bl')}${aT(340,57,'📄 Twoje pliki','w')}
 <g class="m1" style="--x:170px;--y:-80px">${aB(40,140,150,70)}${aT(115,170,'💻 Komputer')}${aT(115,193,'kopia 1','t')}</g>
 <g class="m3" style="--x:0px;--y:-80px">${aB(265,140,150,70)}${aT(340,170,'🔌 Pendrive / dysk')}${aT(340,193,'kopia 2 – inny nośnik','t')}</g>
 <g class="m5" style="--x:-170px;--y:-80px">${aB(490,140,150,70,'bx')}${aT(565,170,'☁️ Chmura')}${aT(565,193,'kopia 3 – poza domem','t')}</g>
 <g class="s7">${aT(340,232,'3 kopie · 2 różne nośniki · 1 poza domem','',)}</g></svg>`]],
2:[['1.3.','Do, DW i UDW – kto widzi adresy?',`<svg viewBox="0 0 680 250">
 <g class="s0">${aB(20,95,130,60,'bl')}${aT(85,130,'✉️ Ty','w')}</g>
 <g class="m1" style="--x:-330px">${aB(350,20,150,50)}${aT(425,50,'Do: Anna')}</g>
 <g class="m3" style="--x:-330px">${aB(350,100,150,50)}${aT(425,130,'DW: Jan')}</g>
 <g class="m5" style="--x:-330px">${aB(350,180,150,50)}${aT(425,210,'UDW: Ola')}</g>
 <g class="s2">${aT(600,50,'widzi: Anna, Jan','t')}</g><g class="s4">${aT(600,130,'widzi: Anna, Jan','t')}</g>
 <g class="s6">${aT(600,200,'👁️ widzi wszystkich','t')}${aT(600,218,'ale jej nikt nie widzi','t')}</g>
 <g class="s7">${aT(250,240,'UDW = ukryta kopia: przy wysyłce do wielu osób','t')}</g></svg>`]],
3:[['Rozpoznawanie tekstu','OCR – ze zdjęcia do edytowalnego tekstu',`<svg viewBox="0 0 680 230">
 ${aB(40,30,200,170)}<g fill="var(--muted)">${[0,1,2,3,4,5].map(i=>`<rect x="60" y="${55+i*22}" width="${150-(i%3)*25}" height="8" rx="4"/>`).join('')}</g>
 ${aT(140,222,'📷 zdjęcie kartki','t')}
 <g class="s1"><rect x="40" y="40" width="200" height="6" class="gr" style="animation:anscan 11s infinite"/></g>
 <g class="s4"><path d="M250 115 H420" class="ln"/>${aT(335,105,'OCR rozpoznaje litery','t')}</g>
 <g class="m5" style="--x:-160px">${aB(430,30,210,170)}${aT(535,70,'Zaproszenie')}${aT(535,100,'na koncert 12.05','t')}${aT(535,125,'godz. 18:00','t')}${aT(535,150,'Dom Kultury','t')}${aT(535,222,'✏️ tekst do edycji','t')}</g>
 <g class="s7">${aT(535,185,'⚠️ sprawdź liczby i daty!','t')}</g></svg>`]],
4:[['1.3.','Weryfikacja dwuetapowa',`<svg viewBox="0 0 680 240">
 <g class="s0">${aB(20,90,130,60)}${aT(85,118,'🔑 hasło')}${aT(85,138,'coś, co wiesz','t')}</g>
 <g class="s1"><path d="M150 120 H220" class="ln"/>${aB(220,90,90,60,'gr')}${aT(265,127,'1 ✔','w')}</g>
 <g class="s3"><path d="M310 120 H370" class="ln"/>${aB(370,60,150,120,'bx')}${aT(445,92,'📱 telefon')}${aT(445,118,'„Czy to Ty?”','t')}${aT(445,140,'coś, co masz','t')}</g>
 <g class="s5">${aB(385,150,120,24,'gr',12)}${aT(445,167,'Tak, to ja','w')}</g>
 <g class="s6"><path d="M520 120 H560" class="ln"/>${aB(560,90,100,60,'gr')}${aT(610,127,'🔓 2 ✔','w')}</g>
 <g class="s8">${aT(340,225,'Złodziej zna hasło, ale nie ma Twojego telefonu – nie wejdzie','t')}</g></svg>`],
 ['2.1.','Jak działa phishing – i gdzie go zatrzymać',`<svg viewBox="0 0 680 250">
 <g class="s0">${aB(20,40,170,80,'bx')}${aT(105,68,'💬 SMS: „Dopłata 1,99 zł')}${aT(105,90,'do paczki – kliknij”','t')}</g>
 <g class="s2"><path d="M190 80 H250" class="ln"/>${aB(250,40,170,80,'bx')}${aT(335,68,'🌐 inpost-doplata.top')}${aT(335,90,'fałszywa strona','t')}</g>
 <g class="s4"><path d="M420 80 H480" class="ln"/>${aB(480,40,180,80,'rd')}${aT(570,72,'💳 dane karty','w')}${aT(570,95,'trafiają do oszusta','w')}</g>
 <g class="s6">${aB(150,160,380,60,'gr')}${aT(340,185,'🛑 STOP: sprawdź nadawcę i adres strony,','w')}${aT(340,205,'wejdź na stronę samodzielnie – nie z linku','w')}</g>
 <g class="s7"><path d="M220 120 L250 155" class="ln"/></g></svg>`]],
5:[['1.1.','Schemat 5 kroków',`<svg viewBox="0 0 680 200">
 ${['Opisz problem','Sprawdź proste rzeczy','Uruchom ponownie','Poszukaj rozwiązania','Poproś o pomoc'].map((t,i)=>`<g class="m${i*2}" style="--y:30px">${aB(15+i*133,50,120,90,i===4?'or':'bl')}${aT(75+i*133,88,(i+1)+'.','w')}${t.split(' ').length>2?aT(75+i*133,110,t.split(' ').slice(0,2).join(' '),'w')+aT(75+i*133,128,t.split(' ').slice(2).join(' '),'w'):aT(75+i*133,115,t,'w')}</g>`).join('')}
 <g class="s9">${aT(340,180,'Zwykle problem znika już przy kroku 2 lub 3','t')}</g></svg>`]],
6:[['4.2.','Formuła SUMA krok po kroku',`<svg viewBox="0 0 680 240">
 ${['A','B'].map((c,i)=>aT(120+i*120,30,c,'t')).join('')}
 ${['Chleb','Mleko','Ser'].map((p,i)=>aB(60,40+i*40,120,36,'bx',4)+aT(120,63+i*40,p)).join('')}
 ${[4.5,3.2,12.8].map((v,i)=>`<g class="s${1+i}">`+aB(180,40+i*40,120,36,'bx',4)+aT(240,63+i*40,String(v).replace('.',',')+' zł')+'</g>').join('')}
 <g class="s5">${aB(180,160,120,36,'or',4)}${aT(240,183,'=SUMA(B1:B3)','w')}</g>
 <g class="s5">${aT(470,150,'1. Wpisz = i nazwę funkcji','t')}${aT(470,172,'2. Zaznacz komórki B1:B3','t')}</g>
 <g class="s7">${aB(180,160,120,36,'gr',4)}${aT(240,183,'20,50 zł','w')}${aT(470,200,'3. Enter – wynik gotowy!','t')}</g></svg>`]],
7:[['4.1.','Pętla w programie',`<svg viewBox="0 0 680 220">
 ${aB(20,30,250,150)}${aT(145,60,'for i in range(1, 6):')}${aT(145,85,'    print(i * 7)','t')}${aT(145,130,'powtórz 5 razy','t')}
 ${[1,2,3,4,5].map((v,i)=>`<g class="m${2+i}" style="--x:-200px">`+aB(310+i*70,80,60,60,'bl')+aT(340+i*70,117,String(v*7),'w')+'</g>').join('')}
 <g class="s8">${aT(480,190,'Komputer powtarza polecenie – Ty piszesz je raz','t')}</g></svg>`],
 ['7.3.','Domowa sieć: router pilnuje wejścia',`<svg viewBox="0 0 680 250">
 ${['💻','📱','📺'].map((e,i)=>aB(20,20+i*75,90,55)+aT(65,55+i*75,e)).join('')}
 <g class="s1"><path d="M110 47 L270 120 M110 122 L270 122 M110 197 L270 124" class="ln"/></g>
 <g class="s2">${aB(270,85,130,75,'bl')}${aT(335,115,'📶 Router','w')}${aT(335,138,'🔒 WPA2/WPA3','w')}</g>
 <g class="s3"><path d="M400 122 H500" class="ln"/>${aB(500,85,150,75,'bx')}${aT(575,128,'🌐 Internet')}</g>
 <g class="m5" style="--x:80px">${aB(470,195,190,45,'rd')}${aT(565,223,'🕵️ obcy bez hasła','w')}</g>
 <g class="s6">${aT(410,215,'⛔','')}</g>
 <g class="s7">${aT(200,240,'Silne hasło Wi-Fi i zmienione hasło admina routera','t')}</g></svg>`]]
};
function anims(n){const L=ANIM[n];if(!L)return;if(!document.getElementById('ancss')){const st=document.createElement('style');st.id='ancss';st.textContent=ANCSS+'@keyframes anscan{0%{transform:translateY(0)}50%{transform:translateY(150px)}100%{transform:translateY(0)}}';document.head.appendChild(st)}
 const hs=[...document.querySelectorAll('#art h2,#art h3')];
 L.forEach(([h,title,svg])=>{const el=hs.find(x=>x.textContent.trim().startsWith(h));if(!el)return;const d=document.createElement('figure');d.className='an';
  d.innerHTML='<div class="cap"><span>🎬 '+esc(title)+'</span><button class="btn ghost" type="button" style="min-height:36px;padding:4px 12px">⏸ Pauza</button></div>'+svg;
  const b=d.querySelector('button');b.onclick=()=>{const p=d.classList.toggle('paused');b.textContent=p?'▶ Odtwórz':'⏸ Pauza'};
  let nx=el.nextElementSibling;el.parentNode.insertBefore(d,nx)})}
