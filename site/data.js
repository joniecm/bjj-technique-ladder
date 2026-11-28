/* data.js — 24 techniki kursu: instrukcja i fragmenty filmów.
   Fragment: F(id filmu, start [s], koniec [s], rodzaj, opis, numery wskazówek c, numery błędów x).
   Rodzaj: krok · blad · podsum · cwicz · zasada */
{
const F = (v, s, e, tag, cap, c, x) => ({ v, s, e, tag, cap, c: c || [], x: x || [] });
const PLAN = n => { const p = { 1: ['x4ceUG6hllU', 80, 205], 2: ['ikPf3CI-a8U', 81, 195], 3: ['Og_VNJwuGYs', 82, 165], 4: ['IqJLK-P47bI', 97, 190], 5: ['AOScrvijNHE', 90, 175], 6: ['nxT0ezzIjVY', 120, 230], 7: ['JdRk7uFVyDY', 96, 170], 8: ['T_R88tq6G0Y', 142, 232], 9: ['cujlakobHQI', 97, 225] }[n]; return F(p[0], p[1], p[2], 'cwicz', `Jak to ćwiczyć: plan z podsumowania lekcji ${n}`); };

window.TECH = [
/* ---------------- Lekcja 1 ---------------- */
{
  id: 'obalenie-obunoz', lesson: 1, cat: 'Obalenie', name: 'Obalenie za obie nogi', en: 'Basic double leg takedown',
  sum: 'Przenosisz walkę do parteru: wchodzisz pod rękami partnera, łapiesz obie jego nogi i przewracasz go po skosie, lądując w kontroli bocznej.',
  when: 'Na stojąco, z dystansu tuż poza zasięgiem rąk partnera. To pierwszy krok modelowej walki z lekcji 1: obalenie, kontrola, dosiad, poddanie.',
  cues: [
    'Ustaw dystans: wyciągnij rękę. Jeśli nie sięgasz partnera, on nie sięga Ciebie. Stań tuż poza tym zasięgiem.',
    'Obniż poziom lekkim przysiadem, żeby wejść pod jego rękami, a nie w nie.',
    'Zrób głęboki krok przednią (wykroczną) nogą. Tylna noga pcha, przednia pokonuje dystans.',
    'Przednie kolano opada na matę, tułów zostaje wysoko i prosto, obejmujesz oba jego kolana.',
    'Dostaw tylną nogę i pchaj po skosie, mniej więcej pod kątem 45°, nogą i głową. Głowa jest po stronie, w którą go przewracasz. Lądujesz w kontroli bocznej.'
  ],
  errs: [
    'Wejście prosto w nogi bez obniżenia poziomu: jego ręce blokują Ci drogę.',
    'Krok tylną nogą: jest wolniejszy i daje partnerowi czas na reakcję.',
    'Za płytki krok i pochylony tułów: partner robi sprawl i przygniata Cię do maty.',
    'Na matę opada tylne kolano zamiast przedniego, więc tracisz napęd z tylnej nogi.',
    'Pchanie w stronę, po której Twoja głowa jest pod spodem: mniej siły i większe ryzyko.'
  ],
  drills: [
    'Solo: przysiad, krok przednią nogą, kolano na matę, udawany chwyt nóg, dostawienie tylnej nogi i wyjście po skosie.',
    'Z partnerem: 5 minut na zegarze, na zmianę po 2 powtórzenia (technika jest męcząca). Zacznij wolno, tempo podnoś, gdy trafiasz wszystkie kroki.'
  ],
  next: 'Kiedy w drillu bez zastanowienia trafiasz kolejność: dystans, poziom, krok, kolano, pchnięcie po skosie, i lądujesz stabilnie w kontroli bocznej.',
  frags: [
    F('4DHzLvLd-0Y', 24, 41, 'podsum', 'Cała technika w skrócie'),
    F('4DHzLvLd-0Y', 41, 92, 'krok', 'Dystans: tuż poza zasięgiem rąk', [0]),
    F('4DHzLvLd-0Y', 92, 115, 'krok', 'Obniż poziom i wejdź pod rękami', [1]),
    F('4DHzLvLd-0Y', 115, 132, 'krok', 'Krok przednią nogą, kolano na matę', [2, 3]),
    F('4DHzLvLd-0Y', 132, 149, 'krok', 'Pchnięcie po skosie, lądowanie w kontroli bocznej', [4]),
    F('4DHzLvLd-0Y', 149, 206, 'blad', 'Błędy: prosto w nogi, krok tylną nogą', [], [0, 1]),
    F('4DHzLvLd-0Y', 206, 277, 'blad', 'Błędy: pochylona postawa, nie to kolano', [], [2, 3]),
    F('4DHzLvLd-0Y', 277, 297, 'krok', 'Głowa po stronie, w którą pchasz', [4], [4]),
    F('4DHzLvLd-0Y', 297, 320, 'podsum', 'Podsumowanie'),
    F('dY6IQOvqgBY', 17, 75, 'cwicz', 'Ćwiczenie solo'),
    PLAN(1)
  ]
},
{
  id: 'kontrola-dosiad', lesson: 1, cat: 'Poprawa pozycji', name: 'Z kontroli bocznej do dosiadu', en: 'Side control to mount',
  sum: 'Po obaleniu jesteś w kontroli bocznej. Przechodzisz wyżej w hierarchii pozycji, do dosiadu, ani na chwilę nie oddając blokady po dalszej stronie partnera.',
  when: 'Gdy kontrolujesz partnera z boku, a on leży płasko i nie zdążył wsunąć kolan ani stóp przed Ciebie.',
  cues: [
    'Ustal kontrolę boczną: jedna ręka blokuje dalsze biodro partnera, druga obejmuje jego głowę.',
    'Przełóż rękę nad jego dalszym barkiem. Coś zawsze musi blokować dalszą stronę, inaczej odsunie biodra i wróci nogami przed Ciebie.',
    'Zmień bazę: obróć biodra bokiem do jego nóg, dolne kolano dociska jego biodro.',
    'Złap jego bliższe kolano i przyciągnij nogi, utrzymując otwartą przestrzeń między jego barkiem a kolanem.',
    'Przenieś górną nogę wysoko przed jego nogami, postaw stopę tuż przy jego dalszym biodrze i opuść kolano na matę. Jesteś w dosiadzie.'
  ],
  errs: [
    'Zmiana bazy bez blokady po dalszej stronie: partner odsuwa biodra i odzyskuje gardę.',
    'Przenoszenie nogi bez zmiany bazy: brakuje zakresu ruchu w biodrze.',
    'Szeroki łuk nogą zamiast wysoko i blisko: noga zostaje złapana między jego nogi.'
  ],
  drills: [
    'Drilling: 5 minut sam, raz za razem z kontroli bocznej do dosiadu, potem 5 minut partner. Ma być nudno; ruch ma działać bez myślenia.',
    'Sparing ukierunkowany (z lekcji 2): z kontroli bocznej Ty idziesz do dosiadu, partner wraca do gardy; 3 minuty, zamiana ról.'
  ],
  next: 'Kiedy przechodzisz do dosiadu płynnie, a partner w drillu ani razu nie zdąży wsunąć kolana między Was.',
  frags: [
    F('4GwlWU0Avlc', 21, 61, 'krok', 'Kontrola boczna: blok biodra i ręka za głową', [0]),
    F('4GwlWU0Avlc', 61, 92, 'krok', 'Ręka nad dalszym barkiem, zanim puścisz biodro', [1]),
    F('4GwlWU0Avlc', 92, 125, 'krok', 'Kolano partnera: zablokuj i przyciągnij', [3]),
    F('4GwlWU0Avlc', 125, 148, 'krok', 'Noga wysoko nad jego nogami, kolano na matę', [4]),
    F('4GwlWU0Avlc', 148, 181, 'krok', 'Zmiana bazy: biodra bokiem', [2]),
    F('4GwlWU0Avlc', 181, 242, 'blad', 'Typowe błędy', [], [0, 1, 2]),
    F('4GwlWU0Avlc', 242, 270, 'podsum', 'Podsumowanie'),
    PLAN(1)
  ]
},
{
  id: 'dzwignia-dosiad', lesson: 1, cat: 'Poddanie', name: 'Dźwignia na łokieć z dosiadu', en: 'Armbar from mount',
  sum: 'Gdy partner w dosiadzie odpycha Cię prostymi rękami, wystawia łokieć. Przesuwasz biodra za jego bark, przekładasz nogę nad głową i prostujesz rękę.',
  when: 'Z dosiadu, kiedy partner pcha Cię w klatkę lub szyję wyprostowanymi rękami.',
  cues: [
    'Utrzymaj dosiad: stopy schowane za jego pośladkami, kolana ściśnięte; rękami łapiesz równowagę, gdy robi mostek.',
    'Gdy pcha Cię rękami, połóż dłonie na macie. Ciężar przechodzi na ręce, a biodra stają się lekkie.',
    'Wsuń kolano i biodro wysoko, tuż przy jego głowie, tak by biodra znalazły się za jego barkiem. Łokieć ma zostać nad linią Twoich bioder.',
    'Postaw stopę za jego barkiem (pięta blokuje ucieczkę barków), pochyl się w bok, podeprzyj ręką i przenieś drugą nogę nad jego głową, z biodrami nisko.',
    'Dopiero teraz usiądź: trzymasz nadgarstek kciukiem do góry, kolana ściśnięte, stopy podciągnięte do pośladków. Powoli unieś biodra.'
  ],
  errs: [
    'Siadanie, zanim noga przejdzie nad głową: partner siada i ląduje na Tobie (najczęstszy błąd).',
    'Biodra nie trafiają za jego bark, więc łokieć ucieka w dół.',
    'Wstawanie, żeby przełożyć nogę: dajesz łokciowi luz.',
    'Rozłożone kolana: trzeba mocno ciągnąć rękę i łatwo trafić się w krocze.',
    'Kciuk partnera w dół: łokieć się zgina zamiast prostować.'
  ],
  drills: [
    'Drilling: 5 minut każdy, wolno, z odhaczaniem każdego kroku.',
    'Sparing ukierunkowany: z dosiadu partner próbuje Cię zepchnąć (około 70% siły), Ty szukasz dźwigni. 3 minuty, zamiana; reset po utracie pozycji albo po założeniu dźwigni.',
    'Dźwignię zakładaj powoli, przez około 5 sekund, narastająco. Partner klepie, gdy ręka się prostuje, a nie gdy zaboli.'
  ],
  next: 'Kiedy w sparingu ukierunkowanym regularnie trafiasz biodrami za bark i nie tracisz pozycji przy przekładaniu nogi.',
  frags: [
    F('QwQRDEydJCM', 26, 49, 'krok', 'Jak utrzymać dosiad', [0]),
    F('QwQRDEydJCM', 49, 82, 'podsum', 'Partner pcha: cały ruch w skrócie', [1]),
    F('QwQRDEydJCM', 82, 146, 'krok', 'Biodra za barkiem, łokieć nad linią bioder', [2], [1]),
    F('QwQRDEydJCM', 146, 178, 'krok', 'Dłonie na macie, kolano przy głowie', [1, 2]),
    F('QwQRDEydJCM', 178, 218, 'krok', 'Stopa za barkiem, noga nad głową, siad', [3, 4]),
    F('QwQRDEydJCM', 218, 296, 'blad', 'Błędy: biodra, druga noga, wstawanie', [], [1, 2]),
    F('QwQRDEydJCM', 296, 334, 'blad', 'Najczęstszy błąd: siad przed przełożeniem nogi', [], [0]),
    F('QwQRDEydJCM', 334, 418, 'blad', 'Wykończenie: kolana razem, kciuk do góry', [4], [3, 4]),
    F('QwQRDEydJCM', 418, 455, 'podsum', 'Podsumowanie'),
    F('vPXmHnB9nsY', 16, 161, 'zasada', 'Jak zakładać poddania i kiedy klepać'),
    PLAN(1)
  ]
},
/* ---------------- Lekcja 2 ---------------- */
{
  id: 'ucieczka-boczna', lesson: 2, cat: 'Ucieczka', name: 'Ucieczka spod kontroli bocznej', en: 'Escaping side control',
  sum: 'Spod kontroli bocznej nie wypchniesz partnera siłą. Ramą z przedramienia zatrzymujesz jego biodra, uciekasz biodrami w bok i wsuwasz kolano z powrotem przed niego, aż zamkniesz gardę.',
  when: 'Gdy leżysz na plecach, a partner jest prostopadle do Ciebie, za Twoimi nogami, klatką na Twojej klatce.',
  cues: [
    'Najpierw ochrona: bliższe kolano w górę przy jego biodrze, żeby nie wszedł do dosiadu; łokcie przy ciele.',
    'Rama: przedramię (blisko łokcia, nie dłoń) na jego biodrze; druga ręka przy jego głowie.',
    'Zrób krok stopą w bok i ucieknij biodrami w bok (krewetka). Rama nie pozwala mu pójść za Tobą.',
    'Dociśnij jego głowę i biodro, żeby ustawić go w jednej linii z Tobą, i wbij kolano w lukę między Wami.',
    'Oprzyj kolano o jego biodro, zrób drugą ucieczkę biodrem w przeciwną stronę, wyjmij nogę i zamknij gardę.'
  ],
  errs: [
    'Wypychanie partnera prostymi rękami: nie wyciśniesz go jak sztangi, a ręce oddalają się od ciała.',
    'Odwracanie się plecami, żeby wstać: oddajesz plecy, najgorszą pozycję.',
    'Duży mostek bez kolana w górze: robisz miejsce, żeby wszedł do dosiadu.',
    'Odpychanie się obiema stopami do tyłu zamiast ruchu w bok.',
    'Rama dłonią zamiast przedramieniem: zgina się i grozi kontuzją nadgarstka.',
    'Kolano zostawione nisko: partner obiega je z powrotem do kontroli bocznej.'
  ],
  drills: [
    'Solo: krewetka w obie strony. Biodra lekko nad matą, stopa w bok, ucieczka biodrami, kolano wraca, powrót pod spód.',
    'Drilling: 5 minut każdy; górny trzyma normalną pozycję, bez oporu. Potem 5 minut sekwencja: ucieczka i od razu dźwignia z gardy.',
    'Sparing ukierunkowany: góra idzie do dosiadu, dół wraca do gardy; 3 minuty, reset po sukcesie którejkolwiek strony, zamiana.'
  ],
  next: 'Kiedy w sparingu ukierunkowanym choć czasem wracasz do gardy. To jedna z najtrudniejszych ucieczek, więc nie zniechęcaj się, ale pilnuj, by nigdy nie oddać pleców.',
  frags: [
    F('CA1uP2THJdY', 18, 49, 'podsum', 'Dlaczego kontrola boczna jest tak trudna'),
    F('CA1uP2THJdY', 49, 123, 'krok', 'Kolano przy biodrze, a celem jest garda', [0]),
    F('CA1uP2THJdY', 123, 207, 'zasada', 'Łokcie przy ciele, nie odwracaj się, nie wypychaj', [], [0, 1]),
    F('CA1uP2THJdY', 207, 307, 'krok', 'Rama przedramieniem na biodrze', [1], [4]),
    F('CA1uP2THJdY', 307, 395, 'krok', 'Ucieczka biodrem, kolano w lukę, garda', [2, 3, 4]),
    F('CA1uP2THJdY', 395, 489, 'blad', 'Typowe błędy', [], [2, 3, 5]),
    F('CA1uP2THJdY', 489, 530, 'podsum', 'Podsumowanie'),
    F('8hi3cpzU3KQ', 13, 110, 'cwicz', 'Ćwiczenie solo: krewetka'),
    PLAN(2)
  ]
},
{
  id: 'dzwignia-garda', lesson: 2, cat: 'Poddanie', name: 'Dźwignia na łokieć z gardy zamkniętej', en: 'Armbar from closed guard',
  sum: 'Z gardy zamkniętej też atakujesz. Łamiesz postawę partnera, a gdy prostuje ręce, łapiesz jedną, obracasz się o 90° i zakładasz dźwignię jak z dosiadu.',
  when: 'Z gardy zamkniętej, gdy partner wstaje, pochyla się i opiera dłonie o Twoją klatkę lub szyję.',
  cues: [
    'Złam postawę: najpierw zdejmij jego ręce ze swojego ciała, potem przyciągnij kolana do klatki. Głowę przytrzymaj rękami dopiero, gdy jest już nisko.',
    'Gdy wyprostuje ręce (błąd), złap jedną nad łokciem i za nadgarstek, żeby nie mógł jej cofnąć.',
    'Zaczep stopę na jego plecach, drugą stopą stań na jego biodrze i podnieś biodra wysoko, za jego bark.',
    'Obróć się o 90° (biodra w bok, głowa do środka). Nogą na plecach tnij wysoko, żeby nie wrócił do postawy.',
    'Przełóż drugą nogę nad jego głową, kciuk od siebie, stopy podciągnięte, kolana ściśnięte; unieś biodra.'
  ],
  errs: [
    'Łamanie postawy, gdy jego ręce wciąż na Tobie: najpierw je zdejmij.',
    'Ciągnięcie głowy samymi rękami: postawę łamią nogi, ręce ją tylko utrzymują.',
    'Puszczenie ręki partnera podczas pracy nóg: po prostu ją cofnie.',
    'Biodra opadają przy otwieraniu nóg: stój na jego biodrze i podciągaj pośladki do pięt.',
    'Brak kąta albo noga przy jego biodrze: dużo miejsca na wyciągnięcie ręki.',
    'Skrzyżowane stopy na wykończeniu: kolana się rozchodzą i łokieć się wysuwa.'
  ],
  drills: [
    'Drilling: 5 minut każdy; partner pochyla się i opiera dłonie o Twoją szyję.',
    'Sekwencja z lekcji: ucieczka spod kontroli bocznej i od razu dźwignia z gardy, 5 minut każdy.',
    'Sparing ukierunkowany (z lekcji 3): dół szuka dźwigni, góra otwiera gardę; 3 minuty, zamiana.'
  ],
  next: 'Kiedy łamiesz postawę nogami i łapiesz kąt 90°, zanim partner zdąży cofnąć rękę.',
  frags: [
    F('br5hOKiIGsM', 7, 110, 'zasada', 'Dlaczego warto umieć walczyć z pleców'),
    F('GCN0zvbMuqU', 20, 58, 'podsum', 'Garda zamknięta: kto ma przewagę'),
    F('GCN0zvbMuqU', 58, 112, 'krok', 'Złam postawę: zdejmij ręce, kolana do klatki', [0]),
    F('GCN0zvbMuqU', 112, 172, 'krok', 'Kąt, jak w dosiadzie', [3]),
    F('GCN0zvbMuqU', 172, 226, 'krok', 'Partner prostuje ręce: łap łokieć i nadgarstek', [1]),
    F('GCN0zvbMuqU', 226, 291, 'krok', 'Stopa na biodrze, obrót o 90°, dźwignia', [2, 3, 4]),
    F('GCN0zvbMuqU', 291, 376, 'blad', 'Błędy: postawa, puszczona ręka, biodra nisko', [], [0, 1, 2, 3]),
    F('GCN0zvbMuqU', 376, 445, 'blad', 'Błędy: kąt, noga przy biodrze, skrzyżowane stopy', [], [4, 5]),
    F('GCN0zvbMuqU', 445, 475, 'podsum', 'Podsumowanie'),
    PLAN(2)
  ]
},
/* ---------------- Lekcja 3 ---------------- */
{
  id: 'ucieczka-mostek', lesson: 3, cat: 'Ucieczka', name: 'Ucieczka z dosiadu: mostek i przetoczenie', en: 'Escaping the mount (bridge and roll)',
  sum: 'Najprostsze wyjście spod dosiadu. Mostkiem zrzucasz ręce partnera na matę, blokujesz jego rękę i nogę po jednej stronie i przetaczasz go przez bark.',
  when: 'Gdy partner siedzi w dosiadzie, zwłaszcza nisko na biodrach, a jego ręce lądują na macie przy Twojej głowie.',
  cues: [
    'Łokcie przy ciele, nie wypychaj, nie odwracaj się plecami. Blokuj jego nogi, żeby nie wspinał się wyżej.',
    'Krótki mostek biodrami w górę przenosi jego ciężar do przodu: ręce lądują na macie.',
    'Złam postawę i ją utrzymaj: przytrzymaj jego głowę i łokieć (nie bark, nie nadgarstek) po stronie przetoczenia.',
    'Postaw stopę tuż za jego stopą po tej samej stronie, żeby nie podparł się nogą.',
    'Mostek w górę i do tyłu przez bark, z głową odwróconą w bok, w jednym ciągłym ruchu. Lądujesz na górze, w jego gardzie.'
  ],
  errs: [
    'Blokowanie ręki bez wcześniejszego złamania postawy: nie przetoczysz go.',
    'Wypychanie z otwartymi łokciami: oddajesz rękę albo pozwalasz mu wejść wyżej.',
    'Odwrócenie się plecami: od razu groźba duszenia.',
    'Chwyt za bark lub nadgarstek zamiast przy łokciu: partner nadal się podpiera.',
    'Mostek w dwóch osobnych ruchach (najpierw w górę, potem w bok) albo tylko w bok: brakuje siły.'
  ],
  drills: [
    'Solo: łokcie przy ciele, pięty blisko pośladków, mostek w górę i na bark, potem stopa przechodzi i lądujesz na kolanach. Obie strony.',
    'Drilling: 5 minut każdy, potem 5 minut sekwencja: przetoczenie i od razu otwarcie gardy.'
  ],
  next: 'Kiedy mostek i przetoczenie to jeden ruch, a w drillu nigdy nie zapominasz zablokować stopy.',
  frags: [
    F('45kbVdNfIbI', 27, 94, 'zasada', 'Pod dosiadem: czego nie robić', [0], [1, 2]),
    F('45kbVdNfIbI', 94, 134, 'krok', 'Mostek: ręce partnera lądują na macie', [1]),
    F('45kbVdNfIbI', 134, 198, 'krok', 'Zablokuj rękę i nogę po stronie przetoczenia', [2, 3]),
    F('45kbVdNfIbI', 198, 262, 'krok', 'Łokieć i głowa, stopa za jego stopą', [2, 3], [3]),
    F('45kbVdNfIbI', 262, 302, 'krok', 'Mostek w górę i przez bark', [4]),
    F('45kbVdNfIbI', 302, 426, 'blad', 'Typowe błędy', [], [0, 1, 2, 3, 4]),
    F('45kbVdNfIbI', 426, 460, 'podsum', 'Podsumowanie'),
    F('4O6-xLJNYQo', 7, 122, 'cwicz', 'Ćwiczenie solo: mostek'),
    F('4O6-xLJNYQo', 122, 200, 'blad', 'Błędy w ćwiczeniu mostka', [], [4]),
    PLAN(3)
  ]
},
{
  id: 'otwarcie-gardy', lesson: 3, cat: 'Garda z góry', name: 'Otwarcie gardy zamkniętej', en: 'Opening the closed guard',
  sum: 'W gardzie partnera jesteś na górze, ale to on może Cię poddać. Twoje jedyne zadanie: odzyskać postawę, wstać i otworzyć jego skrzyżowane nogi naciskiem na goleń.',
  when: 'Zawsze, gdy lądujesz w gardzie zamkniętej, na przykład po przetoczeniu z dosiadu.',
  cues: [
    'Nie próbuj poddań. Trzymaj postawę, ustaw się na wprost i miej obie ręce w środku.',
    'Wsuń obie dłonie na jego barki, pod pachy, i wyprostuj ręce, łokcie lekko na boki: siła idzie przez kości.',
    'Przesuń biodra do przodu i połóż jedną prostą rękę na jego biodrze; druga zostaje wysoko na barku.',
    'Wstań: najpierw jedna noga, potem druga trochę dalej; odchyl się, żeby ręce zostały proste.',
    'Przenieś dłoń z biodra na jego goleń tuż pod kolanem i zsuwaj ją wzdłuż swojego uda. Nogi się otwierają; wstaw kolano nad jego nogę.'
  ],
  errs: [
    'Obie ręce wysoko przez cały czas albo obie na biodrach bez kontroli postawy.',
    'Otwieranie gardy na kolanach łokciami w uda: to ból, nie dźwignia.',
    'Ręka zostawiona wysoko bez kontroli bioder (dźwignia) albo jedna ręka pod nogą (trójkąt).',
    'Zginanie łokci przy wstawaniu: partner łamie Ci postawę.',
    'Pchanie kolana zamiast goleni: stopy zostają spięte.',
    'Odzyskiwanie postawy przez odpychanie się od maty zamiast od jego ciała.'
  ],
  drills: [
    'Drilling: 5 minut każdy, potem 5 minut sekwencja z przetoczeniem z dosiadu.',
    'Sparing ukierunkowany: góra otwiera gardę, dół szuka dźwigni; start z rękami górnego na barkach dolnego; 3 minuty, reset po otwarciu gardy lub poddaniu.'
  ],
  next: 'Kiedy otwierasz gardę bez zginania łokci, a partner w sparingu ukierunkowanym rzadko łapie Ci rękę.',
  frags: [
    F('kFsvvK-Uvek', 21, 69, 'zasada', 'W gardzie nie poddajesz, tylko ją otwierasz', [0]),
    F('kFsvvK-Uvek', 69, 173, 'krok', 'Postawa, na wprost, obie ręce w środku', [0], [2]),
    F('kFsvvK-Uvek', 173, 222, 'krok', 'Dłonie na barkach, proste ręce', [1]),
    F('kFsvvK-Uvek', 222, 271, 'krok', 'Jedna ręka wysoko, druga prosto na biodro', [2]),
    F('kFsvvK-Uvek', 271, 305, 'krok', 'Wstań i otwórz nogi naciskiem na goleń', [3, 4]),
    F('kFsvvK-Uvek', 305, 405, 'zasada', 'Dlaczego to działa'),
    F('kFsvvK-Uvek', 405, 554, 'blad', 'Typowe błędy', [], [0, 1, 2, 3, 4, 5]),
    F('kFsvvK-Uvek', 554, 590, 'podsum', 'Podsumowanie'),
    PLAN(3)
  ]
},
/* ---------------- Lekcja 4 ---------------- */
{
  id: 'przejscie-gardy', lesson: 4, cat: 'Przejście gardy', name: 'Przejście gardy: kolano po bliższej stronie', en: 'Basic guard pass (near-side knee through)',
  sum: 'Otwarta garda to dopiero połowa drogi. Przechodzisz ją etapami: najpierw przyciskasz bliższą nogę partnera, potem przejmujesz górę ciała cross-face\'em i podchwytem, na końcu wchodzisz do dosiadu.',
  when: 'Zaraz po otwarciu gardy zamkniętej, gdy klęczysz między nogami partnera.',
  cues: [
    'Combat base: na jednej stopie, łokieć przy kolanie, żeby partner nie wrócił do gardy ani nie zaczepił ręki.',
    'Obie ręce w środku (albo obie na zewnątrz), nigdy jedna w środku i jedna na zewnątrz.',
    'Przyciśnij jego bliższe udo do maty i połóż na nim goleń: noga unieruchomiona, przestrzeń między jego kolanem a barkiem otwarta.',
    'Cross-face: ręka pod jego głową, dłoń pod dalszym barkiem, Twój bark nisko pod jego brodą; odwraca jego twarz od Ciebie.',
    'Podchwyt pod jego ręką, poniżej łokcia; złącz dłonie i leż nisko, w poprzek jego ciała.',
    'Zsuń kolana razem, piszczele na jego udach, wysuń stopy: dosiad.'
  ],
  errs: [
    'Jedna ręka w środku, druga na zewnątrz: zaproszenie do trójkąta.',
    'Łokieć odsunięty od kolana przy przyciskaniu nogi.',
    'Cross-face wysoko na twarzy zamiast barkiem pod brodą.',
    'Podchwyt nad łokciem: partner odzyskuje swój podchwyt.',
    'Za wysoko i za bardzo do przodu zamiast nisko i w poprzek: łatwo Cię zrzucić.'
  ],
  drills: [
    'Drilling: 5 minut każdy.',
    'Sparing ukierunkowany: start z goleniem na udzie partnera; góra wygrywa po minięciu nóg (dosiad albo kontrola boczna), dół po powrocie do gardy lub zamianie; 3 minuty.'
  ],
  next: 'Kiedy w sparingu ukierunkowanym zdobywasz górę ciała, zanim partner wyciągnie nogę spod goleni.',
  frags: [
    F('kPwQ1hSqwWU', 22, 71, 'zasada', 'Cel: przestrzeń między kolanami a barkami'),
    F('kPwQ1hSqwWU', 71, 136, 'krok', 'Combat base: łokieć przy kolanie', [0]),
    F('kPwQ1hSqwWU', 136, 174, 'zasada', 'Obie ręce w środku albo obie na zewnątrz', [1], [0]),
    F('kPwQ1hSqwWU', 174, 237, 'krok', 'Etapami: najpierw przyciśnij bliższą nogę', [2], [1]),
    F('kPwQ1hSqwWU', 237, 326, 'krok', 'Cross-face pod dalszy bark', [3], [2]),
    F('kPwQ1hSqwWU', 326, 421, 'krok', 'Podchwyt i złączone dłonie', [4], [3]),
    F('kPwQ1hSqwWU', 421, 449, 'krok', 'Kolana razem, piszczele na udach: dosiad', [5]),
    F('kPwQ1hSqwWU', 449, 552, 'blad', 'Typowe błędy', [], [0, 1, 2, 3, 4]),
    F('kPwQ1hSqwWU', 552, 590, 'podsum', 'Podsumowanie'),
    F('i8q07WIOMRA', 8, 150, 'zasada', 'Dlaczego drilling'),
    PLAN(4)
  ]
},
{
  id: 'americana', lesson: 4, cat: 'Poddanie', name: 'Americana z dosiadu', en: 'Americana from mount',
  sum: 'Dźwignia na bark z dosiadu na partnera, który robi to, co trzeba: trzyma łokcie przy sobie. Przyciskasz jego nadgarstek do maty, zakładasz chwyt figure four i obracasz bark.',
  when: 'Z dosiadu, gdy partner nie wyprostuje rąk, więc dźwignia na łokieć nie wchodzi.',
  cues: [
    'Oddziel rękę: obie dłonie za jego przedramieniem, siedź wysoko z prostymi rękami i dociśnij ciężarem ciała.',
    'Jedna dłoń przy jego łokciu, druga przy nadgarstku; od razu połóż swój łokieć tuż przy jego głowie, żeby nie odwrócił się do środka.',
    'Wsuń drugą rękę pod jego ramię i złap własny nadgarstek: chwyt figure four, kciuk po tej samej stronie co palce.',
    'Przesuwaj jego nadgarstek po macie w stronę bioder, aż poczujesz opór; dopiero wtedy delikatnie unieś łokieć.'
  ],
  errs: [
    'Chwyt z łokciem partnera poniżej Twojego przedramienia: wysunie łokieć.',
    'Najpierw unoszenie łokcia, potem przesuwanie nadgarstka: łokieć wypada przez lukę.',
    'Nadgarstek odrywa się od maty.',
    'Luka między Twoim łokciem a jego głową: odwraca się i ucieka.',
    'Szybkie wykończenie: americana wchodzi nagle, więc zakładaj ją powoli.'
  ],
  drills: [
    'Drilling: 5 minut każdy. Do końca dokręć tylko 1–2 pierwsze powtórzenia, potem zatrzymuj się tuż przed wykończeniem.'
  ],
  next: 'Kiedy zakładasz chwyt bez szarpania, a partner nie wysuwa łokcia.',
  frags: [
    F('GSO8-YYOm18', 19, 74, 'zasada', 'Na partnera, który trzyma łokcie przy sobie'),
    F('GSO8-YYOm18', 74, 115, 'krok', 'Dłonie za przedramieniem, proste ręce', [0]),
    F('GSO8-YYOm18', 115, 139, 'krok', 'Twój łokieć przy jego głowie', [1]),
    F('GSO8-YYOm18', 139, 234, 'krok', 'Chwyt figure four: kciuk po stronie palców', [2]),
    F('GSO8-YYOm18', 234, 257, 'krok', 'Nadgarstek po macie, potem łokieć w górę', [3]),
    F('GSO8-YYOm18', 257, 343, 'blad', 'Typowe błędy', [], [0, 1, 2, 3]),
    F('GSO8-YYOm18', 343, 366, 'zasada', 'Zakładaj powoli', [], [4]),
    F('GSO8-YYOm18', 366, 400, 'podsum', 'Podsumowanie'),
    PLAN(4)
  ]
},
/* ---------------- Lekcja 5 ---------------- */
{
  id: 'dosiad-plecy', lesson: 5, cat: 'Poprawa pozycji', name: 'Z dosiadu na plecy', en: 'Mount to back control',
  sum: 'Atakujesz americanę, partner broni się, odwracając na bok, i odsłania plecy. Wchodzisz do S-mountu, łapiesz pas bezpieczeństwa i przesiadką z biodra na biodro zakładasz haki.',
  when: 'Z dosiadu, gdy partner odwraca się na bok, sam z siebie albo broniąc ręki.',
  cues: [
    'Atak na jedną technikę wymusza obronę, która odsłania kolejną: americana, obrót partnera, plecy.',
    'Gdy się odwróci: dłonie na matę, kolano wysoko za jego głowę, druga stopa pod jego pachą (S-mount).',
    'Pas bezpieczeństwa (jedna ręka pod pachą, druga wokół szyi) albo mocniejszy gift wrap: jego ręka owinięta wokół szyi, chwyt figure four. Klatka przyklejona do jego pleców.',
    'Goleń za jego plecami blokuje powrót na plecy; ciężar trzymasz na rękach, nie na nogach.',
    'Chair sit: usiądź na jedno biodro, potem przewróć się na drugie, ciągnąc go za sobą; wstaw oba haki.'
  ],
  errs: [
    'S-mount, gdy partner leży płasko: tylko robisz miejsce.',
    'Kolano za nisko: nie masz od czego się odepchnąć, żeby go przechylić.',
    'Luźny pas bezpieczeństwa: klatka odkleja się od pleców i partner się kładzie.',
    'Upadek prosto do tyłu zamiast na bok: partner wysuwa biodra.'
  ],
  drills: [
    'Drilling: 5 minut każdy, z dosiadu na plecy.'
  ],
  next: 'Kiedy na każdy obrót partnera reagujesz S-mountem i przesiadką, bez utraty kontaktu klatki z jego plecami.',
  frags: [
    F('0xsus1ksJSc', 19, 70, 'zasada', 'Atak wymusza obronę, obrona odsłania plecy', [0]),
    F('0xsus1ksJSc', 70, 107, 'krok', 'S-mount', [1], [0]),
    F('0xsus1ksJSc', 107, 170, 'krok', 'Pas bezpieczeństwa i gift wrap', [2]),
    F('0xsus1ksJSc', 170, 251, 'krok', 'Kolano wysoko, ciężar na rękach', [3]),
    F('0xsus1ksJSc', 251, 305, 'krok', 'Chair sit i haki', [4]),
    F('0xsus1ksJSc', 305, 426, 'blad', 'Typowe błędy', [], [0, 1, 2, 3]),
    F('0xsus1ksJSc', 426, 465, 'podsum', 'Podsumowanie'),
    PLAN(5)
  ]
},
{
  id: 'kontrola-plecow', lesson: 5, cat: 'Kontrola', name: 'Kontrola pleców', en: 'Back control',
  sum: 'Plecy to najmocniejsza pozycja w grapplingu. Zanim zaczniesz dusić, naucz się ją utrzymać: haki blokują obrót bioder, pas bezpieczeństwa górę ciała, a Twoja głowa przylega do jego głowy.',
  when: 'Zawsze po wejściu na plecy, zanim zaczniesz szukać duszenia.',
  cues: [
    'Haki: stopy przed jego udami; piętą blokujesz obrót w każdą stronę.',
    'Nie krzyżuj stóp przed nim: może je przycisnąć i założyć dźwignię.',
    'Leżąc na boku, dolną stopę połóż w poprzek jego biodra, żeby nie wysunął bioder. Unikaj siedzenia prosto („bobsleigh”).',
    'Pas bezpieczeństwa: ręka pod pachą i ręka nad barkiem złączone; dłoń ręki duszącej (tej nad barkiem) przykryta drugą dłonią.',
    'Ręka pod pachą blokuje zsuwanie się w dół i obrót; ręka nad barkiem blokuje ruch w górę i obrót w drugą stronę.',
    'Głowa po stronie ręki pod pachą, ucho przy uchu, żeby jego głowa nie uciekła na bok.'
  ],
  errs: [
    'Skrzyżowane stopy: zaproszenie do dźwigni na kostkę.',
    'Siedzenie prosto zamiast leżenia na boku: łatwiej uciec.',
    'Dłoń ręki duszącej na wierzchu chwytu: partner ją oderwie i stracisz atak.',
    'Głowa odsunięta: jego głowa ucieka na bok i duszenie przepada.'
  ],
  drills: [
    'Sparing ukierunkowany (z lekcji 5): start z dwoma hakami i pasem bezpieczeństwa; 3 minuty, reset po duszeniu albo gdy jesteście klatka w klatkę.'
  ],
  next: 'Kiedy w sparingu ukierunkowanym utrzymujesz plecy całą rundę, nawet gdy partner wie, jak uciekać.',
  frags: [
    F('YNhX_TOZUT8', 24, 77, 'krok', 'Haki: pięty blokują obrót', [0]),
    F('YNhX_TOZUT8', 77, 118, 'blad', 'Nie krzyżuj stóp', [1], [0]),
    F('YNhX_TOZUT8', 118, 183, 'krok', 'Na boku: stopa w poprzek biodra', [2], [1]),
    F('YNhX_TOZUT8', 183, 238, 'krok', 'Pas bezpieczeństwa: która dłoń na wierzchu', [3], [2]),
    F('YNhX_TOZUT8', 238, 295, 'krok', 'Co blokuje każda ręka', [4]),
    F('YNhX_TOZUT8', 295, 335, 'krok', 'Głowa: ucho przy uchu', [5], [3]),
    PLAN(5)
  ]
},
{
  id: 'duszenie-rnc', lesson: 5, cat: 'Poddanie', name: 'Duszenie zza pleców (RNC)', en: 'Rear naked choke',
  sum: 'Najczęstsze poddanie w grapplingu. Ręka głęboko wokół szyi, aż za bark, druga dłoń za karkiem i wykończenie wiosłowaniem łokciami, a nie pchaniem głowy.',
  when: 'Z kontroli pleców, z pasem bezpieczeństwa i głową przy jego głowie.',
  cues: [
    'Wsuń rękę pod brodę kciukiem od zewnątrz; gdy chowa brodę, przesuwaj kciukiem wzdłuż szczęki.',
    'Wsuń rękę głęboko, aż dłoń sięgnie za jego bark (łopatkę); Twoja głowa dociska od drugiej strony.',
    'Grzbiet drugiej dłoni połóż za jego karkiem, wysuń łokieć do przodu i złap biceps (im wyżej, tym ciaśniej).',
    'Wsuń dłoń głębiej za kark. Wykończenie: klatka do przodu, łokcie wiosłują do tyłu, w stronę żeber.'
  ],
  errs: [
    'Głowa nie przy jego głowie: przesuwa głowę na bok.',
    'Za płytko: oderwie Ci rękę od szyi.',
    'Najpierw łapiesz biceps, potem szukasz miejsca na drugą dłoń: łatwo to przechwycić.',
    'Pchanie głowy dłonią: słabe (pracuje triceps) i łatwe do zerwania.',
    'Płytki chwyt na bicepsie: dłoń się zsuwa; złap głębiej, aż za róg, przy tricepsie.'
  ],
  drills: [
    'Najpierw poznaj ruch i zapytaj partnera, czy czuje ucisk.',
    'Potem 5 minut na zmianę po 2 powtórzenia, bez dokręcania przy każdym: dojdź do pozycji tuż przed ściśnięciem.',
    'Klepiesz, gdy tylko poczujesz duszenie, a nie gdy świat zaczyna ciemnieć.'
  ],
  next: 'Kiedy dochodzisz do pełnego chwytu bez pchania głowy, a partner klepie od samego wiosłowania łokciami.',
  frags: [
    F('0Q4pp5eF9D0', 19, 68, 'krok', 'Ręka pod brodą, kciukiem od zewnątrz', [0]),
    F('0Q4pp5eF9D0', 68, 108, 'krok', 'Zakotwicz dłoń za jego barkiem', [1]),
    F('0Q4pp5eF9D0', 108, 148, 'krok', 'Druga dłoń za karkiem, łokieć do przodu', [2]),
    F('0Q4pp5eF9D0', 148, 246, 'krok', 'Wykończenie: wiosłuj łokciami', [3], [3]),
    F('0Q4pp5eF9D0', 246, 365, 'blad', 'Typowe błędy', [], [0, 1, 2, 3, 4]),
    F('0Q4pp5eF9D0', 365, 400, 'podsum', 'Podsumowanie'),
    F('e8cmYg3fcb0', 15, 210, 'zasada', 'Czy duszenia są niebezpieczne'),
    PLAN(5)
  ]
},
/* ---------------- Lekcja 6 ---------------- */
{
  id: 'sprawl', lesson: 6, cat: 'Obrona obalenia', name: 'Sprawl: obrona przed obaleniem', en: 'Basic takedown defence',
  sum: 'Obrona przed obaleniem, takim jak to z lekcji 1. Ręce blokują dostęp do nóg, a gdy partner przejdzie pod nimi, wyrzucasz nogi do tyłu i kładziesz na nim biodra.',
  when: 'Na stojąco, gdy partner schodzi do Twoich nóg.',
  cues: [
    'Postawa: lekko pochylony, dłonie przed nogami, głowa na wysokości jego głowy. Gdy on schodzi niżej, Ty też.',
    'Nawet gdy przejdzie pod Twoimi rękami, ręce dalej blokują jego barki.',
    'Biodra prowadzą: najpierw biodra do przodu i w dół, nogi uciekają do tyłu.',
    'Biodra i kolana na macie, palce nie zaczepione o matę: ślizgasz się do tyłu, zamiast dać się wypchnąć. Potem wracasz na nogi albo obchodzisz go na plecy.'
  ],
  errs: [
    'Ruch jak w burpee: najpierw ręce na matę, potem nogi do tyłu.',
    'Palce zaczepione o matę: partner wypycha Cię do góry i przewraca.',
    'Skok zamiast opuszczenia bioder prosto w dół.'
  ],
  drills: [
    'Solo, w swoim czasie: z postawy dłonie na matę, biodra prowadzą w dół, nogi do tyłu. Z partnerem to bolesne dla atakującego, więc kurs zaleca ćwiczenie samemu.'
  ],
  next: 'Kiedy w ćwiczeniu solo biodra uderzają w matę pierwsze, a stopy nie zostają wbite w podłoże.',
  frags: [
    F('6lXwED3LW-w', 17, 67, 'krok', 'Postawa: głowa na wysokości głowy partnera', [0]),
    F('6lXwED3LW-w', 67, 106, 'krok', 'Sprawl: ręce wciąż blokują', [1]),
    F('6lXwED3LW-w', 106, 177, 'krok', 'Biodra prowadzą, stopy się ślizgają', [2, 3]),
    F('6lXwED3LW-w', 177, 209, 'podsum', 'Podsumowanie'),
    F('6lXwED3LW-w', 209, 233, 'cwicz', 'Ćwiczenie solo'),
    F('6lXwED3LW-w', 233, 300, 'blad', 'Błędy: burpee, palce na macie, skok', [], [0, 1, 2]),
    PLAN(6)
  ]
},
{
  id: 'wstawanie', lesson: 6, cat: 'Samoobrona', name: 'Techniczne wstawanie', en: 'Technical stand up',
  sum: 'Bezpieczne wstawanie z ziemi: utrzymujesz dystans, cały czas masz nogę albo rękę między sobą a partnerem i kończysz w stabilnej postawie.',
  when: 'Gdy leżysz, a partner stoi (samoobrona, MMA), albo gdy chcesz wstać, zamiast walczyć z dołu.',
  cues: [
    'Stopami trzymaj dystans: odpychaj, a w samoobronie kopnij, gdy się zbliża.',
    'Obróć się na bok, cały czas z nogą albo ręką między Wami, i wstań na łokieć.',
    'Z łokcia podnieś się na wyprostowaną dłoń; przednia noga dalej pilnuje dystansu.',
    'Stań na dłoni i stopie, unieś biodra i przeprowadź drugą nogę daleko do tyłu. Wstajesz w postawie, gotowy do odejścia.'
  ],
  errs: [
    'Siadanie do przodu: głowa na wprost jego uderzeń i kolan.',
    'Obrót plecami, żeby wstać na czworaka: nie widzisz go i oddajesz plecy.',
    'Nic między Tobą a partnerem: skracasz kroki.',
    'Wstawanie z łokcia zamiast z dłoni: brakuje miejsca na nogę.',
    'Na końcu wstawanie „normalnie”: tracisz postawę.'
  ],
  drills: [
    'Solo, w swoim czasie: z gardy otwartej na bok, łokieć, dłoń, unieś biodra, noga do tyłu, wstań. Obie strony.'
  ],
  next: 'Kiedy wstajesz płynnie, a na każdym etapie potrafisz odepchnąć partnera ręką albo nogą.',
  frags: [
    F('-8aPDHQjhEc', 18, 74, 'blad', 'Jak nie wstawać', [], [0, 1]),
    F('-8aPDHQjhEc', 74, 167, 'krok', 'Dystans i zawsze coś między Wami', [0, 1, 2, 3]),
    F('-8aPDHQjhEc', 167, 198, 'cwicz', 'Ćwiczenie solo'),
    F('-8aPDHQjhEc', 198, 299, 'blad', 'Typowe błędy', [], [2, 3, 4]),
    PLAN(6)
  ]
},
{
  id: 'headlock', lesson: 6, cat: 'Samoobrona', name: 'Ucieczka z chwytu za głowę', en: 'Headlock escape',
  sum: 'Chwyt za głowę z boku („jak szkolny łobuz”) to słaba technika, ale trzeba umieć się z niego wydostać. Zabezpieczasz szyję, robisz krok przed partnerem i ściągasz go na ziemię, lądując na górze.',
  when: 'Gdy na stojąco partner obejmie Twoją głowę ramieniem z boku.',
  cues: [
    'Najpierw szyja: spójrz na chwilę w górę, złap jego nadgarstek po tej samej stronie i przyciśnij łokieć do boku.',
    'Drugą ręką obejmij jego biodro albo, jeśli sięgasz, jego rękę.',
    'Zrób krok przed jego bliższą nogą, wyprostuj nogę i postaw ją za jego piętą. Padnij na biodro z prostą nogą, ciągnąc go w dół.',
    'Na ziemi: przedramię na jego szyi, druga ręka pod spodem, złącz dłonie i wyprostuj się. Ucisk na szyję zmusza go do puszczenia.'
  ],
  errs: [
    'Zostajesz za nim: przy upadku ląduje na Tobie.',
    'Ugięta noga przy upadku: jego ciężar może spaść na Twoje kolano.'
  ],
  drills: [
    'Drilling: 5 minut, na zmianę po 2 powtórzenia (technika w stójce jest męcząca).',
    'Na razie bez oporu na stojąco (ryzyko dla kolan); sparing ukierunkowany zaczyna się w parterze.'
  ],
  next: 'Kiedy w drillu za każdym razem lądujesz na górze, z prostą nogą przy upadku.',
  frags: [
    F('laGWr_-tOh0', 19, 63, 'zasada', 'Dlaczego chwyt za głowę to zły pomysł'),
    F('laGWr_-tOh0', 63, 119, 'krok', 'Szyja: nadgarstek i łokieć przy boku', [0, 1]),
    F('laGWr_-tOh0', 119, 201, 'krok', 'Krok przed nim, upadek na biodro, ucisk na szyję', [2, 3]),
    F('laGWr_-tOh0', 201, 278, 'blad', 'Błędy: za nim, ugięta noga', [], [0, 1]),
    F('laGWr_-tOh0', 278, 320, 'podsum', 'Podsumowanie'),
    PLAN(6)
  ]
},
{
  id: 'kimura', lesson: 6, cat: 'Poddanie', name: 'Kimura', en: 'The Kimura',
  sum: 'Dźwignia na bark z tym samym chwytem figure four co americana, ale w przeciwnym kierunku. W kursie robisz ją po zerwaniu chwytu za głowę, z pozycji północ-południe.',
  when: 'Gdy masz rękę partnera odsuniętą od ciała, na przykład po zerwaniu jego chwytu za głowę.',
  cues: [
    'Wysuń głowę z chwytu, nie puszczając jego ręki. Ręka bliżej jego głowy łapie jego nadgarstek, druga przechodzi pod jego ramieniem i łapie Twój nadgarstek.',
    'Kciuk po tej samej stronie co palce; Twoje przedramię za jego łokciem.',
    'Kolano nad jego głową i ręką, kolana ściśnięte, siedzisz ciężarem na jego głowie (północ-południe).',
    'Wszystko pod kątem 90°: łokieć 90° od ciała i zgięty pod kątem 90°. Triceps przy Twojej klatce, wyprostuj się i obróć tułowiem.'
  ],
  errs: [
    'Odwrotny chwyt: nadgarstek łapie ręka bliżej nóg i nie masz dźwigni.',
    'Chwyt poniżej linii łokcia: wysunie łokieć.',
    'Kręcenie samymi rękami: przegrywasz siłowo; rękę obraca tułów.',
    'Bez kąta 90°: ręki nie da się przenieść.'
  ],
  drills: [
    'Drilling: 5 minut każdy.',
    'Sparing ukierunkowany: kontrola boczna na górze, partner trzyma Cię za głowę. Zrywasz chwyt i szukasz kimury, on próbuje Cię przetoczyć albo wrócić do gardy; 5 minut każdy.'
  ],
  next: 'Kiedy po zerwaniu chwytu od razu łapiesz kimurę i kończysz ją tułowiem, nie siłą rąk.',
  frags: [
    F('t3893lJjX5o', 21, 61, 'krok', 'Wyciągnij głowę i złap chwyt kimury', [0, 1]),
    F('t3893lJjX5o', 61, 106, 'zasada', 'Kimura a americana'),
    F('t3893lJjX5o', 106, 148, 'krok', 'Kolano nad głową: północ-południe', [2]),
    F('t3893lJjX5o', 148, 204, 'krok', '90° i obrót tułowiem', [3]),
    F('t3893lJjX5o', 204, 331, 'blad', 'Typowe błędy', [], [0, 1, 2, 3]),
    F('t3893lJjX5o', 331, 380, 'podsum', 'Podsumowanie'),
    PLAN(6)
  ]
},
/* ---------------- Lekcja 7 ---------------- */
{
  id: 'plecy-zolw', lesson: 7, cat: 'Poprawa pozycji', name: 'Wejście na plecy z żółwia', en: 'Taking the back',
  sum: 'Partner spod kontroli bocznej odwraca się na kolana, żeby wstać. Spowalniasz obrót, wbijasz kolano w lukę, łapiesz nisko pas bezpieczeństwa i zakładasz haki.',
  when: 'Z kontroli bocznej, gdy partner odwraca się od Ciebie na ręce i kolana („żółw”).',
  cues: [
    'Spowolnij obrót: łokieć z dalszego biodra przesuń na bliższe i ciągnij do siebie.',
    'Szukasz luk między jego łokciem a kolanem po obu stronach: tam wejdą haki.',
    'Gdy tylko otworzy się luka, wbij w nią kolano, żeby się nie zamknęła.',
    'Pas bezpieczeństwa nisko, na środku pleców: bliższa ręka wokół szyi, dalsza pod pachą; klatka przyklejona.',
    'Przełóż nogę przez dalszą lukę, przenieś biodra i wsuń hak głęboko; wyjmij kolano i wstaw drugi hak.'
  ],
  errs: [
    'Pas bezpieczeństwa z niewłaściwej strony: dalsza ręka ma być pod pachą, bliższa wokół szyi.',
    'Za wysoko na plecach: partner staje na trzech punktach i spadasz.',
    'Hak od razu, bez kroku: stawiasz nogę za wysoko i spadasz do przodu.'
  ],
  drills: [
    'Drilling: 5 minut każdy; start w kontroli bocznej, partner odwraca się na kolana.'
  ],
  next: 'Kiedy na każde odwrócenie partnera odpowiadasz kolanem w lukę, zanim zdąży wstać.',
  frags: [
    F('7LHuOA010AM', 19, 84, 'krok', 'Spowolnij obrót: łokieć na bliższe biodro', [0]),
    F('7LHuOA010AM', 84, 110, 'zasada', 'Luki między łokciem a kolanem', [1]),
    F('7LHuOA010AM', 110, 165, 'krok', 'Kolano w lukę i niski pas bezpieczeństwa', [2, 3]),
    F('7LHuOA010AM', 165, 212, 'krok', 'Krok przez lukę i dwa haki', [4]),
    F('7LHuOA010AM', 212, 326, 'blad', 'Typowe błędy', [], [0, 1, 2]),
    F('7LHuOA010AM', 326, 357, 'podsum', 'Podsumowanie'),
    PLAN(7)
  ]
},
{
  id: 'ucieczka-plecy', lesson: 7, cat: 'Ucieczka', name: 'Ucieczka spod kontroli pleców', en: 'Escaping back control',
  sum: 'Najgorsza pozycja, z której trzeba umieć wyjść. Najpierw obie ręce na ręce, która dusi; potem kładziesz się płasko, przesuwasz biodra i barki w stronę, w którą wskazuje jego ręka, i kładziesz łokieć na macie.',
  when: 'Gdy partner ma Twoje plecy, z hakami i pasem bezpieczeństwa.',
  cues: [
    'Kontroluj tylko rękę wokół szyi: obiema dłońmi blisko nadgarstka, łokcie przyciśnięte w dół (nie chwyt jak do podciągania).',
    'Przyszpil go do maty: zamiast zostać na kolanach, połóż się płasko na nim.',
    'Uciekaj w stronę, w którą wskazuje jego ręka dusząca; głowa na drugą stronę jego głowy.',
    'Biodra do przodu i na jego łydkę (to zdejmuje hak), przenieś biodra nad jego nogą; potem bark do maty.',
    'Połóż łokieć na macie i trzymaj go tam, przewracając się na górę: łokieć blokuje powrót jego bioder.'
  ],
  errs: [
    'Kontrolujesz drugą rękę albo odpychasz się nogami, zostawiając szyję.',
    'Ucieczka w złą stronę: wpadasz na jego rękę.',
    'Siedzenie zamiast mostkowania w niego: partner zostaje przyklejony.',
    'Odwrócenie się do niego za wcześnie: z powrotem wstawia haki.',
    'Głowa po złej stronie jego głowy: barki nie przejdą, a duszenie jest łatwiejsze.'
  ],
  drills: [
    'Drilling: 5 minut każdy.',
    'Sparing ukierunkowany: start z pasem bezpieczeństwa, dolny trzyma obiema dłońmi rękę duszącą; 3 minuty, reset po duszeniu albo gdy jesteście twarzą w twarz.'
  ],
  next: 'Kiedy w sparingu ukierunkowanym dochodzisz do łokcia na macie częściej, niż dajesz się udusić.',
  frags: [
    F('Nhca-P5Uj20', 21, 90, 'krok', 'Najpierw obie ręce na ręce duszącej', [0]),
    F('Nhca-P5Uj20', 90, 137, 'zasada', 'Przyszpil go do maty', [1]),
    F('Nhca-P5Uj20', 137, 183, 'krok', 'Biodra przez jego nogę, bark do maty', [3, 4]),
    F('Nhca-P5Uj20', 183, 260, 'blad', 'Błędy: zła ręka, zły kierunek', [2], [0, 1]),
    F('Nhca-P5Uj20', 260, 322, 'blad', 'Mostek w niego i bez pośpiechu z obrotem', [], [2, 3]),
    F('Nhca-P5Uj20', 322, 378, 'krok', 'Głowa na drugą stronę jego głowy', [2], [4]),
    F('Nhca-P5Uj20', 378, 420, 'podsum', 'Podsumowanie'),
    PLAN(7)
  ]
},
/* ---------------- Lekcja 8 ---------------- */
{
  id: 'ucieczka-polgarda', lesson: 8, cat: 'Ucieczka', name: 'Ucieczka z dosiadu do półgardy', en: 'Escaping the mount (hip escape to half guard)',
  sum: 'Ucieczka z dosiadu skuteczniejsza od mostka. Ramą i ucieczką biodrem zdobywasz pozycję wewnętrzną ręki i nogi, a potem łapiesz jego nogę w półgardę.',
  when: 'Spod dosiadu, zwłaszcza gdy partner nie podpiera się rękami i przetoczenie nie wchodzi.',
  cues: [
    'Krótki mostek przenosi jego ciężar do przodu i odciąża jego nogi.',
    'Górne przedramię w poprzek jego biodra (triceps nie w jego stronę): blokuje wspinanie się wyżej.',
    'Odsuń barki, opuść łokieć przy boku i wróć: łokieć ląduje wewnątrz jego kolana.',
    'Wyprostuj nogę płasko po stronie ucieczki, drugą stopą zrób ucieczkę biodrem, aż Twoje kolano minie linię jego kostki.',
    'Podbierz jego stopę, zaczep nogę i dopchnij jego kolano łokciem (łokieć przy boku): półgarda.'
  ],
  errs: [
    'Odsłonięty triceps: oddajesz dźwignię albo plecy.',
    'Pchanie dłonią z otwartym łokciem: zabiera Ci rękę podchwytem.',
    'Ucieczka biodrem z obiema stopami na macie: znowu wsuwa stopę pod Twoją nogę.'
  ],
  drills: [
    'Drilling: 5 minut każdy; potem 5 minut sekwencja: ucieczka z dosiadu, ramy, podchwyt i sweep.'
  ],
  next: 'Kiedy w drillu kolano mija jego kostkę już za pierwszą ucieczką biodrem.',
  frags: [
    F('Y3q3CeiPwyU', 22, 75, 'zasada', 'Dwa klucze: ręka i noga w środku'),
    F('Y3q3CeiPwyU', 75, 132, 'krok', 'Rama przedramieniem na biodrze', [0, 1], [0]),
    F('Y3q3CeiPwyU', 132, 201, 'krok', 'Łokieć do środka jego kolana', [2]),
    F('Y3q3CeiPwyU', 201, 274, 'krok', 'Noga płasko i ucieczka biodrem', [3, 4]),
    F('Y3q3CeiPwyU', 274, 377, 'blad', 'Typowe błędy', [], [0, 1, 2]),
    F('Y3q3CeiPwyU', 377, 410, 'podsum', 'Podsumowanie'),
    PLAN(8)
  ]
},
{
  id: 'ramy', lesson: 8, cat: 'Ucieczka', name: 'Budowanie ram w półgardzie', en: 'Frames and building frames',
  sum: 'Rama to konstrukcja z kości ustawiona w linii nacisku partnera; nie odpychasz go mięśniami. Ze spłaszczonej półgardy budujesz ramy jedna po drugiej, aż dochodzisz do tarczy z kolana.',
  when: 'Gdy jesteś pod spodem (półgarda, kontrola boczna, dosiad) i partner napiera ciężarem.',
  cues: [
    'Rama to ułożenie kości w kierunku nacisku: prosta ręka wytrzyma ciężar, zgięta przegra z siłą.',
    'Blisko używasz łokci (np. łokieć przy jego biodrze); im więcej miejsca, tym dłuższe ramy: proste ręce, kolano, stopa.',
    'Rama wzmocniona: kąt 90° w ręce lub nodze dopięty chwytem albo stopą na jego ciele.',
    'Wsuń przedramię pod jego szyję i złap dalszą łopatkę, łokieć lekko w górę: nie położy na Tobie pełnego ciężaru.',
    'Jedna noga trzyma jego nogę w półgardzie, druga robi ucieczkę biodrem; kolana razem, potem kolano pod jego bark (tarcza z kolana).',
    'Odsuń głowę od cross-face\'a, wsuń rękę do środka na wysokości łokcia i zablokuj jego rękę.'
  ],
  errs: [
    'Zamach ręką zamiast wsunięcia pod szyję: wkłada głowę pod Twoją rękę.',
    'Brak zaczepionej nogi przy ucieczce biodrem: wychodzi do kontroli bocznej.',
    'Kolano od razu pod bark, zamiast najpierw złączyć kolana.',
    'Niska tarcza z kolana przy biodrze: zapada się na Ciebie.'
  ],
  drills: [
    'Drilling: 5 minut każdy budowanie ram ze spłaszczonej półgardy.'
  ],
  next: 'Kiedy z płaskiej półgardy dochodzisz do tarczy z kolana i kontroli obu jego rąk.',
  frags: [
    F('57YaKxCRqzk', 8, 101, 'zasada', 'Rama to kości, nie mięśnie', [0]),
    F('57YaKxCRqzk', 101, 190, 'zasada', 'Ramy bliskie i dalekie', [1]),
    F('57YaKxCRqzk', 190, 265, 'zasada', 'Rama wzmocniona', [2]),
    F('lE3UU6Y3Y2A', 18, 115, 'krok', 'Przedramię pod szyją, dłoń na łopatce', [3]),
    F('lE3UU6Y3Y2A', 115, 242, 'krok', 'Ucieczka biodrem i tarcza z kolana', [4]),
    F('lE3UU6Y3Y2A', 242, 273, 'krok', 'Cross-face: odsuń głowę, wsuń rękę', [5]),
    F('lE3UU6Y3Y2A', 273, 393, 'blad', 'Typowe błędy', [], [0, 1, 2, 3]),
    F('lE3UU6Y3Y2A', 393, 425, 'podsum', 'Podsumowanie'),
    PLAN(8)
  ]
},
{
  id: 'sweep-polgarda', lesson: 8, cat: 'Sweep', name: 'Sweep z półgardy z podchwytem', en: 'Basic sweep from half guard',
  sum: 'Sweep to przejście z dołu na górę. Z tarczy z kolana zdobywasz podchwyt, wychodzisz na bok, zmieniasz nogi, wstajesz na kolana i przewracasz partnera, trzymając jego dalszą nogę.',
  when: 'Z półgardy z tarczą z kolana, gdy możesz wsunąć rękę pod jego ramię.',
  cues: [
    'Start: jedna noga trzyma jego nogę, kolano jako tarcza przed jego barkiem, łokieć w środku przy kolanie, dłoń na jego dalszej łopatce.',
    'Zamień tarczę na podchwyt jednocześnie: siadasz i sięgasz pod jego ręką do dalszego biodra.',
    'Zmień nogi: druga noga zaczepia jego nogę, pierwsza się wysuwa.',
    'Pchaj do przodu, wstań na kolana, złap jego dalszą nogę i dalej pchaj: lądujesz na górze.'
  ],
  errs: [
    'Leżenie płasko na plecach: biodra mają być bokiem.',
    'Wyjęcie tarczy z kolana przed podchwytem: partner zapada się na Ciebie.',
    'Brak zmiany nóg: noga zostaje zaczepiona i nie wstaniesz.'
  ],
  drills: [
    'Drilling: 5 minut każdy, potem pełna sekwencja z lekcji.',
    'Sparing ukierunkowany: start z tarczą z kolana i podchwytem; dół idzie na górę, góra próbuje przejść; stop po utracie podchwytu albo w dosiadzie lub kontroli bocznej; 3 minuty.'
  ],
  next: 'Kiedy podchwyt zastępuje tarczę bez chwili przerwy, a w sparingu ukierunkowanym wychodzisz na górę.',
  frags: [
    F('YCFBz879YZA', 19, 68, 'krok', 'Start: tarcza z kolana i ramy', [0]),
    F('YCFBz879YZA', 68, 91, 'krok', 'Podchwyt i dalsze biodro', [1]),
    F('YCFBz879YZA', 91, 121, 'krok', 'Zmiana nóg i na górę', [2, 3]),
    F('YCFBz879YZA', 121, 203, 'blad', 'Typowe błędy', [], [0, 1, 2]),
    F('YCFBz879YZA', 203, 240, 'podsum', 'Podsumowanie'),
    PLAN(8)
  ]
},
/* ---------------- Lekcja 9 ---------------- */
{
  id: 'garda-obejscie', lesson: 9, cat: 'Utrzymanie gardy', name: 'Utrzymanie gardy: obejście nóg', en: 'Guard retention: around the legs',
  sum: 'Utrzymanie gardy to trzymanie partnera przed swoimi nogami. Gdy obchodzi Twoje nogi bokiem, ramą ręki zatrzymujesz go na barku, nie dajesz się obrócić i wracasz stopami na jego bicepsy.',
  when: 'Gdy partner łapie Twoje nogi i obiega je bokiem do kontroli bocznej.',
  cues: [
    'Cztery zasady: kolana blisko klatki, ramy rękami, przodem do partnera i mało ciała na macie, żeby się obracać.',
    'Nie wyciągaj nóg do niego i nie stawiaj stóp na macie, żeby się przesunąć: otwierasz przestrzeń.',
    'Najlepiej stopy na jego bicepsach: biodrami idziesz za nim, gdziekolwiek pójdzie.',
    'Gdy kontroluje nogi i łapie kąt: prosta ręka jako rama na jego barku, łokieć drugiej ręki na macie, żeby Cię nie obrócił.',
    'Przełóż nogę górą na jego biceps przy barku, odepchnij, wstaw drugą stopę na drugi biceps, zwiń biodra i ustaw się na wprost.'
  ],
  errs: [
    'Za późna rama: gdy już jest blisko, nogi nie zdążą wrócić.',
    'Odwrócenie się od partnera: ani nogi, ani ręce nie są przed nim.',
    'Leżenie płasko z głową i biodrami na macie: za dużo tarcia, żeby się obracać.'
  ],
  drills: [
    'Drilling: partner na zmianę: obejście nóg w lewo i w prawo, przez nogi w lewo i w prawo, 2× pod nogami; 5 minut każdy.',
    'Sparing ukierunkowany po kawałku: 2 minuty tylko obejścia nóg, zamiana.'
  ],
  next: 'Kiedy w 2-minutowym ćwiczeniu partner rzadko dochodzi klatką do Twojej klatki.',
  frags: [
    F('rKVh_qtuiQE', 16, 102, 'zasada', 'Cztery zasady utrzymania gardy', [0]),
    F('rKVh_qtuiQE', 102, 213, 'zasada', 'Kolana przy klatce, stopy nie na macie', [1]),
    F('rKVh_qtuiQE', 213, 284, 'zasada', 'Ramy i zwrot przodem do partnera', [], [0, 1]),
    F('rKVh_qtuiQE', 284, 323, 'zasada', 'Mało ciała na macie: obracaj się', [], [2]),
    F('ynoR-AtSYUc', 20, 53, 'krok', 'Stopy na bicepsach', [2]),
    F('ynoR-AtSYUc', 53, 126, 'krok', 'Rama na barku, noga górą na biceps', [3, 4]),
    F('ynoR-AtSYUc', 126, 160, 'krok', 'Lewa i prawa strona', [3, 4]),
    PLAN(9)
  ]
},
{
  id: 'garda-przez', lesson: 9, cat: 'Utrzymanie gardy', name: 'Utrzymanie gardy: przejście przez nogi', en: 'Guard retention: through the legs',
  sum: 'Partner kontroluje Twoje nogi i wbija kolano w poprzek Twojego uda. Ramy na obu barkach, hak pod jego udo, stopa w jego pachę, odepchnięcie i powrót stopą na biceps.',
  when: 'Gdy partner przechodzi kolanem przez Twoje nogi (knee cut).',
  cues: [
    'Gdy nogi są kontrolowane, pracują ręce: dłonie na obu jego barkach, kciuk z jednej strony, palce z drugiej.',
    'Gdy kładzie kolano, zaczep stopą od spodu jego udo: trudno mu wtedy postawić kolano na macie.',
    'Drugą stopę wstaw w jego pachę, odepchnij i unieś biodra.',
    'Wyjmij uwolnioną nogę i wróć stopą na biceps, potem zwiń biodra i ustaw się na wprost.'
  ],
  errs: [
    'W drillu partner używa złej nogi albo trzyma biodra wysoko: ma siedzieć na pięcie, z kolanem na Twoim udzie.'
  ],
  drills: [
    'Drilling: jak przy obejściu nóg, przejścia przez nogi w obie strony.',
    'Sparing ukierunkowany: 2 minuty tylko przejścia przez nogi, zamiana. Pozwól mu wejść trochę głębiej, żeby ćwiczyć powrót.'
  ],
  next: 'Kiedy na wbite kolano reagujesz hakiem pod udo, zanim jego kolano dotknie maty.',
  frags: [
    F('fIFM4fzVqC0', 18, 57, 'zasada', 'Przejście przez nogi: kolano w poprzek'),
    F('fIFM4fzVqC0', 57, 88, 'krok', 'Ramy na barkach i hak pod udo', [0, 1]),
    F('fIFM4fzVqC0', 88, 120, 'krok', 'Stopa w pachę, powrót na biceps', [2, 3]),
    F('fIFM4fzVqC0', 120, 169, 'cwicz', 'Jak partner ma podawać technikę', [], [0]),
    F('fIFM4fzVqC0', 169, 200, 'podsum', 'Podsumowanie'),
    PLAN(9)
  ]
},
{
  id: 'garda-pod', lesson: 9, cat: 'Utrzymanie gardy', name: 'Utrzymanie gardy: przejście pod nogami', en: 'Guard retention: under the legs',
  sum: 'Gdy partner przechodzi pod nogami, zasady się odwracają: prostujesz nogi, kładziesz głowę i plecy płasko jak deskę, żeby Cię nie zwinął, i barkami odchodzisz, aż wrócisz stopami na jego bicepsy.',
  when: 'Gdy partner wchodzi pod Twoje nogi i próbuje je przerzucić albo zwinąć Cię na kark (stack).',
  cues: [
    'Wyprostuj nogi daleko od klatki i połóż je ciężko: zostaje mało miejsca, żeby pod nimi przejść.',
    'Głowa i biodra na macie, ciało płaskie jak deska: deskę trudniej zwinąć niż piłkę.',
    'Blokuj jego ręce, żeby nie sięgnęły do Twojego tułowia.',
    'Idź barkami do tyłu (spacer na barkach) i odpychaj się nogami, aż zrobisz miejsce.',
    'Udo na jego barku, odepchnij, wróć kolanem przed bark, potem stopy na bicepsy.'
  ],
  errs: [
    'Kolana przyciągnięte do klatki: duża przestrzeń, żeby przejść pod nogami.',
    'Uniesiona głowa: jesteś okrągły jak piłka i łatwo Cię zwinąć na kark.'
  ],
  drills: [
    'Sparing ukierunkowany: 2 minuty tylko przejścia pod nogami, zamiana; pozwól wejść, żeby ćwiczyć wyjście.'
  ],
  next: 'Kiedy na wejście pod nogi odruchowo prostujesz nogi i kładziesz głowę, zamiast się zwijać.',
  frags: [
    F('TktGDLxSPIw', 18, 78, 'zasada', 'Odwrotne zasady: nogi daleko, głowa na macie', [0], [0]),
    F('TktGDLxSPIw', 78, 163, 'krok', 'Płasko jak deska', [1], [1]),
    F('TktGDLxSPIw', 163, 186, 'krok', 'Spacer na barkach i powrót stóp', [2, 3, 4]),
    F('TktGDLxSPIw', 186, 215, 'podsum', 'Podsumowanie'),
    PLAN(9)
  ]
}
];
}
