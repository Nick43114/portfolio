(() => {
const url = new URL(location.href);
const supported = ['uk','en','pl','de'];
let saved;
try { saved = localStorage.getItem('portfolio-language') } catch {}
const language = [url.searchParams.get('lang'),saved,navigator.language.split('-')[0],'en'].find(code=>supported.includes(code));
document.documentElement.lang=language;
const picker=document.querySelector('#language');
picker.value=language;
picker.onchange=()=>{
  try { localStorage.setItem('portfolio-language',picker.value) } catch {}
  url.searchParams.set('lang',picker.value);
  url.hash=location.hash;
  location.assign(url.href);
};
const pages={
uk:{ui:['Відкрити бота','Відкрити сайт','Код на GitHub','Написати в чат','Пошта','Телефон','Пошту скопійовано','Відгук про співпрацю','Проєкт|Мій відгук|Чи можна опублікувати відгук на сайті|Як мене підписати']},
en:{
ui:['Open bot','Visit website','Code on GitHub','Send a message','Email','Phone','Email copied','Project feedback','Project|Feedback|May I publish your feedback|Name to display'],
nav:['Work','About me','Reviews','Contact'],
labels:['Language','Main navigation','Skip to projects','Mykyta — websites and Telegram bots','I build websites where customers can book online, and Telegram bots.','View projects','My projects','My contacts','Copy email','Back to top'],
ticker:['Websites','Telegram bots','Online booking'],
story:'Too busy to answer the phone? Your customers can still make an appointment. I’m Mykyta, a developer with two years of programming experience. I build websites where customers can choose a service, find answers to common questions and book an available time while you work.',
facts:['Education','Yuri Kondratyuk Poltava Polytechnic, J8 Road Transport and D2 Finance','English','Certified B2 level','What I build','Websites with service listings and online booking, plus Telegram bots in Python'],
review:['Have we worked together? Tell me what we worked on and what changed after launch.','Leave a review'],
projects:[
['AutoPrestige','Auto electrical services with prices, estimated times and online booking.','Each service has a description. The booking form opens with the selected service already filled in.','AutoPrestige homepage'],
['Bright Smile','A dental clinic website where patients choose a procedure and appointment time.','The homepage shows the next available slot. The booking form lists nine procedures and their duration.','Dental clinic homepage'],
['AutoGlow Detailing','A car detailing studio website with a gallery and online booking.','Visitors can browse past work, compare prices and service times, then choose a date and time.','AutoGlow homepage'],
['Trader','A Telegram bot for tracking cryptocurrency prices. The description is available in Ukrainian and English.','','Cryptocurrency price chart'],
['Pizza delivery','A Telegram bot for a pizzeria, built in Python.','The bot logic and database access are in separate modules. The source code is on GitHub.','Mario Pizza chat preview']
]},
pl:{
ui:['Otwórz bota','Zobacz stronę','Kod na GitHubie','Napisz do mnie','E-mail','Telefon','Skopiowano adres','Opinia o współpracy','Projekt|Opinia|Czy mogę opublikować opinię|Podpis'],
nav:['Projekty','O mnie','Opinie','Kontakt'],
labels:['Język','Menu główne','Przejdź do projektów','Mykyta — strony i boty na Telegram','Tworzę strony z rezerwacją online i boty na Telegram.','Zobacz projekty','Moje projekty','Kontakt','Kopiuj adres e-mail','Do góry'],
ticker:['Strony internetowe','Boty na Telegram','Rezerwacje online'],
story:'Nie masz czasu odebrać telefonu? Twoi klienci nadal mogą umówić wizytę. Mam na imię Mykyta i od dwóch lat zajmuję się programowaniem. Tworzę strony, na których klienci samodzielnie wybierają usługę, znajdują odpowiedzi na częste pytania i rezerwują wolny termin.',
facts:['Wykształcenie','Politechnika Połtawska im. Jurija Kondratiuka, J8 Transport samochodowy i D2 Finanse','Angielski','Certyfikat na poziomie B2','Co tworzę','Strony z katalogiem usług i rezerwacją online oraz boty na Telegram w Pythonie'],
review:['Pracowaliśmy razem? Napisz, jakie zadanie rozwiązaliśmy i co zmieniło się po wdrożeniu.','Dodaj opinię'],
projects:[
['AutoPrestige','Katalog usług elektryka samochodowego z cenami, czasem realizacji i rezerwacją online.','Każda usługa ma własny opis. Wybrana usługa jest automatycznie wpisywana do formularza.','Strona warsztatu AutoPrestige'],
['Jasny Uśmiech','Strona gabinetu stomatologicznego z wyborem zabiegu i terminu wizyty.','Na stronie głównej widać najbliższy wolny termin. Formularz pokazuje dziewięć zabiegów i czas ich trwania.','Strona gabinetu'],
['AutoGlow Detailing','Strona studia detailingu z galerią realizacji i rezerwacją online.','Klient może przejrzeć zdjęcia, porównać ceny i czas usług oraz wybrać dzień i godzinę wizyty.','Strona AutoGlow'],
['Trader','Bot na Telegram do śledzenia kursów kryptowalut. Opis jest dostępny po ukraińsku i angielsku.','','Wykres kursu kryptowaluty'],
['Dostawa pizzy','Bot dla pizzerii napisany w Pythonie.','Logika bota i obsługa bazy danych znajdują się w osobnych modułach. Kod jest na GitHubie.','Podgląd czatu Mario Pizza']
]},
de:{
ui:['Bot öffnen','Website öffnen','Code auf GitHub','Nachricht senden','E-Mail','Telefon','Adresse kopiert','Feedback zur Zusammenarbeit','Projekt|Feedback|Darf ich das Feedback veröffentlichen|Anzeigename'],
nav:['Projekte','Über mich','Stimmen','Kontakt'],
labels:['Sprache','Hauptnavigation','Zu den Projekten','Mykyta — Websites und Telegram-Bots','Ich entwickle Websites mit Online-Buchung und Telegram-Bots.','Projekte ansehen','Meine Projekte','Kontakt','E-Mail kopieren','Nach oben'],
ticker:['Websites','Telegram-Bots','Online-Buchung'],
story:'Keine Zeit für einen Anruf? Ihre Kunden können trotzdem einen Termin buchen. Ich bin Mykyta und programmiere seit zwei Jahren. Ich entwickle Websites, auf denen Ihre Kunden selbst eine Leistung auswählen, Antworten auf häufige Fragen finden und einen freien Termin buchen können.',
facts:['Studium','Polytechnische Universität Poltawa Juri Kondratjuk, J8 Kraftverkehr und D2 Finanzwesen','Englisch','B2 mit Zertifikat','Mein Angebot','Websites mit Leistungskatalog und Online-Buchung sowie Telegram-Bots in Python'],
review:['Haben wir zusammengearbeitet? Erzählen Sie mir, was wir gelöst haben und was sich seit dem Start verändert hat.','Feedback geben'],
projects:[
['AutoPrestige','Website für Kfz-Elektrik mit Preisen, Zeitaufwand und Online-Buchung.','Jede Leistung wird einzeln beschrieben und bei der Buchung direkt ins Formular übernommen.','Startseite von AutoPrestige'],
['Helles Lächeln','Website einer Zahnarztpraxis mit Auswahl von Behandlung und Termin.','Die Startseite zeigt den nächsten freien Termin. Im Formular stehen neun Behandlungen mit ihrer Dauer zur Auswahl.','Startseite der Zahnarztpraxis'],
['AutoGlow Detailing','Website für Fahrzeugaufbereitung mit Galerie und Online-Buchung.','Besucher sehen bisherige Arbeiten, vergleichen Preise und Dauer und wählen Datum und Uhrzeit.','Startseite von AutoGlow'],
['Trader','Telegram-Bot für Kryptowährungskurse. Die Beschreibung ist auf Ukrainisch und Englisch verfügbar.','','Kursdiagramm'],
['Pizzalieferung','Ein in Python entwickelter Bot für eine Pizzeria.','Bot-Logik und Datenbankzugriff sind in getrennten Modulen organisiert. Der Quellcode ist auf GitHub verfügbar.','Chatansicht von Mario Pizza']
]}
};
const p=pages[language];
window.portfolio.ui=p.ui;
if(language==='uk')return;
const [lang,nav,skip,title,intro,cta,work,contact,copy,top]=p.labels;
const one=s=>document.querySelector(s);
const fill=(s,values)=>document.querySelectorAll(s).forEach((e,i)=>e.textContent=values[i%values.length]);
picker.setAttribute('aria-label',lang);
one('nav').setAttribute('aria-label',nav);
one('h1').setAttribute('aria-label','Mykyta');
one('meta[name="description"]').content=intro;
fill('nav a',p.nav);
fill('.facts li>*',p.facts);
fill('.track span',p.ticker);
fill('.invite>*',p.review);
for(const [s,value] of Object.entries({'title':title,'.skip':skip,'#name':'MYKYTA','.intro p':intro,'.intro a':cta,'.works h2':work,'#story':p.story,'#about':p.nav[1],'.reviews h2':p.nav[2],'.contact h2':contact,'#copy':copy,'.foot a':top}))one(s).textContent=value;
p.projects.forEach(([title,summary,implementation,imageAlt],i)=>Object.assign(window.portfolio.projects[i],{title,summary,implementation,imageAlt}));
})();
