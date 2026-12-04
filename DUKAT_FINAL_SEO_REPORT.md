# Etno selo Dukat — objedinjeni završni SEO i tehnički izveštaj

**Datum ponovne verifikacije:** 3. decembar 2026.  
**Projekat:** https://etnoselodukat.rs · https://github.com/MaximovicDj/etno-selo-dukat  
**Arhitektura:** Vue 3 + Vite, više HTML entry point-a, build-time prerendering, statički hosting.  
**Namena dokumenta:** samostalan pregled za vlasnika, developera i SEO stručnjaka. Opisi i strategije u ovom dokumentu nisu automatski objavljeni.

## Sadržaj

- [Executive Summary](#executive-summary)
- [0. Metodologija, poreklo dokaza i ograničenja](#0-metodologija-poreklo-dokaza-i-ograničenja)
- [1. Realizacija svih 16 zadataka](#1-realizacija-svih-16-zadataka)
- [2. Stvarno implementirani SEO podaci za svih pet stranica](#2-stvarno-implementirani-seo-podaci-za-svih-pet-stranica)
- [3. Ključne reči i namera pretrage](#3-ključne-reči-i-namera-pretrage)
- [4. Google Business Profile — kompletan ručni plan](#4-google-business-profile--kompletan-ručni-plan)
- [5. Backlink i lokalni citati — konkretne prilike](#5-backlink-i-lokalni-citati--konkretne-prilike)
- [6. Ručne akcije u eksternim servisima](#6-ručne-akcije-u-eksternim-servisima)
- [7. Potvrđene činjenice i pitanja za vlasnika](#7-potvrđene-činjenice-i-pitanja-za-vlasnika)
- [8. Tehničko stanje, merenja i testovi](#8-tehničko-stanje-merenja-i-testovi)
- [9. Dodatne stranice i sadržaj — potpuni predlozi, bez implementacije](#9-dodatne-stranice-i-sadržaj--potpuni-predlozi-bez-implementacije)
- [10. Konkurencija — proverene stranice i ograničenja](#10-konkurencija--proverene-stranice-i-ograničenja)
- [11. Registar originalnih nalaza i današnjih preostalih aktivnosti](#11-registar-originalnih-nalaza-i-današnjih-preostalih-aktivnosti)
- [12. Akcioni plan: pre objave, odmah posle i 7/30/60/90 dana](#12-akcioni-plan-pre-objave-odmah-posle-i-7306090-dana)
- [13. Konačna objektivna procena](#13-konačna-objektivna-procena)
- [14. Master checklists](#14-master-checklists)
- [Dodatak A. Git, dokazi i kompletan spisak izmena](#dodatak-a-git-dokazi-i-kompletan-spisak-izmena)
- [Dodatak B. Izvori i način korišćenja](#dodatak-b-izvori-i-način-korišćenja)

## Executive Summary

1. Ponovljeni produkcijski build, njegov prerender/verify/precompress proces, zaseban `verify-build` i svih **30 postojećih testova prolaze**. Online `npm audit --json` prijavljuje **0 poznatih ranjivosti**; to nije potpuni security audit.
2. Pet glavnih stranica ima tačno jedan title, description, canonical i H1, lokalno relevantan sadržaj i kontekstualne linkove u generisanom HTML-u. Open Graph i Twitter su sinhronizovani sa zajedničkom SEO konfiguracijom.
3. Potvrđeno radno vreme, koje je korisnik dostavio iz Google Business profila, sada je **utorak–nedelja 09:00–22:00; ponedeljak zatvoreno**. UI i JSON-LD koriste isti podatak. Raniji izveštaji koji kažu da radno vreme nije potvrđeno opisuju prethodnu fazu i više nisu trenutno stanje.
4. Favicon sada koristi postojeći Dukat logo sa kružnim odsecanjem i providnim uglovima. Originalna fotografija/logotip nije prepisan.
5. Pet ciljano optimizovanih porodica slika smanjeno je sa **12.811.016 na 6.251.752 B**, oko **51,2%**. To je zbir svih širina tih porodica, ne ušteda po učitavanju stranice.
6. Ukupni JS/CSS inventar nije smanjen prema početnom baseline-u: sada je **215.835 B JS** i **128.113 B CSS**, naspram 206.718 B i 126.031 B. Veći deo dobitka u resursima dolazi od slika; nema osnova za tvrdnju da su izmereni CWV poboljšani.
7. Sveže javne HTTP provere pokazuju 200 za pet glavnih URL-ova, ispravne legacy 301 redirecte sa query parametrima i pravi 404 na dve proizvoljne putanje. **WWW i dalje ne radi zbog DNS-a.** Produkcija i dalje prikazuje stare SEO naslove; lokalne izmene još nisu javno izdanje.
8. Lighthouse mobile/desktop API ponovo vraća **429 / quota exceeded**. Nema LCP/CLS/FCP/TBT/INP rezultata. Browser smoke test i realna hydration/responsive provera nisu završeni; prethodno je automatska bezbednosna kontrola odbila pristup browser inventaru zbog rizika nepovezane Chrome sesije. Odbijanje nije zaobilaženo.
9. GBP, backlink i dodatni sadržaj su **predlozi i ručne aktivnosti**. Nisu menjani eksterni profili, kontaktirani portali ili napravljene nove SEO stranice. Analytics i consent alat nisu instalirani.
10. Najveća neposredna korist dolazi od dovršavanja browser provere, odobrenog deploy-a, WWW podešavanja, potvrđivanja poslovnih detalja i redovnog Local SEO rada. **Nuxt migracija je svesno odbijena opcija i nije potrebna za ovaj plan.**

## 0. Metodologija, poreklo dokaza i ograničenja

### 0.1. Šta je ponovo provereno

- Radni direktorijum, trenutni izvorni kod, staged Git diff i istorija; postojeće HTML entry datoteke, Vue komponente, sadržaj, SEO, build i image skripte, CSS i hosting pravila.
- Svež `dist` posle kompletnog builda; finalni HTML umesto samo inicijalnog Vite shell-a.
- Baseline od 2. decembra, prethodni završni izveštaj i dokumentacija održavanja/hostinga.
- Sve postojeće test komande, javni HTTP odgovori sajta, pokušaji PSI merenja, online dependency audit i odabrani javni konkurentski sajtovi.
- Izvor i staging su proveravani odvojeno od Git istorije: implementacije još nisu novi commit-i. Ne pripisivati ih starim commit porukama.

**Oznake dokaza:** POTVRĐENO = kod/HTML/HTTP/test; IZMERENO = stvarna veličina ili rezultat određenog zahteva; PREPORUKA = buduća aktivnost; NEPROVERENO/N/A = nema odgovarajućeg merenja ili pristupa. Statusi označavaju obim zadatka, a ne odobrenje produkcijskog izdanja.

### 0.2. Važno ograničenje originalnog audita

Kompletan originalni audit sa izvornim opisima svih P0–P3 stavki nije pronađen među projektnim fajlovima niti u pregledanim audit/report putanjama Git istorije. Dostupni su korisnikovi promptovi sa ID oznakama, baseline i kasniji izveštaji. Zato tabela nalaza rekonstruiše **sve ID-eve pomenute u zadacima**, ali ne izmišlja originalne prioritete ili precizna imena nedostupnih stavki. Originalni prioritet je tamo **N/A**; zasebno je dat današnji prioritet.

Za konačnu potvrdu da nijedna originalna stavka nije izostavljena potrebno je dostaviti izvorni dokument. Ovaj nedostatak nije razlog da se ostale provere označe kao neuspešne, ali onemogućava tvrdnju o potpunoj reviziji nepoznatog registra nalaza.

### 0.3. Polazni poslovni podaci

Prema podacima koje je korisnik dostavio do 2. decembra: 648 prikaza, 23 organska klika, CTR 3,55%, prosečna pozicija 4,98, 52 ključne reči; klikove je ostvarila početna. To nisu danas ponovo izvezeni GSC podaci. Nedostatak backlinkova u jednom Latest Links izveštaju ne dokazuje apsolutno odsustvo svih linkova. Nedostatak CWV uzorka ne znači dobar ili loš rezultat.

| Stranica | Dostavljeni prikazi | Klikovi | Prosečna pozicija |
|---|---:|---:|---:|
| Početna | 628 | 23 | 4,90 |
| Kontakt | 35 | 0 | 8,51 |
| Restoran | 12 | 0 | 12,25 |
| Proslave | 11 | 0 | 8,45 |
| Smeštaj | 4 | 0 | 18,25 |

Ne sabirati ove prikaze kao zamenu za property zbir: GSC agregacije mogu biti različite. Nije utvrđen novi rast pozicija, klikova, rezervacija ili prihoda.

### 0.4. Integritet baseline arhive i razlike u starijoj dokumentaciji

Ponovo je proverena lokalna `artifact-integrity.json` lista sa **201 fajlom**. **198 se poklapa bajt po bajt**; tri rezultatna JSON loga (`build-result.json`, `gallery-tests-result.json`, `verify-build-result.json`) imaju drugačiji hash. U prethodnom pripremanju za Git normalizovani su UTF-8 BOM i CRLF krajevi redova. Rekonstrukcija isključivo BOM+CRLF formata daje tačan originalni hash za sva tri, što potvrđuje da njihove vrednosti nisu promenjene. Metadata, HTML, bundle i image merenja u ovoj proveri nisu time izmenjeni. Ne predstavljati celu arhivu kao 201/201 bajt-identičnu. Ovim zadatkom nisu menjani ni logovi ni njihov postojeći index zapis.

README još sadrži opštu/stariju rečenicu da sati čekaju owner potvrdu, a raniji završni snapshot opisuje nepotvrđene sate. Trenutni kod i ovaj novi HTML imaju potvrđeni raspored 09–22. Potrebno je zasebno odobreno osvežavanje operativne dokumentacije; stari datirani merni snapshot treba sačuvati kao istoriju. Tekst README-a o lossless pravilima takođe treba dopuniti selektivnim izuzecima, umesto tumačenja da su sve transparentne/dekorativne slike i dalje lossless.

## 1. Realizacija svih 16 zadataka

**COMPLETED** ispod znači da je tražena lokalna implementacija potvrđena kodom, HTML-om i odgovarajućim postojećim proverama. Ne znači da je objavljena, da je browser test obavljen ili da su nepoznate poslovne činjenice postale poznate.

| # | Zadatak | Status | Glavna preostala akcija |
|---:|---|---|---|
| 1 | Početno merenje | PARTIAL | Browser i Lighthouse nisu bili dostupni; sačuvani su realni podaci i ograničenja |
| 2 | Title i description | COMPLETED | Deploy i naknadno praćenje Google prikaza |
| 3 | Smeštaj | COMPLETED | Vlasnik potvrđuje osnov cene, opremu i kapacitet |
| 4 | Restoran | COMPLETED | Potvrda aktuelnosti sezonskih/Wednesday ponuda |
| 5 | Proslave | COMPLETED | Potvrda pojedinačnih vrsta događaja i aktuelnih cena |
| 6 | Početna | COMPLETED | Dodatna sadržajna provera ponude sredom, navedena niže |
| 7 | Interni linkovi | COMPLETED | Browser klikovi i provera posle deploy-a |
| 8 | Kontakt i lokalni podaci | COMPLETED | Place pin i vlasništvo profila proveriti u administraciji |
| 9 | Schema infrastruktura | PARTIAL | Spoljni Schema.org/Rich Results validator nije izvršen |
| 10 | Slike | PARTIAL | Realna vizuelna i mobilna network provera |
| 11 | Cloudflare/cache/WWW | MANUAL ACTION REQUIRED | DNS/TLS/redirect i provera objavljenih headera |
| 12 | Dodatne performanse | PARTIAL | Coverage i browser/lab merenje pre većih optimizacija |
| 13 | Kvalitet/A11Y/održavanje | PARTIAL | Vizuelni A11Y, zoom/screen reader i čist CI build |
| 14 | GBP i backlink strategija | PROPOSAL ONLY | Vlasnik sprovodi predloge; nikakav outreach nije poslat |
| 15 | Dodatni sadržaj | PROPOSAL ONLY | Odobrenje sadržaja i originalni materijal |
| 16 | Završni audit i tracking | PARTIAL | Audit urađen; browser, field metrike i tracker nisu aktivni |

### 1.1. Početno merenje i testiranje — PARTIAL

**Zahtev:** sačuvati HTML, metadata, bundle/slike veličine, HTTP, robots/sitemap, testove i pokušati LH/browser bez SEO izmena. **Pre:** nije postojao organizovan referentni paket. **Implementirano:** `reports/baseline-2026-12-02/` sa metadata, veličinama, test logovima, HTTP rezultatima i eksplicitnim not_measured/blocked statusima. Sirovi snimci ostali su lokalni. **Korist:** uporediv polazni inventar. **Provere:** početni build, verify i 5 gallery testova; sada ponovljena poređenja. **Nedovršeno:** browser i LH rezultati nisu izmereni ni tada; nije dozvoljeno naknadno popunjavanje pretpostavljenim ocenama. **Akcija korisnika:** omogućiti namenski projektni browser i sačuvati paket; ne ponavljati baseline na novoj verziji pod istim imenom.

### 1.2. Title i meta description — COMPLETED

**Zahtev:** pet lokalno relevantnih title/description, isto pismo, OG/Twitter, jedan autoritativan izvor i očuvani canonical/robots/sitemap. **Pre:** mešovita latinica/ćirilica, drugačiji naslovi i neki nepotvrđeni detalji u opisima. **Sada:** `site.config.js`, `scripts/seo.mjs` i pet HTML entry datoteka plus legacy `magaze.html`; generator uklanja stare title/social blokove i primenjuje konfiguraciju. **Korist:** jasnija namera i konzistentni snippeti. **Testovi:** verify-build i analiza finalnog HTML-a, jedan tag svake vrste i social jednakost. **Nije urađeno:** promena URL-ova ili garancija Google naslova; Google može prepisati prikaz. **Akcija:** odobren deploy i GSC praćenje. Tačne vrednosti su u poglavlju 2.

### 1.3. Smeštaj — COMPLETED

**Zahtev:** lokalni uvod, H1/H2/H3, magazama odgovarajući opisi, dostupnost, cena/doručak bez izmišljanja, linkovi i očuvana galerija. **Fajlovi:** `src/AccommodationPage.vue`, `src/content.js`, povezani image layout podaci. **Pre:** opštiji naslov; metadata je govorila o tri magaze i doručku bez odgovarajuće potvrde. **Sada:** dve jedinice za telefonski upit, Magaza 3 jasno u pripremi, informacije pre rezervacije, restoran/kontakt veze i odabrane dodatne SSR fotografije. Po naknadnom izričitom nalogu korisnika vraćeno je **„Преноћиште 40 €“**; uklonjeno je konkretno pitanje iz vidljivog bloka kako je traženo. **Korist:** bolji match za lokalno noćenje i manje pogrešnih očekivanja. **Testovi:** build/verify, schema i gallery testovi. **Preostalo:** osnov 40 € nije potvrđen; ne vezivati Offer za osobu/jedinicu i ne tvrditi doručak. **Akcija:** odgovori vlasnika iz poglavlja 7.

### 1.4. Restoran — COMPLETED

**Zahtev:** domaća kuhinja, lokalni uvod, porodice/priroda, heading struktura, linkovi i potpuno očuvan jelovnik/tabovi/cene/noscript. **Fajlovi:** `src/RestaurantPage.vue`, `src/content.js`, `src/components/RestaurantExperience.vue`, `RestaurantMenu.vue`, `WednesdayOffer.vue`, `ContactSection.vue`. **Pre:** manje razvijen lokalni i kontekstualni sadržaj. **Sada:** uvod Mislođin–Obrenovac, specijaliteti, bašta/terasa/sala, linkovi za smeštaj i proslave; 51 tekstualna stavka sa neizmenjenim cenama. Ponuda sredom na restoranskoj stranici ima zasebnu napomenu da se aktuelnost potvrdi. **Korist:** bolji odgovor na izbor restorana i ručka. **Testovi:** verify, schema poređenje svake stavke/cene, postojeći image/gallery testovi. **Nedovršeno:** realni klikovi po tabovima i lokalno rangiranje nisu mereni. **Akcija:** potvrditi ponude, sprovesti smoke test.

### 1.5. Proslave — COMPLETED

**Zahtev:** sala do 70, tri menija, dogovor/organization sadržaj, veze i bez izmišljenih usluga/cena. **Fajlovi:** `src/CelebrationsPage.vue`, `src/components/CelebrationSection.vue`, `src/content.js`. **Pre:** kraća uslužna prezentacija i stari iznosi u content modelu. **Sada:** lokalni H1, kapacitet, meniji/piće, porodična okupljanja, dogovor i smeštaj gostiju; nepotvrđeni 28/35/40 iznosi paketa uklonjeni iz objavljenog sadržajnog modela. Originalni poslovni plakati nisu brisani. **Korist:** bolji kvalifikovani upiti. **Testovi:** build/verify/schema; nema opšteg Event schema. **Nije implementirano:** zasebne svadbe/krštenja/rođendani i dodatne pogodnosti bez potvrde. **Akcija:** potvrditi tipove i uslove događaja.

### 1.6. Početna — COMPLETED

**Zahtev:** jasno šta/gde/usluge i linkovi bez generičkog članka ili menjanja dizajna. **Fajlovi:** `src/App.vue`, `src/content.js`, povezani `AnimalGallery.vue` i kontakt prikaz. **Pre:** H1 „Етно село Дукат. Мир природе.“ i opštiji service naslovi. **Sada:** H1 sa Mislođinom, opisne usluge, porodični predah, životinje/igralište, imanje i dolazak. **Korist:** jasniji identitet i ulaz u uslužne stranice. **Testovi:** build/verify, links/images. **Nov nalaz pri ponovnom čitanju:** početna koristi `<WednesdayOffer />` bez `confirmationNotice`, dok restoran prosleđuje upozorenje; početna zato i dalje direktno kaže da je sredom svako domaće jelo 400 dinara. To nije u ovom zadatku menjano. **Akcija:** potvrditi aktuelnost i obuhvat ponude ili odobriti usklađenu napomenu i na početnoj.

### 1.7. Interno povezivanje — COMPLETED

**Zahtev:** prirodni pravi a/href linkovi između usluga, fragmenti/canonical kontrola i procena breadcrumbs. **Fajlovi:** pet page komponenti, `src/content.js`, `ContactSection.vue`, `scripts/verify-build.mjs`. **Pre:** glavna povezanost preko navigacije. **Sada:** početna→tri usluge; restoran→smeštaj/proslave/kontakt; smeštaj→restoran/kontakt; proslave→smeštaj/restoran/kontakt; kontakt→usluge. **Korist:** put do relevantne ponude i jasnija hijerarhija. **Provere:** dostupnost putanja/datoteka, lokalni fragmenti i kontekstualni linkovi u main sadržaju. **Nije urađeno:** vidljivi breadcrumbs nisu dodati samo radi SEO-a; povezani BreadcrumbList postoji. **Akcija:** posle deploy-a ponoviti HTTP i klik provere; ceo internet nije crawlovan.

### 1.8. Kontakt i Local SEO — COMPLETED

**Zahtev:** zajednički NAP, dolazak/rezervacije/hours, Maps i neutralne recenzije. **Fajlovi:** `src/content.js`, `src/ContactPage.vue`, `ContactSection.vue`, `SiteHeader.vue`, `SiteFooter.vue`, `scripts/seo.mjs`. **Pre:** više dupliranih poslovnih vrednosti, statična ocena 4,8 / 286 i stari neprovereni raspored 09–21. **Sada:** izvedeni tel/lokacija, isti venue u UI i schema, neutralan link recenzija. Posle owner potvrde upisan raspored 09–22, ponedeljak zatvoreno. **Korist:** konzistentni i upotrebljivi lokalni podaci. **Testovi:** build/schema/quality/verify. **Nije urađeno:** izmene GBP-a ili izmišljanje Place ID/koordinata/Facebook URL-a. **Akcija:** proveriti pin, zvanične profile i booking kataloge.

### 1.9. Structured Data — PARTIAL

**Zahtev:** unaprediti postojeći graph, stabilni ID-evi i veze, stvarni meni/ponude. **Fajlovi:** `scripts/seo.mjs`, `site.config.js`, `src/content.js`, `src/restaurantMenu.js`, `scripts/test-schema.mjs`. **Pre:** osnovni Restaurant/LodgingBusiness, WebSite/WebPage i slabije povezani breadcrumbs. **Sada:** stabilni breadcrumbs, mainEntity, Menu/Section/Item/Offer za potvrđene RSD cene, dve Accommodation jedinice i Service proslave; potvrđeni OpeningHoursSpecification. **Korist:** precizniji opis entiteta. **Testovi:** 6 testova, JSON parse, HTML/model poređenje i identifikatori. **Preostalo:** spoljni validator/rich results nisu izvršeni; ne predstavljati unit test kao Schema.org sertifikaciju. **Nije urađeno:** ocene, Event, nepotvrđeni geo ili smeštajni Offer. **Akcija:** ručni validator nakon odobrenog deploy-a.

### 1.10. Optimizacija slika — PARTIAL

**Zahtev:** selektivno smanjiti velike fotografije/plakate/dekoraciju, sačuvati čitljivost i infrastrukturu. **Fajlovi:** `scripts/optimize-images.mjs`, `src/image-manifest.json`, `imageLayouts.js`, `useDeferredBackgrounds.js`, `WednesdayOffer.vue`, `AccommodationPage.vue`, stare/nove hash varijante u `public/images/optimized/`. **Pre:** pojedinačni lossless resursi do približno 2 MB. **Sada:** kontrolisani q76 hero, q90 plakat, q88/q80 dekoracije i manje širine; originali ostali, hash/manifest sačuvani. **Korist:** potvrđena ušteda u B. **Testovi:** 7 image i 5 gallery testova, dimenzije/alfa/preload/lazy/manifest, build. **Preostalo:** browser network 360/390/desktop i vizuelna čitljivost nisu verifikovani u završnoj sesiji. **Akcija:** vlasnik/developer odobrava izgled; ne snižavati globalno sve slike.

### 1.11. Cloudflare, cache i WWW — MANUAL ACTION REQUIRED

**Zahtev:** DNS/TLS/301 uputstvo, cache, provera email transformacije i kompresije bez samostalnog dashboard rada. **Fajlovi:** `scripts/hosting-headers.mjs`, `vite.config.js`, `scripts/test-hosting.mjs`, `docs/hosting-tehnicki-seo.txt`, README. **Pre:** www nerazrešiv, 4 h cache za resurse. **Sada lokalno:** selektivni immutable headeri generisani za stvarne hashove; precompression sačuvan. **Sada produkcija:** i dalje stara verzija i isti WWW problem. **Provere:** 5 hosting testova, javni redirect/404/header zahtevi i prethodna identity/gzip/br dekompresija. **Nije urađeno:** DNS ili ostale zaštite nisu menjane; hydration uzrok email obfuscation nije potvrđen. **Akcija:** konkretni koraci iz poglavlja 6, uz odobrenje objave.

### 1.12. Dodatne performanse — PARTIAL

**Zahtev:** samo dokazive male optimizacije CSS/font/manifest/gallery ponašanja. **Fajlovi:** `scripts/runtime-image-manifest.mjs`, `src/imageSources.js`, `vite.config.js`, `scripts/prerender.mjs`, `scripts/test-gallery.mjs`, image testovi. **Pre:** runtime nosio encoding podatke; tražene i nepotrebne Noto Sans italic varijante. **Sada:** manji runtime skup metapodataka bez promene URL-ova/dimenzija, uklonjeni nekorišćeni italic zahtevi. **Korist:** manje nepotrebnih podataka/zahteva u tim delovima. **Testovi:** image/SSR/gallery provere. **Preostalo:** ukupni JS ipak raste; coverage/LH/network nisu dostupni. **Nije urađeno:** veliki CSS refaktor, AVIF, lazy chunk lightbox-a ili adaptacija prefetch-a bez merenja. **Akcija:** meriti prvo; ne tvrditi ostvareni LCP dobitak.

### 1.13. Kvalitet, pristupačnost i održavanje — PARTIAL

**Zahtev:** male bezbedne korekcije, centralizacija, no-JS menu, keyboard/fokus, SSR godina, dependency provera i dokumentacija. **Fajlovi:** content/config, Header/Footer/BackToTop, pet page komponenti, `src/enhancements.css`, `ethno.css`, `style.css`, `scripts/test-quality.mjs`, docs. Uklonjeni nereferencirani `StorySection.vue`/`ImageCarousel.vue`; originalne slike ostale. **Pre:** duplirana navigacija i podaci, neaktivne komponente, problematične ciljane boje i godina iz klijentovog vremena. **Sada:** autoritativne vrednosti, Escape/focus cleanup, noscript mobilni prikaz, focusable main, stabilna godina, ciljane kontrast korekcije. **Korist:** održavanje i manji rizik regresija. **Testovi:** 7 quality testova i ponovljen npm audit. **Preostalo:** clean npm ci/CI, screen reader, touch/zoom i sve pozadine nisu testirani. **Akcija:** acceptance provera, bez slepog dependency update-a ili CSP-a.

### 1.14. GBP i backlink strategija — PROPOSAL ONLY

**Zahtev:** konkretan ručno sprovodiv Local SEO/off-page plan, stvarni portali, UTM, bez kontakta i izmene profila. **Implementacija u aplikaciji:** nema. **Dokumentovano:** kategorije, opis, photos/posts/reviews, javne prilike i legitimni outreach; ovde je sadržaj u celini ponovo uključen i proširen. **Pre:** nije bilo izvršenog spoljnog plana. **Sada:** plan postoji; stvarni GBP admin, novi backlinkovi i objave nisu potvrđeni. **Verifikacija:** javni izvori i Google smernice. **Korist:** potencijalno više relevantnih preporuka i lokalnih upita. **Akcija korisnika:** sprovesti poglavlja 4–6 i voditi evidenciju. Nijedan link nije garantovan.

### 1.15. Dodatne stranice i sadržaj — PROPOSAL ONLY

**Zahtev:** oceniti teme, nameru/cannibalization i kompletne briefove bez pravljenja stranica. **Fajlovi aplikacije:** nijedan. **Sada:** preporučen jedan vikend vodič i uslovni vodič za manju proslavu; većinu komercijalnih tema zadržati na postojećim uslugama. **Korist:** moguća nova relevantna informativna publika. **Nije urađeno:** blog, wedding/baptism/birthday ili gradski duplikati nisu kreirani. **Verifikacija:** postojeći sadržaj i uzorak pretrage, bez search volume alata. **Akcija:** odobriti brief i prikupiti originalne informacije/fotografije. Detalji su u poglavlju 9.

### 1.16. Završni audit i praćenje — PARTIAL

**Zahtev:** ponovna tehnička kontrola, pre/posle, testovi, tracking opcije, GSC mapping i 30/60/90 plan. **Fajlovi:** `reports/final-seo-audit-2026-12-03/` i ovaj dokument; bez aktivnog trackera. **Pre:** početni snapshot. **Sada:** ponovljene provere i novo trenutno merenje, koji uključuju kasniju potvrdu hours i okrugli favicon. **Testovi:** svi postojeći, HTTP, JSON/veličine i Git stanje. **Preostalo:** realni browser/LH, GSC pristup, odobrenje analytics-a i deploy. **Akcija:** sprovesti acceptance i izabrati opciju praćenja; klik nije potvrđena rezervacija. Objedinjeni dokument ima prednost za opis sadašnjeg stanja nad starim snapshot izveštajima.

## 2. Stvarno implementirani SEO podaci za svih pet stranica

Sledeći odeljak automatski je izvučen iz novog finalnog builda. Title, description, tagovi, naslovi, linkovi, slike i graph nisu pretpostavljene buduće vrednosti. „Vidljivi sadržaj“ je tekstualna ekstrakcija `main` dela SSR HTML-a, bez script/style/SVG koda; nije dokaz da je vizuelni browser pregled završen. Jelovnik van aktivnog taba je u HTML-u i otkriva se noscript pravilima bez JS-a.

### 2.1. /

**Primarne teme:** Etno selo Dukat; etno selo Mislođin. **Sekundarne:** Etno selo Obrenovac; izlet/priroda blizu Beograda. Ovo je analitičko mapiranje, ne meta keywords tag.

| Element | Baseline 02.12. | Trenutni finalni build |
| --- | --- | --- |
| Title | Етно село Дукат \| Restoran, smeštaj i proslave Obrenovac (Mislođin) | Етно село Дукат – ресторан и смештај код Обреновца |
| Description | Етно село Дукат у Мислођину код Обреновца, у близини Београда. Ресторан домаће кухиње, смештај у магазама и сала за прославе. Позовите за резервацију. | Посетите Етно село Дукат у Мислођину код Обреновца. Домаћа кухиња, смештај у традиционалним магазама и сала за прославе. Позовите за резервације. |
| Canonical | https://etnoselodukat.rs/ | https://etnoselodukat.rs/ |
| H1 | Етно село Дукат. Мир природе. | Етно село Дукат у Мислођину |
| HTML bytes | 49563 | 53132 |
| Prerender | true | true |
| Broj title / description / canonical / H1 | Baseline inventar + početna verifikacija | 1 / 1 / 1 / 1 |
| Lang | <html lang="sr"> | sr |
| Robots | Pogledati prethodnu metadata evidenciju | index, follow, max-image-preview:large |
| Produkcijski title u ovoj proveri | — | Етно село Дукат \| Restoran, smeštaj i proslave Obrenovac (Mislođin) |

**Kompletna prethodna H1–H3 struktura:**

- H1: Етно село Дукат. Мир природе.
- H2: Средом се окупљамо за столом.
- H2: Етно село код Обреновца, близу Београда
- H3: Ресторан
- H3: Смештај
- H3: Прославе
- H2: За мале истраживаче. И велике предахе.
- H3: Пони Срећко
- H3: Наш Дука
- H3: Козице
- H3: Мачке
- H3: Голубови
- H3: Голубови — још један сусрет
- H3: Мале авантуре у башти.
- H2: Дух сеоског одмора
- H2: Лепо је кад нам дођете.
- H3: Где смо
- H3: Чујемо се
- H3: Радно време
- H3: Пут води до доброг друштва.

**Kompletna trenutna H1–H3 struktura:**

- H1: Етно село Дукат у Мислођину
- H2: Средом се окупљамо за столом.
- H2: Ресторан, смештај и прославе код Обреновца
- H3: Ресторан домаће кухиње
- H3: Смештај у традиционалним магазама
- H3: Сала за прославе
- H2: Породични предах у природи близу Београда
- H3: Упознајте животиње
- H3: Дечје игралиште
- H2: Погледајте наше имање
- H2: Како до Етно села Дукат
- H3: Где смо
- H3: Чујемо се
- H3: Радно време
- H3: Пут води до доброг друштва.

**Trenutni Open Graph i Twitter tagovi, tačne vrednosti:**

| Tag | Content |
| --- | --- |
| og:title | Етно село Дукат – ресторан и смештај код Обреновца |
| og:description | Посетите Етно село Дукат у Мислођину код Обреновца. Домаћа кухиња, смештај у традиционалним магазама и сала за прославе. Позовите за резервације. |
| og:type | website |
| og:site_name | Етно село Дукат |
| og:locale | sr_RS |
| twitter:card | summary_large_image |
| twitter:title | Етно село Дукат – ресторан и смештај код Обреновца |
| twitter:description | Посетите Етно село Дукат у Мислођину код Обреновца. Домаћа кухиња, смештај у традиционалним магазама и сала за прославе. Позовите за резервације. |
| og:url | https://etnoselodukat.rs/ |
| og:image | https://etnoselodukat.rs/images/optimized/dukat-banner-optimized-b11e2f362b-1186.webp |
| og:image:alt | Етно село Дукат |
| twitter:image | https://etnoselodukat.rs/images/optimized/dukat-banner-optimized-b11e2f362b-1186.webp |

**Stvarni sadržaj u main HTML-u:**

> ◆ ДОБРО ДОШЛИ У ЕТНО СЕЛО ДУКАТ
>
> Етно село Дукат у Мислођину
>
> Ресторан домаће кухиње, смештај у традиционалним магазама и сала за прославе у Мислођину код Обреновца, близу Београда. Свратите на породични ручак, планирајте излет у природи или позовите за договор о боравку и прослави.
>
> Позовите за резервацију Како до нас
>
> Погледајте рецензије на Гуглу
>
> Мислођин · Обреновац · Србија Откријте наш кутак
>
> Сваке среде — свако домаће јело 400 динара
>
> СРЕДА ИМА СВОЈ УКУС
>
> Средом се окупљамо за столом.
>
> Омиљени дан за домаћи ручак и добро друштво. Свратите и уживајте у укусима домаће кухиње.
>
> Сваке среде — свако домаће јело 400 динара
>
> За тачан избор јела распитајте се код нашег особља.
>
> Позовите за више информација
>
> НАША ПОНУДА
>
> Ресторан, смештај и прославе код Обреновца
>
> Погледајте јеловник, упознајте смештај и простор за прославе, па нам се јавите да договоримо ваш долазак.
>
> Ресторан домаће кухиње
>
> Домаћа јела и традиционални укуси за ручак у башти, на тераси или у сали. Погледајте јеловник са ценама.
>
> Погледајте јеловник ресторана
>
> Смештај у традиционалним магазама
>
> За ноћење или викенд предах погледајте магазе, фотографије и информације о доступности смештаја.
>
> Погледајте смештај у магазама
>
> Сала за прославе
>
> Породична окупљања у етно сали, уз меније, домаћу трпезу и договор о термину.
>
> Погледајте салу за прославе
>
> ЗАЈЕДНО У ПРИРОДИ
>
> Породични предах у природи близу Београда
>
> Животиње на имању, дечје игралиште и зелено двориште део су нашег сеоског амбијента. За излет са породицом или пријатељима упознајте Дукат кроз фотографије и јавите нам се за договор о посети.
>
> Упознајте животиње
>
> Пони Срећко
>
> Мали сусрет за велике осмехе — пони Срећко је увек занимљив малим истраживачима.
>
> Наш Дука
>
> Дука је наш кућни љубимац и део породице ДУКАТ. Један радознали поглед испод жутих колских точкова — и сеоски дан одмах постаје топлији.
>
> Козице
>
> Радознале козице су део нашег малог сеоског друштва.
>
> Мачке
>
> Нежни становници нашег села који лако освоје пажњу гостију.
>
> Голубови
>
> Застаните на тренутак и упознајте наше пернате комшије.
>
> Голубови — још један сусрет
>
> Још један поглед на голубове који употпуњују сеоски амбијент.
>
> ◇ Дечје игралиште за мале авантуре. Башта и тераса за породични предах.
>
> ◇ За љубитеље риболова, пецање је могуће у близини.
>
> МЕСТО ЗА ИГРУ
>
> Дечје игралиште
>
> Простор за игру, забаву и истраживање природе.
>
> Увећај
>
> Игра, смех и природа
>
> ИНСПИРАЦИЈА ЗА ВАШ ПРЕДАХ
>
> Погледајте наше имање
>
> Наш кутак у Мислођину и детаљи сеоског одмора. Откријте мир, природу и аутентичну атмосферу нашег имања.
>
> Увећај
>
> Добро дошли у ДУКАТ
>
> СВРАТИТЕ У МИСЛОЂИН
>
> Како до Етно села Дукат
>
> За резервацију стола, смештаја или договор о прослави позовите нас. Адресу и упутства за долазак пронађите испод.
>
> Где смо
>
> Оскара Давича 24 Мислођин 11500, Србија
>
> Чујемо се
>
> +381 64 005 0106
>
> Радно време
>
> Уторак–недеља 09:00–22:00
>
> Понедељак Затворено
>
> Д МИСЛОЂИН
>
> Мислођин, Србија
>
> Пут води до доброг друштва.
>
> Близу Обреновца и Београда
>
> Отворите Гугл мапе

**Linkovi i CTA u main sadržaju:**

| Anchor / naziv | Stvarni href | Vrsta |
| --- | --- | --- |
| Позовите за резервацију | tel:+381640050106 | Telefon / namera kontakta |
| Како до нас | https://www.google.com/maps/dir/?api=1&destination=%D0%95%D1%82%D0%BD%D0%BE%20%D1%81%D0%B5%D0%BB%D0%BE%20%D0%94%D1%83%D0%BA%D0%B0%D1%82%2C%20%D0%9E%D1%81%D0%BA%D0%B0%D1%80%D0%B0%20%D0%94%D0%B0%D0%B2%D0%B8%D1%87%D0%B0%2024%2C%20%D0%9C%D0%B8%D1%81%D0%BB%D0%BE%D1%92%D0%B8%D0%BD%2011500%2C%20%D0%A1%D1%80%D0%B1%D0%B8%D1%98%D0%B0 | Spoljni link |
| Погледајте рецензије на Гуглу | https://www.google.com/travel/hotels/entity/CgoIzNHHrP30wqQqEAE?gsas=1 | Spoljni link |
| Откријте наш кутак | ./restoran/ | Interni HTML link |
| Позовите за више информација | tel:+381640050106 | Telefon / namera kontakta |
| (ikonica bez tekstualne ekstrakcije) | /images/wednesday-poster-sharp-v2.webp | Interni HTML link |
| Погледајте јеловник ресторана | ./restoran/ | Interni HTML link |
| Погледајте смештај у магазама | ./smestaj/ | Interni HTML link |
| Погледајте салу за прославе | ./proslave/ | Interni HTML link |
| +381 64 005 0106 | tel:+381640050106 | Telefon / namera kontakta |
| Отворите Гугл мапе | https://www.google.com/maps/dir/?api=1&destination=%D0%95%D1%82%D0%BD%D0%BE%20%D1%81%D0%B5%D0%BB%D0%BE%20%D0%94%D1%83%D0%BA%D0%B0%D1%82%2C%20%D0%9E%D1%81%D0%BA%D0%B0%D1%80%D0%B0%20%D0%94%D0%B0%D0%B2%D0%B8%D1%87%D0%B0%2024%2C%20%D0%9C%D0%B8%D1%81%D0%BB%D0%BE%D1%92%D0%B8%D0%BD%2011500%2C%20%D0%A1%D1%80%D0%B1%D0%B8%D1%98%D0%B0 | Spoljni link |

Dugmad za galerije/tabs su JS kontrole, ne nove indeksabilne stranice. Tel CTA ne potvrđuje realizovan poziv ili rezervaciju.

**Slike i alt atributi u trenutnom HTML-u (uključujući deljeni header/footer):**

| Izvor | Alt — tačna vrednost | Loading |
| --- | --- | --- |
| images/dukat-logo-enhanced.png | Етно село Дукат | eager |
| images/dukat-banner-optimized.webp | Етно село Дукат у Мислођину код Обреновца — поглед на имање. | eager |
| images/wednesday-poster-sharp-v2.webp | Плакат Етно села Дукат: среда је дан за домаћу кухињу, домаћа кувана јела по 400 динара. За данашњи избор јела позовите +381 64 005 0106. | lazy |
| images/restaurant-highlight-card.png | Домаћа пита на столу у башти Етно села ДУКАТ. | lazy |
| images/magaza-2.png | Плава традиционална кућица Магазе 2 у зеленом дворишту. | lazy |
| images/celebration-hall-wide.jpg | Сала за прославе Етно села ДУКАТ са свечано постављеним столовима и традиционалним украсима. | lazy |
| images/animal-pony-reference-crop.png | Пони Срећко поред дрвене ограде у сеоском амбијенту. | lazy |
| images/animal-duka.png | Пас Дука у црвеном џемперићу одмара на трави између жутих точкова дрвених кола. | lazy |
| images/animal-goats-real.jpg | Две козице у ограђеном делу Етно села ДУКАТ. | lazy |
| images/animal-cats-real.jpg | Мачка са мачићима у дрвеној клупици са знаком Етно села ДУКАТ. | lazy |
| images/animal-pigeon-real-1.jpg | Бели голуб у голубарнику Етно села ДУКАТ. | lazy |
| images/animal-pigeon-real-2.jpg | Бело-црни голуб у голубарнику Етно села ДУКАТ. | lazy |
| images/playground-chair-drawing.jpg | (prazan — dekorativno/prateće) | lazy |
| images/playground-2.jpg | (prazan — dekorativno/prateće) | lazy |
| images/playground-1.jpg | Деца на трамполини и дрвена љуљашка на игралишту Етно села ДУКАТ. | lazy |
| images/dukat-fotografija-08.jpg | (prazan — dekorativno/prateće) | lazy |
| images/magaza-1.png | (prazan — dekorativno/prateće) | lazy |
| images/retouched/stay-gallery-courtyard-sign-natural-v1.png | Двориште Етно села ДУКАТ са дрвеним знаком и каменом стазом. | lazy |
| images/dukat-logo-enhanced.png | Етно село Дукат | eager |

**Structured Data — stvarno generisani graph:** Restaurant + LodgingBusiness, WebSite, WebPage. Top-level dupli ID-evi: 0. Stabilni biznis se očekivano ponavlja istim @id između stranica.

**Prethodni schema tipovi:** Restaurant + LodgingBusiness, WebSite, WebPage.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": [
        "Restaurant",
        "LodgingBusiness"
      ],
      "@id": "https://etnoselodukat.rs/#business",
      "name": "Етно село Дукат",
      "alternateName": "Etno selo Dukat",
      "description": "Етно село у Мислођину код Обреновца: ресторан домаће кухиње, смештај у магазама и сала за прославе.",
      "telephone": "+381640050106",
      "email": "karatedubica@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Оскара Давича 24",
        "addressLocality": "Мислођин",
        "addressRegion": "Обреновац, Београд",
        "postalCode": "11500",
        "addressCountry": "RS"
      },
      "servesCuisine": "Српска домаћа кухиња",
      "hasMap": "https://www.google.com/maps/dir/?api=1&destination=%D0%95%D1%82%D0%BD%D0%BE%20%D1%81%D0%B5%D0%BB%D0%BE%20%D0%94%D1%83%D0%BA%D0%B0%D1%82%2C%20%D0%9E%D1%81%D0%BA%D0%B0%D1%80%D0%B0%20%D0%94%D0%B0%D0%B2%D0%B8%D1%87%D0%B0%2024%2C%20%D0%9C%D0%B8%D1%81%D0%BB%D0%BE%D1%92%D0%B8%D0%BD%2011500%2C%20%D0%A1%D1%80%D0%B1%D0%B8%D1%98%D0%B0",
      "sameAs": [
        "https://www.instagram.com/etnoselodukat/",
        "https://www.tiktok.com/@etno.selo.dukat"
      ],
      "image": "https://etnoselodukat.rs/images/optimized/dukat-banner-optimized-b11e2f362b-1186.webp",
      "url": "https://etnoselodukat.rs/",
      "hasMenu": {
        "@id": "https://etnoselodukat.rs/restoran/#menu-prikaz"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "https://schema.org/Tuesday",
            "https://schema.org/Wednesday",
            "https://schema.org/Thursday",
            "https://schema.org/Friday",
            "https://schema.org/Saturday",
            "https://schema.org/Sunday"
          ],
          "opens": "09:00",
          "closes": "22:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "https://schema.org/Monday"
          ],
          "opens": "00:00",
          "closes": "00:00"
        }
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://etnoselodukat.rs/#website",
      "name": "Етно село Дукат",
      "inLanguage": "sr-Cyrl",
      "publisher": {
        "@id": "https://etnoselodukat.rs/#business"
      },
      "url": "https://etnoselodukat.rs/"
    },
    {
      "@type": "WebPage",
      "@id": "https://etnoselodukat.rs/#webpage",
      "name": "Етно село Дукат – ресторан и смештај код Обреновца",
      "description": "Посетите Етно село Дукат у Мислођину код Обреновца. Домаћа кухиња, смештај у традиционалним магазама и сала за прославе. Позовите за резервације.",
      "inLanguage": "sr-Cyrl",
      "isPartOf": {
        "@id": "https://etnoselodukat.rs/#website"
      },
      "about": {
        "@id": "https://etnoselodukat.rs/#business"
      },
      "mainEntity": {
        "@id": "https://etnoselodukat.rs/#business"
      },
      "url": "https://etnoselodukat.rs/"
    }
  ]
}
```

### 2.2. /restoran/

**Primarne teme:** Restoran Mislođin; restoran Obrenovac. **Sekundarne:** Etno restoran; domaća kuhinja; porodični ručak u prirodi. Ovo je analitičko mapiranje, ne meta keywords tag.

| Element | Baseline 02.12. | Trenutni finalni build |
| --- | --- | --- |
| Title | Restoran domaće kuhinje Obrenovac \| Етно село Дукат | Етно ресторан у Мислођину код Обреновца \| Дукат |
| Description | Ресторан Етно село Дукат у Мислођину код Обреновца, близу Београда. Домаћа кухиња, јеловник, башта и тераса. Средом домаћа јела по 400 динара. | Домаћа кухиња у Етно селу Дукат у Мислођину код Обреновца. Погледајте јеловник са ценама и позовите за резервацију стола. |
| Canonical | https://etnoselodukat.rs/restoran/ | https://etnoselodukat.rs/restoran/ |
| H1 | Ресторан домаће кухиње код Обреновца. | Етно ресторан домаће кухиње у Мислођину |
| HTML bytes | 41534 | 70539 |
| Prerender | true | true |
| Broj title / description / canonical / H1 | Baseline inventar + početna verifikacija | 1 / 1 / 1 / 1 |
| Lang | <html lang="sr"> | sr |
| Robots | Pogledati prethodnu metadata evidenciju | index, follow, max-image-preview:large |
| Produkcijski title u ovoj proveri | — | Restoran domaće kuhinje Obrenovac \| Етно село Дукат |

**Kompletna prethodna H1–H3 struktura:**

- H1: Ресторан домаће кухиње код Обреновца.
- H2: Наш јеловник
- H3: Доручак
- H3: Предјело
- H3: Са роштиља
- H3: Из воде
- H3: Јела са жара и из воде
- H3: Пилетина
- H2: Специјалитети наше кухиње
- H2: Средом се окупљамо за столом.
- H2: Лепо је кад нам дођете.
- H3: Где смо
- H3: Чујемо се
- H3: Радно време
- H3: Пут води до доброг друштва.

**Kompletna trenutna H1–H3 struktura:**

- H1: Етно ресторан домаће кухиње у Мислођину
- H2: Јеловник ресторана
- H3: Доручак
- H3: Предјело
- H3: Са роштиља
- H3: Из воде
- H3: Јела са жара и из воде
- H3: Пилетина
- H2: Специјалитети домаће кухиње
- H2: Ручак у природи код Обреновца
- H3: Ручак у башти, на тераси или у сали
- H2: Домаћа јела средом
- H2: Резервације и долазак
- H3: Где смо
- H3: Чујемо се
- H3: Радно време
- H3: Пут води до доброг друштва.

**Trenutni Open Graph i Twitter tagovi, tačne vrednosti:**

| Tag | Content |
| --- | --- |
| og:title | Етно ресторан у Мислођину код Обреновца \| Дукат |
| og:description | Домаћа кухиња у Етно селу Дукат у Мислођину код Обреновца. Погледајте јеловник са ценама и позовите за резервацију стола. |
| og:type | website |
| og:site_name | Етно село Дукат |
| og:locale | sr_RS |
| twitter:card | summary_large_image |
| twitter:title | Етно ресторан у Мислођину код Обреновца \| Дукат |
| twitter:description | Домаћа кухиња у Етно селу Дукат у Мислођину код Обреновца. Погледајте јеловник са ценама и позовите за резервацију стола. |
| og:url | https://etnoselodukat.rs/restoran/ |
| og:image | https://etnoselodukat.rs/images/optimized/celebration-hall-wide-6d8f435eff-1086.webp |
| og:image:alt | Етно село Дукат |
| twitter:image | https://etnoselodukat.rs/images/optimized/celebration-hall-wide-6d8f435eff-1086.webp |

**Stvarni sadržaj u main HTML-u:**

> РЕСТОРАН · ЕТНО СЕЛО ДУКАТ
>
> Етно ресторан домаће кухиње у Мислођину
>
> Ресторан Етно села Дукат налази се у Мислођину код Обреновца, близу Београда. Традиционална српска кухиња, башта и тераса део су нашег сеоског амбијента за породични ручак или дружење са пријатељима.
>
> Јеловник ресторана
>
> Од првог залогаја до дугог ручка.
>
> Домаћински уранак Доручак и предјела
>
> Мегдан на жару Са роштиља и из воде
>
> Хајдучка трпеза Испод сача и пилетина
>
> Цене су у динарима · РСД
>
> Доручак
>
> Колубарски доручак
>
> Ћевапи, 3 јаја, парадајз, сир, лук, помфрит
>
> 580,00
>
> Дукат доручак
>
> Кобасице, пилетина, 3 јаја, пох. качкаваљ, сенф, парадајз
>
> 550,00
>
> Српски доручак
>
> 4 јаја, сланина, сир, парадајз
>
> 450,00
>
> Омлет са сланином
>
> 3 јаја, сланина, сир, парадајз
>
> 400,00
>
> Омлет са поврћем
>
> 3 јаја, печурке, тиквице, паприка, сир, парадајз
>
> 420,00
>
> Домаћински доручак
>
> Пршут, кулен, прженице, кајмак, сир, парадајз
>
> 480,00
>
> Краљевски доручак
>
> Уштипци, пршут, кајмак, џем
>
> 450,00
>
> Слане палачинке
>
> Кулен, пршут, будимска, качкаваљ, кечап
>
> 450,00
>
> Предјело
>
> Поховани качкаваљ
>
> 550,00
>
> Печурке на жару
>
> 450,00
>
> Пуњене печурке
>
> 510,00
>
> Уштипци
>
> 280,00
>
> Кајмак
>
> 350,00
>
> Зрели сир
>
> 300,00
>
> Кулен
>
> 270,00
>
> Пршут
>
> 350,00
>
> Штит 9 Југовића
>
> 1.800,00
>
> Цене су у динарима · РСД
>
> Са роштиља
>
> Бањалучки ћевапи 300 г
>
> 990,00
>
> Бањалучки ћевапи 150 г
>
> 620,00
>
> Српски ћевапи 300 г
>
> 980,00
>
> Српски ћевапи 150 г
>
> 610,00
>
> Ћевапи на кајмаку 300 г
>
> 1.100,00
>
> Пљескавица 300 г
>
> 970,00
>
> Пљескавица 200 г
>
> 700,00
>
> Дукат пљескавица 300 г
>
> 1.080,00
>
> Димљене кобасице 300 г
>
> 920,00
>
> Димљена вешалица 300 г
>
> 1.050,00
>
> Мешано месо 1 кг
>
> 2.300,00
>
> Гозба цара Душана 1,2 кг
>
> 2.850,00
>
> Из воде
>
> Смуђ 1 кг
>
> 3.100,00
>
> Пастрмка 300 г
>
> 900,00
>
> Филе пастрмке 300 г
>
> 1.350,00
>
> Шаран у кукурузном брашну
>
> 1.100,00
>
> Лигње на жару 300 г
>
> 1.550,00
>
> Лигње фритане 300 г
>
> 1.550,00
>
> Цене су у динарима · РСД
>
> Јела са жара и из воде
>
> Телетина испод сача 300 г
>
> 1.600,00
>
> Јагњетина испод сача 300 г
>
> 1.700,00
>
> Свињски врат испод сача 300 г
>
> 1.350,00
>
> Свињска ребра испод сача 300 г
>
> 1.350,00
>
> Медаљони дукат 300 г
>
> Свињски медаљони, неутрална павлака, димљени качкаваљ
>
> 1.200,00
>
> Медаљони са печуркама 300 г
>
> Свињски медаљони, печурке, неутрална павлака, сенф
>
> 1.250,00
>
> Карађорђева 200 г
>
> 880,00
>
> Карађорђева 400 г
>
> 1.500,00
>
> Бечка шницла 300 г
>
> 1.150,00
>
> Пилетина
>
> Пилећи филе 300 г
>
> 850,00
>
> Пилетина дукат 300 г
>
> Пилетина, неутрална павлака, пршут, качкаваљ, помфрит
>
> 980,00
>
> 4 сира пилетина 300 г
>
> 970,00
>
> Поховани пилећи штапићи 300 г
>
> 920,00
>
> Салтимбока 300 г
>
> Пилетина, пршут, неутрална павлака, босиљак, помфрит
>
> 990,00
>
> Димљена крилца 500 г
>
> 850,00
>
> Шумска пилетина 300 г
>
> Пилетина, печурке, тиквице, неутрална павлака, помфрит
>
> 980,00
>
> Погледајте оригинални јеловник Позовите за резервацију
>
> ❈
>
> Специјалитети домаће кухиње
>
> У нашем јеловнику су доручак и предјела, јела са роштиља, специјалитети испод сача и риба. Погледајте фотографије хране, а избор јела, порције и цене проверите у јеловнику.
>
> Увећај
>
> Мезе за заједнички сто
>
> Ручак у природи код Обреновца
>
> Ако из Обреновца или Београда планирате породични излет и ручак ван градске вреве, упознајте наш кутак у Мислођину. Оброк у ресторану можете повезати са временом проведеним у дворишту, уз башту и дечје игралиште на имању.
>
> Ручак у башти, на тераси или у сали
>
> За домаћу храну и разговор са породицом или пријатељима на располагању су башта, тераса и ресторанска сала. Позовите нас да проверите слободан сто и договорите долазак за ваш број гостију.
>
> За окупљање поводом посебне прилике погледајте салу и понуду за прославе .
>
> Ако желите да продужите предах, погледајте смештај у традиционалним магазама .
>
> За резервацију стола и упутства за долазак отворите контакт и локацију .
>
> СРЕДА ИМА СВОЈ УКУС
>
> Домаћа јела средом
>
> Омиљени дан за домаћи ручак и добро друштво. Свратите и уживајте у укусима домаће кухиње.
>
> Пре доласка позовите нас и потврдите актуелност понуде средом, цену и избор доступних јела.
>
> Сваке среде — свако домаће јело 400 динара
>
> За тачан избор јела распитајте се код нашег особља.
>
> Позовите за више информација
>
> СВРАТИТЕ У МИСЛОЂИН
>
> Резервације и долазак
>
> За резервацију стола позовите нас и наведите датум доласка и број гостију. Ресторан се налази у Мислођину; за долазак отворите упутства на Гугл мапама.
>
> Где смо
>
> Оскара Давича 24 Мислођин 11500, Србија
>
> Чујемо се
>
> +381 64 005 0106
>
> Радно време
>
> Уторак–недеља 09:00–22:00
>
> Понедељак Затворено
>
> Д МИСЛОЂИН
>
> Мислођин, Србија
>
> Пут води до доброг друштва.
>
> Близу Обреновца и Београда
>
> Отворите Гугл мапе

**Linkovi i CTA u main sadržaju:**

| Anchor / naziv | Stvarni href | Vrsta |
| --- | --- | --- |
| Погледајте оригинални јеловник | /images/menu-domacinski-uranak.png | Interni HTML link |
| Позовите за резервацију | tel:+381640050106 | Telefon / namera kontakta |
| погледајте салу и понуду за прославе | /proslave/ | Interni HTML link |
| погледајте смештај у традиционалним магазама | /smestaj/ | Interni HTML link |
| контакт и локацију | /kontakt/ | Interni HTML link |
| Позовите за више информација | tel:+381640050106 | Telefon / namera kontakta |
| (ikonica bez tekstualne ekstrakcije) | /images/wednesday-poster-sharp-v2.webp | Interni HTML link |
| +381 64 005 0106 | tel:+381640050106 | Telefon / namera kontakta |
| Отворите Гугл мапе | https://www.google.com/maps/dir/?api=1&destination=%D0%95%D1%82%D0%BD%D0%BE%20%D1%81%D0%B5%D0%BB%D0%BE%20%D0%94%D1%83%D0%BA%D0%B0%D1%82%2C%20%D0%9E%D1%81%D0%BA%D0%B0%D1%80%D0%B0%20%D0%94%D0%B0%D0%B2%D0%B8%D1%87%D0%B0%2024%2C%20%D0%9C%D0%B8%D1%81%D0%BB%D0%BE%D1%92%D0%B8%D0%BD%2011500%2C%20%D0%A1%D1%80%D0%B1%D0%B8%D1%98%D0%B0 | Spoljni link |

Dugmad za galerije/tabs su JS kontrole, ne nove indeksabilne stranice. Tel CTA ne potvrđuje realizovan poziv ili rezervaciju.

**Slike i alt atributi u trenutnom HTML-u (uključujući deljeni header/footer):**

| Izvor | Alt — tačna vrednost | Loading |
| --- | --- | --- |
| images/dukat-logo-enhanced.png | Етно село Дукат | eager |
| images/food/lettuce-salad.png | (prazan — dekorativno/prateće) | lazy |
| images/food/lamb-ribs.png | (prazan — dekorativno/prateće) | lazy |
| images/food/charcuterie-platter.png | Мезе постављено на карираном столњаку. | lazy |
| images/wednesday-poster-sharp-v2.webp | Плакат Етно села Дукат: среда је дан за домаћу кухињу, домаћа кувана јела по 400 динара. За данашњи избор јела позовите +381 64 005 0106. | lazy |
| images/dukat-logo-enhanced.png | Етно село Дукат | eager |

**Structured Data — stvarno generisani graph:** Restaurant + LodgingBusiness, WebSite, WebPage, BreadcrumbList, Menu. Top-level dupli ID-evi: 0. Stabilni biznis se očekivano ponavlja istim @id između stranica.

**Prethodni schema tipovi:** Restaurant + LodgingBusiness, WebSite, WebPage, BreadcrumbList.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": [
        "Restaurant",
        "LodgingBusiness"
      ],
      "@id": "https://etnoselodukat.rs/#business",
      "name": "Етно село Дукат",
      "alternateName": "Etno selo Dukat",
      "description": "Етно село у Мислођину код Обреновца: ресторан домаће кухиње, смештај у магазама и сала за прославе.",
      "telephone": "+381640050106",
      "email": "karatedubica@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Оскара Давича 24",
        "addressLocality": "Мислођин",
        "addressRegion": "Обреновац, Београд",
        "postalCode": "11500",
        "addressCountry": "RS"
      },
      "servesCuisine": "Српска домаћа кухиња",
      "hasMap": "https://www.google.com/maps/dir/?api=1&destination=%D0%95%D1%82%D0%BD%D0%BE%20%D1%81%D0%B5%D0%BB%D0%BE%20%D0%94%D1%83%D0%BA%D0%B0%D1%82%2C%20%D0%9E%D1%81%D0%BA%D0%B0%D1%80%D0%B0%20%D0%94%D0%B0%D0%B2%D0%B8%D1%87%D0%B0%2024%2C%20%D0%9C%D0%B8%D1%81%D0%BB%D0%BE%D1%92%D0%B8%D0%BD%2011500%2C%20%D0%A1%D1%80%D0%B1%D0%B8%D1%98%D0%B0",
      "sameAs": [
        "https://www.instagram.com/etnoselodukat/",
        "https://www.tiktok.com/@etno.selo.dukat"
      ],
      "image": "https://etnoselodukat.rs/images/optimized/celebration-hall-wide-6d8f435eff-1086.webp",
      "url": "https://etnoselodukat.rs/",
      "hasMenu": {
        "@id": "https://etnoselodukat.rs/restoran/#menu-prikaz"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "https://schema.org/Tuesday",
            "https://schema.org/Wednesday",
            "https://schema.org/Thursday",
            "https://schema.org/Friday",
            "https://schema.org/Saturday",
            "https://schema.org/Sunday"
          ],
          "opens": "09:00",
          "closes": "22:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "https://schema.org/Monday"
          ],
          "opens": "00:00",
          "closes": "00:00"
        }
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://etnoselodukat.rs/#website",
      "name": "Етно село Дукат",
      "inLanguage": "sr-Cyrl",
      "publisher": {
        "@id": "https://etnoselodukat.rs/#business"
      },
      "url": "https://etnoselodukat.rs/"
    },
    {
      "@type": "WebPage",
      "@id": "https://etnoselodukat.rs/restoran/#webpage",
      "name": "Етно ресторан у Мислођину код Обреновца | Дукат",
      "description": "Домаћа кухиња у Етно селу Дукат у Мислођину код Обреновца. Погледајте јеловник са ценама и позовите за резервацију стола.",
      "inLanguage": "sr-Cyrl",
      "isPartOf": {
        "@id": "https://etnoselodukat.rs/#website"
      },
      "about": {
        "@id": "https://etnoselodukat.rs/#business"
      },
      "mainEntity": {
        "@id": "https://etnoselodukat.rs/#business"
      },
      "url": "https://etnoselodukat.rs/restoran/",
      "breadcrumb": {
        "@id": "https://etnoselodukat.rs/restoran/#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://etnoselodukat.rs/restoran/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Почетна",
          "item": "https://etnoselodukat.rs/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Ресторан",
          "item": "https://etnoselodukat.rs/restoran/"
        }
      ]
    },
    {
      "@type": "Menu",
      "@id": "https://etnoselodukat.rs/restoran/#menu-prikaz",
      "name": "Јеловник ресторана",
      "url": "https://etnoselodukat.rs/restoran/#menu-prikaz",
      "inLanguage": "sr-Cyrl",
      "about": {
        "@id": "https://etnoselodukat.rs/#business"
      },
      "hasMenuSection": [
        {
          "@type": "MenuSection",
          "@id": "https://etnoselodukat.rs/restoran/#menu-section-uranak",
          "name": "Домаћински уранак",
          "description": "Доручак и предјела",
          "hasMenuSection": [
            {
              "@type": "MenuSection",
              "@id": "https://etnoselodukat.rs/restoran/#menu-section-uranak-%D0%94%D0%BE%D1%80%D1%83%D1%87%D0%B0%D0%BA",
              "name": "Доручак",
              "hasMenuItem": [
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-uranak-%D0%94%D0%BE%D1%80%D1%83%D1%87%D0%B0%D0%BA-%D0%9A%D0%BE%D0%BB%D1%83%D0%B1%D0%B0%D1%80%D1%81%D0%BA%D0%B8%20%D0%B4%D0%BE%D1%80%D1%83%D1%87%D0%B0%D0%BA",
                  "name": "Колубарски доручак",
                  "description": "Ћевапи, 3 јаја, парадајз, сир, лук, помфрит",
                  "offers": {
                    "@type": "Offer",
                    "price": 580,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-uranak-%D0%94%D0%BE%D1%80%D1%83%D1%87%D0%B0%D0%BA-%D0%94%D1%83%D0%BA%D0%B0%D1%82%20%D0%B4%D0%BE%D1%80%D1%83%D1%87%D0%B0%D0%BA",
                  "name": "Дукат доручак",
                  "description": "Кобасице, пилетина, 3 јаја, пох. качкаваљ, сенф, парадајз",
                  "offers": {
                    "@type": "Offer",
                    "price": 550,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-uranak-%D0%94%D0%BE%D1%80%D1%83%D1%87%D0%B0%D0%BA-%D0%A1%D1%80%D0%BF%D1%81%D0%BA%D0%B8%20%D0%B4%D0%BE%D1%80%D1%83%D1%87%D0%B0%D0%BA",
                  "name": "Српски доручак",
                  "description": "4 јаја, сланина, сир, парадајз",
                  "offers": {
                    "@type": "Offer",
                    "price": 450,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-uranak-%D0%94%D0%BE%D1%80%D1%83%D1%87%D0%B0%D0%BA-%D0%9E%D0%BC%D0%BB%D0%B5%D1%82%20%D1%81%D0%B0%20%D1%81%D0%BB%D0%B0%D0%BD%D0%B8%D0%BD%D0%BE%D0%BC",
                  "name": "Омлет са сланином",
                  "description": "3 јаја, сланина, сир, парадајз",
                  "offers": {
                    "@type": "Offer",
                    "price": 400,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-uranak-%D0%94%D0%BE%D1%80%D1%83%D1%87%D0%B0%D0%BA-%D0%9E%D0%BC%D0%BB%D0%B5%D1%82%20%D1%81%D0%B0%20%D0%BF%D0%BE%D0%B2%D1%80%D1%9B%D0%B5%D0%BC",
                  "name": "Омлет са поврћем",
                  "description": "3 јаја, печурке, тиквице, паприка, сир, парадајз",
                  "offers": {
                    "@type": "Offer",
                    "price": 420,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-uranak-%D0%94%D0%BE%D1%80%D1%83%D1%87%D0%B0%D0%BA-%D0%94%D0%BE%D0%BC%D0%B0%D1%9B%D0%B8%D0%BD%D1%81%D0%BA%D0%B8%20%D0%B4%D0%BE%D1%80%D1%83%D1%87%D0%B0%D0%BA",
                  "name": "Домаћински доручак",
                  "description": "Пршут, кулен, прженице, кајмак, сир, парадајз",
                  "offers": {
                    "@type": "Offer",
                    "price": 480,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-uranak-%D0%94%D0%BE%D1%80%D1%83%D1%87%D0%B0%D0%BA-%D0%9A%D1%80%D0%B0%D1%99%D0%B5%D0%B2%D1%81%D0%BA%D0%B8%20%D0%B4%D0%BE%D1%80%D1%83%D1%87%D0%B0%D0%BA",
                  "name": "Краљевски доручак",
                  "description": "Уштипци, пршут, кајмак, џем",
                  "offers": {
                    "@type": "Offer",
                    "price": 450,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-uranak-%D0%94%D0%BE%D1%80%D1%83%D1%87%D0%B0%D0%BA-%D0%A1%D0%BB%D0%B0%D0%BD%D0%B5%20%D0%BF%D0%B0%D0%BB%D0%B0%D1%87%D0%B8%D0%BD%D0%BA%D0%B5",
                  "name": "Слане палачинке",
                  "description": "Кулен, пршут, будимска, качкаваљ, кечап",
                  "offers": {
                    "@type": "Offer",
                    "price": 450,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                }
              ]
            },
            {
              "@type": "MenuSection",
              "@id": "https://etnoselodukat.rs/restoran/#menu-section-uranak-%D0%9F%D1%80%D0%B5%D0%B4%D1%98%D0%B5%D0%BB%D0%BE",
              "name": "Предјело",
              "hasMenuItem": [
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-uranak-%D0%9F%D1%80%D0%B5%D0%B4%D1%98%D0%B5%D0%BB%D0%BE-%D0%9F%D0%BE%D1%85%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%20%D0%BA%D0%B0%D1%87%D0%BA%D0%B0%D0%B2%D0%B0%D1%99",
                  "name": "Поховани качкаваљ",
                  "offers": {
                    "@type": "Offer",
                    "price": 550,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-uranak-%D0%9F%D1%80%D0%B5%D0%B4%D1%98%D0%B5%D0%BB%D0%BE-%D0%9F%D0%B5%D1%87%D1%83%D1%80%D0%BA%D0%B5%20%D0%BD%D0%B0%20%D0%B6%D0%B0%D1%80%D1%83",
                  "name": "Печурке на жару",
                  "offers": {
                    "@type": "Offer",
                    "price": 450,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-uranak-%D0%9F%D1%80%D0%B5%D0%B4%D1%98%D0%B5%D0%BB%D0%BE-%D0%9F%D1%83%D1%9A%D0%B5%D0%BD%D0%B5%20%D0%BF%D0%B5%D1%87%D1%83%D1%80%D0%BA%D0%B5",
                  "name": "Пуњене печурке",
                  "offers": {
                    "@type": "Offer",
                    "price": 510,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-uranak-%D0%9F%D1%80%D0%B5%D0%B4%D1%98%D0%B5%D0%BB%D0%BE-%D0%A3%D1%88%D1%82%D0%B8%D0%BF%D1%86%D0%B8",
                  "name": "Уштипци",
                  "offers": {
                    "@type": "Offer",
                    "price": 280,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-uranak-%D0%9F%D1%80%D0%B5%D0%B4%D1%98%D0%B5%D0%BB%D0%BE-%D0%9A%D0%B0%D1%98%D0%BC%D0%B0%D0%BA",
                  "name": "Кајмак",
                  "offers": {
                    "@type": "Offer",
                    "price": 350,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-uranak-%D0%9F%D1%80%D0%B5%D0%B4%D1%98%D0%B5%D0%BB%D0%BE-%D0%97%D1%80%D0%B5%D0%BB%D0%B8%20%D1%81%D0%B8%D1%80",
                  "name": "Зрели сир",
                  "offers": {
                    "@type": "Offer",
                    "price": 300,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-uranak-%D0%9F%D1%80%D0%B5%D0%B4%D1%98%D0%B5%D0%BB%D0%BE-%D0%9A%D1%83%D0%BB%D0%B5%D0%BD",
                  "name": "Кулен",
                  "offers": {
                    "@type": "Offer",
                    "price": 270,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-uranak-%D0%9F%D1%80%D0%B5%D0%B4%D1%98%D0%B5%D0%BB%D0%BE-%D0%9F%D1%80%D1%88%D1%83%D1%82",
                  "name": "Пршут",
                  "offers": {
                    "@type": "Offer",
                    "price": 350,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-uranak-%D0%9F%D1%80%D0%B5%D0%B4%D1%98%D0%B5%D0%BB%D0%BE-%D0%A8%D1%82%D0%B8%D1%82%209%20%D0%88%D1%83%D0%B3%D0%BE%D0%B2%D0%B8%D1%9B%D0%B0",
                  "name": "Штит 9 Југовића",
                  "offers": {
                    "@type": "Offer",
                    "price": 1800,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                }
              ]
            }
          ]
        },
        {
          "@type": "MenuSection",
          "@id": "https://etnoselodukat.rs/restoran/#menu-section-megdan",
          "name": "Мегдан на жару",
          "description": "Са роштиља и из воде",
          "hasMenuSection": [
            {
              "@type": "MenuSection",
              "@id": "https://etnoselodukat.rs/restoran/#menu-section-megdan-%D0%A1%D0%B0%20%D1%80%D0%BE%D1%88%D1%82%D0%B8%D1%99%D0%B0",
              "name": "Са роштиља",
              "hasMenuItem": [
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-megdan-%D0%A1%D0%B0%20%D1%80%D0%BE%D1%88%D1%82%D0%B8%D1%99%D0%B0-%D0%91%D0%B0%D1%9A%D0%B0%D0%BB%D1%83%D1%87%D0%BA%D0%B8%20%D1%9B%D0%B5%D0%B2%D0%B0%D0%BF%D0%B8-300%20%D0%B3",
                  "name": "Бањалучки ћевапи",
                  "description": "300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 990,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-megdan-%D0%A1%D0%B0%20%D1%80%D0%BE%D1%88%D1%82%D0%B8%D1%99%D0%B0-%D0%91%D0%B0%D1%9A%D0%B0%D0%BB%D1%83%D1%87%D0%BA%D0%B8%20%D1%9B%D0%B5%D0%B2%D0%B0%D0%BF%D0%B8-150%20%D0%B3",
                  "name": "Бањалучки ћевапи",
                  "description": "150 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 620,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-megdan-%D0%A1%D0%B0%20%D1%80%D0%BE%D1%88%D1%82%D0%B8%D1%99%D0%B0-%D0%A1%D1%80%D0%BF%D1%81%D0%BA%D0%B8%20%D1%9B%D0%B5%D0%B2%D0%B0%D0%BF%D0%B8-300%20%D0%B3",
                  "name": "Српски ћевапи",
                  "description": "300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 980,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-megdan-%D0%A1%D0%B0%20%D1%80%D0%BE%D1%88%D1%82%D0%B8%D1%99%D0%B0-%D0%A1%D1%80%D0%BF%D1%81%D0%BA%D0%B8%20%D1%9B%D0%B5%D0%B2%D0%B0%D0%BF%D0%B8-150%20%D0%B3",
                  "name": "Српски ћевапи",
                  "description": "150 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 610,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-megdan-%D0%A1%D0%B0%20%D1%80%D0%BE%D1%88%D1%82%D0%B8%D1%99%D0%B0-%D0%8B%D0%B5%D0%B2%D0%B0%D0%BF%D0%B8%20%D0%BD%D0%B0%20%D0%BA%D0%B0%D1%98%D0%BC%D0%B0%D0%BA%D1%83-300%20%D0%B3",
                  "name": "Ћевапи на кајмаку",
                  "description": "300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 1100,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-megdan-%D0%A1%D0%B0%20%D1%80%D0%BE%D1%88%D1%82%D0%B8%D1%99%D0%B0-%D0%9F%D1%99%D0%B5%D1%81%D0%BA%D0%B0%D0%B2%D0%B8%D1%86%D0%B0-300%20%D0%B3",
                  "name": "Пљескавица",
                  "description": "300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 970,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-megdan-%D0%A1%D0%B0%20%D1%80%D0%BE%D1%88%D1%82%D0%B8%D1%99%D0%B0-%D0%9F%D1%99%D0%B5%D1%81%D0%BA%D0%B0%D0%B2%D0%B8%D1%86%D0%B0-200%20%D0%B3",
                  "name": "Пљескавица",
                  "description": "200 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 700,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-megdan-%D0%A1%D0%B0%20%D1%80%D0%BE%D1%88%D1%82%D0%B8%D1%99%D0%B0-%D0%94%D1%83%D0%BA%D0%B0%D1%82%20%D0%BF%D1%99%D0%B5%D1%81%D0%BA%D0%B0%D0%B2%D0%B8%D1%86%D0%B0-300%20%D0%B3",
                  "name": "Дукат пљескавица",
                  "description": "300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 1080,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-megdan-%D0%A1%D0%B0%20%D1%80%D0%BE%D1%88%D1%82%D0%B8%D1%99%D0%B0-%D0%94%D0%B8%D0%BC%D1%99%D0%B5%D0%BD%D0%B5%20%D0%BA%D0%BE%D0%B1%D0%B0%D1%81%D0%B8%D1%86%D0%B5-300%20%D0%B3",
                  "name": "Димљене кобасице",
                  "description": "300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 920,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-megdan-%D0%A1%D0%B0%20%D1%80%D0%BE%D1%88%D1%82%D0%B8%D1%99%D0%B0-%D0%94%D0%B8%D0%BC%D1%99%D0%B5%D0%BD%D0%B0%20%D0%B2%D0%B5%D1%88%D0%B0%D0%BB%D0%B8%D1%86%D0%B0-300%20%D0%B3",
                  "name": "Димљена вешалица",
                  "description": "300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 1050,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-megdan-%D0%A1%D0%B0%20%D1%80%D0%BE%D1%88%D1%82%D0%B8%D1%99%D0%B0-%D0%9C%D0%B5%D1%88%D0%B0%D0%BD%D0%BE%20%D0%BC%D0%B5%D1%81%D0%BE-1%20%D0%BA%D0%B3",
                  "name": "Мешано месо",
                  "description": "1 кг",
                  "offers": {
                    "@type": "Offer",
                    "price": 2300,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-megdan-%D0%A1%D0%B0%20%D1%80%D0%BE%D1%88%D1%82%D0%B8%D1%99%D0%B0-%D0%93%D0%BE%D0%B7%D0%B1%D0%B0%20%D1%86%D0%B0%D1%80%D0%B0%20%D0%94%D1%83%D1%88%D0%B0%D0%BD%D0%B0-1%2C2%20%D0%BA%D0%B3",
                  "name": "Гозба цара Душана",
                  "description": "1,2 кг",
                  "offers": {
                    "@type": "Offer",
                    "price": 2850,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                }
              ]
            },
            {
              "@type": "MenuSection",
              "@id": "https://etnoselodukat.rs/restoran/#menu-section-megdan-%D0%98%D0%B7%20%D0%B2%D0%BE%D0%B4%D0%B5",
              "name": "Из воде",
              "hasMenuItem": [
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-megdan-%D0%98%D0%B7%20%D0%B2%D0%BE%D0%B4%D0%B5-%D0%A1%D0%BC%D1%83%D1%92-1%20%D0%BA%D0%B3",
                  "name": "Смуђ",
                  "description": "1 кг",
                  "offers": {
                    "@type": "Offer",
                    "price": 3100,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-megdan-%D0%98%D0%B7%20%D0%B2%D0%BE%D0%B4%D0%B5-%D0%9F%D0%B0%D1%81%D1%82%D1%80%D0%BC%D0%BA%D0%B0-300%20%D0%B3",
                  "name": "Пастрмка",
                  "description": "300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 900,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-megdan-%D0%98%D0%B7%20%D0%B2%D0%BE%D0%B4%D0%B5-%D0%A4%D0%B8%D0%BB%D0%B5%20%D0%BF%D0%B0%D1%81%D1%82%D1%80%D0%BC%D0%BA%D0%B5-300%20%D0%B3",
                  "name": "Филе пастрмке",
                  "description": "300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 1350,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-megdan-%D0%98%D0%B7%20%D0%B2%D0%BE%D0%B4%D0%B5-%D0%A8%D0%B0%D1%80%D0%B0%D0%BD%20%D1%83%20%D0%BA%D1%83%D0%BA%D1%83%D1%80%D1%83%D0%B7%D0%BD%D0%BE%D0%BC%20%D0%B1%D1%80%D0%B0%D1%88%D0%BD%D1%83",
                  "name": "Шаран у кукурузном брашну",
                  "offers": {
                    "@type": "Offer",
                    "price": 1100,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-megdan-%D0%98%D0%B7%20%D0%B2%D0%BE%D0%B4%D0%B5-%D0%9B%D0%B8%D0%B3%D1%9A%D0%B5%20%D0%BD%D0%B0%20%D0%B6%D0%B0%D1%80%D1%83-300%20%D0%B3",
                  "name": "Лигње на жару",
                  "description": "300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 1550,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-megdan-%D0%98%D0%B7%20%D0%B2%D0%BE%D0%B4%D0%B5-%D0%9B%D0%B8%D0%B3%D1%9A%D0%B5%20%D1%84%D1%80%D0%B8%D1%82%D0%B0%D0%BD%D0%B5-300%20%D0%B3",
                  "name": "Лигње фритане",
                  "description": "300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 1550,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                }
              ]
            }
          ]
        },
        {
          "@type": "MenuSection",
          "@id": "https://etnoselodukat.rs/restoran/#menu-section-trpeza",
          "name": "Хајдучка трпеза",
          "description": "Испод сача и пилетина",
          "hasMenuSection": [
            {
              "@type": "MenuSection",
              "@id": "https://etnoselodukat.rs/restoran/#menu-section-trpeza-%D0%88%D0%B5%D0%BB%D0%B0%20%D1%81%D0%B0%20%D0%B6%D0%B0%D1%80%D0%B0%20%D0%B8%20%D0%B8%D0%B7%20%D0%B2%D0%BE%D0%B4%D0%B5",
              "name": "Јела са жара и из воде",
              "hasMenuItem": [
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-trpeza-%D0%88%D0%B5%D0%BB%D0%B0%20%D1%81%D0%B0%20%D0%B6%D0%B0%D1%80%D0%B0%20%D0%B8%20%D0%B8%D0%B7%20%D0%B2%D0%BE%D0%B4%D0%B5-%D0%A2%D0%B5%D0%BB%D0%B5%D1%82%D0%B8%D0%BD%D0%B0%20%D0%B8%D1%81%D0%BF%D0%BE%D0%B4%20%D1%81%D0%B0%D1%87%D0%B0-300%20%D0%B3",
                  "name": "Телетина испод сача",
                  "description": "300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 1600,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-trpeza-%D0%88%D0%B5%D0%BB%D0%B0%20%D1%81%D0%B0%20%D0%B6%D0%B0%D1%80%D0%B0%20%D0%B8%20%D0%B8%D0%B7%20%D0%B2%D0%BE%D0%B4%D0%B5-%D0%88%D0%B0%D0%B3%D1%9A%D0%B5%D1%82%D0%B8%D0%BD%D0%B0%20%D0%B8%D1%81%D0%BF%D0%BE%D0%B4%20%D1%81%D0%B0%D1%87%D0%B0-300%20%D0%B3",
                  "name": "Јагњетина испод сача",
                  "description": "300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 1700,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-trpeza-%D0%88%D0%B5%D0%BB%D0%B0%20%D1%81%D0%B0%20%D0%B6%D0%B0%D1%80%D0%B0%20%D0%B8%20%D0%B8%D0%B7%20%D0%B2%D0%BE%D0%B4%D0%B5-%D0%A1%D0%B2%D0%B8%D1%9A%D1%81%D0%BA%D0%B8%20%D0%B2%D1%80%D0%B0%D1%82%20%D0%B8%D1%81%D0%BF%D0%BE%D0%B4%20%D1%81%D0%B0%D1%87%D0%B0-300%20%D0%B3",
                  "name": "Свињски врат испод сача",
                  "description": "300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 1350,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-trpeza-%D0%88%D0%B5%D0%BB%D0%B0%20%D1%81%D0%B0%20%D0%B6%D0%B0%D1%80%D0%B0%20%D0%B8%20%D0%B8%D0%B7%20%D0%B2%D0%BE%D0%B4%D0%B5-%D0%A1%D0%B2%D0%B8%D1%9A%D1%81%D0%BA%D0%B0%20%D1%80%D0%B5%D0%B1%D1%80%D0%B0%20%D0%B8%D1%81%D0%BF%D0%BE%D0%B4%20%D1%81%D0%B0%D1%87%D0%B0-300%20%D0%B3",
                  "name": "Свињска ребра испод сача",
                  "description": "300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 1350,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-trpeza-%D0%88%D0%B5%D0%BB%D0%B0%20%D1%81%D0%B0%20%D0%B6%D0%B0%D1%80%D0%B0%20%D0%B8%20%D0%B8%D0%B7%20%D0%B2%D0%BE%D0%B4%D0%B5-%D0%9C%D0%B5%D0%B4%D0%B0%D1%99%D0%BE%D0%BD%D0%B8%20%D0%B4%D1%83%D0%BA%D0%B0%D1%82-300%20%D0%B3",
                  "name": "Медаљони дукат",
                  "description": "Свињски медаљони, неутрална павлака, димљени качкаваљ · 300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 1200,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-trpeza-%D0%88%D0%B5%D0%BB%D0%B0%20%D1%81%D0%B0%20%D0%B6%D0%B0%D1%80%D0%B0%20%D0%B8%20%D0%B8%D0%B7%20%D0%B2%D0%BE%D0%B4%D0%B5-%D0%9C%D0%B5%D0%B4%D0%B0%D1%99%D0%BE%D0%BD%D0%B8%20%D1%81%D0%B0%20%D0%BF%D0%B5%D1%87%D1%83%D1%80%D0%BA%D0%B0%D0%BC%D0%B0-300%20%D0%B3",
                  "name": "Медаљони са печуркама",
                  "description": "Свињски медаљони, печурке, неутрална павлака, сенф · 300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 1250,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-trpeza-%D0%88%D0%B5%D0%BB%D0%B0%20%D1%81%D0%B0%20%D0%B6%D0%B0%D1%80%D0%B0%20%D0%B8%20%D0%B8%D0%B7%20%D0%B2%D0%BE%D0%B4%D0%B5-%D0%9A%D0%B0%D1%80%D0%B0%D1%92%D0%BE%D1%80%D1%92%D0%B5%D0%B2%D0%B0-200%20%D0%B3",
                  "name": "Карађорђева",
                  "description": "200 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 880,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-trpeza-%D0%88%D0%B5%D0%BB%D0%B0%20%D1%81%D0%B0%20%D0%B6%D0%B0%D1%80%D0%B0%20%D0%B8%20%D0%B8%D0%B7%20%D0%B2%D0%BE%D0%B4%D0%B5-%D0%9A%D0%B0%D1%80%D0%B0%D1%92%D0%BE%D1%80%D1%92%D0%B5%D0%B2%D0%B0-400%20%D0%B3",
                  "name": "Карађорђева",
                  "description": "400 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 1500,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-trpeza-%D0%88%D0%B5%D0%BB%D0%B0%20%D1%81%D0%B0%20%D0%B6%D0%B0%D1%80%D0%B0%20%D0%B8%20%D0%B8%D0%B7%20%D0%B2%D0%BE%D0%B4%D0%B5-%D0%91%D0%B5%D1%87%D0%BA%D0%B0%20%D1%88%D0%BD%D0%B8%D1%86%D0%BB%D0%B0-300%20%D0%B3",
                  "name": "Бечка шницла",
                  "description": "300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 1150,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                }
              ]
            },
            {
              "@type": "MenuSection",
              "@id": "https://etnoselodukat.rs/restoran/#menu-section-trpeza-%D0%9F%D0%B8%D0%BB%D0%B5%D1%82%D0%B8%D0%BD%D0%B0",
              "name": "Пилетина",
              "hasMenuItem": [
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-trpeza-%D0%9F%D0%B8%D0%BB%D0%B5%D1%82%D0%B8%D0%BD%D0%B0-%D0%9F%D0%B8%D0%BB%D0%B5%D1%9B%D0%B8%20%D1%84%D0%B8%D0%BB%D0%B5-300%20%D0%B3",
                  "name": "Пилећи филе",
                  "description": "300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 850,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-trpeza-%D0%9F%D0%B8%D0%BB%D0%B5%D1%82%D0%B8%D0%BD%D0%B0-%D0%9F%D0%B8%D0%BB%D0%B5%D1%82%D0%B8%D0%BD%D0%B0%20%D0%B4%D1%83%D0%BA%D0%B0%D1%82-300%20%D0%B3",
                  "name": "Пилетина дукат",
                  "description": "Пилетина, неутрална павлака, пршут, качкаваљ, помфрит · 300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 980,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-trpeza-%D0%9F%D0%B8%D0%BB%D0%B5%D1%82%D0%B8%D0%BD%D0%B0-4%20%D1%81%D0%B8%D1%80%D0%B0%20%D0%BF%D0%B8%D0%BB%D0%B5%D1%82%D0%B8%D0%BD%D0%B0-300%20%D0%B3",
                  "name": "4 сира пилетина",
                  "description": "300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 970,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-trpeza-%D0%9F%D0%B8%D0%BB%D0%B5%D1%82%D0%B8%D0%BD%D0%B0-%D0%9F%D0%BE%D1%85%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%20%D0%BF%D0%B8%D0%BB%D0%B5%D1%9B%D0%B8%20%D1%88%D1%82%D0%B0%D0%BF%D0%B8%D1%9B%D0%B8-300%20%D0%B3",
                  "name": "Поховани пилећи штапићи",
                  "description": "300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 920,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-trpeza-%D0%9F%D0%B8%D0%BB%D0%B5%D1%82%D0%B8%D0%BD%D0%B0-%D0%A1%D0%B0%D0%BB%D1%82%D0%B8%D0%BC%D0%B1%D0%BE%D0%BA%D0%B0-300%20%D0%B3",
                  "name": "Салтимбока",
                  "description": "Пилетина, пршут, неутрална павлака, босиљак, помфрит · 300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 990,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-trpeza-%D0%9F%D0%B8%D0%BB%D0%B5%D1%82%D0%B8%D0%BD%D0%B0-%D0%94%D0%B8%D0%BC%D1%99%D0%B5%D0%BD%D0%B0%20%D0%BA%D1%80%D0%B8%D0%BB%D1%86%D0%B0-500%20%D0%B3",
                  "name": "Димљена крилца",
                  "description": "500 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 850,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                },
                {
                  "@type": "MenuItem",
                  "@id": "https://etnoselodukat.rs/restoran/#menu-item-trpeza-%D0%9F%D0%B8%D0%BB%D0%B5%D1%82%D0%B8%D0%BD%D0%B0-%D0%A8%D1%83%D0%BC%D1%81%D0%BA%D0%B0%20%D0%BF%D0%B8%D0%BB%D0%B5%D1%82%D0%B8%D0%BD%D0%B0-300%20%D0%B3",
                  "name": "Шумска пилетина",
                  "description": "Пилетина, печурке, тиквице, неутрална павлака, помфрит · 300 г",
                  "offers": {
                    "@type": "Offer",
                    "price": 980,
                    "priceCurrency": "RSD",
                    "seller": {
                      "@id": "https://etnoselodukat.rs/#business"
                    }
                  }
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}
```

### 2.3. /smestaj/

**Primarne teme:** Smeštaj Mislođin; smeštaj Obrenovac. **Sekundarne:** Prenoćište/noćenje kod Obrenovca; magaze; vikend u prirodi. Ovo je analitičko mapiranje, ne meta keywords tag.

| Element | Baseline 02.12. | Trenutni finalni build |
| --- | --- | --- |
| Title | Smeštaj u prirodi blizu Beograda i Obrenovca \| Етно село Дукат | Смештај у Мислођину код Обреновца \| Етно село Дукат |
| Description | Смештај у Етно селу Дукат у Мислођину код Обреновца, близу Београда. Три традиционалне магазе, ноћење са доручком. Погледајте фотографије и позовите. | Преноћите у традиционалним магазама Етно села Дукат у Мислођину код Обреновца. Погледајте фотографије и позовите за доступност и резервацију. |
| Canonical | https://etnoselodukat.rs/smestaj/ | https://etnoselodukat.rs/smestaj/ |
| H1 | Смештај у магазама. Предах код Обреновца. | Смештај у Мислођину код Обреновца |
| HTML bytes | 33701 | 41825 |
| Prerender | true | true |
| Broj title / description / canonical / H1 | Baseline inventar + početna verifikacija | 1 / 1 / 1 / 1 |
| Lang | <html lang="sr"> | sr |
| Robots | Pogledati prethodnu metadata evidenciju | index, follow, max-image-preview:large |
| Produkcijski title u ovoj proveri | — | Smeštaj u prirodi blizu Beograda i Obrenovca \| Етно село Дукат |

**Kompletna prethodna H1–H3 struktura:**

- H1: Смештај у магазама. Предах код Обреновца.
- H2: Ноћење у Етно селу Дукат
- H3: Магаза 1
- H3: Магаза 2
- H3: Магаза 3
- H2: Галерија смештаја
- H2: Ваш предах почиње једним позивом.

**Kompletna trenutna H1–H3 struktura:**

- H1: Смештај у Мислођину код Обреновца
- H2: Ноћење у традиционалним магазама
- H3: Магаза 1
- H3: Магаза 2
- H3: Магаза 3 – у припреми
- H2: Одмор у природи надомак Београда
- H2: Фотографије смештаја
- H2: Информације пре резервације
- H2: Резервација смештаја
- H2: Ресторан током вашег боравка

**Trenutni Open Graph i Twitter tagovi, tačne vrednosti:**

| Tag | Content |
| --- | --- |
| og:title | Смештај у Мислођину код Обреновца \| Етно село Дукат |
| og:description | Преноћите у традиционалним магазама Етно села Дукат у Мислођину код Обреновца. Погледајте фотографије и позовите за доступност и резервацију. |
| og:type | website |
| og:site_name | Етно село Дукат |
| og:locale | sr_RS |
| twitter:card | summary_large_image |
| twitter:title | Смештај у Мислођину код Обреновца \| Етно село Дукат |
| twitter:description | Преноћите у традиционалним магазама Етно села Дукат у Мислођину код Обреновца. Погледајте фотографије и позовите за доступност и резервацију. |
| og:url | https://etnoselodukat.rs/smestaj/ |
| og:image | https://etnoselodukat.rs/images/optimized/stay-hero-blue-cottage-b00de94901-1024.webp |
| og:image:alt | Етно село Дукат |
| twitter:image | https://etnoselodukat.rs/images/optimized/stay-hero-blue-cottage-b00de94901-1024.webp |

**Stvarni sadržaj u main HTML-u:**

> СМЕШТАЈ · ЕТНО СЕЛО ДУКАТ
>
> Смештај у Мислођину код Обреновца
>
> Смештај Етно села Дукат налази се у Мислођину код Обреновца, надомак Београда. Упознајте традиционалне магазе и позовите нас да проверите слободан термин за ноћење или викенд одмор у природи.
>
> Преноћиште 40 € Проверите слободан термин
>
> ДОМАЋИНСКИ ПРЕДАХ
>
> Ноћење у традиционалним магазама
>
> Погледајте Магазу 1 и Магазу 2 и распитајте се о слободним терминима. Магаза 3 је у припреми и још није доступна за резервацију.
>
> Погледајте галерију
>
> Магаза 1
>
> Магаза са црвеним дрвеним детаљима и традиционално уређеним ентеријером. Погледајте фотографије простора, а слободан термин и услове ноћења проверите телефоном.
>
> Погледајте фотографије (4)
>
> Проверите слободан термин
>
> Погледајте галерију
>
> Магаза 2
>
> Плава традиционална кућица у зеленом дворишту, са дрвеним гредама и лежајем у ентеријеру. У галерији погледајте спољашњост и унутрашњост, а за термин и услове боравка позовите нас.
>
> Погледајте фотографије (5)
>
> Проверите слободан термин
>
> Погледајте галерију
>
> Магаза 3 – у припреми
>
> у припреми Ова магаза се припрема и још није доступна за резервацију. До завршетка припреме можете погледати фотографију спољашњости.
>
> Погледајте фотографије (1)
>
> Преноћиште 40 € информације телефоном
>
> Фотографије екстеријер и ентеријер
>
> Сеоски амбијент у Мислођину
>
> Резервације телефоном
>
> Одмор у природи надомак Београда
>
> Боравак у магази можете повезати са ручком у ресторану и временом проведеним у дворишту Етно села Дукат. Башта, дечје игралиште и животиње на имању део су сеоског амбијента за породични предах.
>
> ДЕТАЉИ ИЗ НАШЕГ КУТКА
>
> Фотографије смештаја
>
> Погледајте двориште, спољашњост магаза и фотографије ентеријера. На картицама Магазе 1 и Магазе 2 отворите галерију изабране јединице; за Магазу 3 у припреми приказана је спољашњост.
>
> Увећај
>
> Двориште Етно села ДУКАТ
>
> Информације пре резервације
>
> Слободан термин за Магазу 1 или Магазу 2 проверите телефоном пре планирања доласка.
>
> Број гостију, распоред лежајева и опрему изабране магазе проверите пре него што потврдите боравак.
>
> Пре поласка проверите време пријаве и одјаве и упутства за долазак.
>
> Контакт и упутства за долазак
>
> ДОГОВОРИМО ВАШ ДОЛАЗАК
>
> Резервација смештаја
>
> За резервацију преноћишта позовите нас и наведите жељене датуме, број гостију и магазу која вас занима. Телефоном проверите слободан термин, цену и услове боравка пре потврде резервације.
>
> +381 64 005 0106
>
> Ресторан током вашег боравка
>
> У Етно селу Дукат налази се и ресторан домаће кухиње. Погледајте јеловник са ценама и позовите нас за договор о оброку током боравка.
>
> Погледајте ресторан и јеловник

**Linkovi i CTA u main sadržaju:**

| Anchor / naziv | Stvarni href | Vrsta |
| --- | --- | --- |
| Проверите слободан термин | tel:+381640050106 | Telefon / namera kontakta |
| Проверите слободан термин | tel:+381640050106 | Telefon / namera kontakta |
| Проверите слободан термин | tel:+381640050106 | Telefon / namera kontakta |
| Контакт и упутства за долазак | /kontakt/ | Interni HTML link |
| +381 64 005 0106 | tel:+381640050106 | Telefon / namera kontakta |
| Погледајте ресторан и јеловник | /restoran/ | Interni HTML link |

Dugmad za galerije/tabs su JS kontrole, ne nove indeksabilne stranice. Tel CTA ne potvrđuje realizovan poziv ili rezervaciju.

**Slike i alt atributi u trenutnom HTML-u (uključujući deljeni header/footer):**

| Izvor | Alt — tačna vrednost | Loading |
| --- | --- | --- |
| images/dukat-logo-enhanced.png | Етно село Дукат | eager |
| images/stay-hero-blue-cottage.png | Плава традиционална кућица са дрвеним колима у дворишту Етно села Дукат. | eager |
| images/magaza-1.png | Спољашњост Магазе 1 са црвеним дрвеним детаљима и цвећем. | lazy |
| images/magaza-2.png | Спољашњост Магазе 2, плаве традиционалне кућице у зеленом дворишту. | lazy |
| images/magaza-3.png | Спољашњост Магазе 3 са зеленим дрвеним детаљима и степеништем. | lazy |
| images/magaza-2-interior-4.jpg | (prazan — dekorativno/prateće) | lazy |
| images/magaza-1-interior-1.png | (prazan — dekorativno/prateće) | lazy |
| images/stay-gallery-garden-retreat.png | Поглед на зелено двориште Етно села ДУКАТ са стазама и дрвеним објектима. | lazy |
| images/magaza-1-interior-2.png | Традиционално уређена соба Магазе 1 са дрвеним креветом, ћилимом и цветним прекривачем. | lazy |
| images/dukat-logo-enhanced.png | Етно село Дукат | eager |

**Structured Data — stvarno generisani graph:** Restaurant + LodgingBusiness, WebSite, WebPage, BreadcrumbList, Accommodation, Accommodation. Top-level dupli ID-evi: 0. Stabilni biznis se očekivano ponavlja istim @id između stranica.

**Prethodni schema tipovi:** Restaurant + LodgingBusiness, WebSite, WebPage, BreadcrumbList.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": [
        "Restaurant",
        "LodgingBusiness"
      ],
      "@id": "https://etnoselodukat.rs/#business",
      "name": "Етно село Дукат",
      "alternateName": "Etno selo Dukat",
      "description": "Етно село у Мислођину код Обреновца: ресторан домаће кухиње, смештај у магазама и сала за прославе.",
      "telephone": "+381640050106",
      "email": "karatedubica@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Оскара Давича 24",
        "addressLocality": "Мислођин",
        "addressRegion": "Обреновац, Београд",
        "postalCode": "11500",
        "addressCountry": "RS"
      },
      "servesCuisine": "Српска домаћа кухиња",
      "hasMap": "https://www.google.com/maps/dir/?api=1&destination=%D0%95%D1%82%D0%BD%D0%BE%20%D1%81%D0%B5%D0%BB%D0%BE%20%D0%94%D1%83%D0%BA%D0%B0%D1%82%2C%20%D0%9E%D1%81%D0%BA%D0%B0%D1%80%D0%B0%20%D0%94%D0%B0%D0%B2%D0%B8%D1%87%D0%B0%2024%2C%20%D0%9C%D0%B8%D1%81%D0%BB%D0%BE%D1%92%D0%B8%D0%BD%2011500%2C%20%D0%A1%D1%80%D0%B1%D0%B8%D1%98%D0%B0",
      "sameAs": [
        "https://www.instagram.com/etnoselodukat/",
        "https://www.tiktok.com/@etno.selo.dukat"
      ],
      "image": "https://etnoselodukat.rs/images/optimized/stay-hero-blue-cottage-b00de94901-1024.webp",
      "url": "https://etnoselodukat.rs/",
      "hasMenu": {
        "@id": "https://etnoselodukat.rs/restoran/#menu-prikaz"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "https://schema.org/Tuesday",
            "https://schema.org/Wednesday",
            "https://schema.org/Thursday",
            "https://schema.org/Friday",
            "https://schema.org/Saturday",
            "https://schema.org/Sunday"
          ],
          "opens": "09:00",
          "closes": "22:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "https://schema.org/Monday"
          ],
          "opens": "00:00",
          "closes": "00:00"
        }
      ],
      "containsPlace": [
        {
          "@id": "https://etnoselodukat.rs/smestaj/#magaza-01"
        },
        {
          "@id": "https://etnoselodukat.rs/smestaj/#magaza-02"
        }
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://etnoselodukat.rs/#website",
      "name": "Етно село Дукат",
      "inLanguage": "sr-Cyrl",
      "publisher": {
        "@id": "https://etnoselodukat.rs/#business"
      },
      "url": "https://etnoselodukat.rs/"
    },
    {
      "@type": "WebPage",
      "@id": "https://etnoselodukat.rs/smestaj/#webpage",
      "name": "Смештај у Мислођину код Обреновца | Етно село Дукат",
      "description": "Преноћите у традиционалним магазама Етно села Дукат у Мислођину код Обреновца. Погледајте фотографије и позовите за доступност и резервацију.",
      "inLanguage": "sr-Cyrl",
      "isPartOf": {
        "@id": "https://etnoselodukat.rs/#website"
      },
      "about": {
        "@id": "https://etnoselodukat.rs/#business"
      },
      "mainEntity": {
        "@id": "https://etnoselodukat.rs/#business"
      },
      "url": "https://etnoselodukat.rs/smestaj/",
      "breadcrumb": {
        "@id": "https://etnoselodukat.rs/smestaj/#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://etnoselodukat.rs/smestaj/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Почетна",
          "item": "https://etnoselodukat.rs/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Смештај",
          "item": "https://etnoselodukat.rs/smestaj/"
        }
      ]
    },
    {
      "@type": "Accommodation",
      "@id": "https://etnoselodukat.rs/smestaj/#magaza-01",
      "name": "Магаза 1",
      "description": "Магаза са црвеним дрвеним детаљима и традиционално уређеним ентеријером. Погледајте фотографије простора, а слободан термин и услове ноћења проверите телефоном.",
      "image": "https://etnoselodukat.rs/images/optimized/magaza-1-735ab5d3ed-1086.webp",
      "containedInPlace": {
        "@id": "https://etnoselodukat.rs/#business"
      }
    },
    {
      "@type": "Accommodation",
      "@id": "https://etnoselodukat.rs/smestaj/#magaza-02",
      "name": "Магаза 2",
      "description": "Плава традиционална кућица у зеленом дворишту, са дрвеним гредама и лежајем у ентеријеру. У галерији погледајте спољашњост и унутрашњост, а за термин и услове боравка позовите нас.",
      "image": "https://etnoselodukat.rs/images/optimized/magaza-2-97965640b7-1024.webp",
      "containedInPlace": {
        "@id": "https://etnoselodukat.rs/#business"
      }
    }
  ]
}
```

### 2.4. /proslave/

**Primarne teme:** Proslave Mislođin; proslave Obrenovac. **Sekundarne:** Sala/prostor za proslave; porodična okupljanja; etno ambijent. Ovo je analitičko mapiranje, ne meta keywords tag.

| Element | Baseline 02.12. | Trenutni finalni build |
| --- | --- | --- |
| Title | Sala za proslave Obrenovac i okolina \| Етно село Дукат | Прославе у Мислођину код Обреновца \| Етно село Дукат |
| Description | Сала за прославе до 70 гостију у Мислођину код Обреновца, близу Београда. Етно село Дукат: домаћа храна, пакети и договор о термину. Позовите нас. | Сала за прославе до 70 гостију у Етно селу Дукат у Мислођину код Обреновца. Погледајте меније и позовите за договор о термину. |
| Canonical | https://etnoselodukat.rs/proslave/ | https://etnoselodukat.rs/proslave/ |
| H1 | Сала за прославе код Обреновца. | Простор за прославе у Мислођину код Обреновца |
| HTML bytes | 26960 | 33118 |
| Prerender | true | true |
| Broj title / description / canonical / H1 | Baseline inventar + početna verifikacija | 1 / 1 / 1 / 1 |
| Lang | <html lang="sr"> | sr |
| Robots | Pogledati prethodnu metadata evidenciju | index, follow, max-image-preview:large |
| Produkcijski title u ovoj proveri | — | Sala za proslave Obrenovac i okolina \| Етно село Дукат |

**Kompletna prethodna H1–H3 struktura:**

- H1: Сала за прославе код Обреновца.
- H2: Прославите заједно. Домаћински, од срца.
- H3: Понуда за прославе
- H2: Лепо је кад нам дођете.
- H3: Где смо
- H3: Чујемо се
- H3: Радно време
- H3: Пут води до доброг друштва.

**Kompletna trenutna H1–H3 struktura:**

- H1: Простор за прославе у Мислођину код Обреновца
- H2: Сала за прославе до 70 гостију
- H2: Менији и пиће за прославе
- H3: Домаћа пића
- H3: Мени 1
- H3: Мени 2
- H3: Мени 3
- H2: Које врсте прослава организујемо
- H2: Договор о термину и менију
- H2: Смештај за госте прославе
- H2: Лепо је кад нам дођете.
- H3: Где смо
- H3: Чујемо се
- H3: Радно време
- H3: Пут води до доброг друштва.

**Trenutni Open Graph i Twitter tagovi, tačne vrednosti:**

| Tag | Content |
| --- | --- |
| og:title | Прославе у Мислођину код Обреновца \| Етно село Дукат |
| og:description | Сала за прославе до 70 гостију у Етно селу Дукат у Мислођину код Обреновца. Погледајте меније и позовите за договор о термину. |
| og:type | website |
| og:site_name | Етно село Дукат |
| og:locale | sr_RS |
| twitter:card | summary_large_image |
| twitter:title | Прославе у Мислођину код Обреновца \| Етно село Дукат |
| twitter:description | Сала за прославе до 70 гостију у Етно селу Дукат у Мислођину код Обреновца. Погледајте меније и позовите за договор о термину. |
| og:url | https://etnoselodukat.rs/proslave/ |
| og:image | https://etnoselodukat.rs/images/optimized/celebration-hall-wide-6d8f435eff-1086.webp |
| og:image:alt | Етно село Дукат |
| twitter:image | https://etnoselodukat.rs/images/optimized/celebration-hall-wide-6d8f435eff-1086.webp |

**Stvarni sadržaj u main HTML-u:**

> ПРОСЛАВЕ · ЕТНО СЕЛО ДУКАТ
>
> Простор за прославе у Мислођину код Обреновца
>
> Организујте породичну прославу у Етно селу Дукат у Мислођину код Обреновца, близу Београда. Ресторанска сала у етно амбијенту, домаћа кухиња и избор менија основа су договора за ваше окупљање.
>
> ЗА ВАШЕ НАЈЛЕПШЕ ТРЕНУТКЕ
>
> Сала за прославе до 70 гостију
>
> Окупите драге људе у нашој сали за прославе и догађаје. Топлина дрвета, традиционални детаљи и домаћа трпеза дају посебан печат вашем заједничком дану. Сала прима до 70 гостију.
>
> Увећај
>
> Сала ресторана
>
> Сала за прославе до 70 гостију
>
> Мени прилагођавамо вашим жељама
>
> Договорите своју прославу
>
> Изаберите мени за своју прославу.
>
> Менији и пиће за прославе
>
> Актуелну цену изабраног пакета и коначну понуду хране и пића потврдите телефоном приликом договора о прослави.
>
> Домаћа пића
>
> У понуди домаћих и осталих пића:
>
> Кафа
>
> Домаћа кафа · Еспресо · Нес кафа
>
> Жестока пића
>
> Домаћа ракија — шљивовица и дуња · Горки лист · Вињак · Вотка · Џин · Вермут
>
> Пиво
>
> Зајечарско · Туборг
>
> Вино
>
> Винарија Алексић — бело, црвено и розе вино
>
> Безалкохолна пића
>
> Књаз Милош · Аква Вива · Пепси · Миринда · Кокта · Сок од јабуке
>
> Мени 1
>
> Храна + домаће пиће укључено у цену
>
> Башта салата
>
> Парадајз, краставац, купус, зелена салата и љута паприка.
>
> Бели мрс
>
> Стари сир, качкаваљ, кајмак и урнебес.
>
> Мешани роштиљ
>
> Ћевапи, кобасица, свињски врат, пилећи филе, димљена крилца, похована пилетина и пилећи батак, све сервирано са помфритом.
>
> Хлеб
>
> Мени 2
>
> Храна + домаће пиће укључено у цену
>
> Предјело
>
> Домаћа пршута, димљени врат, две врсте слане торте, кулен, будимска, руска салата, уштипци од теста и гибаница.
>
> Башта салата
>
> Парадајз, краставац, купус, зелена салата и љута паприка.
>
> Бели мрс
>
> Стари сир, качкаваљ, кајмак и урнебес.
>
> Мешани роштиљ
>
> Ћевапи, кобасица, свињски врат, пилећи филе, димљена крилца, похована пилетина и пилећи батак, све сервирано са помфритом.
>
> Хлеб
>
> Мени 3
>
> Храна + домаће пиће укључено у цену
>
> Предјело
>
> Домаћа пршута, димљени врат, две врсте слане торте, кулен, будимска, руска салата, уштипци од теста и гибаница.
>
> Мешана чорба
>
> Башта салата
>
> Парадајз, краставац, купус, зелена салата и љута паприка.
>
> Бели мрс
>
> Стари сир, качкаваљ, кајмак и урнебес.
>
> Мешани роштиљ
>
> Ћевапи, кобасица, свињски врат, пилећи филе, димљена крилца, похована пилетина и пилећи батак, све сервирано са помфритом.
>
> Хлеб
>
> Које врсте прослава организујемо
>
> Наша сала је простор за породичне прославе и окупљања уз домаћу трпезу. Реците нам којим поводом окупљате госте, колико људи очекујете и који термин желите, како бисмо проверили да ли простор и понуда одговарају вашем догађају.
>
> Договор о термину и менију
>
> За организацију прославе позовите нас: проверићемо слободан термин, број гостију — до 70 људи — и изабрани пакет, па договорити детаље вашег доласка. Мени можемо прилагодити вашим жељама.
>
> Отворени смо за сваки договор и прилагођавање менија вашим жељама. Заједно можемо договорити избор хране и пића, као и састав менија према вашим потребама и врсти прославе.
>
> За понуду ван прослава погледајте ресторан и јеловник .
>
> За адресу и упутства за долазак отворите контакт и локацију .
>
> Ваше је да славите — за храну, пиће и добру атмосферу препустите се нама! +381 64 005 0106
>
> Смештај за госте прославе
>
> Ако неко од гостију жели да преноћи после прославе, погледајте смештај у традиционалним магазама Етно села Дукат. Слободан термин, број гостију које је могуће сместити и услове ноћења проверите засебно пре договора о боравку.
>
> Погледајте смештај и информације о резервацији
>
> СВРАТИТЕ У МИСЛОЂИН
>
> Лепо је кад нам дођете.
>
> Домаћи ручак, породични излет или ноћ у магази — ваш предах почиње овде.
>
> Где смо
>
> Оскара Давича 24 Мислођин 11500, Србија
>
> Чујемо се
>
> +381 64 005 0106
>
> Радно време
>
> Уторак–недеља 09:00–22:00
>
> Понедељак Затворено
>
> Д МИСЛОЂИН
>
> Мислођин, Србија
>
> Пут води до доброг друштва.
>
> Близу Обреновца и Београда
>
> Отворите Гугл мапе

**Linkovi i CTA u main sadržaju:**

| Anchor / naziv | Stvarni href | Vrsta |
| --- | --- | --- |
| Договорите своју прославу | tel:+381640050106 | Telefon / namera kontakta |
| погледајте ресторан и јеловник | /restoran/ | Interni HTML link |
| контакт и локацију | /kontakt/ | Interni HTML link |
| +381 64 005 0106 | tel:+381640050106 | Telefon / namera kontakta |
| Погледајте смештај и информације о резервацији | /smestaj/ | Interni HTML link |
| +381 64 005 0106 | tel:+381640050106 | Telefon / namera kontakta |
| Отворите Гугл мапе | https://www.google.com/maps/dir/?api=1&destination=%D0%95%D1%82%D0%BD%D0%BE%20%D1%81%D0%B5%D0%BB%D0%BE%20%D0%94%D1%83%D0%BA%D0%B0%D1%82%2C%20%D0%9E%D1%81%D0%BA%D0%B0%D1%80%D0%B0%20%D0%94%D0%B0%D0%B2%D0%B8%D1%87%D0%B0%2024%2C%20%D0%9C%D0%B8%D1%81%D0%BB%D0%BE%D1%92%D0%B8%D0%BD%2011500%2C%20%D0%A1%D1%80%D0%B1%D0%B8%D1%98%D0%B0 | Spoljni link |

Dugmad za galerije/tabs su JS kontrole, ne nove indeksabilne stranice. Tel CTA ne potvrđuje realizovan poziv ili rezervaciju.

**Slike i alt atributi u trenutnom HTML-u (uključujući deljeni header/footer):**

| Izvor | Alt — tačna vrednost | Loading |
| --- | --- | --- |
| images/dukat-logo-enhanced.png | Етно село Дукат | eager |
| images/celebrations/celebration-owner-04-natural.png | (prazan — dekorativno/prateće) | lazy |
| images/celebrations/celebration-interior-01-natural.png | (prazan — dekorativno/prateće) | lazy |
| images/retouched/celebration-gallery-1-contrast-v3.png | Постављени столови и дрвене греде у сали за прославе Етно села ДУКАТ. | eager |
| images/dukat-logo-enhanced.png | Етно село Дукат | eager |

**Structured Data — stvarno generisani graph:** Restaurant + LodgingBusiness, WebSite, WebPage, BreadcrumbList, Service. Top-level dupli ID-evi: 0. Stabilni biznis se očekivano ponavlja istim @id između stranica.

**Prethodni schema tipovi:** Restaurant + LodgingBusiness, WebSite, WebPage, BreadcrumbList.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": [
        "Restaurant",
        "LodgingBusiness"
      ],
      "@id": "https://etnoselodukat.rs/#business",
      "name": "Етно село Дукат",
      "alternateName": "Etno selo Dukat",
      "description": "Етно село у Мислођину код Обреновца: ресторан домаће кухиње, смештај у магазама и сала за прославе.",
      "telephone": "+381640050106",
      "email": "karatedubica@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Оскара Давича 24",
        "addressLocality": "Мислођин",
        "addressRegion": "Обреновац, Београд",
        "postalCode": "11500",
        "addressCountry": "RS"
      },
      "servesCuisine": "Српска домаћа кухиња",
      "hasMap": "https://www.google.com/maps/dir/?api=1&destination=%D0%95%D1%82%D0%BD%D0%BE%20%D1%81%D0%B5%D0%BB%D0%BE%20%D0%94%D1%83%D0%BA%D0%B0%D1%82%2C%20%D0%9E%D1%81%D0%BA%D0%B0%D1%80%D0%B0%20%D0%94%D0%B0%D0%B2%D0%B8%D1%87%D0%B0%2024%2C%20%D0%9C%D0%B8%D1%81%D0%BB%D0%BE%D1%92%D0%B8%D0%BD%2011500%2C%20%D0%A1%D1%80%D0%B1%D0%B8%D1%98%D0%B0",
      "sameAs": [
        "https://www.instagram.com/etnoselodukat/",
        "https://www.tiktok.com/@etno.selo.dukat"
      ],
      "image": "https://etnoselodukat.rs/images/optimized/celebration-hall-wide-6d8f435eff-1086.webp",
      "url": "https://etnoselodukat.rs/",
      "hasMenu": {
        "@id": "https://etnoselodukat.rs/restoran/#menu-prikaz"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "https://schema.org/Tuesday",
            "https://schema.org/Wednesday",
            "https://schema.org/Thursday",
            "https://schema.org/Friday",
            "https://schema.org/Saturday",
            "https://schema.org/Sunday"
          ],
          "opens": "09:00",
          "closes": "22:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "https://schema.org/Monday"
          ],
          "opens": "00:00",
          "closes": "00:00"
        }
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://etnoselodukat.rs/#website",
      "name": "Етно село Дукат",
      "inLanguage": "sr-Cyrl",
      "publisher": {
        "@id": "https://etnoselodukat.rs/#business"
      },
      "url": "https://etnoselodukat.rs/"
    },
    {
      "@type": "WebPage",
      "@id": "https://etnoselodukat.rs/proslave/#webpage",
      "name": "Прославе у Мислођину код Обреновца | Етно село Дукат",
      "description": "Сала за прославе до 70 гостију у Етно селу Дукат у Мислођину код Обреновца. Погледајте меније и позовите за договор о термину.",
      "inLanguage": "sr-Cyrl",
      "isPartOf": {
        "@id": "https://etnoselodukat.rs/#website"
      },
      "about": {
        "@id": "https://etnoselodukat.rs/#business"
      },
      "mainEntity": {
        "@id": "https://etnoselodukat.rs/proslave/#service"
      },
      "url": "https://etnoselodukat.rs/proslave/",
      "breadcrumb": {
        "@id": "https://etnoselodukat.rs/proslave/#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://etnoselodukat.rs/proslave/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Почетна",
          "item": "https://etnoselodukat.rs/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Прославе",
          "item": "https://etnoselodukat.rs/proslave/"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://etnoselodukat.rs/proslave/#service",
      "name": "Простор за прославе у Мислођину код Обреновца",
      "description": "Организујте породичну прославу у Етно селу Дукат у Мислођину код Обреновца, близу Београда. Ресторанска сала у етно амбијенту, домаћа кухиња и избор менија основа су договора за ваше окупљање.",
      "provider": {
        "@id": "https://etnoselodukat.rs/#business"
      },
      "url": "https://etnoselodukat.rs/proslave/"
    }
  ]
}
```

### 2.5. /kontakt/

**Primarne teme:** Etno selo Dukat kontakt; rezervacije. **Sekundarne:** Adresa/dolazak Mislođin; telefon; radno vreme. Ovo je analitičko mapiranje, ne meta keywords tag.

| Element | Baseline 02.12. | Trenutni finalni build |
| --- | --- | --- |
| Title | Kontakt i lokacija \| Етно село Дукат (Mislođin, Obrenovac) | Контакт и резервације \| Етно село Дукат, Мислођин |
| Description | Етно село Дукат, Оскара Давича 24, Мислођин код Обреновца. Позовите +381 64 005 0106 за ресторан, смештај и прославе. Упутства за долазак из Београда. | Етно село Дукат, Оскара Давича 24, Мислођин код Обреновца. Позовите +381 64 005 0106 за резервације и отворите упутства за долазак на Гугл мапама. |
| Canonical | https://etnoselodukat.rs/kontakt/ | https://etnoselodukat.rs/kontakt/ |
| H1 | Контакт и локација у Мислођину. | Контакт и резервације |
| HTML bytes | 14145 | 18715 |
| Prerender | true | true |
| Broj title / description / canonical / H1 | Baseline inventar + početna verifikacija | 1 / 1 / 1 / 1 |
| Lang | <html lang="sr"> | sr |
| Robots | Pogledati prethodnu metadata evidenciju | index, follow, max-image-preview:large |
| Produkcijski title u ovoj proveri | — | Kontakt i lokacija \| Етно село Дукат (Mislođin, Obrenovac) |

**Kompletna prethodna H1–H3 struktura:**

- H1: Контакт и локација у Мислођину.
- H2: Лепо је кад нам дођете.
- H3: Где смо
- H3: Чујемо се
- H3: Радно време
- H3: Пут води до доброг друштва.

**Kompletna trenutna H1–H3 struktura:**

- H1: Контакт и резервације
- H2: Позовите Етно село Дукат
- H2: Адреса и долазак у Мислођин
- H2: Резервације ресторана, смештаја и прослава
- H2: Радно време
- H3: Пут води до доброг друштва.

**Trenutni Open Graph i Twitter tagovi, tačne vrednosti:**

| Tag | Content |
| --- | --- |
| og:title | Контакт и резервације \| Етно село Дукат, Мислођин |
| og:description | Етно село Дукат, Оскара Давича 24, Мислођин код Обреновца. Позовите +381 64 005 0106 за резервације и отворите упутства за долазак на Гугл мапама. |
| og:type | website |
| og:site_name | Етно село Дукат |
| og:locale | sr_RS |
| twitter:card | summary_large_image |
| twitter:title | Контакт и резервације \| Етно село Дукат, Мислођин |
| twitter:description | Етно село Дукат, Оскара Давича 24, Мислођин код Обреновца. Позовите +381 64 005 0106 за резервације и отворите упутства за долазак на Гугл мапама. |
| og:url | https://etnoselodukat.rs/kontakt/ |
| og:image | https://etnoselodukat.rs/images/optimized/dukat-banner-optimized-b11e2f362b-1186.webp |
| og:image:alt | Етно село Дукат |
| twitter:image | https://etnoselodukat.rs/images/optimized/dukat-banner-optimized-b11e2f362b-1186.webp |

**Stvarni sadržaj u main HTML-u:**

> КОНТАКТ · ЕТНО СЕЛО ДУКАТ
>
> Контакт и резервације
>
> Етно село Дукат налази се на адреси Оскара Давича 24, у Мислођину код Обреновца, надомак Београда. Позовите нас за резервацију стола, смештаја или договор о прослави, а за долазак отворите упутства на Гугл мапама.
>
> СВРАТИТЕ У МИСЛОЂИН
>
> Позовите Етно село Дукат
>
> За слободан термин и договор о посети најбоље је да нас позовете. Можете нам се јавити и имејлом.
>
> +381 64 005 0106
>
> karatedubica@gmail.com
>
> Адреса и долазак у Мислођин
>
> Оскара Давича 24 Мислођин 11500, Србија
>
> Налазимо се у Мислођину код Обреновца. Ако долазите из Београда или околине, отворите упутства на Гугл мапама пре поласка.
>
> Резервације ресторана, смештаја и прослава
>
> Приликом позива наведите жељени датум, број гостију и да ли планирате ручак, ноћење или прославу. Доступност, цене и услове договорите телефоном пре доласка.
>
> Пре позива погледајте јеловник ресторана , понуду смештаја и меније за прославе .
>
> Радно време
>
> Уторак–недеља 09:00–22:00
>
> Понедељак Затворено
>
> Д МИСЛОЂИН
>
> Мислођин, Србија
>
> Пут води до доброг друштва.
>
> Близу Обреновца и Београда
>
> Отворите Гугл мапе

**Linkovi i CTA u main sadržaju:**

| Anchor / naziv | Stvarni href | Vrsta |
| --- | --- | --- |
| +381 64 005 0106 | tel:+381640050106 | Telefon / namera kontakta |
| karatedubica@gmail.com | mailto:karatedubica@gmail.com | Spoljni link |
| јеловник ресторана | /restoran/ | Interni HTML link |
| понуду смештаја | /smestaj/ | Interni HTML link |
| меније за прославе | /proslave/ | Interni HTML link |
| Отворите Гугл мапе | https://www.google.com/maps/dir/?api=1&destination=%D0%95%D1%82%D0%BD%D0%BE%20%D1%81%D0%B5%D0%BB%D0%BE%20%D0%94%D1%83%D0%BA%D0%B0%D1%82%2C%20%D0%9E%D1%81%D0%BA%D0%B0%D1%80%D0%B0%20%D0%94%D0%B0%D0%B2%D0%B8%D1%87%D0%B0%2024%2C%20%D0%9C%D0%B8%D1%81%D0%BB%D0%BE%D1%92%D0%B8%D0%BD%2011500%2C%20%D0%A1%D1%80%D0%B1%D0%B8%D1%98%D0%B0 | Spoljni link |

Dugmad za galerije/tabs su JS kontrole, ne nove indeksabilne stranice. Tel CTA ne potvrđuje realizovan poziv ili rezervaciju.

**Slike i alt atributi u trenutnom HTML-u (uključujući deljeni header/footer):**

| Izvor | Alt — tačna vrednost | Loading |
| --- | --- | --- |
| images/dukat-logo-enhanced.png | Етно село Дукат | eager |
| images/dukat-logo-enhanced.png | Етно село Дукат | eager |

**Structured Data — stvarno generisani graph:** Restaurant + LodgingBusiness, WebSite, ContactPage, BreadcrumbList. Top-level dupli ID-evi: 0. Stabilni biznis se očekivano ponavlja istim @id između stranica.

**Prethodni schema tipovi:** Restaurant + LodgingBusiness, WebSite, ContactPage, BreadcrumbList.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": [
        "Restaurant",
        "LodgingBusiness"
      ],
      "@id": "https://etnoselodukat.rs/#business",
      "name": "Етно село Дукат",
      "alternateName": "Etno selo Dukat",
      "description": "Етно село у Мислођину код Обреновца: ресторан домаће кухиње, смештај у магазама и сала за прославе.",
      "telephone": "+381640050106",
      "email": "karatedubica@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Оскара Давича 24",
        "addressLocality": "Мислођин",
        "addressRegion": "Обреновац, Београд",
        "postalCode": "11500",
        "addressCountry": "RS"
      },
      "servesCuisine": "Српска домаћа кухиња",
      "hasMap": "https://www.google.com/maps/dir/?api=1&destination=%D0%95%D1%82%D0%BD%D0%BE%20%D1%81%D0%B5%D0%BB%D0%BE%20%D0%94%D1%83%D0%BA%D0%B0%D1%82%2C%20%D0%9E%D1%81%D0%BA%D0%B0%D1%80%D0%B0%20%D0%94%D0%B0%D0%B2%D0%B8%D1%87%D0%B0%2024%2C%20%D0%9C%D0%B8%D1%81%D0%BB%D0%BE%D1%92%D0%B8%D0%BD%2011500%2C%20%D0%A1%D1%80%D0%B1%D0%B8%D1%98%D0%B0",
      "sameAs": [
        "https://www.instagram.com/etnoselodukat/",
        "https://www.tiktok.com/@etno.selo.dukat"
      ],
      "image": "https://etnoselodukat.rs/images/optimized/dukat-banner-optimized-b11e2f362b-1186.webp",
      "url": "https://etnoselodukat.rs/",
      "hasMenu": {
        "@id": "https://etnoselodukat.rs/restoran/#menu-prikaz"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "https://schema.org/Tuesday",
            "https://schema.org/Wednesday",
            "https://schema.org/Thursday",
            "https://schema.org/Friday",
            "https://schema.org/Saturday",
            "https://schema.org/Sunday"
          ],
          "opens": "09:00",
          "closes": "22:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "https://schema.org/Monday"
          ],
          "opens": "00:00",
          "closes": "00:00"
        }
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://etnoselodukat.rs/#website",
      "name": "Етно село Дукат",
      "inLanguage": "sr-Cyrl",
      "publisher": {
        "@id": "https://etnoselodukat.rs/#business"
      },
      "url": "https://etnoselodukat.rs/"
    },
    {
      "@type": "ContactPage",
      "@id": "https://etnoselodukat.rs/kontakt/#webpage",
      "name": "Контакт и резервације | Етно село Дукат, Мислођин",
      "description": "Етно село Дукат, Оскара Давича 24, Мислођин код Обреновца. Позовите +381 64 005 0106 за резервације и отворите упутства за долазак на Гугл мапама.",
      "inLanguage": "sr-Cyrl",
      "isPartOf": {
        "@id": "https://etnoselodukat.rs/#website"
      },
      "about": {
        "@id": "https://etnoselodukat.rs/#business"
      },
      "mainEntity": {
        "@id": "https://etnoselodukat.rs/#business"
      },
      "url": "https://etnoselodukat.rs/kontakt/",
      "breadcrumb": {
        "@id": "https://etnoselodukat.rs/kontakt/#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://etnoselodukat.rs/kontakt/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Почетна",
          "item": "https://etnoselodukat.rs/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Контакт",
          "item": "https://etnoselodukat.rs/kontakt/"
        }
      ]
    }
  ]
}
```



## 3. Ključne reči i namera pretrage

Brojevi u koloni cilj su poslovna želja, ne procena trenutne ili garantovane buduće pozicije. Tačne trenutne title/description vrednosti su iznad; mapiranje ne znači da svaka varijacija mora doslovno da se ponovi u tekstu.

| Upit / cilj | Landing | Namera i zastupljenost | Poklapanje i sledeći korak | Cannibalization i spoljni faktori |
|---|---|---|---|---|
| Etno selo Dukat / 1 | `/` | Brend; Dukat u title/H1/opisu/vidljivom uvodu | Visoko; jasan zvanični identitet i kontakt | Nizak unutrašnji rizik; GBP/social/imenici mogu preuzimati deo brend vidljivosti |
| Etno selo Mislođin / 1 | `/` | Lokalno otkrivanje; Mislođin u H1/opisu, Obrenovac u title i uslugama | Visoko; originalne fotografije i potvrđena lokacija | Usluge se razlikuju po nameri; bitni lokalni citati i stvarna blizina |
| Restoran Mislođin / 1–3 | `/restoran/` | Izbor restorana; restoran/Mislođin u title, H1, opisu i uvodu | Visoko; jelovnik i rezervacija rešavaju zadatak gosta | Nizak rizik dok početna ostaje sažetak; GBP kategorija i lokalne preporuke važni |
| Restoran Obrenovac / 1–5 | `/restoran/` | Lokalna komercijalna pretraga; kod Obrenovca u title i sadržaju | Dobro za okolinu; ne jednako dobro za korisnika koji želi centar grada | Srednji geografski izazov; razdaljina, konkurentska ponuda, recenzije, preporuke |
| Smeštaj Mislođin / 1–3 | `/smestaj/` | Noćenje; smeštaj/Mislođin u title/H1/opisu/uvodu | Visoko tematski, nepotpuno za odluku zbog kapaciteta/opreme/cenovnog osnova | Ne praviti drugi local lodging URL; booking portali i lokacijska konzistentnost važni |
| Smeštaj Obrenovac / 1–5 | `/smestaj/` | Izbor i rezervacija; kod Obrenovca u title/H1/opisu i boravku | Dobro za seoski ambijent; hotelska namera može tražiti druge pogodnosti | Ne širiti ponudu izmišljanjem hotelskih usluga; konkurenti/OTA, dostupnost i trust |
| Proslave Mislođin / 1–3 | `/proslave/` | Prostor/meni/termin; lokacija u title/H1/opisu, 70 gostiju vidljivo | Visoko za potvrđene porodične proslave | Nizak dok nema tri gotovo iste podstranice; lokalne preporuke i slike događaja |
| Proslave Obrenovac / 1–5 | `/proslave/` | Poređenje sala i uslova; kod Obrenovca u title/H1/uvodu | Dobro za manju salu, nedostaju uslovi/minimum i tipovi događaja | Svadbe/rođendani nisu automatski potvrđeni; konkurencija većih sala i budžeti |
| Etno sela u blizini Beograda / 1–5 | `/` trenutno | Istraživanje/poređenje više destinacija; priroda i blizina u sadržaju, ne mehanički svuda | Delimično; jedan biznis ne zamenjuje nezavisan pregled više sela | Novi vodič mora imati drugu svrhu; turistički vodiči i prepoznatljivost destinacije |
| Etno restoran Beograd / 1–10 | `/restoran/` | Mešavina etno kuhinje i lokacije; „etno restoran“ u title/H1, blizina BG u sadržaju | Delimično kada se želi širi izlet; slabije za centralni gradski restoran | Ne dodavati lažnu adresu; realna udaljenost i lokalni rezultati ograničavaju match |

### 3.1. Posebno: smeštaj Mislođin i smeštaj Obrenovac

Najveće poboljšanje je precizan naziv lokacije, odvajanje spremnih jedinica od Magaze 3, jasne fotografije i telefonski upit. Prethodna tvrdnja o tri magaze i doručku uklonjena je iz SEO opisa. Međutim, korisnik koji bira noćenje i dalje mora telefonom da proveri osnov 40 €, broj ljudi, ležajeve, kupatilo/opremu, doručak, dolazak i odlazak. Ti odgovori bi imali veću poslovnu vrednost od još jednog pasusa sa „smeštaj Obrenovac“.

Ne dodavati „prenoćište po osobi“, „apartman za X osoba“, „besplatan parking“, „doručak uključen“ ili „slobodno večeras“ bez dokaza. Jedna `/smestaj/` može pokrivati lokalne varijacije, prenoćište/noćenje, prirodu i vikend. Vodič o planu vikenda treba da vodi na nju, a ne da ponovi listu jedinica i cenovnik. Off-page su važni autentična iskustva gostiju, istovetan NAP i korektne OTA/imenik informacije. Ranije je na Booking rezultatu zabeleženo drugačije označeno naselje; danas stranica traži JS/bot proveru, pa razlika nije ponovo potvrđena. Vlasnik proverava listing umesto automatske promene adrese.

### 3.2. Posebno: restoran Obrenovac

Namenski URL sada daje domaću kuhinju, stvarni jelovnik sa cenama i izbor ambijenta. To je snažniji odgovor od generičkog opisa „najbolji restoran“. Dodatna vrednost nakon owner potvrde: aktuelni predlozi jela, potrebna rezervacija za određene grupe/termine, pristup objektu i relevantna pravila. Upit obuhvata i gradske restorane bliže korisniku, pa title sam ne rešava geografski faktor. Dobar GBP profil i preporuke mogu pomoći lokalnoj relevantnosti, ali ne garantuju vodeću poziciju. Ne praviti `/restoran-obrenovac/` kao kopiju `/restoran/`.

### 3.3. Posebno: proslave Obrenovac

Prednost Dukata je potvrđen konkretan obim sale do 70 gostiju, etno ambijent i tri stvarna menija. Nedostatak je mali broj potvrđenih organizacionih uslova: minimalan broj, isključivo korišćenje sale, trajanje, avans, otkazivanje, tačna ponuda/piće i tipovi događaja. To su informacije za postojeću stranicu i, ako ima dovoljno zasebnog materijala, vodič za planiranje. Ne tvrditi svadbe/krštenja/rođendane samo zato što ih konkurenti nude. Kontekstualna veza sa smeštajem je korisna, ali ne garantuje da ima dovoljno ležajeva za sve goste proslave.

### 3.4. Varijacije i long-tail grupe

| Grupa | Primeri prirodnih varijanti | Ciljna stranica |
|---|---|---|
| Lokacija | Mislođin, Mislodjin, Мислођин; Obrenovac, Обреновац | Ista odgovarajuća usluga; nema stranica po pismu |
| Smeštaj | smestaj Mislodjin; смештај Мислођин; prenoćište/noćenje kod Obrenovca; etno smeštaj kod Beograda | `/smestaj/` |
| Restoran | restoran sa domaćom hranom; porodični ručak kod Obrenovca; ресторан у природи | `/restoran/` |
| Proslave | sala/prostor za proslave Obrenovac; manje porodično okupljanje u etno ambijentu | `/proslave/` |
| Izlet/odmor | etno selo blizu/kod Beograda; porodični izlet; vikend u prirodi | `/` i budući različito usmeren vodič |

Ne ubacivati blokove pogrešno napisanih varijanti, skrivene sinonime ili ponavljanje svake fraze. Ćirilični tekst i ASCII URL-ovi su nameran postojeći izbor. Cannibalization nije dokazana samo time što se dva URL-a pojave za isti upit; potrebno je pratiti upit+stranicu, intent i stabilnost kroz vreme.

## 4. Google Business Profile — kompletan ručni plan

### 4.1. Potvrđeno naspram predloga

Nemam pristup administraciji profila. Trenutne kategorije, status verifikacije, prosečna ocena, broj recenzija, dostupna rezervaciona polja i stvarni pin **nisu pregledani**. Potvrđeni su podaci projekta i korisnikova poslednja potvrda radnog vremena. Sve naredne izmene profila su predlozi za ručno sprovođenje.

Organsko rangiranje URL-a i Maps/Local Pack nisu ista lista. Za lokalne rezultate Google navodi relevantnost, udaljenost i prepoznatljivost; korisnikova lokacija zato menja ishod. Prva pozicija sajta za brend nije garancija prve Maps pozicije za „restoran Beograd“. [Google — lokalno rangiranje](https://support.google.com/business/answer/7091?hl=en).

### 4.2. Polja profila i praktični koraci

| Polje | Preporuka | Kako ručno sprovesti i proveriti |
|---|---|---|
| Naziv | Stvarni „Etno selo Dukat“, u potvrđenom brend zapisu | Edit profile → Business information; proveriti tablu/dokumenta. Bez dodataka „najbolji restoran Obrenovac“ |
| Primarna kategorija | Predlog: **Restaurant / Restoran**, dok vlasnik ne potvrdi drugačiju glavnu delatnost | Edit profile → Category; izabrati postojeću kategoriju iz lokalne liste; ne izmišljati naziv |
| Specifična kuhinja | Razmotriti **Serbian restaurant / restoran srpske kuhinje**, samo ako postoji u ponuđenoj listi i tačno opisuje glavni posao | Specifična može biti prikladnija primarna umesto gomilanja opšte i više sličnih; pregledati dostupnost |
| Dodatna kategorija | **Event venue / prostor za događaje**, samo ako stvarni način poslovanja odgovara toj kategoriji | Dodati mali broj stvarnih dodatnih delatnosti; sala u restoranu ne dokazuje svaku event uslugu |
| Smeštajne kategorije | Proveriti dozvoljenu vrstu smeštaja i pravila profila pre dodavanja | Ne nazivati biznis hotelom samo zbog schema LodgingBusiness; ne praviti dupliran profil bez zasebnog kvalifikovanog biznisa |
| Adresa | Oskara Daviča 24, Mislođin, područje Obrenovca | Potvrditi zvanični zapis i pin; ne menjati naselje prema nepotvrđenom imeniku |
| Telefon | +381 64 005 0106 | Proveriti dostupnost i da se javlja osoba za restoran/smeštaj/proslave |
| Radno vreme | Uto–ned 09–22, pon zatvoreno | Edit hours; popuniti svih 7 dana; dodati posebne praznične sate kada se potvrde |
| Website | `https://etnoselodukat.rs/` sa UTM ispod | Sačuvati i otvoriti javno; isti canonical bez query-ja ostaje u HTML-u |
| Menu | `/restoran/#menu-prikaz`, sa query parametrima pre # | Menu/website polje; proveriti skok na tekstualni jelovnik i sve cene |
| Rezervacije | Trenutno telefon i stranice sa jasnim uputstvom; nema online potvrde | Ne priključivati lažan booking link. Transactional polje koristiti tek ako odredište zaista omogućava odgovarajuću akciju i zadovoljava uslove |
| Maps pin | Stvarni prilaz/ulaz za goste | Edit location → Adjust map; owner proverava na terenu i kroz Directions sa više polazišta |
| Profili | Instagram i TikTok iz koda; Facebook nije potvrđen | Dodati samo profile pod kontrolom vlasnika i samo gde interfejs dozvoljava |

Birati malo preciznih kategorija, ne kategorije kao listu ključnih reči. Promena kategorije može tražiti dodatnu verifikaciju. [Google kategorije](https://support.google.com/business/answer/7249669?hl=en), [predstavljanje poslovanja](https://support.google.com/business/answer/3038177?hl=en).

### 4.3. Opis profila spreman za kopiranje

> Етно село Дукат налази се у Мислођину код Обреновца, надомак Београда. У сеоском амбијенту повезујемо ресторан домаће кухиње, смештај у традиционалним магазама и салу за породичне прославе до 70 гостију. Гостима су на располагању башта, тераса и сала ресторана, а део имања су и дечје игралиште и животиње. За долазак на ручак, слободан термин смештаја или договор о прослави јавите нам се телефоном. Доступност, понуду и услове договорите пре посете.

Tekst je ispod 750 znakova, bez URL-a, promotivnih cena i nepotvrđenih pogodnosti. Pre lepljenja vlasnik proverava da sve navedeno odgovara trenutnom poslovanju. Uneti u About/Business description i pregledati javni prikaz.

### 4.4. Website, jelovnik, rezervacije i UTM

```text
Website:
https://etnoselodukat.rs/?utm_source=google&utm_medium=organic&utm_campaign=gbp&utm_content=website

Menu:
https://etnoselodukat.rs/restoran/?utm_source=google&utm_medium=organic&utm_campaign=gbp&utm_content=menu#menu-prikaz

Primer objave:
https://etnoselodukat.rs/smestaj/?utm_source=google&utm_medium=organic&utm_campaign=gbp&utm_content=post_magaze
```

Canonical ostaje `https://etnoselodukat.rs/<putanja>/` bez UTM-a. Parametri ne stvaraju nove landing stranice. UTM tek uz odgovarajući odobren alat pomaže atribuciji; GSC ne pretvara UTM u evidenciju rezervacija.

Menu editor, ako je dostupan, popuniti iz `src/restaurantMenu.js`: kategorija, naziv, porcija, opis i potvrđena cena, uz isti datum ažuriranja kao na sajtu i plakatima. Ne ubacivati staru Wednesday ponudu kao univerzalni cenovnik. [Google menu editor](https://support.google.com/business/answer/9455840?hl=en).

Za rezervaciona polja prvo proveriti tip dozvoljene akcije. Postojeći sajt nema engine koji potvrđuje datum i rezervaciju. Informativni kontakt URL može biti koristan korisniku, ali ne treba ga predstavljati kao završen online booking ili automatski povezivati Reserve with Google bez stvarnog podržanog pružaoca. [Google poslovni linkovi](https://support.google.com/business/answer/6218037?hl=en).

### 4.5. Fotografije i ritam aktivnosti

Dodati originalne, aktuelne fotografije: ulaz i tabla sa realnog prilaza; širina imanja; bašta/terasa/sala; jela koja su sada na jelovniku; enterijer/eksterijer Magaze 1 i 2; sala u stvarnom rasporedu za porodično okupljanje. Magazu 3 jasno označiti kao u pripremi ili je ne koristiti u booking promociji. Fotografije dece/gostiju objavljivati uz odgovarajuću saglasnost. Ne koristiti AI obradu da sugeriše nepostojeću opremu ili događaje. Deo postojećih repo fotografija označen je kao retuširan/ilustrativan; za GBP prednost imaju verne aktuelne fotografije bez izmišljenih detalja.

Predlog ritma: 2 kvalitetne objave nedeljno; donjih 10 tekstova je rezerva koju je moguće rasporediti i kroz naredni mesec. Ritam je urednički plan, nije Google ranking uslov. Updates → Add update → tekst + relevantna fotografija + odgovarajuće dugme/link. Ne dodavati telefonski broj u tekst objave ako interfejs/politika traži Call now dugme. Nema izmišljenih popusta ili Events za opštu uslugu. [Google objave](https://support.google.com/business/answer/7342169?hl=en).

### 4.6. Deset kompletnih predloga objava

Svaki tekst koristi samo postojeće potvrđene činjenice. Za aktuelne termine koristi se telefonski upit; dostupnost nije garantovana. CTA URL dobija `utm_content=post_01` do `post_10`.

| # | Naslov / fotografija | Tekst spreman za objavu | CTA i odredište |
|---:|---|---|---|
| 1 | Domaći ručak / stvarno jelo | **Домаћи ручак у Мислођину.** У Етно селу Дукат код Обреновца очекују вас домаћа кухиња и сеоски амбијент. Погледајте јеловник са ценама и изаберите шта бисте пробали. За договор о доласку и резервацију стола јавите нам се телефоном. | Learn more → `/restoran/` |
| 2 | Magaza 1 / njen stvarni enterijer | **Упознајте Магазу 1.** Ако планирате ноћење надомак Обреновца, погледајте фотографије традиционалног смештаја у Дукату. За жељени датум, број гостију и услове боравка позовите нас пре резервације. | Learn more → `/smestaj/` |
| 3 | Sala / postavljeni stolovi | **Породична прослава у етно амбијенту.** Наша сала у Мислођину прима до 70 гостију. На сајту можете погледати меније и понуду пића, а термин, број гостију и коначну понуду договорити телефоном. | Learn more → `/proslave/` |
| 4 | Bašta/terasa / aktuelna fotografija | **Ручак у башти, на тераси или у сали.** Упознајте амбијент ресторана Етно села Дукат и понуду домаће кухиње. Пре доласка јавите нам се за договор о столу и делу ресторана који одговара вашој посети и временским условима. | Learn more → `/restoran/` |
| 5 | Porodični predah / imanje | **Предах са породицом код Обреновца.** Зелено двориште, дечје игралиште и животиње на имању део су Дукатовог сеоског амбијента. Погледајте фотографије и јавите нам се да договоримо посету. За правила коришћења садржаја питајте домаћине. | Learn more → `/` |
| 6 | Magaza 2 / njen eksterijer | **Магаза 2 у Дукату.** Погледајте спољашњост и ентеријер наше плаве магазе у Мислођину. Ако размишљате о боравку, телефоном проверите слободан термин, број гостију и опрему пре потврде резервације. | Learn more → `/smestaj/` |
| 7 | Jelovnik / odgovarajuće jelo | **Јеловник доступан пре доласка.** На страници ресторана можете прочитати називе јела, порције и цене. Од доручка до ручка, изаберите понуду која вам одговара и јавите нам се за резервацију стола у Дукату. | Learn more → `/restoran/#menu-prikaz` |
| 8 | Dolazak / ulaz i tabla | **Како до Етно села Дукат?** Налазимо се у Мислођину код Обреновца, на адреси Оскара Давича 24. На контакт страници отворите упутства у Гугл мапама. За договор о доласку, ручку, ноћењу или прослави позовите нас пре посете. | Learn more → `/kontakt/` |
| 9 | Meniji za okupljanje / stvarna trpeza | **Планирате породично окупљање?** Погледајте три менија за прославе у Етно селу Дукат. Приликом позива реците нам жељени термин и број гостију, па ћемо проверити могућности и договорити храну, пиће и актуелну цену понуде. | Learn more → `/proslave/` |
| 10 | Radno vreme / aktuelna slika objekta | **Када можете да нас посетите?** Етно село Дукат ради од уторка до недеље, 09:00–22:00. Понедељком смо затворени. За резервацију стола, доступност смештаја или термин прославе јавите нам се телефоном. За празнике проверите посебно радно време. | Learn more → `/kontakt/` |

### 4.7. Recenzije: postupak bez manipulacije

U administraciji otvoriti Ask for reviews/Get more reviews, kopirati pravi review link i napraviti QR iz tog linka. Neutralno ponuditi svim stvarnim gostima kroz isti postupak, nakon iskustva, bez uslova da je gost zadovoljan. Ne nuditi poklon, popust, nagradnu igru, obavezne ključne reči ili zahtev za pet zvezdica. Zaposleni/porodica ne treba da glume nezavisne goste. Odgovoriti smisleno u približno 2–3 radna dana; to je naš proces, ne obećanje SEO efekta. [Google traženje recenzija](https://support.google.com/business/answer/3474122?hl=en), [pravila autentičnosti](https://support.google.com/contributionpolicy/answer/7400114?hl=en).

**Pet primera pozitivnih odgovora — prilagoditi samo onome što gost zaista kaže:**

1. „Хвала вам на посети и лепим речима о ручку. Драго нам је да сте уживали у домаћој кухињи. Биће нам задовољство да вас поново угостимо.“
2. „Хвала што сте поделили утиске о боравку у магази. Драго нам је да вам је наш амбијент пријао. Добро нам дошли поново!“
3. „Хвала вам на поверењу за породично окупљање. Драго нам је да сте били задовољни договором и трпезом. Желимо вам још много лепих заједничких повода.“
4. „Драго нам је да сте пријатно провели време са породицом. Хвала што сте издвојили време да поделите искуство и посебно поменете наш тим.“
5. „Хвала на оцени и посети. Значи нам када гости поделе своје утиске. Радујемо се неком наредном сусрету у Дукату.“

**Pet primera profesionalnih negativnih odgovora — bez pretpostavljenog priznanja neproverenih događaja:**

1. Čekanje: „Жао нам је што је чекање утицало на ваш утисак о посети. Желимо да проверимо шта се догодило. Молимо јавите нам се телефоном или имејлом са датумом и приближним временом доласка, како бисмо разговарали са тимом.“
2. Smeštaj: „Хвала што сте нам указали на проблем који описујете. Важно нам је да проверимо услове вашег боравка и конкретну магазу. Позовите нас или пишите директно, без објављивања личних података у рецензији, да бисмо детаљно размотрили ситуацију.“
3. Cena/nesporazum: „Жао нам је што информације о цени нису биле довољно јасне. Желимо да упоредимо договорену понуду и ваше искуство. Молимо јавите нам се директно са датумом посете, како бисмо проверили детаље и одговорили конкретно.“
4. Proslava/dogovor: „Хвала на повратној информацији. Жао нам је што договор о прослави није испунио ваша очекивања. Волели бисмо да чујемо које су ставке остале нејасне и проверимо комуникацију са нашим тимом. Молимо контактирајте нас директно.“
5. Kratka negativna ocena bez detalja: „Жао нам је што сте понели такав утисак. Ако желите, јавите нам се и реците шта можемо да разјаснимо или унапредимо. Ваше конкретне повратне информације помажу нам да проверимо искуство гостију.“

Ne osporavati javno identitet gosta, ne objavljivati njegove rezervacije/broj telefona i ne uslovljavati rešenje brisanjem recenzije. Sumnjivi sadržaj prijaviti samo po odgovarajućoj Google politici, ne zato što je kritičan.

**Tri poruke za stvarne goste:**

1. „Хвала што сте посетили Етно село Дукат. Ако желите, поделите своје искрено искуство на Гуглу: [GBP_REVIEW_LINK]. Ваш утисак може помоћи другим гостима.“
2. „Хвала на поверењу током боравка код нас. Значило би нам да оставите искрену рецензију о свом искуству: [GBP_REVIEW_LINK]. Рецензија је добровољна и добродошле су и похвале и примедбе.“
3. „Хвала што сте одабрали Дукат за окупљање. Ако имате времена, можете поделити како вам је било: [GBP_REVIEW_LINK]. Нема обавезе — важно нам је ваше стварно мишљење.“

Pre slanja zameniti placeholder potvrđenim linkom. Poruke slati samo kroz odgovarajući postojeći odnos i dozvoljeni komunikacioni kanal; nije autorizovano slanje iz ovog zadatka.

### 4.8. GBP plan narednih 30 dana

| Period | Aktivnost | Izvršilac | Dokaz uspeha |
|---|---|---|---|
| Dani 1–3 | Proveriti admin/verifikaciju, kategoriju, NAP, pin, redovne/praznične sate | Korisnik + vlasnik | Javni profil odgovara potvrđenim podacima |
| Dani 4–7 | Website/menu URL, opis, prva serija autentičnih fotografija; prve 2 objave | Korisnik | Ispravni klikovi i vidljive prihvaćene izmene |
| Dani 8–14 | Uvesti neutralan QR/review proces; odgovoriti na postojeće komentare | Osoblje/vlasnik | Evidencija primene, bez zadate kvote pozitivnih ocena |
| Dani 15–21 | Sledeće 2 objave, slike magaza i sale; proveriti neželjene sugestije izmena | Korisnik | Tačna ponuda i nema lažnih atributa |
| Dani 22–30 | Još 2 objave, pregled interakcija profila i upita gostiju | Korisnik + SEO | Sačuvan početni/tekući izvoz i stvarni izvori upita |

Dodatne predložene objave su rezerva; ne forsirati svih deset u mesecu ako nema kvalitetnih fotografija ili aktuelnog razloga. Mislođin i Obrenovac navoditi prirodno; Beograd koristiti kao poreklo publike i širi izletnički kontekst, bez menjanja stvarne adrese.

## 5. Backlink i lokalni citati — konkretne prilike

### 5.1. Pravila i kriterijumi

Cilj je stvarna preporuka, lokalni citat, turističko predstavljanje ili poslovno partnerstvo. Ne kupovati pakete linkova, tačno zadate keyword anchor-e ili lažne recenzije. Plaćeno oglašavanje može imati poslovnu vrednost uz jasno označavanje i odgovarajući sponsored/nofollow tretman; to nije kupovina garantovanog organskog ranga. Ne raditi masovne razmene linkova.

Za svaki kontakt pripremiti potvrđen NAP, kratak opis, uslužni URL, 5–10 originalnih fotografija sa pravom korišćenja i odgovore o kapacitetu/uslovima. Prirodni anchor može biti naziv Dukata ili opis relevantne usluge. Ne zahtevati „dofollow“ kao uslov uredničke saradnje.

### 5.2. Proverene javne prilike i način obraćanja

**Trošak:** „nepotvrđeno“ znači da nije utvrđen aktuelni cenovnik objave za vlasnika. Besplatna pomoć korisniku portala ili besplatna registracija ne dokazuje besplatno predstavljanje objekta. Nijedan navedeni sajt nije kontaktiran.

| Prioritet | Sajt i tačan URL | Tip i relevantnost / usluga | Legitimni pristup i kontakt | Trošak / granice provere |
|---|---|---|---|---|
| P1 | [TOB — Obrenovac](https://www.tob.rs/sr/obrenovac-kat) | Zvanična turistička organizacija; restoran, izlet, smeštaj | Zatražiti uslove za proverenu lokalnu ponudu; [javni Kontakti](https://www.tob.rs/sr/o-nama/kontakti), tobsekretarica@tob.rs | Nepotvrđeno; nema garancije uvrštavanja |
| P1 | [TOS — kontakt](https://www.serbia.travel/sr-lat/kontakt/) | Nacionalna turistička organizacija; ruralna ponuda | Poslati činjenični press kit i pitati da li prijava ide preko lokalne TO; javna kontakt forma | Nepotvrđeno; nije katalog sa automatskom objavom |
| P1 | [ObrenovacInfo adresar](https://www.obrenovacinfo.rs/adresar) | Lokalni adresar sa NAP/website poljima; sve tri usluge | Preko „Dodaj objekat u adresar“ sa javne naslovne/forme, ili urednika; proveriti aktuelni postupak | Nepotvrđeno; direktno relevantan lokalni citat |
| P1 | [Lokalne novine — O nama](https://www.lokalnenovine.rs/onama.php) | Lokalni medij; priča o ugostiteljstvu i Mislođinu | [Javni kontakt](https://www.lokalnenovine.rs/kontakt.php), lokalne.obc@gmail.com; ponuditi stvarnu priču, fotografije i sagovornika, uz odvajanje oglasa od redakcije | Nepotvrđeno |
| P1 | [Selo.rs](https://selo.rs/) · [registracija vlasnika](https://selo.rs/register) | Seoski smeštaj i filter Beograd–okolina | Registrovati owner nalog posle provere uslova; tačne jedinice, dostupnost i link gde platforma dozvoli | Aktuelna naknada/provizija nepotvrđena |
| P1 | [Gde proslaviti](https://gdeproslaviti.com/) | Portal za izbor prostora i broja gostiju | Pitati za predstavljanje sale do 70 i stvarno podržane porodične događaje; javni kontakt sa naslovne | Naknada za objekte nepotvrđena; oglašena besplatna pomoć gostu nije cena objave |
| P2 | [PlanPlus — restorani Obrenovac](https://www.planplus.rs/obrenovac/restorani) | Restoranski i poslovni direktorijum sa adresama i mapom | „Prijavi novi objekat“ i Kontakt link na istoj stranici; prvo proveriti da li listing već postoji pa zatražiti dopunu NAP-a/sajta | Aktuelna cena osnovnog/premium listinga nepotvrđena |
| P2 | [Dečiji Grad — primer lokalne atrakcije](https://www.decijigrad.rs/atrakcije/etno-selo-zabranska-bajka/) | Porodični izleti/atrakcije; restoran i imanje | Preko kontakta u navigaciji ponuditi originalnu prezentaciju Dukata; bez tvrdnje o organizovanom dečjem programu | Nepotvrđeno; primer potvrđuje relevantnu uredničku kategoriju |
| P2 | [SAGA Media — kontakt](https://sagamedia.rs/kontakt) | Lokalni medij Obrenovca | Javna forma ili redakcija@magnetplus.net; ponuditi lokalnu priču i proveriti da li je urednička ili komercijalna | Nepotvrđeno; javno prikazani kontakt proveriti pri slanju |
| P2 | [Feruvi — etno sela](https://feruvi.rs/blog/etno-sela-u-srbiji) | Turistički vodič; ruralni vikend/smeštaj | Uredniku ponuditi dokumentovanu informaciju za buduće ažuriranje; kontakt sa sajta, bez nagađanja adrese | Članak potvrđen u indeksiranom rezultatu; direktni web open u ovoj proveri nije uspeo; cena nepotvrđena |
| P2 | [Zen Garden — vodič za okolinu Beograda](https://www.zengarden.rs/blog/etno-sela-bazeni-imanja-okolina-beograda) | Izletnički vodič drugog poslovnog subjekta | Urednički predlog dopune ako Dukat odgovara kriterijumima; prvo proveriti interes; nije neutralna turistička institucija | Nepotvrđeno; ne tražiti lažno predstavljanje bazena kojih nema potvrđeno |
| P2 | [Banbus — O nama i kontakt](https://www.banbus.co.rs/o-nama.html) | Turistička agencija sa ogrankom Obrenovac; moguća poslovna saradnja | Javni office@banbus.co.rs / kontakt sa stranice; razgovor o stvarnim uslovima grupne posete, ne fiktivnom aranžmanu | Poslovni uslovi nepotvrđeni; postoje i zastarele informacije na strani pa proveriti pre ugovora |
| P2 | [SKC Obrenovac — kontakt](https://obrenovac-info.co.rs/kontakt/) | Lokalna kulturna/sportska ustanova; moguća saradnja za stvarne goste/događaje | Javna forma ili info@obrenovac-info.co.rs; konkretan predlog usluge ako postoji potreba i odgovarajući postupak | Nema potvrđene saradnje/cene; institucija ne mora objavljivati preporuke |
| P2 | [Booking — javni postojeći rezultat](https://www.booking.com/hotel/rs/etno-selo-dukat-obrenovats.html) | Smeštajni kanal i citat | Prvo potvrditi vlasništvo/pristup postojećem listingu i podatke; ne praviti duplikat naloga | Aktuelni owner ugovor/provizija nepoznati; danas bot/JS zaštita ograničava javnu proveru |
| P3, uslovno | [4weddings](https://4weddings.rs/) | Portal za venčanja | Tek nakon potvrde da Dukat stvarno prihvata takve događaje; kontakt/vendor prijava iz menija | Nepotvrđena cena za vendora; besplatan plan za mladence nije dokaz besplatnog oglašavanja |

Ovo je lista prilika, ne lista dobijenih backlinkova. Društveni link, nofollow citat ili OTA listing mogu doneti posete i poverenje i kada ne prenose očekivani ranking signal. Ne postoje izmereni DA/DR podaci u ovoj analizi.

### 5.3. Četiri potpuna predloga outreach poruke

**Turistički portal/organizacija**  
Predmet: Predlog predstavljanja potvrđene turističke ponude u Mislođinu

> Poštovani,
>
> Javljamo se iz Etno sela Dukat, Oskara Daviča 24, Mislođin kod Obrenovca. Na jednom imanju predstavljamo restoran domaće kuhinje, smeštaj u tradicionalnim magazama i salu za porodične proslave do 70 gostiju.
>
> Želeli bismo da saznamo da li postoji odgovarajući postupak za uvrštavanje naše ponude u vaš turistički vodič. Možemo dostaviti originalne fotografije sa pravom objave, potvrđene kontakt podatke i pregled usluga. Zvanični sajt je https://etnoselodukat.rs/.
>
> Molimo vas za kriterijume, potrebnu dokumentaciju i informaciju o eventualnoj naknadi. Ako smatrate da ponuda odgovara vašoj publici, rado ćemo odgovoriti na dodatna pitanja.
>
> Srdačno, [ime i uloga], Etno selo Dukat, +381 64 005 0106

**Lokalni medij**  
Predmet: Predlog lokalne priče — domaća kuhinja i seoski ambijent u Mislođinu

> Poštovana redakcijo,
>
> Predlažemo priču o Etno selu Dukat u Mislođinu kod Obrenovca i stvarnoj ugostiteljskoj ponudi našeg imanja. Možemo obezbediti razgovor sa vlasnikom, aktuelne fotografije i proverene informacije o restoranu, magazama i porodičnim okupljanjima.
>
> Ne šaljemo gotovu nezavisnu preporuku o sebi; rado bismo odgovorili na pitanja vaše redakcije kako biste samostalno procenili da li tema ima vrednost za lokalne čitaoce. Informacije su dostupne na https://etnoselodukat.rs/.
>
> Molimo javite kome možemo poslati materijal i da li je reč o redakcijskom sadržaju ili komercijalnoj ponudi, kako bismo jasno dogovorili uslove.
>
> Srdačno, [ime i kontakt]

**Bloger/vodič za izlete**  
Predmet: Predlog provere nove lokacije za vaš vodič u okolini Beograda

> Zdravo [ime],
>
> Pročitali smo vaš vodič [tačan naziv članka] i želeli bismo da predložimo da razmotrite Etno selo Dukat u Mislođinu kod Obrenovca za neko buduće ažuriranje. Naš sajt prikazuje restoran, tradicionalne magaze i sadržaje imanja: https://etnoselodukat.rs/.
>
> Možemo poslati originalne fotografije i precizne odgovore na pitanja važna vašim čitaocima. Voleli bismo da sadržaj zasnujete na sopstvenoj proveri; ne očekujemo pozitivan prikaz ili unapred određen anchor tekst. Ako saradnja podrazumeva naknadu ili gostoprimstvo, dogovorili bismo uslove i transparentno označavanje unapred.
>
> Da li vam ova lokacija odgovara i koje informacije su vam potrebne?
>
> Pozdrav, [ime i uloga]

**Poslovni partner/agencija**  
Predmet: Razgovor o mogućoj saradnji za posete Mislođinu

> Poštovani,
>
> Želeli bismo da proverimo da li vaši gosti ili partneri imaju potrebu za restoranom ili boravkom u Mislođinu kod Obrenovca. Etno selo Dukat ima restoran domaće kuhinje, tradicionalne magaze i salu do 70 gostiju.
>
> Pre bilo kakve ponude potrebno je da zajedno proverimo broj gostiju, termine, meni, kapacitet smeštaja i uslove. Ne nudimo unapred potvrđen paket niti prevoz. Ako postoji interesovanje, možemo poslati tačne podatke i dogovoriti razgovor sa vlasnikom.
>
> Sajt: https://etnoselodukat.rs/. Ako nastane stvarna saradnja, možemo razgovarati i o njenom tačnom predstavljanju na sajtovima, bez obavezne razmene SEO linkova.
>
> Srdačno, [ime i kontakt]

### 5.4. Operativna evidencija i ritam

Voditi tabelu: domen, kontakt URL, datum provere, osoba/kanal, relevantna usluga, prva poruka, jedan razuman follow-up, odgovor, uslovi/trošak, javni URL, rel atribut, UTM po potrebi i stvarni upiti. Prvo 3–5 pažljivo pripremljenih lokalnih kontakata, zatim prilagoditi pristup. Ne slati masovne identične poruke i ne plaćati dok vlasnik ne odobri poslovnu vrednost ponude.

## 6. Ručne akcije u eksternim servisima

### 6.1. Cloudflare — WWW DNS, TLS i 301

**Potvrđen problem:** `www.etnoselodukat.rs` se ne razrešava. Apex HTTPS radi. Sadašnje vrednosti apex DNS-a i SSL režim nisu pregledani u nalogu; ne menjati ih naslepo.

1. Ući u zonu `etnoselodukat.rs`; proveriti da su nalog i domen pravi i sačuvati snimak postojećih DNS/Rules postavki. Ne dirati MX/TXT/mail ili postojeći apex.
2. SSL/TLS → Edge Certificates: potvrditi **Active** sertifikat koji pokriva www. HTTPS mora završiti TLS pre dobijanja redirecta. Ne prelaziti na Flexible niti gasiti postojeće zaštite.
3. Rules → Overview → Create rule → Redirect Rule. Naziv: `WWW to canonical apex`. Custom filter: `(http.host eq "www.etnoselodukat.rs")`.
4. Dynamic target expression: `concat("https://etnoselodukat.rs", http.request.uri.path)`. Status **301**. **Preserve query string: Enabled**. Obuhvat oba protokola; proveriti redosled drugih redirect pravila.
5. Za redirect-only www dodati DNS **A**, Name **www**, IPv4 **192.0.2.1**, **Proxied**, TTL Auto. Ovo je Cloudflare dokumentovani placeholder za edge redirect, ne IP našeg origin servera. Ne koristiti DNS-only i ne praviti konflikt sa postojećim CNAME/AAAA zapisom. Ako www sada ima neku poslovnu namenu, prvo proveriti.
6. Testirati stvarne GET/HEAD odgovore bez zaobilaženja TLS-a:

```text
https://www.etnoselodukat.rs/restoran/?utm_source=test&x=1
301 Location: https://etnoselodukat.rs/restoran/?utm_source=test&x=1

http://www.etnoselodukat.rs/smestaj/?x=1&x=2
301 Location: https://etnoselodukat.rs/smestaj/?x=1&x=2
```

Za već canonical putanje cilj je jedan skok. Ne dodavati apex→www povratno pravilo. Ako se koristi Bulk Redirects umesto Single Redirects, uključiti preserve query, subpath matching i preserve path suffix; koristiti jedan izabrani postupak da se pravila ne sukobe. [Cloudflare www postupak](https://developers.cloudflare.com/pages/how-to/www-redirect/), [Single Redirect UI](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/create-dashboard/).

### 6.2. Cloudflare — cache i deploy pravila

1. U stvarnom Pages projektu potvrditi build `npm run build`, output `dist` i Node verziju kompatibilnu sa lockfile-om. Za ovaj Windows agent korišćen je `--configLoader native`; to nije automatski zahtev drugog hosta.
2. Build generiše `_headers` prema stvarnim hash nazivima. Potvrditi da upload uključuje `_headers`, `_redirects`, 404 i sve assets/slike. Za Functions/Worker odgovore `_headers` sam nije dovoljan.
3. U Cache Rules, legacy Page Rules i Browser Cache TTL proveriti da ništa ne nadjačava HTML revalidaciju i ciljane cache headere. Zadržati poštovanje odgovarajućih origin pravila. Ne uvoditi opšti Cache Everything za HTML.
4. Posle objave proveriti:

```http
# HTML i neverzionisani resursi
Cache-Control: public, max-age=0, must-revalidate

# Isključivo hashovani JS/CSS i optimized image varijante
Cache-Control: public, max-age=31536000, immutable
```

5. Proveriti novi hash resurs, originalnu sliku, favicon, robots i sitemap. Ne prepisivati isti immutable URL drugim bajtovima. Generisano je 82 pravila; test zaustavlja build pre prelaska limita 100. Dokumentacija opisuje primenu headera na statičke odgovore. [Cloudflare Pages headers](https://developers.cloudflare.com/pages/configuration/headers/).

### 6.3. Email obfuscation, kompresija i security

**Email:** ne isključivati zaštitu na osnovu same transformacije HTML-a. U namenskom browseru otvoriti produkciju i DevTools, Preserve log, hard reload; proveriti hydration upozorenja, konačni tekst i `mailto:karatedubica@gmail.com`, zatim pozivanje mail aplikacije bez slanja poruke. Ponoviti sporiju mrežu. Ako se problem reprodukuje i veže za obfuscation, najmanja intervencija je ciljano isključivanje samo Email Address Obfuscation za taj host/HTML kroz podržano pravilo, uz pre/posle test. WAF/TLS/bot zaštita ostaju. Tačni dostupni dashboard nazivi zavise od naloga; ne kreirati pravilo koje plan ne podržava. [Cloudflare email obfuscation](https://developers.cloudflare.com/waf/tools/scrape-shield/email-address-obfuscation/).

**Kompresija:** prethodni stvarni test potvrđuje identity/gzip/br istog JS-a sa identičnim dekompresovanim sadržajem i Vary. Sadašnji sveži odgovori takođe oglašavaju kompresiju; konkretna interna upotreba lokalnih sidecar-a nije dokazana. Sačuvati precompression. Proveriti `Content-Encoding` pri `Accept-Encoding: gzip` i `br`, dekompresovati i uporediti sa identity; ne dodavati globalni encoding header niti linkovati .br/.gz direktno. Ne menjati već ispravnu edge kompresiju bez razloga. [Cloudflare compression](https://developers.cloudflare.com/speed/optimization/content/compression/).

**Security:** HTTPS, nosniff i referrer politika su potvrđeni u uzorku. Proveriti realan SSL režim i postojeće zone postavke; ne uvoditi HSTS includeSubDomains pre rešavanja svih relevantnih subdomena i rollback plana. Za eventualni CSP prvo napraviti inventar Google Fonts, lokalnih module scriptova, inline noscript stilova/dinamičkih stilova, JSON-LD i Cloudflare decode. Testirati Report-Only pre enforcement-a; Maps/social su linkovi, ne nužno iframe resursi. Nema osnova za opšte gašenje zaštita.

### 6.4. Google Search Console — odmah nakon odobrenog deploy-a

1. Pre objave izvesti upite/stranice/uređaje za poznat period i zabeležiti datum izdanja. Koristiti istu property i filtere pri poređenju.
2. U Sitemaps prijaviti/proveriti `https://etnoselodukat.rs/sitemap.xml`; pet canonical URL-ova, bez legacy/404 i nepotrebnih query URL-ova. Ne izmišljati lastmod.
3. URL Inspection za svih pet URL-ova → Test live URL → pregled dostupnosti/renderovanog sadržaja i user canonical. Po indeksiranju uporediti Google-selected canonical. Jednom zatražiti indeksiranje važnih izmenjenih stranica; ponavljanje zahteva nije strategija ubrzavanja.
4. Page Indexing: očekivani 404 ne vraćati na početnu samo da se „očisti“ izveštaj. Legacy treba da bude redirect i da cilj bude ispravan 200. Ispitati neočekivane 404 sa stvarnim linkovima.
5. Performance: Web search, isti period, upit+page, mobile/desktop, brand/nonbrand; pratiti klikove, prikaze, CTR i prosečnu poziciju zajedno.
6. CWV: pratiti kada postoji dovoljan field uzorak; N/A nije prolaz. Links: povremeno izvesti i porediti, uz svest da izveštaj nije kompletna baza svih linkova.
7. Ručni Schema.org i Rich Results test na javnim URL-ovima. Validan Menu nije obećanje posebnog rich prikaza. Pratiti relevantne enhancement izveštaje samo ako ih Google generiše.

[Google — upotreba Search Console](https://developers.google.com/search/docs/monitor-debug/search-console-start). Detaljni plan našeg izveštavanja nalazi se u poglavlju 12; ovde nisu dati izmišljeni rezultati iz privatne konzole.

### 6.5. GBP i društvene mreže

GBP ručno sprovesti po poglavlju 4: pristup/verifikacija, kategorije, NAP/pin, redovni i posebni sati, website/menu/realna rezervaciona polja, fotografije, objave, review link i odgovori.

Instagram `https://www.instagram.com/etnoselodukat/` i TikTok `https://www.tiktok.com/@etno.selo.dukat` već su u kodu. Vlasnik treba da potvrdi kontrolu naloga, doda tačan website link i uskladi adresu/telefon/sate. Link-in-bio sa UTM može razlikovati kanal, npr. source instagram/tiktok, medium social. Promocija konkretne usluge vodi na njen URL.

Facebook URL nije potvrđen: pitati da li postoji zvanična stranica i ko je administrator; ne praviti novi duplikat na osnovu pretpostavke. Dodati sameAs i link tek kad se potvrdi. Na svim kanalima ne promovisati Magazu 3 kao raspoloživu, stare pakete ili nepostojeći parking/opremu. Objave/reels mogu predstaviti istu stvarnu fotografiju ili događaj uz prilagođen tekst, ne lažno iskustvo gosta. Social vidljivost nije izmereni direktni ranking faktor za konkretan URL.

### 6.6. Analytics i consent — opcije za odobrenje

| Opcija | Prednost | Ograničenje / obaveza | Koraci pre aktivacije |
|---|---|---|---|
| Samo GSC i poslovna evidencija | Nema nove klijentske skripte; organic upiti/klikovi | Ne meri tel/Maps/CTA klikove sajta | Urediti izvoze i neutralno pitanje o izvoru upita |
| Plausible | Jednostavnije agregatno praćenje i custom goals | Plan/hosting trošak i ograničenija analiza; privacy tvrdnje proveriti prema stvarnoj konfiguraciji | Odobriti alat/plan, podatke, zadržavanje i privacy tekst, zatim implementacija i test |
| GA4 | Događaji, izveštaji i moguća buduća Ads integracija | Više konfiguracije, consent/privacy i pažnja na duplo brojanje | Odobriti property, consent model/CMP po potrebi, eventi i pristupi; bez marketing opcija po automatizmu |
| Matomo | Kontrola i fleksibilna privacy podešavanja | Više održavanja kod self-host-a ili plaćen servis | Odobriti hosting, anonimizaciju/zadržavanje, cookies/consent režim i test |

Preporuka: za sada GSC; ako je cilj samo nekoliko poslovnih akcija, razmotriti jednostavniji agregatni alat. Ako postoji stvaran Ads/funnel plan, proceniti GA4. Ne aktivirati više alata istovremeno bez potrebe. Odsustvo cookies-a samo po sebi nije univerzalna potvrda da nisu potrebne druge privacy mere. Consent Mode nije saglasnost korisnika; tehnički režim ne zamenjuje potrebnu odluku o obradi.

[GA4 događaji](https://support.google.com/analytics/answer/9322688?hl=en), [Plausible privacy model](https://plausible.io/privacy-focused-web-analytics), [Matomo privacy podešavanja](https://matomo.org/faq/general/configure-privacy-settings-in-matomo/).

| Predloženi događaj | Okidač | Tumačenje |
|---|---|---|
| `phone_click` | Opšti tel link header/footer/kontakt | Namera poziva, bez zaključka o usluzi |
| `maps_click` | Potvrđeni venue.directions link | Otvaranje uputstva, ne dolazak |
| `accommodation_inquiry_click` | CTA jedinice ili booking bloka na `/smestaj/` | Upit za boravak, ne potvrđeno noćenje |
| `restaurant_inquiry_click` | Jasno označen restoran CTA u rezervacionom delu | Namera rezervacije stola |
| `celebration_inquiry_click` | Namenski CTA na `/proslave/` | Namera dogovora o proslavi |

Parametri: `page_path` bez query-ja, `placement`, `service`, `method=tel|maps`. Jedna primarna aktivacija: uslužni CTA ima prednost nad generic phone eventom; klik na shared header telefon se ne klasifikuje kao smeštaj samo jer je korisnik na toj stranici. Testirati pointer i keyboard, native href, consent prihvatanje/odbijanje/povlačenje, odsustvo PII i nepristrasno brojanje. Ne slati email, tekst poruke, lične podatke rezervacije ili ceo UTM/query string bez potrebe.

**Trenutno stanje:** postoji specifikacija, ali nema SDK-a, aktivnog listener-a, dataLayer/beacon slanja, novog cookie-ja ili consent bannera. Potrebno je korisnikovo odobrenje pre implementacije. Potvrđene rezervacije i prihod meriti odvojeno kroz stvarnu poslovnu evidenciju.

## 7. Potvrđene činjenice i pitanja za vlasnika

Radno vreme više nije nepoznato: korisnik je izričito potvrdio uto–ned 09–22 i ponedeljak zatvoreno. Potrebni su samo izuzeci/praznici i eventualno različiti sati kuhinje ili prijave smeštaja. Kapacitet sale 70 i vidljiva cena noćenja 40 € već su potvrđeni za prikaz; ne tretirati ih kao potpuno nepoznate.

| Tema / sadašnje stanje | Konkretno pitanje | Gde se odgovor koristi |
|---|---|---|
| Sati potvrđeni | Da li su ovo sati restorana/objekta i postoje li posebni sati kuhinje, prijave i praznični izuzeci? | Kontakt/hours UI, GBP posebni sati, JSON-LD samo potvrđen raspored |
| 40 € vidljivo | Da li se 40 € odnosi na osobu, celu magazu ili drugi osnov; na koje trajanje/termin i postoje li dodatni troškovi? | `/smestaj/`, uslovi i eventualni opravdani Offer |
| Doručak nije potvrđen | Da li se nudi doručak uz noćenje i da li je uključen ili se posebno plaća? | Smeštaj/FAQ ako nastane, booking kanal; ne podrazumevati |
| Magaza 3 u pripremi | Da li je i dalje u pripremi; kada je stvarno završena i spremna, koje fotografije/uslovi potvrđuju otvaranje? | Kartica, CTA i Accommodation schema tek posle potvrde |
| Kapacitet jedinica | Koliko odraslih/dece prima svaka magaza i kakav je tačan raspored ležajeva? | Opisi Magaze 1/2, booking, guest accommodation za proslave |
| Oprema | Ima li svaka jedinica privatno kupatilo, grejanje/klimu, Wi-Fi i ostalu opremu; šta tačno pripada kojoj? | Smeštaj i relevantne schema amenity samo uz potvrdu |
| Prijava/odjava | Koje su check-in/check-out granice i postupak kasnog dolaska? | Informacije pre rezervacije i vodič |
| Rezervacija | Ko potvrđuje termin, kojim kanalom, postoji li avans i kako se menja/otkazuje dogovor? | Sve tri usluge, CTA objašnjenje i booking opcije |
| Vrste proslava | Da li stvarno prihvatate svadbe, krštenja, rođendane; koje vrste i pod kojim uslovima? | `/proslave/`, GBP kategorije/objave, eventualni zasebni brief |
| Sala do 70 | Da li 70 znači sedeća mesta u kom rasporedu; koliki je praktični minimum i da li je korišćenje isključivo? | Proslave, vodič, odgovor na kvalifikovane upite |
| Meniji proslava | Koji su aktuelni iznosi, osnov po gostu, uključeno piće i uslovi prilagođavanja? | Meni/vidljiva ponuda, eventualni Offer; sinhronizacija plakata |
| Wednesday ponuda | Da li i dalje važi 400 dinara, za koja jela i datume, i da li treba rezervacija? | Početna/restoran/plakat/social/GBP; rešava novu uočenu neujednačenost |
| Restoranski cenovnik | Da li svih 51 stavki, porcije i cene i dalje važe i ko odobrava ažuriranje? | restaurantMenu, Menu/Offer, originalni plakati i GBP menu |
| Parking | Da li parking stvarno postoji, gde je, čiji je, da li je besplatan i kakav je pristup? | Dolazak i sadržaj; ne objavljivati pre odgovora |
| Dodatni uslovi | Pravila za ljubimce, pristupačnost/prilaz, kolica, decu/igralište i kontakt sa životinjama? | Kontakt/praktične informacije i sadržaj vodiča |
| Lokacija | Koji je tačan javni Place URL/Place ID i pin ulaza; da li svi listinzi imaju isto ispravno naselje? | Maps Directions, GBP, hasMap; GeoCoordinates tek iz potvrđenog preciznog podatka |
| Profili | Ko kontroliše Instagram/TikTok, postoji li zvanični Facebook i koji URL? | Header/footer/social i sameAs |
| Originalni materijal | Imamo li pravo na objavu fotografija gostiju i potvrđenu priču o magazama? | GBP, press kit i novi originalni sadržaj |

Ne čekati ove odgovore da bi se prikazivalo već potvrđeno radno vreme. Ne unositi nepouzdane podatke iz tuđeg direktorijuma kao owner potvrdu. „Nije potvrđeno“ ne znači da pogodnost ne postoji; znači da još nije osnova za javnu tvrdnju.

## 8. Tehničko stanje, merenja i testovi

### 8.A. Sveži laboratorijski inventar i javne provere

Vreme lokalnog inventara: **2026-12-03T20:29:04.264Z UTC ISO**. Vreme javnih zahteva: **2026-12-03T20:29:10.644Z**. Lokacija izvršavanja je ova Windows agent sesija; javni HTTP uzorak nije kontrolisan browser benchmark.

| Metrika | Baseline | Sada | Tumačenje |
| --- | --- | --- | --- |
| JS svi chunk-ovi, B | 206718 | 215835 | Neto rast 4.41% |
| CSS svi chunk-ovi, B | 126031 | 128113 | Neto rast 1.65% |
| JS gzip, B | 65436 | 68509 | Zbir po fajlovima |
| CSS gzip, B | 25590 | 26560 | Zbir po fajlovima |
| JS Brotli, B | 56285 | 58895 | Lokalna kompresija |
| CSS Brotli, B | 21753 | 22374 | Lokalna kompresija |
| Pun dist uključujući sidecar-e, B | N/A — arhiviran je samo podskup starog output-a | 222840646 | Nije težina inicijalnog učitavanja |
| Dist bez .gz/.br, B | N/A | 222551813 | Uključuje javne originale slika |
| Broj dist datoteka | N/A | 580 | Nema uporedivog punog početnog inventara |
| LCP | N/A | N/A | Nema uspešnog LH merenja |
| CLS | N/A | N/A | Nema uspešnog LH merenja |
| FCP | N/A | N/A | Nema uspešnog LH merenja |
| TBT | N/A | N/A | Nema uspešnog LH merenja |
| INP | N/A | N/A | Nema stvarnih field podataka; TBT nije INP |
| Lighthouse mobile / desktop | N/A — 429 | N/A — ponovo 429 | Ne postoji ocena niti dokaz ubrzanja |
| Ukupni inicijalni browser transfer | N/A | N/A | HTML-linked zbir nije network merenje |

**Finalni HTML dokumenti:**

| URL | Pre B | Sada B | Razlika B |
| --- | --- | --- | --- |
| / | 49563 | 53132 | 3569 |
| /restoran/ | 41534 | 70539 | 29005 |
| /smestaj/ | 33701 | 41825 | 8124 |
| /proslave/ | 26960 | 33118 | 6158 |
| /kontakt/ | 14145 | 18715 | 4570 |

Rast restoranskog HTML-a uključuje detaljni Menu graph i dodatni sadržaj; povećanje HTML-a samo po sebi ne dokazuje render regresiju.

**HTML-linked JS/CSS po stranici — gzip B:**

| URL | JS pre | JS sada | CSS pre | CSS sada |
| --- | --- | --- | --- | --- |
| / | 55902 | 59006 | 23727 | 24263 |
| /restoran/ | 56279 | 59687 | 25002 | 25634 |
| /smestaj/ | 53813 | 56147 | 23727 | 24231 |
| /proslave/ | 53245 | 56443 | 23727 | 24424 |
| /kontakt/ | 48542 | 51425 | 21580 | 22107 |

Ovo uključuje script/modulepreload/stylesheet reference, bez slika/fontova/HTML-a; ne tretirati kao inicijalni network transfer i ne sabirati zajedničke resurse preko pet navigacija.

**Svi sadašnji JS/CSS bundle-ovi:**

| Fajl | Raw B | Gzip B | Brotli B |
| --- | --- | --- | --- |
| assets/ContactSection-BWZa6LqW.css | 376 | 209 | 144 |
| assets/ContactSection-C9y-aCyZ.js | 3526 | 1434 | 1211 |
| assets/enhancements-BrHg_ltU.css | 113115 | 21898 | 18557 |
| assets/enhancements-DDehYssq.js | 162695 | 47126 | 40652 |
| assets/kontakt-BeVFCSp0.js | 909 | 560 | 495 |
| assets/magaze-B7vU67eu.css | 278 | 177 | 143 |
| assets/magaze-CYTTPOOh.js | 6269 | 2188 | 1871 |
| assets/main-CKjeZvrm.js | 7030 | 2744 | 2300 |
| assets/notFound-qbf2CsPt.css | 1720 | 588 | 470 |
| assets/notFound-tSbXzRGU.js | 1794 | 952 | 773 |
| assets/PhotoGallery-B_6VQnFA.css | 7639 | 2156 | 1813 |
| assets/PhotoGallery-C2gTgTaO.js | 10083 | 3864 | 3384 |
| assets/proslave-CRhiHBut.js | 4504 | 1714 | 1465 |
| assets/proslave-iWDM34VK.css | 234 | 161 | 118 |
| assets/restoran-C7YOVbCy.js | 11698 | 4089 | 3507 |
| assets/restoran-CB2toxLN.css | 4751 | 1371 | 1129 |
| assets/useScrollReveal-CSG2wjKj.js | 4764 | 2305 | 1938 |
| assets/VenueImage-C_zlfdLH.js | 1096 | 664 | 574 |
| assets/WednesdayOffer-Ba1TYhwK.js | 1467 | 869 | 725 |

**Slike — uporediva širina, isti izvor:**

| Izvor | Širina | Pre B | Sada B | Promena | Encoding sada |
| --- | --- | --- | --- | --- | --- |
| images/celebration-offer.jpg | 1024 | 2025188 | 474924 | -76.5% | q88 |
| images/dukat-banner-optimized.webp | 160 | 13346 | 11756 | -11.9% | q76 |
| images/dukat-banner-optimized.webp | 320 | 51084 | 46088 | -9.8% | q76 |
| images/dukat-banner-optimized.webp | 480 | 111382 | 99116 | -11.0% | q76 |
| images/dukat-banner-optimized.webp | 640 | 185722 | 166334 | -10.4% | q76 |
| images/dukat-banner-optimized.webp | 768 | 252726 | 223420 | -11.6% | q76 |
| images/dukat-banner-optimized.webp | 960 | 351090 | 311648 | -11.2% | q76 |
| images/dukat-banner-optimized.webp | 1186 | 571382 | 500658 | -12.4% | q76 |
| images/restaurant-homestead-watermark.png | 1440 | 1648210 | 536510 | -67.4% | q80 |
| images/stay-hero-blue-cottage.png | 160 | 19090 | 17224 | -9.8% | q76 |
| images/stay-hero-blue-cottage.png | 320 | 73554 | 65694 | -10.7% | q76 |
| images/stay-hero-blue-cottage.png | 480 | 152268 | 135304 | -11.1% | q76 |
| images/stay-hero-blue-cottage.png | 640 | 239618 | 212344 | -11.4% | q76 |
| images/stay-hero-blue-cottage.png | 768 | 315326 | 277418 | -12.0% | q76 |
| images/stay-hero-blue-cottage.png | 960 | 422974 | 372518 | -11.9% | q76 |
| images/stay-hero-blue-cottage.png | 1024 | 467714 | 409164 | -12.5% | q76 |
| images/wednesday-poster-sharp-v2.webp | 160 | 64346 | 20016 | -68.9% | q90 |
| images/wednesday-poster-sharp-v2.webp | 320 | 217874 | 64228 | -70.5% | q90 |
| images/wednesday-poster-sharp-v2.webp | 480 | 454734 | 117632 | -74.1% | q90 |
| images/wednesday-poster-sharp-v2.webp | 640 | 743436 | 180950 | -75.7% | q90 |
| images/wednesday-poster-sharp-v2.webp | 768 | 1026722 | 234556 | -77.2% | q90 |
| images/wednesday-poster-sharp-v2.webp | 960 | 1515910 | 305380 | -79.9% | q90 |
| images/wednesday-poster-sharp-v2.webp | 1052 | 1887320 | 373090 | -80.2% | q90 |

Ukupno pet izmenjenih porodica: **12811016 → 6251752 B**, ušteda **6559264 B (51.2%)**. Posle uključuje dodatne manje dekorativne kandidate koji nisu postojali ranije. Vizuelni kvalitet nije numerički ocenjen u browseru u ovoj sesiji.

**Javni HTTP rezultati ove provere:**

| URL | Status | Location / greška |
| --- | --- | --- |
| https://etnoselodukat.rs/ | 200 | — |
| https://etnoselodukat.rs/restoran/ | 200 | — |
| https://etnoselodukat.rs/smestaj/ | 200 | — |
| https://etnoselodukat.rs/proslave/ | 200 | — |
| https://etnoselodukat.rs/kontakt/ | 200 | — |
| https://etnoselodukat.rs/magaze | 301 | https://etnoselodukat.rs/smestaj/ |
| https://etnoselodukat.rs/magaze.html | 301 | https://etnoselodukat.rs/smestaj/ |
| https://etnoselodukat.rs/magaze?audit=1 | 301 | https://etnoselodukat.rs/smestaj/?audit=1 |
| https://etnoselodukat.rs/magaze.html?audit=1 | 301 | https://etnoselodukat.rs/smestaj/?audit=1 |
| https://etnoselodukat.rs/restoran | 308 | https://etnoselodukat.rs/restoran/ |
| https://etnoselodukat.rs/nepostojeca-audit-20261203/ | 404 | — |
| https://etnoselodukat.rs/audit-nepostojeca/duboka/putanja/ | 404 | — |
| https://etnoselodukat.rs/robots.txt | 200 | — |
| https://etnoselodukat.rs/sitemap.xml | 200 | — |
| http://etnoselodukat.rs/restoran/?audit=1 | 301 | https://etnoselodukat.rs/restoran/?audit=1 |
| https://www.etnoselodukat.rs/restoran/?audit=1 | N/A — DNS | curl: (6) Could not resolve host: www.etnoselodukat.rs<br> |
| https://etnoselodukat.rs/assets/main-DYl_Mxvl.js | 200 | — |
| https://etnoselodukat.rs/images/optimized/dukat-banner-optimized-40b9777981-1186.webp | 200 | — |

**TTFB pojedinačnog curl zahteva stare produkcije, sekunde:**

| Stranica | Baseline s | Sada s |
| --- | --- | --- |
| https://etnoselodukat.rs/ | 0.157288 | 0.171906 |
| https://etnoselodukat.rs/restoran/ | 0.113663 | 0.153113 |
| https://etnoselodukat.rs/smestaj/ | 0.096458 | 0.119871 |
| https://etnoselodukat.rs/proslave/ | 0.110788 | 0.113818 |
| https://etnoselodukat.rs/kontakt/ | 0.135085 | 0.105294 |

TTFB uzorci nisu ponovljeni kontrolisani eksperimenti: razlikuju se vreme/cache/edge uslovi i produkcija još nije nova verzija. Ne računati „ubrzanje optimizacije“ iz te dve kolone. LCP/FCP/CLS/TBT su lab metrike samo ako se izmere; INP/CWV stvarnih korisnika zahtevaju terenske podatke.

**Produkcijski headeri u uzorku:**

| Resurs | Cache-Control | Encoding | Vary |
| --- | --- | --- | --- |
| home | public, max-age=0, must-revalidate | gzip | accept-encoding |
| js | public, max-age=14400, must-revalidate | gzip | accept-encoding |
| image | public, max-age=14400, must-revalidate | — | — |
| probe-5 | no-store | gzip | accept-encoding |

**Ponovljena produkcijska identity/gzip/br provera:**

| Zahtev / stvarni encoding | Transfer B | Dekompresovano B | Identično identity |
| --- | --- | --- | --- |
| identity / identity | 7219 | 7219 | true |
| gzip / gzip | 2866 | 7219 | true |
| br / br | 2979 | 7219 | true |

Testirani javni JS: https://etnoselodukat.rs/assets/main-DYl_Mxvl.js. Brotli nije manji od gzip-a u ovom konkretnom uzorku. Interna upotreba sidecar-a i origin detalji ne mogu se zaključiti samo iz wire formata. Lokalni postbuild komprimovao je 30 fajlova: 623.620 B originala → 132.739 B .br i 156.094 B .gz; testovi dekompresije prolaze.

**Sitemap, stvarni sadržaj:**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://etnoselodukat.rs/</loc></url>
  <url><loc>https://etnoselodukat.rs/restoran/</loc></url>
  <url><loc>https://etnoselodukat.rs/smestaj/</loc></url>
  <url><loc>https://etnoselodukat.rs/proslave/</loc></url>
  <url><loc>https://etnoselodukat.rs/kontakt/</loc></url>
</urlset>
```

**Robots, stvarni sadržaj:**

```text
User-agent: *
Allow: /

Sitemap: https://etnoselodukat.rs/sitemap.xml
```

**Rezultati komandi ove sesije:**

| Komanda | Ishod | Obuhvat |
| --- | --- | --- |
| npm.cmd run build -- --configLoader native | PASS | 68 modula; 7 prerender HTML izlaza; automatski verify/precompress |
| node scripts/verify-build.mjs | PASS | 6 konfigurisanih stranica + 404, uključujući legacy |
| npm.cmd run test:gallery | 5/5 PASS | decode, susedi, race, greška i responsive preloader |
| npm.cmd run test:schema | 6/6 PASS | graph, meni, ponude, jedinice, Service i sati |
| npm.cmd run test:images | 7/7 PASS | kandidati/dimenzije/alfa/budžeti/preload/manifest/fontovi |
| npm.cmd run test:hosting | 5/5 PASS | headers, limiti, cache, sidecar, legacy |
| npm.cmd run test:quality | 7/7 PASS | route/no-JS/fokus/godina/cene/kontrast |
| npm.cmd audit --json | PASS, 0 poznatih ranjivosti | Online provera bez install/fix/update |
| Lighthouse mobile / desktop API | NEMA MERENJA | 429 RESOURCE_EXHAUSTED; nije rezultat 0 |
| Browser smoke | NIJE IZVRŠEN | Prethodni bezbednosni blok/namenska sesija nedostupna; bez zaobilaženja |
| Schema.org/Rich Results interaktivni test | NIJE IZVRŠEN | Potrebna ručna provera; parser i unit test nisu spoljni validator |

Verzije iz lockfile-a: vue 3.5.44, vite 7.3.7, @vitejs/plugin-vue 6.0.10, sharp 0.35.5; Node tokom izvršavanja v24.11.1. Npm upozorenje min-release-age je iz okruženja; nije instalirana nova zavisnost.

Radno vreme: JSON-LD sadrži šest otvorenih dana 09–22 i Monday 00:00/00:00 (zatvoreno), u skladu sa vidljivim rasporedom. Za tumačenje zatvorenog dana i Google podrške proveriti [LocalBusiness dokumentaciju](https://developers.google.com/search/docs/appearance/structured-data/local-business). Samoprikazane Google ocene nisu vraćene u aggregateRating; [review snippet pravila](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) razlikuju takav markup od podržanih rezultata.



### 8.1. Arhitektura i održivost

Vue MPA sa statičkim generisanjem je dovoljna za ovaj obim. `src/entry-server.js` mapira komponente; `scripts/prerender.mjs` koristi iste SFC-ove i Teleport izlaz, a klijent bira `createSSRApp` kada postoji prerender marker. Nema potrebe za produkcijskim Node serverom. Za novu stranicu ručno se usklađuju HTML entry, client entry, SSR mapa, config i Vite inputs; procedura je dokumentovana. Za dublje putanje dodatno proveriti postojeći depth model header/home/favicon linkova.

Nuxt je svesno odbijena arhitektonska opcija. Ne označavati ga kao neizvršenu obaveznu SEO popravku. SSG kvalitet zavisi od konačnog HTML-a, URL-ova i hostinga; trenutni full HTML zadovoljava te osnove. Buduća template/Laravel integracija je zaseban proizvodni zadatak, bez današnje potrebe za migracijom.

### 8.2. Hydration, no-JS i interakcije

Prerender i footer test kalendarske godine prolaze; browser Console nije pregledan. Cloudflare email transformacija je potencijalni race/mismatch rizik, ne potvrđen bug. `window/document` su u pregledanim ključnim komponentama vezani za lifecycle/klijentske grane; uspešan SSR nije dokaz da svi browser tokovi rade.

Bez JS-a glavni tekst, uslužni linkovi, cene i primarne slike su u HTML-u. Noscript otkriva sve menu panele i mobilnu navigaciju. Scroll reveal klase koje skrivaju elemente dodaju se tek posle mount-a; no-JS tekst nije namerno skriven. Galerija ima SSR sliku, ali pune interaktivne funkcije/tab promene/dialog traže JS. Ne tvrditi da je svaki slide galerije dostupan kao zaseban HTML ekran.

Gallery preloader zadržava prethodni prikaz do decode-a, greška čuva postojeću sliku, indikator kasni 250 ms, stale navigation ne upisuje stari rezultat, susedi su ograničeni i cache ima limit. Lightbox koristi native dialog, keyboard i focus restore, resize listener ima cleanup. Testovi logike ne zamenjuju iOS dialog/touch/zoom proveru.

### 8.3. Slike, CSS, fontovi i performanse

Responsive manifest i realni src/srcset/sizes/dimenzije su sačuvani. Hero preload koristi isti izbor kandidata i sizes kao SSR slika. Plakati ostaju lazy i povezani sa originalom. Dekorativni DPR je ograničen na 2 i odlaže se iza primarnog decode-a; to ne dokazuje efekat na stvarni LCP. `ResponsiveImage` posle mount-a precizira sizes i potencijalno menja kandidata; duplo preuzimanje treba izmeriti u Network panelu.

Globalni CSS oko 113 kB i Google Fonts stylesheet ostaju kandidati za render blocking. Aktivni Cormorant normal 400/500/600/700 i italic 400/500/600, Noto Sans normal 400/500/600/700 ostali su. Nepotrebni Noto italic zahtevi uklonjeni. Nema coverage dokaza za brisanje istorijskih CSS slojeva. Self-host fontova, AVIF i lazy lightbox chunk ostaju opcioni uz merljiv cilj, proveru licence i vizuelnu regresiju.

Veliki `dist` uključuje originale za regenerisanje i direktne javne URL-ove; nije težina početne posete. Odvajanje build originala od javnog output-a može smanjiti upload, ali ne raditi pre mapiranja svih korišćenih URL-ova i rollback potreba. Ne brisati stare/originalne fotografije samo zbog ukupnog broja bajtova.

### 8.4. Pristupačnost i bezbednost

Potvrđene su male korekcije: no-JS mobilna navigacija, fokusabilan skip target, Escape/return focus, zatvaranje menija izlaskom fokusa, vidljiviji ciljano izmenjeni kontrasti, prelom kontakt linkova i reduced-motion back-to-top. Dokumentovani proračuni ciljnih footer boja su hover 2,49→11,91 i fokus 2,61→6,74. To nije rezultat provere celog sajta na svim fotografskim pozadinama.

Pre objave testirati 320/360/390 px, desktop, 200/400% zoom, Tab/Shift+Tab/Enter/Space/Escape, dialog focus ciklus, screen reader imena i touch. Nije izdata WCAG potvrda. Nema stroge CSP politike bez inventara i testiranja. `npm audit` je dependency signal, ne penetration test; nije pokrenut audit fix ili masovni update. Direktni paketi imaju namenu: Vue, Vite, Vue plugin i Sharp. Čista reprodukcija sa `npm ci` ostaje za odvojeni čist workspace/CI, ne za prepisivanje korisnikovog trenutnog node_modules.

## 9. Dodatne stranice i sadržaj — potpuni predlozi, bez implementacije

### 9.1. Prioriteti i granice

| Redosled | Tema | Odluka | Razlog |
|---:|---|---|---|
| 1 | Vikend u prirodi blizu Beograda | Predlog jednog originalnog vodiča | Nova informativna namera i put do restorana/smeštaja |
| 2 | Smeštaj u prirodi kod Obrenovca | Dopuna `/smestaj/` | Ista komercijalna namera, novi URL bi duplirao ponudu |
| 3 | Porodični ručak u prirodi | Dopuna `/restoran/` | Jelovnik/ambijent/rezervacija već tamo |
| 4 | Planiranje manje proslave | Uslovni drugi vodič | Opravdan samo uz praktične odgovore iz iskustva |
| 5 | Vikend u tradicionalnim magazama | Deo prvog vodiča i smeštaja | Ne praviti treću prodajnu verziju smeštaja |
| 6 | Etno sela u okolini Beograda | Odložiti | Traži pošteno originalno poređenje više objekata |
| 7 | Tradicionalna srpska kuhinja | Konkretne teme uz restoran, širok članak odložiti | Generička istorija kuhinje slabije vezana za odluku gosta |

### 9.2. Vodič 1 — vikend u prirodi

**Status:** PROPOSAL ONLY. **Prioritet:** prvi sadržajni predlog nakon deploy-a i owner potvrda.  
**URL:** `/vodic/vikend-u-prirodi-blizu-beograda/`  
**Primarna tema:** vikend u prirodi blizu Beograda.  
**Sekundarne:** odmor kod Obrenovca, porodični izlet, vikend u tradicionalnim magazama, boravak u Mislođinu.  
**Namera:** planiranje jednodnevnog izleta ili noćenja; nema garantovanog paket aranžmana.

**Title:** Викенд у природи близу Београда: предлог боравка у Дукату  
**Description:** Планирате викенд у природи близу Београда? Упознајте предлог боравка у Мислођину: домаћи ручак, сеоски амбијент и ноћење у традиционалним магазама.

- H1: Викенд у природи близу Београда: предлог боравка у Дукату
- H2: Једнодневни излет или викенд са ноћењем?
  - H3: Долазак на ручак и породични предах
  - H3: Боравак у традиционалној магази
- H2: Како можете провести време на имању
  - H3: Ручак у башти, на тераси или у сали
  - H3: Дечје игралиште и животиње на имању
- H2: Предлог боравка са ноћењем
  - H3: Договор о доласку и смештају
  - H3: Оброци и време за одмор
- H2: Шта проверити пре поласка
- H2: Како до Мислођина код Обреновца

**Sadržaj:** otvoreno navesti da vodič piše domaćin Dukata. Razlikovati posetu ručku i boravak, ponuditi realan fleksibilan plan bez izmišljenih satnica/udaljenosti, objasniti šta se dogovara i kako vreme/sezona utiču na korišćenje sadržaja. Ne obećavati obilazak životinja kao organizovanu turu, jahanje, čuvanje dece ili uključen doručak. Ako se dodaju izleti u okolini, prvo proveriti sve lokacije i pristup iz prve ruke.

**Potrebni podaci:** pravila dnevne posete, rezervacije, sezonalnost, korišćenje igrališta/životinja, capacity/equipment/check-in, obroci i šta se posebno plaća. **Fotografije:** aktuelni širi kadar, stvarni ručak/bašta, igralište, životinje, unutrašnjost i spoljašnjost Magaze 1/2; saglasnosti za ljude.

**Linkovi:** `/smestaj/` „смештај у традиционалним магазама“; `/restoran/` „погледајте јеловник ресторана“; `/kontakt/` „проверите долазак и договорите посету“. Povratni link iz nature odeljka smeštaja; jedan diskretan ulaz sa početne.

**Korist:** publika koja još ne traži Dukat po imenu. **Rizik:** srednje preklapanje sa home/stay ako se prepišu prodajni blokovi. Jedinstvenost dolazi iz stvarnog planiranja i odgovora, ne iz obavezne dužine. Ne targetirati sve varijante u svakom naslovu.

### 9.3. Vodič 2 — planiranje manje porodične proslave

**Status:** PROPOSAL ONLY, uslovljen informacijama. **Prioritet:** posle prvog vodiča i potvrde owner procesa.  
**URL:** `/vodic/planiranje-manje-proslave/`  
**Primarna:** kako organizovati manju porodičnu proslavu.  
**Sekundarne:** planiranje proslave kod Obrenovca, izbor menija, dogovor o gostima, noćenje gostiju.  
**Namera:** priprema odluke i prvog upita, različito od prodajne stranice prostora.

**Title:** Како организовати мању породичну прославу | Дукат  
**Description:** Шта договорити пре мање породичне прославе: број гостију, термин, мени, пиће и смештај. Практичан водич за планирање окупљања код Обреновца.

- H1: Како организовати мању породичну прославу код Обреновца
- H2: Почните од броја гостију и жељеног термина
- H2: Проверите како простор одговара вашем окупљању
- H2: Договорите мени и пиће
  - H3: Избор из постојећих менија
  - H3: Питања о прилагођавању понуде
- H2: Разјасните шта обухвата договорена понуда
- H2: Проверите могућност смештаја за госте
- H2: Припремите информације за први позив

**Sadržaj:** stvarna pitanja gostiju, broj/raspored, način potvrde, izbor menija i dogovor oko gostiju koji ostaju. Koristiti postojeći organization sadržaj kao osnov, ali ga ne kopirati u još jedan kratak sales URL. Ako nema novih praktičnih činjenica, dopuniti `/proslave/` i odustati od novog vodiča.

**Podaci:** minimum, isključivo korišćenje, rasporedi, avans/otkazivanje, dozvoljena prilagođavanja, pravila torta/muzika/dekoracija/trajanje. Pitanje o pravilu nije potvrda da je usluga uključena. **Fotografije:** stvarna manja postavka sale i jela; dekoracija ne znači automatski uključenu uslugu.

**Linkovi:** `/proslave/` „сала за прославе до 70 гостију“, `/restoran/` „понуда ресторана домаће кухиње“, `/smestaj/` „могућност ноћења за госте“, `/kontakt/` „договорите термин и понуду“. **Korist:** kvalitetniji upiti. **Rizik:** srednji/visok cannibalization ako je samo prepis sale i menija.

### 9.4. Zašto ostale teme sada ne dobijaju novi URL

Smeštaj u prirodi i vikend magaze već rešava `/smestaj/`; unaprediti kapacitet/uslove pre novog članka. Ručak u prirodi rešava `/restoran/`; korisniji su potvrđeni predlozi jela i pitanja gosta. Opšta srpska kuhinja je veoma široka; eventualne buduće priče treba zasnovati na konkretnom jelu i radu stvarne kuhinje, bez izmišljene istorije i „porodičnog recepta“.

„Etno sela u okolini Beograda“ podrazumeva izbor više destinacija, što potvrđuje oblik javnih vodiča poput [Zen Garden pregleda](https://www.zengarden.rs/blog/etno-sela-bazeni-imanja-okolina-beograda). Vodič koji obeća poređenje a predstavi samo Dukat ima slab match. Potreban je transparentan izdavač, provereni podaci više objekata i plan održavanja; za sada nije prioritet.

| Potencijalni URL | Odluka sada | Preduslov za drugi pregled |
|---|---|---|
| `/proslave/svadbe/` | Ne kreirati | Izričita potvrda usluge, posebni uslovi i dovoljno originalnih primera |
| `/proslave/krstenja/` | Ne kreirati | Potvrđen događaj i korisne specifične informacije |
| `/proslave/rodjendani/` | Ne kreirati | Jasno koje vrste/uzrasti i stvarno različita ponuda |

Sama promena naziva događaja ne stvara zasebnu nameru. Isti objekat ne dobija kopije za Mislođin, Obrenovac i Beograd. Bez doorway stranica, lažnih lokacija i masovnog generičkog sadržaja.

## 10. Konkurencija — proverene stranice i ograničenja

Ovo je uzorak stvarnih konkurenata po usluzi/području i širem izletničkom kontekstu, **nije potvrđena lista prvih Google pozicija**. Ne postoje geo-kontrolisana rank merenja, pristup njihovom GBP adminu, aktuelno provereni review brojevi, backlink baza ni uporediv Lighthouse rezultat. Njihove javne poslovne tvrdnje nisu potvrda istih pogodnosti za Dukat.

### 10.A. Direktno izvučeni title/H1/H2 podaci

| URL | HTTP u direktnoj proveri | Stvarni title | H1 | Odabrani prvi H2 |
| --- | --- | --- | --- | --- |
| https://www.hotelsvetionik.rs/usluge/proslave | 200 | Proslave \| Hotel Svetionik Obrenovac | Proslave | Izdavanje soba / Dodatne usluge / Proslave iz snova |
| https://www.hotelsvetionik.rs/ | 200 | Svetionik Obrenovac na Savi \| Hotel \| Proslave \| Restoran | Hotel Svetionik Obrenovac | Izdavanje soba / Dodatne usluge / O hotelu |
| https://www.zlatniraj.rs/restoran/ | 500 | 500 Internal Server Error | Internal Server Error | — |
| https://etnoselotrbovic.rs/ | 200 | Etno selo Trbović \| Vratite se prirodi izvan žurbe današnjice | Nije pronađen u odgovoru | ETNO SELO TRBOVIĆ / ETNO SELO TRBOVIĆ / NAŠE SELO |
| https://picerijavenecija.rs/ | 200 | Picerija Venecija - Picerija Venecija | Picerija Venecija | Nedeljom i ponedeljkom radimo od 15h. / Pogledajte jelovnik picerije Venezia / Mi smo Pizzeria Venezia |
| https://www.zornicakuca.rs/ | 200 | Zornića Kuća | Zornića priča | — |

Svih šest GET provera koristi isti curl pristup, ali njihove brzine i rezultati nisu ekvivalent kontrolisanom Lighthouse testu. Gde nema H1 u odgovoru to je ograničeni rezultat ekstrakcije, ne automatska ocena celog sajta. JSON-LD blokovi u uzorku: www.hotelsvetionik.rs [/usluge/proslave]: 0; www.hotelsvetionik.rs [/]: 0; www.zlatniraj.rs [/restoran/]: 0; etnoselotrbovic.rs [/]: 0; picerijavenecija.rs [/]: 1; www.zornicakuca.rs [/]: 1. Nema potvrđenih trenutnih Google review ocena/brojeva ili ukupnih backlink metrika za poređenje.



**Kvalitativna poređenja:**

- **Svetionik:** jasne uslužne i sobne stranice, kapaciteti i odvojeni kontakti/upiti. Dobar primer informacija za izbor prostora/noćenja. Dukat ima drugačiji manji etno prostor i razvijen tekstualni meni; ne treba kopirati hotelske pogodnosti ili kapacitete. [Proslave](https://www.hotelsvetionik.rs/usluge/proslave), [hotel](https://www.hotelsvetionik.rs/).
- **Zlatni Raj:** javni indeksirani sadržaj posebno opisuje organizacione uslove i vrste okupljanja. Tokom direktnog curl zahteva dobijen je 500, iako web indeks prikazuje sadržaj; to je ograničenje trenutnog pristupa, ne dokaz trajnog kvara ili njihovog ranga. Pouka za Dukat je owner potvrda konkretnih uslova. [Restoran](https://www.zlatniraj.rs/restoran/).
- **Venecija:** jasna veza ka meniju i praktične informacije o porodičnom obroku. Dukat može razvijati potvrđene predloge jela i jednostavan put do rezervacije. [Početna](https://picerijavenecija.rs/).
- **Zornića kuća:** restoran/konaci i jasna uputstva za rezervacije; konkurent za širi izletnički intent, ne nužno za lokalni Mislođin upit. Dukat treba da poboljša sopstvene pravila dolaska i boravka. [Sajt](https://www.zornicakuca.rs/).
- **Trbović:** odvojene namenske usluge i prirodni ambijent; širi tematski konkurent, druga lokacija. U direktnom početnom HTML-u nisu nađeni H1 kroz korišćenu ekstrakciju. To ne znači da Dukat automatski bolje rangira. [Sajt](https://etnoselotrbovic.rs/).
- **Zabranska bajka:** relevantan lokalni etno/porodični konkurent, potvrđena urednička prezentacija na porodičnom portalu. To je konkretan primer lokalnog citata/otkrivanja. Njihove ocene, pin i sajt nisu u potpunosti tehnički analizirani. [Predstavljanje](https://www.decijigrad.rs/atrakcije/etno-selo-zabranska-bajka/).

Ne zaključivati ukupnu schema podršku iz odsustva JSON-LD bloka u jednom HTML-u: postoji i microdata ili klijentski dodat markup. Za GBP/recenzije napraviti kasniji ručni, datiran uzorak istih konkurenata na istoj lokaciji/uređaju. Javno je potvrđen pojedinačni citat Zabranske bajke; nije izmerena ukupna backlink prednost bilo kog konkurenta.

## 11. Registar originalnih nalaza i današnjih preostalih aktivnosti

**Originalni prioritet svih donjih ID-eva: N/A dok se ne pribavi originalni audit.** To nije automatski P3. Današnji prioritet je zasebna procena: P0 kritično, P1 visoko, P2 srednje, P3 opcija. Precizno razdvajanje K01–K04 i F03/F04/F06 nije potvrđeno u izvoru; njihov obuhvat je poznat kao grupa iz promptova.

I kod grupno navedenih T01/T02/T03 i O02/O07/O09 povezivanje pojedinačne podteme sa pojedinačnim ID-em predstavlja radnu rekonstrukciju obuhvata prompta, a ne citat nedostupnog izvornog registra. Verifikacija konkretnog tehničkog stanja je stvarna; originalni redosled, naziv i prioritet treba naknadno usaglasiti sa izvornikom.

| Originalni ID | Problem / prethodno stanje poznato iz zahteva | Originalni prioritet | Trenutno rešenje i dokaz | Status | Preostala akcija / današnji prioritet |
|---|---|---|---|---|---|
| T01 | WWW nedostupan | N/A | HTTP/DNS potvrđuje nerešen www, uputstvo postoji | MANUAL ACTION REQUIRED | DNS/TLS/301, P1 |
| T02 | Cache hash resursa | N/A | hosting-headers + 5 hosting testova; stara produkcija 4 h | MANUAL ACTION REQUIRED | Objaviti i proveriti pravila, P1/P2 |
| T03 | Cloudflare email transformacija | N/A | HTML transformisan; hydration nije browser potvrđen | BLOCKED | Namenski browser, P1 pre release-a |
| T04 | Autoritativna metadata | N/A | site.config → seo generator, jedan skup tagova | COMPLETED | Deploy/GSC, P2 |
| T05 | Baseline | N/A | Sačuvani HTML/metadata/inventari/logovi; nema LH | PARTIAL | Dopunsko merenje, P2 |
| T06 | Kvalitet/održavanje u grupi zahteva | N/A | Dokumentovana procedura, route konfiguracija i tests | PARTIAL | Originalni tekst i clean CI/acceptance, P2 |
| O01 | Smeštaj sadržaj/lokacija | N/A | Novi H1/odeljci/linkovi, build/verify/schema | COMPLETED | Owner uslovi, P2 |
| O02 | Kontakt/local grupa | N/A | Kontakt struktura i NAP iz venue | COMPLETED | Potvrda Place pina, P2 |
| O03 | Restoran | N/A | Lokalni sadržaj, meni sačuvan, relevantni linkovi | COMPLETED | Aktuelne ponude i browser, P2 |
| O04 | Proslave | N/A | 70, meniji, dogovor i relevantne veze | COMPLETED | Uslovi/tipovi, P2 |
| O05 | Unutrašnji linkovi | N/A | Pravi href u main, fragmenti i canonical provera | COMPLETED | Posle deploy-a ponoviti, P2 |
| O06 | Title/description | N/A | Jedinstveno i sinhronizovano u finalnom HTML-u | COMPLETED | GSC prikaz posle objave, P2 |
| O07 | Lokalni kontakt/Maps grupa | N/A | Zajednički Directions, nema izmišljenih koordinata | PARTIAL | Precizan Place URL/pin, P2 |
| O08 | organization sadržaj proslava | N/A | Uključen dogovor o hrani/piću/terminu, stare cene uklonjene | COMPLETED | Owner detalji, P2 |
| O09 | Lokalni podaci/ocena/hours grupa | N/A | Neutralan review link; kasnije potvrđeni 09–22 sati | COMPLETED | GBP primena i praznici, P2 |
| O10 | Slike i dodatne SSR fotografije | N/A | Odabrani stay kadrovi, realni URL-ovi i alt | PARTIAL | Vizuelni/network pregled, P2 |
| S01 | JSON-LD veze/identiteti | N/A | Stabilni IDs, breadcrumb/mainEntity, 6 testova | PARTIAL | Spoljni validator, P2 |
| S02 | Stvarna ponuda u schema | N/A | Menu/Offer, dve Accommodation, Service i potvrđeni sati | PARTIAL | Validator i owner promene samo uz potvrdu, P2 |
| F01 | Veliki foto resursi | N/A | Selektivni q76 hero; veličine izmerene | PARTIAL | Realni vizuelni review, P2 |
| F02 | Veliki plakat/dekoracija | N/A | q90/q88/q80 i manje širine; dimenzije/alfa test | PARTIAL | Čitljivost i network 360/390, P2 |
| F03 | CSS/font/bundle grupa; precizan naziv nedostupan | N/A | Bez slepog CSS purge; ciljana mala poboljšanja | PARTIAL | Coverage/LH pre refaktora, P2 |
| F04 | CSS/font/bundle grupa; precizan naziv nedostupan | N/A | Nepotrebni font zahtevi uklonjeni, tipografija sačuvana | PARTIAL | Network i licenca pre self-host-a, P3 |
| F05 | Kompresija | N/A | Sidecars očuvani, dekompresija prolazi, edge podrška potvrđena u uzorku | COMPLETED | Provera novog izdanja, P2 |
| F06 | Manifest/gallery grupa; precizan naziv nedostupan | N/A | Runtime encoding izbačen; decode/race zaštite ostale | PARTIAL | Merenje spore mreže/resize, P2 |
| K01 | Kvalitet/centralizacija grupa | N/A | venue/cene/navigacija zajednički; quality testovi | PARTIAL | Originalni tekst i owner detalji, P2 |
| K02 | Kvalitet/dupliranje grupa | N/A | Stare cene/nekorišćeni copy uklonjeni | PARTIAL | Originalni tekst; veći refaktor nije opravdan, P3 |
| K03 | Neaktivne komponente/zavisnosti grupa | N/A | StorySection/ImageCarousel nereferencirane uklonjene; audit 0 | PARTIAL | Clean CI, bez audit fix-a, P2 |
| K04 | Održavanje/procedure grupa | N/A | Dokumentacija nove stranice i testovi | PARTIAL | Originalni tekst, template rad po posebnom zadatku, P3 |
| A11Y | No-JS/keyboard/fokus/kontrast | N/A | Noscript, focusable main, Escape, ciljane boje | PARTIAL | Screen reader/touch/zoom i stvarni viewport, P1/P2 |
| SEC | Zavisnosti/headeri/CSP | N/A | audit 0; nosniff/referrer; nema nasumičnog CSP-a | PARTIAL | CSP inventar i proverena politika samo uz potrebu, P2/P3 |
| CONTENT | Nove strane bez thin/cannibalization | N/A | Dva uslovljena brief-a, bez novih stranica | PROPOSAL ONLY | Odobrenje i originalni materijal, P2 |
| CWV | Merenje performansi | N/A | PSI ponovo 429, nema field/LH rezultata | BLOCKED | Browser/LH i kasniji CrUX uzorak, P2 |
| Nuxt (opcija, bez potvrđenog ID-a) | Alternativna arhitektura | N/A | Svesno odbijeno, Vue/Vite ostaje | PROPOSAL ONLY — ODBIJENO | Ne planirati migraciju |

### 11.1. Stavke koje nisu smele ostati neprimećene

- Potvrđeno radno vreme i favicon su kasniji od prethodnog završnog snapshot-a; dokumentacija mora razlikovati datume. Stari snapshot nije aktuelna konfiguracija.
- Početna nema isto eksplicitno Wednesday upozorenje kao restoran; potvrda ponude ili odobren mali sadržajni zadatak ostaju.
- Aktuelne cene/uslovi smeštaja i proslava nisu zamena za univerzalne Offer tvrdnje; nema booking engine-a.
- Ukupan JS/CSS je porastao i ukupni javni output je velik zbog originala; to ne poništava image dobitak, ali ne sme se skrivati.
- Većina unapređenja je i dalje lokalna/staged, ne javna; GBP/outreach/tracking nisu realizovane spoljne aktivnosti.
- Potpuna matrica nepoznatih dodatnih originalnih ID-eva ostaje BLOCKED dok originalni audit ne postane dostupan. Nije utvrđeno da nisu postojali drugi P0/P1 nalazi.

## 12. Akcioni plan: pre objave, odmah posle i 7/30/60/90 dana

| Kada | Aktivnost | Ko | Prioritet | Preduslov / očekivana korist | Dokaz uspeha |
|---|---|---|---|---|---|
| Pre deploy-a | Pribaviti originalni audit i dopuniti ID/prioritet matricu | Korisnik + Codex/SEO | P1 za potpun audit | Dostupan dokument; sprečava zaboravljene stavke | Svaki originalni ID ima red |
| Pre deploy-a | Odgovoriti na ključna owner pitanja, posebno ponuda sredom | Vlasnik | P1/P2 | Stvarna ponuda; manje pogrešnih informacija | Pisane potvrde i odobren tekst |
| Pre deploy-a | Namenski browser smoke + 360/390, no-JS, zoom, Console | Developer/Codex uz dostupan browser | P1 | Projektna sesija; sprečava regresije | Zabeleženi tokovi i odsustvo relevantnih grešaka |
| Pre deploy-a | Odobriti tačan staged diff i rollback artifact | Korisnik + developer | P1 | Pregled svih 140 prethodno staged stavki | Jasno izdanje i prethodni ceo artifact |
| Pre deploy-a | Čist CI npm ci/build/test bez menjanja lokalnog rada | Developer | P1 | Lockfile, podržan Node, odvojena sredina | Ponovljiv build i 30 testova |
| Odmah posle | Objaviti ceo odobreni dist i proveriti HTML/assets/headere | Developer po odobrenju | P1 | Završene release provere | Pet 200, 404, legacy, novi hashovi i cache |
| Odmah posle | WWW DNS/TLS/301 ručno | Korisnik/admin | P1 | Pristup zoni i aktivan sertifikat | Jedan očekivani redirect, path/query ostaju |
| Dani 1–3 | GSC sitemap i Inspection važnih URL-ova | Korisnik/SEO | P1 | Objavljena verzija, property pristup | Crawlable HTML i odgovarajući canonical |
| Dani 1–7 | GSC početni izvoz i promena datum; GBP NAP/hours/pin | Korisnik + vlasnik | P1/P2 | Tačni podaci | Sačuvan izvoz i javno konzistentan profil |
| Dani 1–7 | Ručni rich/schema i mobilni LH ponovljeno 3 puta | Developer/SEO | P2 | Dostupni alati; isti profil testa | Stvarni rezultati, medijana i verzija |
| Dani 8–30 | Dve GBP objave nedeljno i owner fotografije | Korisnik/vlasnik | P2 | Odobreni tekstovi/fotografije | Relevantne objave bez lažnih pogodnosti |
| Dani 8–30 | Neutralan review proces i odgovori | Osoblje/vlasnik | P2 | Pravi review link i instrukcije | Autentična iskustva, bez podsticaja |
| Dani 8–30 | Prva 3–5 kvalitetna kontakta za citate/partnere | Korisnik/marketing | P2 | Press kit, odobren outreach | Evidencija odgovora i objavljenih URL-ova |
| Do 30 dana | Odabrati ili odložiti analytics | Korisnik | P2 | Potrebe/privatnost/trošak | Pisana odluka, bez neodobrenog trackera |
| 31–60 dana | Poređenje jednakih perioda GSC i namere po stranici | SEO/Codex uz izvoz | P2 | Dovoljno podataka, ista definicija | Brand/nonbrand i page/query pregled |
| 31–60 dana | Pripremiti prvi odobren originalni vodič | Vlasnik + developer/autor | P2 | Owner odgovori, fotografije | Koristan jedinstven tekst i linkovi |
| 31–60 dana | Pregled kvaliteta upita i novih citata | Vlasnik/marketing | P2 | Poslovna evidencija | Izvori relevantnih upita, ne samo broj linkova |
| 61–90 dana | Procena rezervacija i field CWV ako postoji uzorak | Vlasnik + SEO/developer | P2 | Dovoljno podataka, odobren tracking | Razdvojeni klikovi/upiti/potvrđene rezervacije |
| 61–90 dana | Odabrati samo izmerenu tehničku optimizaciju | Developer/Codex | P2/P3 | LH/coverage/network | Konkretan cilj, pre/posle i bez regresije |
| Kontinuirano | Tačne cene/hours/praznici/profili, odgovori i fotografije | Vlasnik | P2 | Odgovorna osoba | Sinhronizovan sajt/GBP/meniji |

### 12.1. Deploy i rollback

1. Ne izvršavati commit/push/deploy bez vlasnikovog odobrenja. Ovaj izveštaj ne daje to odobrenje. GitHub source i server output nisu isti skup: izvor/testovi/docs na Git, ceo `dist` kroz hosting proces.
2. Pregledati sve staged stavke, uklanjanja starih optimizovanih varijanti i nove hashove. Originali ostaju. Lokalni snimci/node_modules/tajne ne idu u source commit. Ovaj novi dokument nije samostalno staged.
3. Sačuvati prethodni uspešni kompletan deployment i relevantna dashboard pravila. Ne koristiti git reset/clean nad korisnikovim radom kao rollback.
4. U čistom CI okruženju koristiti lockfile i podržani Node; pun build uključuje postbuild prerender/verify/precompress. Proveriti SITE_URL i verification varijable. Testirati preview bez nenamerno indexable duplikata produkcije.
5. Posle odobrenja objaviti atomskim hosting postupkom. `_headers`, `_redirects`, 404 i hash resursi moraju biti iz istog izdanja. Stari otvoreni klijenti mogu tražiti prethodne hashove: planirati dostupnost prethodnih assets dok je potrebna, ne oslanjati se na cache kao trajnu arhivu.
6. Acceptance: pet URL-ova, canonical, novi title, sitemap/robots, 404 na dubokoj putanji, legacy query, HTTP/www, MIME/cache/encoding, browser/hydration/CTA i image kandidat.
7. Ako se javi regresija, vratiti **ceo prethodni uspešni deployment**, ne samo stari HTML sa novim asset-ima. DNS/rule promene vratiti odvojeno prema sačuvanim vrednostima, pa ponoviti iste provere.

### 12.2. Mesečni SEO izveštaj

Pratiti istovremeno: prikaze, klikove, CTR, prosečnu poziciju, upit+landing page, brand/nonbrand, mobile/desktop, inquiry događaje ako budu odobreni i potvrđene rezervacije iz evidencije. Koristiti iste 28-dnevne periode kada ima dovoljno podataka, navesti sezonalnost i datum deploy-a. Jednodnevni skok ili promena prosečne pozicije nije dokaz poslovnog uspeha.

GSC ne daje preciznu gradsku lokaciju svakog korisnika; Maps lokalne provere i organic URL izveštaj voditi zasebno. Ne donositi cannibalization odluku na osnovu par prikaza. Long-tail pisma pratiti grupno i pojedinačno gde postoji dovoljno podataka; ne filtrirati samo deset ciljnih upita i zanemariti stvarne nove upite.

## 13. Konačna objektivna procena

| Pitanje | Odgovor |
|---|---|
| Da li je tehnički spreman za produkciju? | Lokalni artifact prolazi automatizovane provere. Konačno release odobrenje uslovljeno je browser acceptance-om, potvrdom izdanja i host proverenim ponašanjem; nije bezuslovno „spreman bez rizika“ |
| Da li je pet stranica SEO optimizovano? | Osnovna metadata, struktura, lokalni kontekst, linkovi i SSR jesu. Kvalitet odluke gosta još može rasti potvrđenim poslovnim detaljima |
| Postoje li kritični problemi? | Nije utvrđen novi P0 u pregledanom obuhvatu. WWW je potvrđen nerešen problem; browser/CWV i izvorni registar nalaza imaju ograničenja |
| Može li Google indeksirati sadržaj? | Relevantan tekst/meni/linkovi su u HTML-u i canonical putanje dostupne. To omogućava crawl/index, ne garantuje stvarnu indeksaciju ili Google izbor svih URL-ova |
| Da li je mapping dobar? | Da za lokalne usluge. Pluralni vodič i centralni Beograd imaju delimično drugačiju nameru |
| Prekomerna optimizacija? | Nisu uvedene gradske kopije, skriveni tekst ili keyword liste. Prirodna geografska ponavljanja treba održati razumnim i u budućim izmenama |
| Cannibalization? | Nema potvrđenog GSC dokaza; glavne namere su odvojene. Rizik raste ako se dodaju kopije usluga i tri slične proslave podstranice |
| Performanse bolje? | Ciljane slike značajno manje. JS/CSS neto veći. Browser/lab/field ubrzanje nije izmereno; CWV N/A |
| Da li je Vue/Vite dovoljno? | Da. Sadašnja SSG implementacija ima potreban HTML i može ostati održiva uz dokumentaciju i testove |
| Najveća ograničenja? | Neobjavljene izmene, nepotpuni poslovni detalji, malo istorijskih podataka, spoljne lokalne preporuke i nedovršeno merenje |
| Kako povećati šanse za vrh? | Potvrđeni podaci, stvarna usluga/iskustvo, korektan GBP, relevantni citati, originalan koristan sadržaj i iteracije prema podacima; nema garancije mesta |
| Najveća sledeća korist? | Acceptance + deploy + WWW; zatim podaci za smeštaj/proslave, autentični reviews i lokalni kontakti |
| Šta sada nije potrebno? | Nuxt, URL promene, masovni blog, gradske doorway kopije, svi schema tipovi, slepi CSS purge, globalno snižavanje image kvaliteta i masovni dependency update |

## 14. Master checklists

### 14.1. Realizovano

- [x] Baseline inventar i status ograničenih merenja sačuvani.
- [x] Pet title/description/OG/Twitter skupova centralizovano i provereno.
- [x] Smeštaj, restoran, proslave, početna i kontakt imaju nove lokalne strukture.
- [x] Prerenderovan relevantan tekst, jelovnik, slike i kontekstualni href linkovi.
- [x] Magaza 3 u pripremi; „Преноћиште 40 €“ sačuvano bez izmišljenog osnova.
- [x] Kapacitet 70, meni/cene i poslovni podaci koriste zajedničke izvore.
- [x] Potvrđeni sati uto–ned 09–22 i ponedeljak zatvoreno u UI/JSON-LD.
- [x] Okrugli favicon stvarnog logotipa, sa providnim uglovima.
- [x] Graph veze, stvarni jelovnik i ponude, smeštajne jedinice i Service.
- [x] Selektivno optimizovane slike, sačuvani originali/hash/manifest.
- [x] Lokalna hash cache politika i precompression/testovi.
- [x] Male keyboard/no-JS/fokus/SSR-year i kontrast korekcije.
- [x] Nereferencirane komponente uklonjene i održavanje dokumentovano.
- [x] Build, verify i 30 testova ponovo prošli; audit 0 poznatih ranjivosti.
- [x] GBP/backlink/content/tracking planovi dokumentovani, bez tvrdnje da su spolja sprovedeni.

### 14.2. Preostalo

- [ ] Dostaviti originalni audit i potvrditi kompletnost svih ID/prioritet redova.
- [ ] Namenski browser: hydration/email, meni, galerije/lightbox/tabovi, responsive/zoom.
- [ ] Uspešno mobile/desktop Lighthouse merenje i kasnije field CWV uzorak.
- [ ] Owner odgovori i potvrda Wednesday 400 dinara, posebno na početnoj.
- [ ] Spoljni Schema.org/Rich Results validator.
- [ ] Čist CI i odobren release/rollback paket.
- [ ] Operativni README uskladiti sa potvrđenim radnim vremenom i selektivnim image izuzecima; istorijske merne snimke ne prepisivati.
- [ ] Odobren deploy i verifikacija nove produkcije/cache-a.
- [ ] WWW DNS/TLS/301.
- [ ] GSC izvozi/Inspection/sitemap/canonical i praćenje nakon objave.
- [ ] Ručno sređivanje GBP-a i lokalnih citata.
- [ ] Autentične fotografije, reviews proces i outreach nakon korisnikovog odobrenja.
- [ ] Odluka o analytics/consent opciji; implementacija tek u posebnom odobrenom zadatku.
- [ ] Odobrenje originalnog vikend vodiča; ostale nove stranice po stvarnoj potrebi.

### 14.3. Sve ručne akcije

- [ ] Cloudflare: proveriti pravi projekat/DNS, www redirect, certifikat, cache override, output i Worker uticaj.
- [ ] Cloudflare: email zaštitu menjati samo posle reprodukcije; zadržati ispravnu kompresiju i druge zaštite.
- [ ] GSC: potvrđen pristup, pre-deploy izvoz, sitemap, Inspection, request indexing, Page Indexing/canonical/Links/Performance/CWV.
- [ ] GBP: vlasništvo/verifikacija, prave kategorije, NAP/pin, sati/praznici, opis, website/menu i stvarne booking mogućnosti.
- [ ] GBP: originalne fotografije, objave, pravi review link/QR, neutralni pozivi i odgovori.
- [ ] Društveni profili: potvrditi kontrolu Instagram/TikTok i eventualni Facebook, tačne informacije i linkovi.
- [ ] Booking/imenici: prvo proveriti postojeći listing, ne stvarati duplikate.
- [ ] Outreach: odobriti press kit, izabrati kontakte, proveriti uslove/troškove i ručno poslati prilagođene poruke.
- [ ] Analytics: izabrati alat, privacy/consent model i testove; ne instalirati bez odobrenja.
- [ ] Release: odobriti commit/push/deploy i prethodni ceo rollback artifact; ove radnje nisu izvršene.

### 14.4. Sva pitanja za vlasnika

- [ ] Posebni/praznični i kuhinjski/check-in sati uz potvrđeni redovni raspored.
- [ ] Osnov 40 €, obuhvat i dodatni troškovi; doručak.
- [ ] Capacity/ležajevi/oprema svake magaze; check-in/out i rezervacija/avans/otkazivanje.
- [ ] Magaza 3 stvarni status i materijali za eventualno otvaranje.
- [ ] Vrste događaja, praktični raspored 70 gostiju, minimum/isključivost/trajanje.
- [ ] Aktuelni paketi/piće/prilagođavanja i pravila torta/muzika/dekoracija.
- [ ] Aktuelnih 51 stavki menija i Wednesday ponuda 400 dinara.
- [ ] Parking, pristup, ljubimci, deca/životinje i dodatne pogodnosti.
- [ ] Precizan Place pin/URL/ID i usklađenost naselja na svim listinzima.
- [ ] Kontrola društvenih/booking profila i prava na originalne fotografije.
- [ ] Osoba odgovorna za mesečno ažuriranje i evidenciju upita/rezervacija.

### 14.5. Preporučene buduće optimizacije

- [ ] Poslovne činjenice i praktična pitanja gosta pre generičkog povećanja teksta.
- [ ] Originalni vikend vodič i uslovni vodič planiranja proslave.
- [ ] Coverage i render-blocking pregled CSS-a pre izolovanog refaktora.
- [ ] Font self-host tek uz dokaz koristi/licencu i očuvanje tipografije.
- [ ] AVIF, lazy lightbox chunk i adaptivni prefetch samo sa pre/posle dokazom.
- [ ] Image sizes/network audit za sprečavanje nepotrebnih kandidata posle mount-a.
- [ ] Plan odvajanja build originala od javnog output-a bez prekida postojećih URL-ova.
- [ ] CSP Report-Only i čist CI/dependency održavanje kao posebni testirani zadaci.
- [ ] Godišnji rebuild zbog SSR footer godine i provera rastućeg broja header pravila.

**Konačna preporuka:** završiti provere koje blokiraju pouzdano izdanje, objaviti samo odobren kompletan build, rešiti WWW i tek zatim pratiti rezultate na stvarnim podacima. Posle toga prioritet imaju potvrđene informacije, GBP/recenzije i relevantne lokalne preporuke. Nema razloga za novu arhitekturu ili masovne SEO stranice.

## Dodatak A. Git, dokazi i kompletan spisak izmena

**HEAD:** `6b788ddbafeb7fcc3227379909973e6a4948c77f`. Baseline koristi isti HEAD; sadašnje implementacije su u 140 staged promena, ne u novim commit-ima. Postojeća istorija ne dokazuje da su SEO zadaci već objavljeni.

**Poslednjih osam commit zapisa:**

```text
6b788dd 2026-11-19T14:31:26+01:00 Merge pull request #13 from MaximovicDj/change-price
c16cfd9 2026-11-19T14:29:46+01:00 fix price
e2b1019 2026-11-16T21:06:31+01:00 Merge pull request #12 from MaximovicDj/fix-img
6f2eb65 2026-11-16T21:05:17+01:00 fix img
a486d89 2026-11-16T20:54:15+01:00 Merge pull request #11 from MaximovicDj/fix-gallery
6cde8be 2026-11-16T20:53:03+01:00 fix gallery
9fecada 2026-11-16T20:21:17+01:00 Merge pull request #10 from MaximovicDj/fix-typo
c5cc6af 2026-11-16T20:19:49+01:00 fix typo
```

**Kompletan staged spisak pre ovog dokumentovanja (M izmena, A dodat, D uklonjen):**

| Git status | Fajl |
| --- | --- |
| M | README.md |
| A | docs/hosting-tehnicki-seo.txt |
| A | docs/odrzavanje-i-kvalitet.txt |
| M | index.html |
| M | kontakt/index.html |
| M | magaze.html |
| M | package.json |
| M | proslave/index.html |
| M | public/favicon.svg |
| D | public/images/optimized/celebration-offer-38fe9c12c0-1024.webp |
| A | public/images/optimized/celebration-offer-8ae16795be-1024.webp |
| A | public/images/optimized/celebration-offer-8ae16795be-640.webp |
| A | public/images/optimized/celebration-offer-8ae16795be-960.webp |
| D | public/images/optimized/dukat-banner-optimized-40b9777981-1186.webp |
| D | public/images/optimized/dukat-banner-optimized-40b9777981-160.webp |
| D | public/images/optimized/dukat-banner-optimized-40b9777981-320.webp |
| D | public/images/optimized/dukat-banner-optimized-40b9777981-480.webp |
| D | public/images/optimized/dukat-banner-optimized-40b9777981-640.webp |
| D | public/images/optimized/dukat-banner-optimized-40b9777981-768.webp |
| D | public/images/optimized/dukat-banner-optimized-40b9777981-960.webp |
| A | public/images/optimized/dukat-banner-optimized-b11e2f362b-1186.webp |
| A | public/images/optimized/dukat-banner-optimized-b11e2f362b-160.webp |
| A | public/images/optimized/dukat-banner-optimized-b11e2f362b-320.webp |
| A | public/images/optimized/dukat-banner-optimized-b11e2f362b-480.webp |
| A | public/images/optimized/dukat-banner-optimized-b11e2f362b-640.webp |
| A | public/images/optimized/dukat-banner-optimized-b11e2f362b-768.webp |
| A | public/images/optimized/dukat-banner-optimized-b11e2f362b-960.webp |
| A | public/images/optimized/restaurant-homestead-watermark-9c3d0269a2-1440.webp |
| A | public/images/optimized/restaurant-homestead-watermark-9c3d0269a2-640.webp |
| A | public/images/optimized/restaurant-homestead-watermark-9c3d0269a2-960.webp |
| D | public/images/optimized/restaurant-homestead-watermark-a2748e48ee-1440.webp |
| D | public/images/optimized/stay-hero-blue-cottage-97965640b7-1024.webp |
| D | public/images/optimized/stay-hero-blue-cottage-97965640b7-160.webp |
| D | public/images/optimized/stay-hero-blue-cottage-97965640b7-320.webp |
| D | public/images/optimized/stay-hero-blue-cottage-97965640b7-480.webp |
| D | public/images/optimized/stay-hero-blue-cottage-97965640b7-640.webp |
| D | public/images/optimized/stay-hero-blue-cottage-97965640b7-768.webp |
| D | public/images/optimized/stay-hero-blue-cottage-97965640b7-960.webp |
| A | public/images/optimized/stay-hero-blue-cottage-b00de94901-1024.webp |
| A | public/images/optimized/stay-hero-blue-cottage-b00de94901-160.webp |
| A | public/images/optimized/stay-hero-blue-cottage-b00de94901-320.webp |
| A | public/images/optimized/stay-hero-blue-cottage-b00de94901-480.webp |
| A | public/images/optimized/stay-hero-blue-cottage-b00de94901-640.webp |
| A | public/images/optimized/stay-hero-blue-cottage-b00de94901-768.webp |
| A | public/images/optimized/stay-hero-blue-cottage-b00de94901-960.webp |
| A | public/images/optimized/wednesday-poster-sharp-v2-2bc54739da-1052.webp |
| A | public/images/optimized/wednesday-poster-sharp-v2-2bc54739da-160.webp |
| A | public/images/optimized/wednesday-poster-sharp-v2-2bc54739da-320.webp |
| A | public/images/optimized/wednesday-poster-sharp-v2-2bc54739da-480.webp |
| A | public/images/optimized/wednesday-poster-sharp-v2-2bc54739da-640.webp |
| A | public/images/optimized/wednesday-poster-sharp-v2-2bc54739da-768.webp |
| A | public/images/optimized/wednesday-poster-sharp-v2-2bc54739da-960.webp |
| D | public/images/optimized/wednesday-poster-sharp-v2-ad1629b13d-1052.webp |
| D | public/images/optimized/wednesday-poster-sharp-v2-ad1629b13d-160.webp |
| D | public/images/optimized/wednesday-poster-sharp-v2-ad1629b13d-320.webp |
| D | public/images/optimized/wednesday-poster-sharp-v2-ad1629b13d-480.webp |
| D | public/images/optimized/wednesday-poster-sharp-v2-ad1629b13d-640.webp |
| D | public/images/optimized/wednesday-poster-sharp-v2-ad1629b13d-768.webp |
| D | public/images/optimized/wednesday-poster-sharp-v2-ad1629b13d-960.webp |
| A | reports/baseline-2026-12-02/.gitattributes |
| A | reports/baseline-2026-12-02/.gitignore |
| A | reports/baseline-2026-12-02/IZVESTAJ.txt |
| A | reports/baseline-2026-12-02/browser/status.json |
| A | reports/baseline-2026-12-02/bundles.json |
| A | reports/baseline-2026-12-02/compression-checks.json |
| A | reports/baseline-2026-12-02/environment.json |
| A | reports/baseline-2026-12-02/images.json |
| A | reports/baseline-2026-12-02/lighthouse/status.json |
| A | reports/baseline-2026-12-02/logs/build-result.json |
| A | reports/baseline-2026-12-02/logs/build.log |
| A | reports/baseline-2026-12-02/logs/gallery-tests-result.json |
| A | reports/baseline-2026-12-02/logs/gallery-tests.log |
| A | reports/baseline-2026-12-02/logs/verify-build-result.json |
| A | reports/baseline-2026-12-02/logs/verify-build.log |
| A | reports/baseline-2026-12-02/metadata.json |
| A | reports/baseline-2026-12-02/original-menu-images.json |
| A | reports/baseline-2026-12-02/page-linked-bundles.json |
| A | reports/baseline-2026-12-02/production/bundles.json |
| A | reports/baseline-2026-12-02/production/http-results.json |
| A | reports/baseline-2026-12-02/production/images-http-results.json |
| A | reports/baseline-2026-12-02/production/robots.txt |
| A | reports/baseline-2026-12-02/production/sitemap.xml |
| A | reports/baseline-2026-12-02/static-checks.json |
| A | reports/baseline-2026-12-02/tracked-files-verification.json |
| A | reports/final-seo-audit-2026-12-03/.gitignore |
| A | reports/final-seo-audit-2026-12-03/IZVESTAJ.txt |
| A | reports/final-seo-audit-2026-12-03/collect.mjs |
| A | reports/final-seo-audit-2026-12-03/compression.json |
| A | reports/final-seo-audit-2026-12-03/gsc-keywords.csv |
| A | reports/final-seo-audit-2026-12-03/http-results.json |
| A | reports/final-seo-audit-2026-12-03/lighthouse-desktop.json |
| A | reports/final-seo-audit-2026-12-03/lighthouse-mobile.json |
| A | reports/final-seo-audit-2026-12-03/lighthouse-status.json |
| A | reports/final-seo-audit-2026-12-03/local-audit.json |
| A | reports/final-seo-audit-2026-12-03/measurement-plan.json |
| A | reports/final-seo-audit-2026-12-03/probe-compression.mjs |
| A | reports/final-seo-audit-2026-12-03/stranice-pre-posle.txt |
| A | reports/final-seo-audit-2026-12-03/test-results.json |
| M | restoran/index.html |
| A | scripts/hosting-headers.mjs |
| M | scripts/optimize-images.mjs |
| M | scripts/prerender.mjs |
| A | scripts/runtime-image-manifest.mjs |
| M | scripts/seo.mjs |
| M | scripts/test-gallery.mjs |
| A | scripts/test-hosting.mjs |
| A | scripts/test-images.mjs |
| A | scripts/test-quality.mjs |
| A | scripts/test-schema.mjs |
| M | scripts/verify-build.mjs |
| M | site.config.js |
| M | smestaj/index.html |
| M | src/AccommodationPage.vue |
| M | src/App.vue |
| M | src/CelebrationsPage.vue |
| M | src/ContactPage.vue |
| M | src/NotFoundPage.vue |
| M | src/RestaurantPage.vue |
| M | src/components/AnimalGallery.vue |
| M | src/components/BackToTop.vue |
| M | src/components/BrandMark.vue |
| M | src/components/CelebrationSection.vue |
| M | src/components/ContactSection.vue |
| D | src/components/ImageCarousel.vue |
| M | src/components/RestaurantExperience.vue |
| M | src/components/RestaurantMenu.vue |
| M | src/components/SiteFooter.vue |
| M | src/components/SiteHeader.vue |
| D | src/components/StorySection.vue |
| M | src/components/VenueImage.vue |
| M | src/components/WednesdayOffer.vue |
| M | src/content.js |
| M | src/enhancements.css |
| M | src/ethno.css |
| M | src/image-manifest.json |
| M | src/imageLayouts.js |
| M | src/imageSources.js |
| M | src/style.css |
| M | src/useDeferredBackgrounds.js |
| M | vite.config.js |

Pre ovog zadatka nije bilo unstaged aplikacionih izmena. Dokument je dodat kao novi Markdown, bez git add/commit/push/deploy u ovoj sesiji. Završeno hash poređenje potvrđuje da su **svih 608 postojećih fajlova iz početnog Git inventara ostali nepromenjeni**, a hash kompletnog Git index zapisa je identičan početnom. Nov je samo ovaj samostalan dokument; privremeni kolektori i javni snimci korišćeni za njegovo sastavljanje uklonjeni su po završetku.

**Dokazi korišćeni za poređenje:** baseline metadata/bundles/images/page-linked-bundles/HTTP i test logovi; novi build/test/HTTP rezultati iz ove sesije; trenutni config/SFC/skripte; staged diff; docs o održavanju i hostingu. Stariji final-seo-audit paket ostaje datirani snapshot, ne prepisuje se ovim dokumentom.



## Dodatak B. Izvori i način korišćenja

Poslovne tvrdnje o Dukatu potiču iz trenutnog koda i korisnikovih potvrda. Tuđe pogodnosti nisu prepisane. Tehnički izvori su dokumentacija Google/Cloudflare i izvršene lokalne provere. Linkovi za portale i konkurente dati su uz odgovarajuće tvrdnje; pristup preko web indeksa može predstavljati stariji sadržaj, što je označeno gde se razlikuje od direktnog HTTP odgovora. Nisu korišćene izmišljene metrike autoriteta, cene objava ili garantovane pozicije.

Ovaj dokument ne zahteva pristup prethodnoj konverzaciji za sprovođenje navedenog plana. Za proveru svih **nepoznatih originalnih nalaza** potreban je sam originalni audit, a za završnu browser/release verifikaciju odgovarajući pristup i korisnikovo odobrenje.
