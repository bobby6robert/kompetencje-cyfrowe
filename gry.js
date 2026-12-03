/* Gry i ćwiczenia – RB IT Academy */
const GRY=[
 ['phishing','🎣','Phishing czy nie?','Oceń SMS-y i e-maile: prawdziwe czy oszustwo?',4],
 ['pf','✅','Prawda czy fałsz?','Szybkie twierdzenia ze wszystkich modułów.',0],
 ['dopasuj','🧩','Dopasuj i ułóż','Połącz pojęcia z opisami i ułóż kroki po kolei.',0],
 ['quiz','🏁','Quiz drużynowy','Pytania na projektorze, drużyny podnoszą kartki A–D (do druku).',0],
 ['karta','🅰️','Karta odpowiedzi','Wielkie litery A–D do pokazania na telefonie.',0],
 ['haslo','🔐','Tester hasła','Sprawdź, jak długo trwałoby złamanie hasła.',4],
 ['scenki','🎭','Co byś zrobił?','Historie z wyborami – unikniesz oszustwa?',4],
 ['teren','🗝️','Cyfrowa gra terenowa','7 zagadek, 7 liter, jedno hasło. Na ostatni dzień.',0]
];
const GCSS=`.gbox{background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:18px;margin:14px 0}
.msg{max-width:520px;margin:14px auto;border-radius:16px;border:1px solid var(--line);background:var(--bg);overflow:hidden}
.msg .hd{padding:10px 14px;background:var(--paper);font-size:15px;color:var(--muted)}.msg .hd b{color:var(--ink)}
.msg .bd{padding:14px;font-size:18px;line-height:1.5;white-space:pre-line}.msg.sms .bd{background:var(--paper);margin:12px;border-radius:16px 16px 16px 4px}
.msg .lnk{color:var(--blue);text-decoration:underline;word-break:break-all}
.gbtns{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:14px 0}.gbtns .btn{font-size:18px;min-height:52px}
.fb{border-radius:12px;padding:14px;margin:12px 0;font-size:17px}.fb.ok{background:var(--gbg);border:2px solid var(--g)}.fb.bad{background:var(--rbg);border:2px solid var(--r)}
.big{font-size:clamp(22px,4vw,40px);font-weight:700;line-height:1.3;text-align:center;margin:20px 0}
.full{position:fixed;inset:0;z-index:60;background:var(--bg);overflow:auto;padding:4vh 5vw}
.mt{display:grid;grid-template-columns:1fr 1fr;gap:10px}.mt button{font:inherit;color:var(--ink);text-align:left;min-height:52px;padding:10px 12px;border-radius:10px;border:2px solid var(--line);background:var(--bg);cursor:pointer}
.mt button.sel{border-color:var(--blue);background:var(--bbg)}.mt button.ok{border-color:var(--g);background:var(--gbg);cursor:default}.mt button.bad{border-color:var(--r);background:var(--rbg)}
.ord li{display:flex;gap:8px;align-items:center;background:var(--bg);border:2px solid var(--line);border-radius:10px;padding:8px 10px;margin:6px 0}.ord li span{flex:1}.btn.ghost.sel{background:var(--blue);color:#fff}.ord li.ok{border-color:var(--g)}.ord li.bad{border-color:var(--r)}
.ord button{min-width:44px;min-height:44px;font-size:18px;border-radius:8px;border:1px solid var(--line);background:var(--paper);color:var(--ink);cursor:pointer}
.abcd{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:520px;margin:auto}.abcd button{font:700 64px "Source Sans 3",sans-serif;color:#fff;border:0;border-radius:18px;min-height:130px;cursor:pointer}
.qopts{display:grid;grid-template-columns:1fr 1fr;gap:14px}.qopts div{border-radius:14px;padding:16px;font-size:clamp(18px,2.6vw,30px);color:#fff;font-weight:600}.qopts div.dim{opacity:.25}
.teams{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.teams div{background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:10px 16px;text-align:center;font-size:20px}
.meter{height:16px;border-radius:8px;background:var(--line);overflow:hidden}.meter i{display:block;height:100%;transition:width .3s}
.letters{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.letters span{width:52px;height:60px;border-radius:10px;border:2px dashed var(--line);display:grid;place-items:center;font:700 32px "Source Sans 3",sans-serif}.letters span.got{border:2px solid var(--g);background:var(--gbg)}`;
const ABCDC=['#c62828','#1565c0','#2e7d32','#ef6c00'];

/* ---------- dane ---------- */
const PHISH=[
 {k:'sms',od:'+48 731 204 118',t:'InPost: Twoja paczka czeka na dopłatę 1,99 zł za zmianę adresu. Opłać dziś, inaczej wróci do nadawcy: inpost-doplata.top/pl',z:1,w:'Oszustwo. Obcy numer, presja czasu („dziś”), dziwna domena .top zamiast inpost.pl. Firmy kurierskie nie proszą o drobne dopłaty linkiem w SMS-ie.'},
 {k:'sms',od:'mObywatel',t:'Twój dokument w mObywatelu wygasa. Zaloguj się, aby go odnowić: mobywatel-gov.pl.weryfikacja.co',z:1,w:'Oszustwo. Prawdziwy adres to gov.pl – tutaj „gov.pl” jest tylko w środku, a domena kończy się na .co. Nazwę nadawcy w SMS-ie da się podrobić.'},
 {k:'mail',od:'Allegro <powiadomienia@allegro.pl>',s:'Zamówienie zostało wysłane',t:'Cześć!\nTwoje zamówienie nr 3842-11 zostało wysłane. Status sprawdzisz w aplikacji Allegro w zakładce „Moje zakupy”.',z:0,w:'Wiadomość wygląda bezpiecznie: nie ma linku do klikania ani prośby o dane, kieruje do aplikacji. Dobry nawyk: status sprawdzaj w aplikacji, a nie przez link.'},
 {k:'mail',od:'PGE Obrót <faktury@pge-rozliczenia24.com>',s:'PILNE: wstrzymanie dostaw prądu',t:'Szanowny Kliencie,\nz powodu niedopłaty 47,80 zł dostawy energii zostaną wstrzymane dziś o 21:00. Ureguluj należność: pge-rozliczenia24.com/platnosc',z:1,w:'Oszustwo. Groźba i bardzo krótki termin, obca domena. Sprawdź saldo w swoim e-Biurze lub zadzwoń na numer z umowy.'},
 {k:'sms',od:'Mama',t:'Cześć synku, piszę z nowego numeru, stary telefon mi się zepsuł. Potrzebuję pilnie 600 zł, możesz wysłać BLIK-a?',z:1,w:'Oszustwo „na nowy numer”. Zadzwoń na stary, znany numer i zapytaj. Nigdy nie wysyłaj kodu BLIK na prośbę z wiadomości.'},
 {k:'mail',od:'Google <no-reply@accounts.google.com>',s:'Alert bezpieczeństwa',t:'Na Twoje konto zalogowano się z nowego urządzenia (Windows, Lublin). Jeśli to Ty, nic nie musisz robić. Jeśli nie – sprawdź aktywność w ustawieniach konta Google.',z:0,w:'Najpewniej prawdziwe: poprawna domena google.com, brak presji i prośby o hasło. I tak najlepiej nie klikać, tylko samemu wejść w ustawienia konta.'},
 {k:'sms',od:'+48 512 009 341',t:'Gratulacje! Wygrałeś iPhone 16 w loterii Biedronki. Odbierz nagrodę, podaj dane karty do opłaty wysyłki 9 zł: biedronka-nagrody.win',z:1,w:'Oszustwo. Nie brałeś udziału w loterii, a „nagroda” wymaga podania karty. Domena .win nie należy do sklepu.'},
 {k:'mail',od:'Dziekanat CEIPM <sekretariat@ceipm.pl>',s:'Plan zajęć na grudzień',t:'Dzień dobry,\nw załączniku przesyłam plan zajęć na grudzień (PDF).\nPozdrawiam, sekretariat',z:0,w:'Wygląda w porządku, jeśli spodziewasz się takiej wiadomości od tej instytucji. Uwaga na załączniki .exe, .zip czy „PDF” z dziwną końcówką – to częsty trik.'},
 {k:'sms',od:'OLX',t:'Kupujący opłacił Twój przedmiot. Aby otrzymać pieniądze, wpisz dane karty na stronie: olx-wyplata.pl-secure.shop',z:1,w:'Oszustwo na „kupującego”. Żeby otrzymać pieniądze, nigdy nie trzeba podawać danych karty ani logować się do banku przez link.'},
 {k:'mail',od:'Bank <bezpieczenstwo@twojbank-pl.info>',s:'Zablokowaliśmy Twoje konto',t:'Wykryliśmy podejrzaną aktywność. Aby odblokować konto, zaloguj się i potwierdź dane w ciągu 24 godzin: twojbank-pl.info/login',z:1,w:'Oszustwo. Bank nie wysyła linków do logowania. Wejdź do aplikacji banku albo zadzwoń na numer z odwrotu karty.'}
];
const PF=[
 ['Pierwszy wynik w Google jest zawsze najbardziej wiarygodny.',0,'Na górze często są reklamy („Sponsorowane”), a kolejność nie mówi o prawdziwości.'],
 ['Kłódka przy adresie strony oznacza, że połączenie jest szyfrowane.',1,'Tak, ale to nie dowód, że strona jest uczciwa – oszuści też mają kłódkę.'],
 ['Adresaci w polu UDW nie widzą siebie nawzajem.',1,'Dlatego UDW używamy przy wysyłce do wielu osób, które się nie znają.'],
 ['Zdjęcie znalezione w Google można zawsze wykorzystać za darmo.',0,'Większość zdjęć jest chroniona prawem autorskim. Szukaj licencji Creative Commons lub darmowych banków zdjęć.'],
 ['To samo hasło do poczty i do sklepu internetowego to zły pomysł.',1,'Jeśli wycieknie ze sklepu, ktoś wejdzie też na pocztę. Każde konto – inne hasło.'],
 ['Bank może poprosić SMS-em o podanie hasła do konta.',0,'Bank nigdy nie prosi o hasło ani kod BLIK w wiadomości czy telefonie.'],
 ['Weryfikacja dwuetapowa utrudnia przejęcie konta, nawet gdy ktoś zna hasło.',1,'Do zalogowania potrzebny jest jeszcze drugi składnik, np. potwierdzenie w telefonie.'],
 ['Skrót Ctrl + Z cofa ostatnią czynność.',1,'Działa w większości programów: Word, Excel, przeglądarka.'],
 ['Wyłączenie i włączenie urządzenia nigdy nic nie pomaga.',0,'Restart rozwiązuje wiele drobnych problemów – to pierwszy krok w diagnozie.'],
 ['W Excelu formuła zawsze zaczyna się od znaku =.',1,'Bez „=” Excel traktuje wpis jako zwykły tekst.'],
 ['Publiczne Wi-Fi w kawiarni jest tak samo bezpieczne jak domowe.',0,'W sieci publicznej unikaj logowania do banku; jeśli musisz, użyj danych komórkowych.'],
 ['Treści wygenerowane przez AI mogą zawierać błędy i zmyślone fakty.',1,'Zawsze sprawdzaj ważne informacje w wiarygodnych źródłach.'],
 ['Zrzut ekranu na komputerze z Windows zrobisz skrótem Win + Shift + S.',1,'Otwiera się Wycinek – zaznaczasz fragment ekranu.'],
 ['Wpis w mediach społecznościowych można całkowicie usunąć z internetu.',0,'Ktoś mógł zrobić zrzut lub kopię. Zanim opublikujesz – pomyśl.'],
 ['Kopia zapasowa w chmurze chroni zdjęcia, gdy zgubisz telefon.',1,'Np. Zdjęcia Google lub OneDrive – po zalogowaniu na nowym telefonie wszystko wraca.'],
 ['Ciasteczka (cookies) to zawsze wirusy.',0,'To małe pliki zapamiętujące np. koszyk czy logowanie. Możesz odrzucić te niepotrzebne.'],
 ['Hasło „Lublin2026!” jest bardzo mocne.',0,'Nazwa miasta + rok to schemat, który programy łamiące hasła sprawdzają w pierwszej kolejności.'],
 ['Plik PDF wygląda tak samo na każdym urządzeniu.',1,'Dlatego CV i dokumenty urzędowe wysyłamy w PDF.']
];
const MATCH=[
 ['I (a) Informacja',[['site:','szukanie tylko na jednej stronie'],['„…” w cudzysłowie','szukanie dokładnej frazy'],['fake news','fałszywa wiadomość'],['źródło','skąd pochodzi informacja'],['zakładka','zapisany adres strony']]],
 ['II (b) Komunikacja',[['DW','kopia widoczna dla innych'],['UDW','ukryta kopia'],['załącznik','plik dołączony do e-maila'],['spam','niechciane wiadomości'],['wideorozmowa','spotkanie z obrazem i dźwiękiem']]],
 ['III (c) Treści',[['CC BY','można użyć, podając autora'],['PDF','plik, który wszędzie wygląda tak samo'],['JPG','zdjęcie'],['szablon','gotowy wzór dokumentu'],['plagiat','podpisanie cudzej pracy swoim nazwiskiem']]],
 ['IV (d) Bezpieczeństwo',[['phishing','wyłudzanie danych fałszywą wiadomością'],['menedżer haseł','sejf na hasła'],['weryfikacja dwuetapowa','drugi składnik logowania'],['aktualizacja','łata na błędy i luki'],['antywirus','wykrywa złośliwe programy']]],
 ['V (e) Problemy',[['restart','pierwszy krok przy zawieszeniu'],['Ctrl + Z','cofnij'],['Menedżer zadań','zamknięcie zawieszonego programu'],['zrzut ekranu','pokazanie błędu komuś innemu'],['tryb samolotowy','wyłącza łączność']]],
 ['VI (f) Biuro',[['=SUMA()','dodawanie liczb w Excelu'],['Ctrl + C','kopiuj'],['Ctrl + V','wklej'],['nagłówek','tekst na górze każdej strony'],['wykres','dane pokazane obrazkiem']]],
 ['VII (g) Sieć i marketing',[['HTTPS','szyfrowane połączenie'],['router','urządzenie rozdające internet w domu'],['grupa docelowa','do kogo kierujemy reklamę'],['hasztag','słowo z # łączące wpisy'],['VPN','szyfrowany tunel w sieci']]]
];
const ORDER=[
 ['I (a) Sprawdzenie informacji metodą SIFT',['Stop – zatrzymaj się, nie udostępniaj od razu','Sprawdź źródło – kto to opublikował?','Szukaj lepszych źródeł – czy piszą o tym inni?','Śledź do oryginału – znajdź pierwsze źródło','Zdecyduj: wiarygodne czy nie']],
 ['I (a) Skąd jest to zdjęcie? (Obiektyw Google)',['Otwórz stronę ze zdjęciem w Chrome','Kliknij zdjęcie prawym przyciskiem myszy','Wybierz „Wyszukaj na tym obrazie za pomocą Obiektywu Google”','Otwórz kartę „Dopasowania ścisłe”','Znajdź najstarszą stronę z tym zdjęciem','Porównaj opis i datę z oryginałem']],
 ['I (a) Zapisanie strony w zakładkach',['Otwórz stronę w przeglądarce','Kliknij gwiazdkę na końcu paska adresu','Zmień nazwę zakładki na krótką','Wybierz folder zakładek','Kliknij „Gotowe”']],
 ['II (b) Wysłanie e-maila z załącznikiem',['Kliknij „Napisz”','Wpisz adres odbiorcy','Wpisz temat','Napisz treść','Kliknij spinacz i wybierz plik','Kliknij „Wyślij”']],
 ['III (c) Wstawienie obrazka z podpisem do dokumentu',['Ustaw kursor w miejscu obrazka','Kliknij Wstawianie → Obrazy','Wybierz plik z dysku','Zmniejsz obrazek, ciągnąc za róg','Dodaj podpis ze źródłem obrazka']],
 ['IV (d) Bezpieczna płatność BLIK',['Wybierz BLIK w sklepie','Otwórz aplikację banku','Wygeneruj kod','Przepisz kod w sklepie','Sprawdź kwotę i odbiorcę w aplikacji','Zatwierdź płatność']],
 ['IV (d) Utworzenie mocnego hasła',['Wymyśl 3–4 losowe słowa','Połącz je w jedno hasło','Dodaj cyfrę i znak','Sprawdź, czy nie używasz go gdzie indziej','Zapisz w menedżerze haseł']],
 ['V (e) Co zrobić, gdy program się zawiesi',['Odczekaj chwilę','Naciśnij Ctrl + Shift + Esc','Znajdź program w Menedżerze zadań','Kliknij Zakończ zadanie','Uruchom program ponownie']],
 ['VI (f) Zapis dokumentu jako PDF',['Otwórz dokument w Wordzie','Kliknij Plik','Wybierz Zapisz jako','Wybierz folder','Zmień typ na PDF','Kliknij Zapisz']],
 ['VII (g) Założenie profilu firmy w Google',['Wejdź na business.google.com','Zaloguj się kontem Google','Wpisz nazwę i kategorię firmy','Dodaj adres lub obszar działania','Dodaj telefon i stronę WWW','Potwierdź firmę (weryfikacja)']]
];
const OMOD=['I (a)','II (b)','III (c)','IV (d)','V (e)','VI (f)','VII (g)'];
const SCENY={
 bank:{t:'Telefon „z banku”',s:{
  a:['Dzwoni telefon. „Dzień dobry, dział bezpieczeństwa banku. Ktoś próbuje wziąć kredyt na Pana dane! Musimy szybko przenieść pieniądze na bezpieczne konto.”',[['Pytam, co mam zrobić','b'],['Rozłączam się i dzwonię na numer z karty','ok1']]],
  b:['„Proszę zainstalować aplikację AnyDesk, pomożemy zabezpieczyć konto.”',[['Instaluję – przecież to bank','zle1'],['To podejrzane, rozłączam się','ok1']]],
  ok1:['Dzwonisz na infolinię z odwrotu karty. Konsultant: „Nie dzwoniliśmy do Pana. To była próba oszustwa.” Twoje pieniądze są bezpieczne.',null,1],
  zle1:['Oszust przejmuje kontrolę nad komputerem i wykonuje przelewy. Bank nigdy nie prosi o instalację aplikacji ani o przelew na „bezpieczne konto”. Teraz: dzwoń do banku i zgłoś sprawę na policję.',null,0]}},
 blik:{t:'BLIK od znajomego',s:{
  a:['Na Messengerze pisze kolega Marek: „Hej, możesz mi pożyczyć 400 zł BLIK-iem? Oddam jutro, pilne!”',[['Wysyłam kod, to przecież Marek','zle'],['Dzwonię do Marka telefonicznie','b']]],
  b:['Marek nie odbiera. Na Messengerze pojawia się: „Nie mogę gadać, szybko, proszę!”',[['No dobra, wysyłam','zle'],['Czekam, aż oddzwoni','ok']]],
  ok:['Marek oddzwania po godzinie: „Ktoś przejął moje konto na Facebooku!” Dzięki ostrożności nie straciłeś pieniędzy. Warto zgłosić fałszywe wiadomości i ostrzec znajomych.',null,1],
  zle:['To nie był Marek – ktoś przejął jego konto. Pieniądze zniknęły w kilka sekund. Zasada: kod BLIK tylko dla siebie, a prośbę o pieniądze zawsze potwierdzaj rozmową.',null,0]}},
 olx:{t:'Sprzedaż na OLX',s:{
  a:['Sprzedajesz rower. Pisze kupujący: „Biorę! Zapłaciłem przez OLX Dostawę, odbierz pieniądze tutaj:” i wysyła link na WhatsAppie.',[['Klikam link','b'],['Piszę, że rozmawiamy tylko na czacie OLX','ok']]],
  b:['Strona wygląda jak OLX i prosi o numer karty, datę i kod CVV, żeby „przelać pieniądze”.',[['Wpisuję dane karty','zle'],['Zamykam stronę – po co im moja karta?','ok']]],
  ok:['Brawo. Do otrzymania pieniędzy nie trzeba podawać danych karty. Prawdziwe transakcje widzisz po zalogowaniu w aplikacji OLX.',null,1],
  zle:['Oszuści wypłacili pieniądze z Twojej karty. Natychmiast zablokuj kartę w aplikacji banku i zadzwoń do banku.',null,0]}}
};
const TEREN=[
 ['I (a)','Jakiego polecenia (bez dwukropka) użyjesz w Google, żeby szukać tylko na stronie gov.pl? Wpisz samo słowo.',['site'],'Zajrzyj do modułu I – wyszukiwanie zaawansowane.','C'],
 ['II (b)','Jak nazywa się pole w e-mailu, w którym adresaci są ukryci przed innymi? (3 litery)',['udw','bcc'],'Są trzy pola: Do, DW i …','Y'],
 ['III (c)','Licencja Creative Commons, która pozwala użyć utworu pod warunkiem podania autora, to CC … (2 litery)',['by','ccby'],'Angielskie słowo „przez” (autor).','F'],
 ['IV (d)','Weryfikacja … – drugi składnik logowania, np. potwierdzenie w telefonie. Wpisz brakujące słowo.',['dwuetapowa','dwuskladnikowa','dwustopniowa'],'Dwa etapy logowania.','R'],
 ['V (e)','Ctrl + … cofa ostatnią czynność. Wpisz literę.',['z'],'Ostatnia litera alfabetu.','O'],
 ['VI (f)','Jak nazywa się po polsku funkcja Excela dodająca liczby? (4 litery)',['suma'],'=????(A1:A10)','W'],
 ['VII (g)','Jak zaczyna się adres strony z szyfrowanym połączeniem? (5 liter, bez ://)',['https'],'http + jedna litera.','Y']
];

/* ---------- pomocnicze ---------- */
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ł/g,'l').replace(/[^a-z0-9]/g,'');
function gHead(t,lead){nav(-1);document.title=t;if(!document.getElementById('gcss')){const st=document.createElement('style');st.id='gcss';st.textContent=GCSS;document.head.appendChild(st)}
 return '<p style="margin:0"><a href="#gry">← Wszystkie gry i ćwiczenia</a></p><h1>'+esc(t)+'</h1>'+(lead?'<p class="lead">'+lead+'</p>':'')}
function lnk(t){return esc(t).replace(/([a-z0-9-]+\.)+[a-z]{2,}(\/[^\s]*)?/gi,m=>'<span class="lnk">'+m+'</span>')}

/* ---------- strona zbiorcza ---------- */
function gry(){
 $('#app').innerHTML=gHead('Gry i ćwiczenia','Ćwiczenia na telefon i komputer oraz gry dla całej grupy na projektorze.')+
 '<div class="cards">'+GRY.map(g=>'<a class="card" style="--mc:'+(g[4]?COL[g[4]]:'#1f3864')+'" href="#gra-'+g[0]+'"><div style="font-size:36px">'+g[1]+'</div><b style="font-size:19px">'+esc(g[2])+'</b><p style="margin:6px 0 0;color:var(--muted)">'+esc(g[3])+'</p></a>').join('')+'</div>';scrollTo(0,0)}

/* ---------- phishing ---------- */
function gPhish(){
 const L=mix(PHISH.slice());let i=0,ok=0;
 const draw=()=>{if(i>=L.length){$('#ph').innerHTML='<p class="big">Wynik: '+ok+' / '+L.length+'</p><p style="text-align:center">'+(ok>=8?'Świetnie! Trudno Cię oszukać.':'Warto jeszcze raz przejrzeć moduł IV – Bezpieczeństwo.')+'</p><div class="gbtns"><button class="btn" id="again">Jeszcze raz</button></div>';$('#again').onclick=gPhish;return}
  const m=L[i];
  $('#ph').innerHTML='<p style="text-align:center;color:var(--muted)">Wiadomość '+(i+1)+' z '+L.length+' · dobrze: '+ok+'</p><div class="msg '+m.k+'"><div class="hd">'+(m.k==='sms'?'💬 SMS od: <b>'+esc(m.od)+'</b>':'✉️ Od: <b>'+esc(m.od)+'</b><br>Temat: <b>'+esc(m.s)+'</b>')+'</div><div class="bd">'+lnk(m.t)+'</div></div>'+
  '<div class="gbtns"><button class="btn" data-a="0" style="background:var(--g)">👍 Prawdziwa</button><button class="btn" data-a="1" style="background:var(--r)">🚨 Oszustwo</button></div><div id="fb"></div>';
  $('#ph').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const good=+b.dataset.a===m.z;if(good)ok++;
   $('#ph').querySelectorAll('[data-a]').forEach(x=>x.disabled=true);
   $('#fb').innerHTML='<div class="fb '+(good?'ok':'bad')+'"><b>'+(good?'Dobrze!':'Niestety nie.')+'</b> '+esc(m.w)+'</div><div class="gbtns"><button class="btn" id="nx">Dalej →</button></div>';$('#nx').onclick=()=>{i++;draw()};$('#nx').focus()})};
 $('#app').innerHTML=gHead('Phishing czy nie?','Przeczytaj wiadomość i zdecyduj. Patrz na nadawcę, adres strony, presję czasu i prośby o dane.')+'<div id="ph"></div>';draw();scrollTo(0,0)}

/* ---------- prawda / fałsz ---------- */
function gPF(){
 const L=mix(PF.slice()).slice(0,12);let i=0,ok=0,full=false;
 const draw=()=>{const box=$('#pf');if(i>=L.length){box.innerHTML='<p class="big">Wynik: '+ok+' / '+L.length+'</p><div class="gbtns"><button class="btn" id="again">Nowa runda</button></div>';$('#again').onclick=gPF;return}
  const x=L[i];box.innerHTML='<p style="text-align:center;color:var(--muted)">'+(i+1)+' / '+L.length+'</p><p class="big">'+esc(x[0])+'</p><div class="gbtns"><button class="btn" data-a="1" style="background:var(--g)">✔ Prawda</button><button class="btn" data-a="0" style="background:var(--r)">✘ Fałsz</button><button class="btn ghost" data-a="s">Pokaż odpowiedź</button></div><div id="fb"></div>';
  box.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;let cls='ok',h;
   if(a==='s')h='Odpowiedź: '+(x[1]?'PRAWDA':'FAŁSZ')+'.';else{const g=+a===x[1];if(g)ok++;cls=g?'ok':'bad';h=(g?'Dobrze! ':'Niestety nie. ')+(x[1]?'To prawda.':'To fałsz.')}
   box.querySelectorAll('[data-a]').forEach(y=>y.disabled=true);
   $('#fb').innerHTML='<div class="fb '+cls+'" style="font-size:20px"><b>'+h+'</b> '+esc(x[2])+'</div><div class="gbtns"><button class="btn" id="nx">Dalej →</button></div>';$('#nx').onclick=()=>{i++;draw()};$('#nx').focus()})};
 $('#app').innerHTML=gHead('Prawda czy fałsz?','12 losowych twierdzeń. Na projektorze: grupa pokazuje kciuk w górę (prawda) lub w dół (fałsz), potem kliknij „Pokaż odpowiedź”.')+'<div class="gbtns"><button class="btn ghost" id="fs">📽 Pełny ekran</button></div><div id="pfw"><div id="pf"></div></div>';
 $('#fs').onclick=()=>{full=!full;$('#pfw').classList.toggle('full',full);if(full){const c=document.createElement('button');c.className='btn ghost';c.textContent='✕ Zamknij pełny ekran';c.id='fsx';c.onclick=()=>$('#fs').click();$('#pfw').prepend(c)}else $('#fsx')?.remove()};
 draw();scrollTo(0,0)}

/* ---------- dopasuj i ułóż ---------- */
function gMatch(){
 $('#app').innerHTML=gHead('Dopasuj i ułóż','Kliknij pojęcie po lewej, potem pasujący opis po prawej. Albo ułóż kroki strzałkami w dobrej kolejności.')+
 '<h2>Dopasuj pojęcia</h2><div class="gbtns" style="justify-content:flex-start">'+MATCH.map((m,i)=>'<button class="btn ghost" data-m="'+i+'">'+esc(m[0])+'</button>').join('')+'</div><div id="mw"></div>'+
 '<h2>Ułóż kroki</h2><div class="gbtns" style="justify-content:flex-start">'+OMOD.map(c=>'<button class="btn ghost" data-om="'+c+'">'+esc(c)+'</button>').join('')+'</div><div class="gbtns" id="olist" style="justify-content:flex-start"></div><div id="ow"></div>';
 $('#app').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>mSet(+b.dataset.m));
 const oMod=c=>{$('#app').querySelectorAll('[data-om]').forEach(b=>b.classList.toggle('sel',b.dataset.om===c));const L=ORDER.map((o,i)=>[o,i]).filter(x=>x[0][0].startsWith(c+' '));$('#olist').innerHTML=L.length>1?L.map(x=>'<button class="btn ghost" data-o="'+x[1]+'">'+esc(x[0][0].slice(c.length+1))+'</button>').join(''):'';$('#olist').querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>oSet(+b.dataset.o));oSet(L[0][1])};
 $('#app').querySelectorAll('[data-om]').forEach(b=>b.onclick=()=>oMod(b.dataset.om));
 $('#app').querySelectorAll('[data-m]').forEach(b=>b.addEventListener('click',()=>{const c=OMOD.find(c=>MATCH[+b.dataset.m][0].startsWith(c+' '));if(c)oMod(c)}));
 mSet(0);oMod('I (a)');scrollTo(0,0)}
function mSet(n){const P=MATCH[n][1],L=mix(P.map((p,i)=>[p[0],i])),R=mix(P.map((p,i)=>[p[1],i]));let sel=null,left=P.length,err=0;
 $('#mw').innerHTML='<div class="gbox"><b>'+esc(MATCH[n][0])+'</b><div class="mt" style="margin-top:10px"><div>'+L.map(x=>'<button data-l="'+x[1]+'">'+esc(x[0])+'</button>').join('')+'</div><div>'+R.map(x=>'<button data-r="'+x[1]+'">'+esc(x[0])+'</button>').join('')+'</div></div><p id="mres" aria-live="polite"></p></div>';
 const w=$('#mw');w.querySelectorAll('.mt button').forEach(b=>b.style.width='100%');w.querySelectorAll('.mt>div').forEach(d=>{d.style.display='grid';d.style.gap='8px'});
 w.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{if(b.classList.contains('ok'))return;w.querySelectorAll('[data-l]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=b});
 w.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{if(!sel||b.classList.contains('ok'))return;
  if(sel.dataset.l===b.dataset.r){sel.className='ok';b.className='ok';sel=null;left--;if(!left)$('#mres').innerHTML='<b>🎉 Wszystko dopasowane!</b> Pomyłki: '+err+'.'}
  else{err++;b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),600)}})}
function oSet(n){const S=ORDER[n][1];let cur=mix(S.map((s,i)=>i));if(cur.every((v,i)=>v===i))cur.reverse();
 const draw=(chk)=>{$('#ow').innerHTML='<div class="gbox"><b>'+esc(ORDER[n][0])+'</b><div class="ord" role="list" style="margin-top:10px">'+cur.map((v,i)=>'<li role="listitem" style="list-style:none" class="'+(chk?(v===i?'ok':'bad'):'')+'"><b>'+(i+1)+'.</b><span>'+esc(S[v])+'</span><button data-u="'+i+'" aria-label="W górę">↑</button><button data-d="'+i+'" aria-label="W dół">↓</button></li>').join('')+'</div><div class="gbtns" style="justify-content:flex-start"><button class="btn" id="ochk">Sprawdź</button></div><p aria-live="polite">'+(chk?(cur.every((v,i)=>v===i)?'<b>🎉 Idealnie!</b>':'Zielone są na dobrym miejscu, czerwone – przesuń.'):'')+'</p></div>';
  $('#ow').querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const i=+b.dataset.u;if(i>0){[cur[i-1],cur[i]]=[cur[i],cur[i-1]];draw()}});
  $('#ow').querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const i=+b.dataset.d;if(i<cur.length-1){[cur[i+1],cur[i]]=[cur[i],cur[i+1]];draw()}});
  $('#ochk').onclick=()=>draw(true)};draw()}

/* ---------- karta odpowiedzi (telefon) ---------- */
function gKarta(){
 $('#app').innerHTML=gHead('Karta odpowiedzi','Kliknij literę – ekran wypełni się kolorem. Podnieś telefon, żeby trener widział.')+
 '<div class="abcd">'+['A','B','C','D'].map((l,i)=>'<button style="background:'+ABCDC[i]+'" data-k="'+i+'">'+l+'</button>').join('')+'</div>';
 $('#app').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const i=+b.dataset.k,o=document.createElement('div');o.className='full';o.style.cssText='background:'+ABCDC[i]+';display:grid;place-items:center;color:#fff;cursor:pointer';
  o.innerHTML='<div style="text-align:center"><div style="font:700 min(60vw,60vh) \'Source Sans 3\',sans-serif;line-height:1">'+'ABCD'[i]+'</div><p style="font-size:20px">Dotknij, aby wrócić</p></div>';o.onclick=()=>o.remove();document.body.appendChild(o)});scrollTo(0,0)}

/* ---------- quiz drużynowy ---------- */
async function gQuiz(){
 $('#app').innerHTML=gHead('Quiz drużynowy','Pytania z quizów modułów na projektorze. Każda drużyna ma 4 kolorowe kartki A–D i po upływie czasu podnosi wybraną literę.')+
 '<div class="gbox"><label style="font-weight:700">Moduł <select id="qm" class="search" style="max-width:340px">'+MODS.filter(m=>m.q).map(m=>'<option value="'+m.n+'">'+esc(m.code+' '+m.t)+'</option>').join('')+'<option value="0">Wszystkie moduły (mix)</option></select></label>'+
 '<p><label style="font-weight:700">Drużyny <select id="qt" class="search" style="max-width:120px"><option>2</option><option selected>3</option><option>4</option></select></label> <label style="font-weight:700;margin-left:12px">Pytań <select id="qc" class="search" style="max-width:100px"><option>5</option><option selected>10</option></select></label> <label style="font-weight:700;margin-left:12px">Czas na odpowiedź <select id="qs" class="search" style="max-width:120px"><option>15</option><option selected>20</option><option>30</option></select> s</label></p>'+
 '<p><button class="btn ghost" id="kpdf" type="button">🖨 Kartki A–D do druku (PDF)</button></p><p style="color:var(--muted)">Wydrukuj 1 komplet (4 strony) na drużynę. Bez kartek: drużyna pokazuje palce 1–4 (A=1, B=2, C=3, D=4) albo literę na telefonie (Gry i ćwiczenia → Karta odpowiedzi).</p><button class="btn" id="qgo">▶ Start</button></div>';
 $('#kpdf').onclick=async()=>{let b;try{b=await (await fetch('kartki_ABCD.pdf')).blob()}catch(e){open('kartki_ABCD.pdf','_blank');return}
  try{const dl=window.claude&&await claude.use('downloads');if(dl){await dl.save({filename:'Kartki odpowiedzi A-D.pdf',data:b});return}}catch(e){}
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='Kartki odpowiedzi A-D.pdf';document.body.appendChild(a);a.click();a.remove()};
 $('#qgo').onclick=async()=>{const n=+$('#qm').value,T=+$('#qt').value,sec=+$('#qs').value,qc=+$('#qc').value;let Q=[];
  try{if(n)Q=(await load(MODS[n-1].q)).slice();else for(const m of MODS.filter(m=>m.q))Q=Q.concat((await load(m.q)).slice(0,3))}catch(e){alert('Nie udało się wczytać pytań.');return}
  Q=mix(Q).slice(0,qc);const pts=Array(T).fill(0);let i=0,iv=null;
  const ov=document.createElement('div');ov.className='full';document.body.appendChild(ov);
  const close=()=>{clearInterval(iv);ov.remove();document.removeEventListener('keydown',esc2)};const esc2=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',esc2);
  const teams=()=>'<div class="teams">'+pts.map((p,t)=>'<div><b>Drużyna '+(t+1)+'</b><br><span style="font-size:32px;font-weight:700">'+p+'</span> pkt<br><button class="btn ghost" data-p="'+t+'" style="min-height:40px;margin-top:6px">+1</button></div>').join('')+'</div>';
  const bindP=()=>ov.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{pts[+b.dataset.p]++;show(true)});
  const show=(rev)=>{clearInterval(iv);
   if(i>=Q.length){const mx=Math.max(...pts),win=pts.map((p,t)=>p===mx?t+1:0).filter(Boolean);ov.innerHTML='<p class="big">🏆 Koniec quizu!</p><p class="big" style="font-size:clamp(20px,3vw,32px)">Wygrywa: drużyna '+win.join(' i ')+'</p>'+teams()+'<div class="gbtns"><button class="btn" id="qx">Zamknij</button></div>';ov.querySelectorAll('[data-p]').forEach(b=>b.remove());$('#qx').onclick=close;return}
   const x=Q[i];let left=sec;
   ov.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><b>Pytanie '+(i+1)+' / '+Q.length+'</b><span id="cd" style="font:700 40px \'Source Sans 3\',sans-serif">'+(rev?'':left)+'</span><button class="btn ghost" id="qx">✕ Zamknij</button></div><p class="big">'+esc(x.q)+'</p>'+
   '<div class="qopts">'+x.a.map((a,j)=>'<div class="'+(rev&&j!==x.c?'dim':'')+'" style="background:'+ABCDC[j]+'"><b>'+'ABCD'[j]+'</b> – '+esc(a)+'</div>').join('')+'</div>'+
   (rev?'<div class="fb ok" style="font-size:20px;margin-top:16px"><b>Odpowiedź '+'ABCD'[x.c]+'.</b> '+esc(x.e||'')+'</div><p style="text-align:center">Dodaj punkty drużynom, które pokazały '+'ABCD'[x.c]+':</p>'+teams()+'<div class="gbtns"><button class="btn" id="qn">Następne pytanie →</button></div>':'<div class="gbtns"><button class="btn" id="qr">Pokaż odpowiedź</button></div>');
   $('#qx').onclick=close;
   if(rev){bindP();$('#qn').onclick=()=>{i++;show(false)}}
   else{$('#qr').onclick=()=>show(true);iv=setInterval(()=>{left--;const c=$('#cd');if(c)c.textContent=left;if(left<=0){clearInterval(iv);try{beep&&beep()}catch(e){}show(true)}},1000)}};
  show(false)}}

/* ---------- tester hasła ---------- */
const COMMON=['haslo','password','qwerty','123456','admin','lublin','polska','kochanie','zaq1','abc','iloveyou','marek','anna','monika','qwertyuiop','111111','2025','2026'];
function gHaslo(){
 $('#app').innerHTML=gHead('Tester hasła','Wpisz przykładowe hasło – nic nie jest nigdzie wysyłane, liczy tylko Twoja przeglądarka. <b>Nie wpisuj swoich prawdziwych haseł.</b>')+
 '<div class="gbox"><label for="pw" style="font-weight:700">Hasło do sprawdzenia</label><div style="display:flex;gap:8px;align-items:center"><input id="pw" type="password" class="search" autocomplete="off" spellcheck="false" style="font-size:22px;flex:1;margin:0"><button class="btn ghost" id="pweye" type="button" aria-label="Pokaż hasło" aria-pressed="false" style="font-size:22px;min-width:56px">👁</button></div><div class="meter" style="margin:12px 0"><i id="pwm"></i></div><p id="pwr" class="big" style="font-size:24px" aria-live="polite">Zacznij pisać…</p><ul id="pwt"></ul></div>'+
 '<div class="gbox"><b>Porada:</b> najłatwiej zapamiętać mocne hasło z kilku losowych słów, np. <i>Kot-Rower-Ogórek-7</i>. Do każdego konta inne – a zapamiętuje je menedżer haseł.</div>';
 $('#pweye').onclick=()=>{const i=$('#pw'),sh=i.type==='password';i.type=sh?'text':'password';$('#pweye').textContent=sh?'🙈':'👁';$('#pweye').setAttribute('aria-pressed',sh);$('#pweye').setAttribute('aria-label',sh?'Ukryj hasło':'Pokaż hasło');i.focus()};$('#pw').addEventListener('input',e=>{const p=e.target.value;const r=pwRate(p);$('#pwm').style.width=r.pct+'%';$('#pwm').style.background=r.col;$('#pwr').textContent=p?r.txt:'Zacznij pisać…';$('#pwt').innerHTML=p?r.tips.map(t=>'<li>'+esc(t)+'</li>').join(''):''});scrollTo(0,0)}
function pwRate(p){let cs=0;if(/[a-ząćęłńóśźż]/.test(p))cs+=33;if(/[A-ZĄĆĘŁŃÓŚŹŻ]/.test(p))cs+=33;if(/\d/.test(p))cs+=10;if(/[^\wąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/.test(p))cs+=33;
 let bits=p.length*Math.log2(Math.max(cs,1));const n=norm(p),tips=[];
 if(COMMON.some(w=>n.includes(w))){bits=Math.min(bits,22);tips.push('Zawiera popularne słowo lub ciąg – łamane w pierwszej kolejności.')}
 if(/(.)\1\1/.test(p)){bits-=10;tips.push('Unikaj powtórzeń tego samego znaku.')}
 if(/(19|20)\d\d/.test(p)){bits-=8;tips.push('Rok (np. urodzenia) łatwo odgadnąć.')}
 if(p.length<12)tips.push('Wydłuż do co najmniej 12 znaków – długość pomaga najbardziej.');
 if(!/\d/.test(p)||!/[^\wąćęłńóśźż]/i.test(p))tips.push('Dodaj cyfrę i znak specjalny.');
 bits=Math.max(bits,0);const sec=Math.pow(2,bits)/2/1e10;
 const T=[[1,'natychmiast'],[60,'kilka sekund'],[3600,'kilka minut'],[86400,'kilka godzin'],[2592e3,'kilka dni'],[31536e3,'kilka miesięcy'],[31536e4,'kilka lat'],[31536e6,'setki lat'],[Infinity,'miliony lat']];
 const t=T.find(x=>sec<x[0])[1];const pct=Math.min(100,bits/80*100);const col=bits<35?'var(--r)':bits<60?'var(--o)':'var(--g)';
 if(bits>=60&&!tips.length)tips.push('Bardzo dobre hasło. Pamiętaj: każde konto – inne hasło.');
 return {pct,col,txt:'Czas złamania przez komputer: '+t,tips}}

/* ---------- scenki ---------- */
function gScenki(k){
 $('#app').innerHTML=gHead('Co byś zrobił?','Wybierz historię i podejmuj decyzje. Na projektorze grupa głosuje podniesieniem ręki.')+
 '<div class="gbtns" style="justify-content:flex-start">'+Object.entries(SCENY).map(([id,s])=>'<button class="btn '+(id===(k||'bank')?'':'ghost')+'" data-sc="'+id+'">'+esc(s.t)+'</button>').join('')+'</div><div id="sc"></div>';
 $('#app').querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>gScenki(b.dataset.sc));
 const S=SCENY[k||'bank'].s;const go=id=>{const n=S[id];
  $('#sc').innerHTML='<div class="gbox"><p class="big" style="font-size:clamp(20px,2.6vw,30px);text-align:left">'+esc(n[0])+'</p>'+(n[1]?'<div class="gbtns" style="justify-content:flex-start">'+n[1].map(o=>'<button class="btn ghost" data-go="'+o[1]+'">'+esc(o[0])+'</button>').join('')+'</div>':
  '<div class="fb '+(n[2]?'ok':'bad')+'" style="font-size:20px"><b>'+(n[2]?'✅ Dobre zakończenie':'❌ Złe zakończenie')+'</b></div><div class="gbtns" style="justify-content:flex-start"><button class="btn" data-go="a">Zagraj od nowa</button></div>')+'</div>';
  $('#sc').querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go))};go('a');scrollTo(0,0)}

/* ---------- gra terenowa ---------- */
function gTeren(){
 let st=store.get('teren')||{solved:[],t0:0};
 const save=()=>store.set('teren',st);
 const draw=()=>{const all=st.solved.length===TEREN.length;
  $('#tr').innerHTML='<div class="letters" aria-label="Zebrane litery">'+TEREN.map((z,i)=>'<span class="'+(st.solved.includes(i)?'got':'')+'">'+(st.solved.includes(i)?z[4]:'?')+'</span>').join('')+'</div>'+
  (st.t0?'<p style="text-align:center;color:var(--muted)" id="tt"></p>':'<div class="gbtns"><button class="btn" id="tstart">▶ Start gry (włącza zegar)</button></div>')+
  (st.t0?TEREN.map((z,i)=>'<div class="gbox"><b>Zagadka '+(i+1)+' · moduł '+z[0]+'</b>'+(st.solved.includes(i)?' <span style="color:var(--g)">✔ litera '+z[4]+'</span>':'<p>'+esc(z[1])+'</p><input class="search" data-in="'+i+'" style="max-width:300px" aria-label="Odpowiedź na zagadkę '+(i+1)+'"> <button class="btn" data-ok="'+i+'">Sprawdź</button> <button class="btn ghost" data-h="'+i+'">Podpowiedź</button><p data-fb="'+i+'" aria-live="polite"></p>')+'</div>').join(''):'')+
  (all?'<div class="gbox"><b>Ostatni krok:</b> ułóż hasło z zebranych liter i wpisz je.<p><input class="search" id="fin" style="max-width:300px" aria-label="Hasło końcowe"> <button class="btn" id="finb">Otwórz skarb</button></p><p id="finr" aria-live="polite"></p></div>':'')+
  '<p style="margin-top:20px"><button class="btn ghost" id="treset">Zacznij od nowa</button></p>';
  $('#tstart')&&($('#tstart').onclick=()=>{st.t0=Date.now();save();draw()});
  $('#treset').onclick=()=>{if(confirm('Wyzerować grę?')){st={solved:[],t0:0};save();draw()}};
  $('#tr').querySelectorAll('[data-ok]').forEach(b=>{const i=+b.dataset.ok,inp=$('#tr').querySelector('[data-in="'+i+'"]');
   const chk=()=>{if(TEREN[i][2].includes(norm(inp.value))){st.solved.push(i);save();draw()}else $('#tr').querySelector('[data-fb="'+i+'"]').textContent='Jeszcze nie. Spróbuj ponownie.'};
   b.onclick=chk;inp.addEventListener('keydown',e=>{if(e.key==='Enter')chk()})});
  $('#tr').querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{$('#tr').querySelector('[data-fb="'+b.dataset.h+'"]').textContent='💡 '+TEREN[+b.dataset.h][3]});
  if(all){const f=()=>{if(norm($('#fin').value)==='cyfrowy'){const s=Math.round((Date.now()-st.t0)/1000);$('#finr').innerHTML='<span class="big" style="display:block">🎉 CYFROWY! Skarb otwarty!</span><span style="display:block;text-align:center">Czas: '+Math.floor(s/60)+' min '+(s%60)+' s. Pokaż ten ekran trenerowi.</span>'}else $('#finr').textContent='To nie to hasło. Litery są w dobrej kolejności zagadek.'};$('#finb').onclick=f;$('#fin').addEventListener('keydown',e=>{if(e.key==='Enter')f()})}
  tick()};
 const tick=()=>{const el=$('#tt');if(!el||!st.t0)return;const s=Math.round((Date.now()-st.t0)/1000);el.textContent='⏱ Czas gry: '+Math.floor(s/60)+' min '+(s%60)+' s';};
 $('#app').innerHTML=gHead('Cyfrowa gra terenowa','Zespoły rozwiązują 7 zagadek – po jednej z każdego modułu. Każda daje literę, a litery tworzą hasło końcowe. Wygrywa najszybszy zespół. Można korzystać ze skryptów i internetu!')+'<div id="tr"></div>';
 draw();clearInterval(window._tti);window._tti=setInterval(()=>{if(location.hash!=='#gra-teren')clearInterval(window._tti);else tick()},1000);scrollTo(0,0)}

function gRoute(h){const m=h.match(/^gra-(\w+)$/);if(h==='gry'){gry();return true}if(!m)return false;
 const f={phishing:gPhish,pf:gPF,dopasuj:gMatch,quiz:gQuiz,karta:gKarta,haslo:gHaslo,scenki:()=>gScenki(),teren:gTeren}[m[1]];if(!f)return false;
 if(!document.getElementById('gcss')){const st=document.createElement('style');st.id='gcss';st.textContent=GCSS;document.head.appendChild(st)}f();return true}
addEventListener('hashchange',()=>document.querySelectorAll('body>.full').forEach(e=>e.remove()));

function gameLinks(root){root.querySelectorAll('.box').forEach(b=>{const bt=b.querySelector('.bt');if(!bt||!/Zagraj:/.test(bt.textContent))return;
 const hits=GRY.filter(x=>b.textContent.includes('„'+x[2]+'”')||bt.textContent.includes(x[2]));if(!hits.length)return;
 const p=document.createElement('p');p.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 0';
 p.innerHTML=hits.map(x=>'<a class="btn" href="#gra-'+x[0]+'">'+x[1]+' '+esc(x[2])+'</a>').join('');b.appendChild(p)})}

const ENVS=[['Komputer','Office na komputerze'],['online','Microsoft 365 online'],['Google','Google']];
function envTables(root){const tabs=[...root.querySelectorAll('table')].filter(t=>{const h=t.querySelector('tr');return h&&/Word \(komputer\)|Excel \(komputer\)|PowerPoint \(komputer\)/.test(h.textContent)});if(!tabs.length)return;
 const apply=()=>{const e=store.get('env');tabs.forEach(t=>t.querySelectorAll('tr').forEach(r=>[...r.children].forEach((c,i)=>{c.style.display=(e===null||e===undefined||i===0||i===e+1)?'':'none'})));
  root.querySelectorAll('.envsel button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.env===e||(b.dataset.env==='all'&&(e===null||e===undefined)))))};
 const bar=document.createElement('div');bar.className='envsel';bar.style.cssText='display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0';
 bar.innerHTML='<b>Pracuję w:</b>'+ENVS.map((x,i)=>'<button class="btn ghost" data-env="'+i+'">'+x[1]+'</button>').join('')+'<button class="btn ghost" data-env="all">Pokaż wszystkie</button>';
 tabs[0].parentNode.insertBefore(bar,tabs[0]);
 bar.querySelectorAll('button').forEach(b=>b.onclick=()=>{store.set('env',b.dataset.env==='all'?null:+b.dataset.env);apply()});apply()}
