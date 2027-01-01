---
title: Dokaz rada
summary: Argument zašto dokaz uloga nije prikladno rješenje za blockchaine koji žele donijeti golemu promjenu i zašto je dokaz rada jedini poznati mehanizam konsenzusa koji to može.
aliases: ["Zašto Classic: dokaz rada"]
translation: machine
---

## Ključne točke

- Ethereum Classic predan je tome da u težnji prema _maksimalizmu decentralizacije_ trajno ostane na dokazu rada.
- Dokaz rada je provjeren mehanizam konsenzusa, jedini za koji se zna da pruža _otpornost na cenzuru suverenog razreda_.
- Dokaz uloga nosi poznate sigurnosne kompromise, uključujući dodatnu složenost, napade od 33%, ranjivost na financijsku manipulaciju, centralizaciju skrbništva nad ulozima, utrku u APR-u, problem „ništa nije u igri”, uklanjanje provjera i ravnoteža te bogaćenje bogatih.
- Iskreno rečeno, odluka o korištenju dokaza uloga vjerojatno je financijski motivirana, a ne iz navedenog razloga brige za okoliš.

## Uvod

Na tehničkoj razini jedna od najvećih razlika između Ethereum Classica i njegova brata Ethereuma™ je predanost ETC-a ostanku na dokazu rada. Neki bi mogli pretpostaviti da je to zbog nedostatka razvoja, ambicije ili sposobnosti da se prijeđe na „napredniji” sustav dokaza uloga, ali ovaj odjeljak želi razbiti taj mit objašnjavajući razloge iza vrlo namjerne odluke Ethereum Classica da u ime decentralizacije i sigurnosti ostane na dokazu rada.

## Motor budućnosti

Mehanizam konsenzusa blockchaina njegov je motor. To je najvažniji dio tehnološke infrastrukture, o kojem ovise sva sigurnost, vrijednost i korisnost. Kao i kod motora, ako prestane ispravno raditi, svi drugi sustavi koji ovise o njegovu radu postaju beskorisni ili, još gore, opasni za korisnike.

Kao i kod automobilskih motora, arhitektima blockchaina pri dizajnu protokola dostupne su različite vrste mehanizama konsenzusa. Izbor otkriva mnogo o tome kojim se osobinama u kompromisu [blockchain trileme](/why-decentralism/#the-blockchain-trilemma) daje prednost. Budući da je mehanizam konsenzusa lanca toliko važan, za sustave _suverenog razreda_ on je posljednje što bi trebalo završiti pod nožem kad je riječ o ograničenjima dizajna i sigurnosnim kompromisima.

Prvi popularni blockchain, Bitcoin, koristi dokaz rada, razmjerno jednostavan i provjeren mehanizam konsenzusa koji u biti pretvara električnu energiju u sigurnost. Primjena dokaza rada kao mehanizma konsenzusa za izvršavanje blockchaina bila je kamen zaglavni i kruna genijalnog dizajna Bitcoina. Ta je primjena riješila [problem bizantskih generala](https://en.wikipedia.org/wiki/Byzantine_fault) i time dala decentralizirano rješenje dvostruke potrošnje, otkriće koje je omogućilo blockchain tehnologiju kakvu poznajemo.

Dokaz rada siguran je i empirijski i teorijski iz perspektive ekonomske teorije igara, a lanci koji ga koriste vjerno rade više od desetljeća. Uz dovoljno hashratea PoW lanci pokazali su se nezaustavljivima čak i za moćne nacionalne države. Trenutačno nijedna strana na planetu ne može na uobičajen način skupiti električnu energiju i hardver potrebne za dugotrajan napad na Bitcoinov mehanizam konsenzusa, što ga čini suverenim.

Dokaz rada nije zamišljen da bude 100% „savršen” i, kao i svi sustavi, ima ograničen skup jamstava. Najpoznatije je da su lanci s dokazom rada podložni *napadima od 51%*, kojih je Ethereum Classic u više navrata bio žrtva, ali unatoč tome opstaje. U PoW sustavima napadi od 51% su značajka, a ne greška, a njihovo prihvaćanje kompromis je potreban za objektivna, računalno provjerljiva pravila o tome koja se verzija lanca smatra „ispravnom”, ona u koju je uložen najveći hashrate, bez obzira na to tko ga je uložio.

Pada na pamet bezvremenska mudrost _ne popravljaj ono što nije pokvareno_, a za promjenu takvog stanja morao bi postojati ozbiljno važan razlog.

## Kompromitirani konsenzus

Mehanizam konsenzusa koji je stekao popularnost kao alternativa dokazu rada jest dokaz uloga, koji je postao „obavezna značajka” mnogih blockchain projekata druge generacije. Umjesto pretvaranja električne energije u hashrate i sigurnost, dokaz uloga opisuje se kao „virtualno rudarenje”, u kojem stakeri zaključavaju kapital u zamjenu za mogućnost stvaranja blokova i time dobivaju nagradu za blok.

Glavno opravdanje za PoS je briga za okoliš. Nadalo se da će PoS moći pružiti ista ili bolja sigurnosna jamstva od PoW-a bez trošenja velikih količina energije.

Odmah na početku, ideja da bi dokaz uloga mogao pružiti ne samo ista nego _bolja_ sigurnosna jamstva od dokaza rada, uz ne samo istu nego _manju_ potrošnju energije, trebala je upaliti alarm onima koji razumiju da _besplatnog ručka nema_. No mnogima se ta temeljna istina dala odmahnuti rukom, jer su interdisciplinarne zavrzlame različitih sustava dokaza uloga stvorile svojevrsni tehnološki [gish gallop](https://en.wikipedia.org/wiki/Gish_gallop), u kojem su zakrpe na zakrpama činile PoS protokole sve složenijim i nejasnijim pokretnim metama koje je bilo teško raščlaniti, a mit o _besplatnom ručku_ prokrijumčaren je usput.

Ništa ne utjelovljuje suptilnu i podmuklu prirodu centralizacije kao mit o dokazu uloga. Na površini je to plemenit pokušaj da se isprave najgori aspekti blockchain tehnologije i da se ona uskladi s održivom budućnošću, ali pri pomnijem pogledu ta opasna ideja žrtvuje najoslobađajuće osobine tehnologije u zamjenu za manje plemenite ciljeve.

U stvarnosti popularnost dokaza uloga ne riskira samo traćenje vremena i resursa. Ako se njegovo prihvaćanje nastavi bez otpora, dokaz uloga mogao bi budućnost osuditi na zarobljene sustave koji se predstavljaju kao neutralni, u kojima razvoj u kriptovalutnom prostoru ne pridonosi ljudskom procvatu, nego sve većoj moći ultraelite, na štetu otvorene korisnosti za sve.

Ukratko, dokaz rada je zdrav, u borbi prokušan mehanizam konsenzusa koji ispravno daje prednost isporuci ključnih osobina iz kojih proizlaze korisnost i vrijednost blockchaina. Dokaz uloga, s druge strane, žrtvuje te elemente kako bi dao prednost sporednim idealima, poput smanjenja emisija ugljika ili, istinitije, maksimiziranja prinosa za velike kitove.

## Sigurnosni kompromisi

Tvrdnja da je „dokaz uloga sigurniji od dokaza rada” izjava je koja „[nije čak ni pogrešna](https://en.wikipedia.org/wiki/Not_even_wrong)”, zbog nijansi u definiciji „sigurnog” i zbog toga kako je uskladiti s mnoštvom sustava dokaza uloga koji imaju vlastite ekonomske, društvene i tehničke kompromise.

Na Google tablicu ne može se izvesti napad od 51%, ali čini li je to „sigurnijom” od Bitcoina? Odgovor glasi „ovisi što mislite pod _sigurnim_”. Kod blockchain sustava, kao što smo [istražili](/why-decentralism/), ovisi o tome je li potreban čvrst, decentraliziran sustav bez dopuštenja koji može izdržati test vremena i postići _otpornost na cenzuru suverenog razreda_. Za _takvu_ vrstu sigurnosti Google tablica daleko je _manje_ „sigurna” od Bitcoina, jer je jedna strana, Google, može preuzeti bez ikakva truda.

U tom je smislu dokaz uloga vrlo sličan Google tablici. Nejasnoća sigurnosnih jamstava i teškoća njihova mjerenja čine nemogućim čak i vrlo tehničkim korisnicima da vide iza marketinških tvrdnji mnogih PoS projekata. Zbog toga su prava priroda tih sustava i njihovi mogući načini kvara prikriveni, u usporedbi s izričitim, dobro shvaćenim i manje složenim jamstvima sustava s dokazom rada.

Budući da svaki PoS sustav ima svoj jedinstven skup mana, pojedinačna procjena nije praktična. Ipak, neki opći problemi manje-više vrijede za sve sustave dokaza uloga u usporedbi s dokazom rada, a istražit ćemo ih niže kako bismo pokazali da lanci prešutno prihvaćaju sigurnosne kompromise kad odluče koristiti PoS umjesto PoW-a.

### Samoreferentna sigurnost

Dokaz rada jedinstven je po tome što može objektivno premostiti jaz između „stvarnog svijeta” i „digitalnog svijeta” zajedničkim jezikom računalnih ciklusa, koji se, prevedeni u hashrate, mogu softverski provjeriti bez povjerenja. Blockchaini s dokazom rada oslanjaju se na mjerenja izvan svog sustava koja se ne mogu krivotvoriti kako bi postigli konsenzus o svom unutarnjem stanju, pretvarajući energiju u sigurnost na najizravniji i najučinkovitiji način, a odgovornost za stvaranje tih mjerenja prepuštaju vanjskom svijetu.

Dokaz rada vrlo je sličan motoru s unutarnjim izgaranjem koji troši energiju i pretvara je u vrijedan rad u obliku sigurnosti lanca, potičući pošteno rudarenje i osiguravajući da su napadi od 51% skupi.

![Motor dokaza rada](./engine.jpg)

Umjesto da sigurnost crpe izvan svog sustava, blockchaini s dokazom uloga osiguravaju se samoreferenciranjem vlastitog stanja, pa ti protokoli preuzimaju dodatne odgovornosti, složenost i površinu napada koji mogu ugroziti način na koji se ta sigurnost stvara.

To samoreferenciranje sigurnosti može se opisati kao svojevrsni perpetuum mobile koji krši zakone termodinamike. Na površini veo složenosti može navesti promatrače da pretpostave da se može dugo sam održavati, ali u stvarnosti neprimijećeno ograničenje znači da će u ne tako dalekoj budućnosti sigurno stati.

![Perpetuum mobile dokaza uloga](./overbalance.jpg)

### Složenost i površina napada

Kao i kod svih softverskih sustava, dodatna složenost stvara veću površinu napada koju zlonamjerni akteri mogu iskoristiti, s mogućim katastrofalnim posljedicama. Kod blockchaina, koji su i ekonomski i softverski sustavi, taj se problem povećava, a mnoge moguće ranjivosti koje miruju u takvim sustavima možda se neće pojaviti dok značajna ekonomska vrijednost ne bude u opasnosti.

Suptilne greške i ranjivosti teorije igara u blockchainima iznimno je teško, a u nekim slučajevima i nemoguće, otkriti, testirati i ukloniti prije puštanja u produkciju. Jedna od glavnih obrana je pridržavanje zdravog tehničkog načela [Keep It Simple, Stupid](https://en.wikipedia.org/wiki/KISS_principle), pristupa koji projekti s dokazom uloga napuštaju kad odbace jednostavnu eleganciju dokaza rada i prigrle složenije i ranjivije alternative koje mreži donose malo ili nimalo praktične koristi.

### Neravnoteža moći

Kao što smo [ranije istražili](/why-decentralism/#balancing-power), uklanjanje rudara iz društveno-ekonomskog modela blockchaina oduzima važnu regulacijsku silu koja bi inače sprječavala zarobljavanje, jer prijetnjom veta na loše odluke selektivnim rudarenjem lanaca drži ostale strane poštenima. Na lancima s dokazom uloga ulagači i „rudari” (stakeri) ista su skupina, pa svaka zlouporaba moći te skupine ostaje razmjerno nekontrolirana, a lanac će se vjerojatno forkati na načine koji koriste toj skupini na štetu drugih, primjerice povećanjem nagrada za staking.

### Novac nije moć

Krajnji izvor sigurnosti mreža s dokazom rada kombinacija je električne energije i raspodjele proizvodnje hardvera. Oboje je zemljopisno raspoređeno, a novi pružatelji mogu se pojaviti organski. Za velike mreže s dokazom rada poput Bitcoina resursi potrebni za napad na mrežu izvan su mogućnosti bilo koje svjetovne organizacije, uključujući nacionalne države, koje ili nemaju dovoljno viška jeftine električne energije ili ne mogu nabaviti hardver potreban za napad.

Zato velika potrošnja energije mreža s dokazom rada nije „rasipanje”. Upravo ta velika potrošnja energije štiti mrežu od napada, jer takve napade čini pretjerano skupima i logistički neizvedivima. Važno je da su izvori električne energije raspoređeni po cijelom svijetu i da se, za razliku od financijskih resursa, ne mogu lako prenositi, a centralizirati ih je nemoguće u svijetu suprotstavljenih nacionalnih država koje polažu pravo na zemljopisne granice.

Lanci s dokazom uloga ranjivi su na cijeli niz ekonomskih napada zbog modernog financijskog oružja i zato što je vrijednost mreže kroz staking izravno vezana uz sigurnost. Za razliku od rudarskog hardvera i električne energije, kapital se u fiat sustavima može tiskati ni iz čega, a resursi se mogu prikupiti s cijelog svijeta pritiskom na gumb. Ekonomske poluge dostupne središnjim bankama i drugim organizacijama koje bi blockchain tehnologija mogla ugroziti goleme su i sofisticirane. Vrijednost svih mreža s dokazom uloga zajedno sitna je kap u usporedbi sa širim gospodarstvom, koje ima goleme količine likvidnog kapitala što ih jedna jedina ogorčena tvrtka može posuditi, uvećati financijskom polugom i iskoristiti.

Moderne financijske institucije kojima prijeti blockchain tehnologija sigurno će voditi ekonomski rat protiv dokaza uloga, gdje mogu ne samo petljati s cijenom nego time potencijalno izazvati potpuni kvar sustava. Stvaranjem tržišta izvedenica i manipulacijom cijenom napadači mogu otkupiti glasačka prava u mreži i napadima kroz staking otežati ili uništiti mogućnost postizanja konsenzusa.

### Iscrpljivanje rudara nasuprot bogaćenju bogatih

U sustavima s dokazom rada rudari, osim stalnih troškova električne energije, moraju neprestano nadograđivati hardver i trošiti dodatne resurse kako bi ostali konkurentni. Posljedica je da se skupina pojedinaca koji mogu isplativo rudariti neprestano mijenja. Ako je rudar loš u rudarenju, s vremenom će izgubiti sposobnost zarađivanja jer će ga nadmašiti drugi rudari.

To je dobro za decentralizaciju, jer stalno promjenjiva skupina rudara znači da nijedan rudar ne može dugo držati značajan dio mreže, osim ako aktivno radi u najboljem interesu mreže pružajući sve veći hashrate. Da bi to postigli, rudari moraju ulagati u istraživanje i razvoj, infrastrukturu i širenje poslovanja, a cijelo vrijeme pomno pratiti događanja u društvenom sloju i odlučivati kako uravnotežiti moć i koje forkove rudariti.

Ta važna i višestruka uloga u sustavima dokaza uloga je lobotomizirana. Stalnu borbu zamjenjuje razmjerno statična raspodjela toga koliko uloga pojedini staker ima, uz vrlo malo koristi od ulaganja u inovacije ili druge vanjske učinke. Koliko staker zarađuje ili gubi potpuno je u njegovim rukama, a ne radeći ništa može neprestano povećavati svoju hrpu bez rizika da ga netko nadmaši.

Povrh toga, zbog ekonomije razmjera, naknada za gas i udjela sredstava koja se moraju uložiti u staking u odnosu na sredstva potrebna za svakodnevne životne troškove, u sustavima dokaza uloga _bogati se bogate_ _brže_, što s vremenom centralizira raspodjelu vrijednosti mreže prema najbogatijim stakerima.

Bez iscrpljivanja koje bi ispravilo taj trend, nedostatak izmjene u ekosustavu stakinga znači da blok moći mega-kitova gomila sve veći dio svih mreža s dokazom uloga, što ih čini sve podložnijima preuzimanju kako se Nakamotov koeficijent približava 0. Nema razloga da se rentijerske dinastije stakera dokaza uloga ne nastave generacijama, dok veliki stakeri svoje sve veće vreće prenose sljedećoj generaciji, pa je samo pitanje vremena kad će mreže s dokazom uloga biti izričito zarobljene, jer se vrijednost mreže i moć odlučivanja o pobjedničkim forkovima slijevaju prema vrhu.

### Nije bez dopuštenja

Otvorenost bez dopuštenja, ne iznenađuje, svojstvo je koje novim korisnicima omogućuje ulazak u sustav bez dopuštenja nekoga tko je već u njemu. Uz ostale jednake uvjete, sustavi bez dopuštenja s vremenom mogu biti decentraliziraniji od sustava s dopuštenjem, jer su bez razlike otvoreni novim sudionicima.

Rudarenje, a time i dokaz rada, ne traži dopuštenje, jer svatko (ili bilo što) može mreži doprinijeti hashrate i imati jednaku priliku iskopati blok prema hashrateu koji doprinosi. Svaki hash je poput srećke, a što je više srećki kupljeno, veća je prilika da se pronađe blok i dobije ta slatka nagrada za blok.

Budući da nema čuvara vrata, mehanizmima konsenzusa s dokazom rada _ne može_ biti važno _kako_ je hashrate stvoren ni _tko_ ga je doprinio. To je ključna osobina ako lanac želi ostati neutralan i nezarobljen, jer kad bi čuvari vrata postojali, mogli bi odbiti rad na temelju identiteta ili lokacije suradnika, isključiti ih i time centralizirati i zarobiti mrežu.

Sustavi dokaza uloga _nisu_ bez dopuštenja. Jedini način da se nabavi valuta potrebna za transakcije i staking je _kupiti_ je od nekoga tko je već ima. Potrebno je _dopuštenje_ nekoga unutar mreže da bi se mreža koristila, a postojeći vlasnici su čuvari vrata.

U određenom su smislu sve mreže s dokazom uloga već _blago zarobljene_, jer bi vlasnici PoS kovanica zajednički mogli odlučiti (ili biti prisiljeni) prestati trgovati s korisnicima iz neke skupine ili jurisdikcije, a ti korisnici ne bi imali načina obavljati transakcije u mreži, bez obzira na cijenu koju su spremni platiti.

Uzmimo primjer osobe iz slabije razvijene ili izolirane zemlje koja gotovo ne može obavljati transakcije u dolarima. Bez pristupa bankarskom sustavu, a time i ulasku preko mjenjačnica, te bez ikoga u svom području spremnog na OTC posao u gotovini, uvijek može doći do valuta s dokazom rada tako da jednostavno kupi hardver i rudari ih. Isti je korisnik isključen iz blockchaina s dokazom uloga, što te mreže čini manje dostupnima, manje korisnima i manje vrijednima.

### Centralizacija stakinga na mjenjačnicama

Visoka tehnička prepreka i _strah od pogreške_ pri pokretanju čvora i ručnom stakingu čine to nedostupnim velikoj većini povremenih vlasnika u kripto prostoru, pa će gotovo svi vjerojatno za staking koristiti usluge trećih strana, obično mjenjačnice.

Staking na mjenjačnicama strogo je bolji iz perspektive korisničkog iskustva. Dodatna je prednost što korisnici mogu odmah povući uložena sredstva bez kazne, jer velik višak likvidnosti mjenjačnicama omogućuje da u ime korisnika arbitražom premoste razdoblje zaključavanja koje nameće većina lanaca s dokazom uloga.

Rezultat je da će na većini blockchaina s dokazom uloga mjenjačnice upravljati velikom većinom aktivnosti stakinga, a vjerojatno to već i čine. To ozbiljno potkopava privid decentralizacije tih projekata i čini zarobljavanje lanca mnogo vjerojatnijim.

Za ilustraciju razmotrite sljedeći uvjerljiv scenarij:

Ako na velikom lancu s dokazom uloga radi „nepoželjna” aplikacija, vlada ili moćna multinacionalna organizacija mogla bi prisiliti sve mjenjačnice pod svojom vlašću da istodobno zamrznu sredstva na tom lancu. Ako među sobom drže određeni prag uložene imovine, taj bi se dio uloga mogao iskoristiti za zaustavljanje mreže ili za nametanje budućih hard forkova, držanje lanca kao taoca i cenzuriranje bilo kojih aplikacija koje žele.

U dokazu rada takav je napad nemoguć zahvaljujući razdvajanju nadležnosti i zemljopisno decentraliziranoj prirodi izvora električne energije.

### Utrka u APR-u

Lanci s dokazom uloga natječu se za likvidni kapital za staking koji se, za razliku od rudarskog hardvera vezanog uz određene algoritme, može slobodno kretati između _svih_ PoS lanaca trgovanjem na otvorenim tržištima. To znači da će s vremenom svi lanci s dokazom uloga biti pod pritiskom da povećaju nagrade za staking, a time i stope inflacije, kako bi privukli dovoljno stakera na svoj lanac. Zbog toga će „utrka prema dnu” vjerojatno zahvatiti sve lance s dokazom uloga, jer ulaze u sve žešću _utrku u APR-u_.

Na primjer, ako lanac A nudi 12% nagrade za staking, zašto bi stakeri ulagali u lanac B s nagradom od 3%, kad mogu jednostavno ulagati u A i te nagrade prodati za B, pa na kraju imati više B-a nego da su izravno ulagali u B? To prisiljava lanac B da poveća nagradu, što zatim potiče A da učini isto, i tako dalje.

Takva je situacija sjajna vijest za velike stakere, ali strašna za korisnike koji razmjerno veći dio svojih sredstava ne ulažu jer koriste mrežu, pa će plaćati pretjerane naknade samo zato što ne ulažu. Kako će se to dugoročno odvijati, nije moguće znati, ali prijeti oštećenjem korisnosti i vrijednosti svih PoS mreža, što vodi u smrtonosnu spiralu sve većeg obezvređivanja.

### Napadi od 33%

Lanci s dokazom uloga mogu se trajno poremetiti ako napadač stekne 33% uložene imovine, što je nužno manje od 33% svih kovanica.

> Dakle, ako prosječni PoS protokol ima više od 70% tokena uloženih u staking, za pokretanje napada trebali biste steći oko 25% ukupnog broja tokena protokola u optjecaju. Iako je svaki PoS drugačiji, 33% je općenito dovoljno samo za zaustavljanje lanca, tako da ne može postići konsenzus i proizvoditi nove blokove, ali ne i za izvođenje dvostruke potrošnje. Za to bi vam trebalo čak 66%.
>
> - [Viktor Bunin](https://viktorbunin.medium.com/proof-of-stakes-security-model-is-being-dramatically-misunderstood-4ed7b19ca419)

Neki tvrde da ne postoji _izravan_ ekonomski poticaj za takav napad jer napadač riskira obezvređivanje vlastite imovine, što može biti točno, ali to je i priznanje da su lanci s dokazom uloga podložni zaustavljanju od 33% kroz _neizravne_ ekonomske poticaje, poput kratke prodaje. Još je važnije da su PoS lanci podložni napadima od 33% od aktera poput nacionalnih država, kojima financijski poticaji nisu glavna motivacija, što upućuje na to da _otpornost na cenzuru suverenog razreda_ nije predmet brige.

### Vječna potpuna nadmoć

_Napad od 33%_ u dokazu uloga mnogo je veći problem od _napada od 51%_ u dokazu rada, jer potonji nije trajan, budući da ima stalan vanjski trošak električne energije, što ga čini nepraktično skupim za dugotrajno izvođenje. Osim toga, budući da napadi od 51% imaju trošak unaprijed i, za razliku od napada od 33%, nemaju zajamčen uspjeh, poticaj za njihovo izvođenje je manji, a da i ne govorimo o pokrivanju troška njihova održavanja.

Iako napadi od 51% u sustavima s dokazom rada mogu nanijeti štetu, izravno pogađaju samo one izložene dvostrukoj potrošnji, uglavnom mjenjačnice, a ne dugoročne vlasnike koji rijetko obavljaju transakcije. Nasuprot tome, napadi od 33% mogu trajno zaustaviti lanac na PoS mrežama.

Na PoS lancima, kad napadač dosegne određeni prag uloga, lanac se nikad ne može oporaviti. Budući da napadač ne mora ulagati vanjske resurse, ne može ga se svrgnuti. Jedino rješenje tog stanja neuspjeha je hard fork kojim se napadač odstranjuje, što krši _Code is Law_, poništava svrhu blockchaina, dodaje subjektivnost i dodatno centralizira lanac.

### Ništa nije u igri

U dokazu rada, ako dođe do forka, rudari moraju odlučiti koju će stranu forka rudariti, jer je stvaranje blokova povezano s vanjskim troškom električne energije. Ako rudare „pogrešan” fork, njihova će nagrada postati bezvrijedna, a električna energija potrošena na rudarenje bit će bačena, pa moraju mudro odabrati što rudare. U igri je _trošak električne energije_.

Nasuprot tome, u dokazu uloga, ako dođe do forka, uloženi resursi, koji su dio unutarnjeg stanja sustava, dijele se na obje strane forka i udvostručuju se. Stakeri imaju jednaku imovinu na obje strane forka i potaknuti su potvrđivati obje strane, jer nisu sigurni koja će prevladati. To je poznato kao [problem „ništa nije u igri”](https://medium.com/coinmonks/understanding-proof-of-stake-the-nothing-at-stake-theory-1f0d71bc027) (nothing at stake). Vjerojatno će poticati forkove jer forkanje čini jeftinijim i manje rizičnim, olakšavajući napade na lance smicalicama s forkovima i otežavajući postizanje konsenzusa o tome koja je strana razdvajanja „prava” verzija.

Često se tvrdi da je pojam _slashinga_ rješenje problema „ništa nije u igri”, tehnika koja kriptografskim dokazima kažnjava stakere koji potvrđuju „pogrešnu” stranu razdvajanja. To je sve lijepo i dobro, ali slashing funkcionira samo kad forkovi pokreću protokole koji mogu provjeravati dokaze jedni drugih.

Napadač bi mogao progurati kontroverzni hard fork koji namjerno čini dokaz slashinga forka nevaljanim na staroj verziji lanca, po želji i obratno, i tako ponovno uvesti problem „ništa nije u igri”, potičući validatore da potvrđuju oba lanca, sijući kaos i dijeleći vrijednost mreže.

Za razliku od zlonamjernog forka s dokazom rada, gdje bi rudari trošili električnu energiju rudareći novi fork, validatori na tom novom forku s dokazom uloga ne samo da ga mogu jednako tako potvrđivati, jer ništa nije u igri, nego su na to i potaknuti, jer bi on mogao postati pobjednički lanac, jedina strana koja u budućnosti ima vrijednost.

### Poremećeno rješavanje sporova

Ili, pod pretpostavkom da obje strane razdvajanja _ipak_ priznaju dokaze slashinga jedna druge, lanac tada ima drugačiji problem, a to je rješavanje legitimnih razlika u mišljenju koje bi na mrežama s dokazom rada dovele do razdvajanja lanca.

Sam Ethereum Classic izvrstan je primjer „konačnog mehanizma rješavanja sporova” lanaca s dokazom rada, kako to nigdje nije bolje objašnjeno nego na [web stranici Ethereum.org](https://ethereum.org/en/governance/#dao-fork).

Iako uvelike ovisi o pojedinostima implementacije protokola, dokaz uloga općenito mijenja dinamiku hard forka u korist većinskih stakera na štetu slabijih, a u mnogim slučajevima jednostavno uništava lanac slabijih, prisiljavajući ih na hard fork na novi protokol ako se ne slažu s kontroverznim forkom.

Za razliku od dokaza rada, gdje klasični lanac uživa prednost očuvanja postojećeg stanja, a rudari moraju aktivno prijeći na novi fork, na lancima s dokazom uloga prednost ima većina koja forka, jer stara strana kontroverznog forka mora provesti vlastite obrambene hard forkove kako je većina ne bi kaznila slashingom. Novi forkovi mogu birati hoće li kazniti validatore na starom lancu ili neće, optimizirajući kažnjavanje zaostalih kako bi dobili željeni ishod i manipulirajući ekonomijom odluke o hard forku.

_Napomena: sljedeće tri kritike dokaza uloga preuzete su s [etherplan.com](https://etherplan.com/2019/10/07/why-proof-of-stake-is-less-secure-than-proof-of-work/9077/)_

### Subjektivan izbor forka

Izbor forka je pravilo odlučivanja koje sudionici mreže moraju koristiti kad im se ponudi više od jednog lanca, kad se lanac razdvoji, kad se prvi put pridruže ili kad odu i ponovno se pridruže. Kao vanjski fizički signal, PoW omogućuje jasan objektivan izbor forka u obliku „najduljeg lanca dokaza rada”. Objektivan je jer se najdulji lanac može uspostaviti samo računalnom snagom cijele mreže.

Budući da PoS sustavi nemaju takvu objektivnu veličinu za odlučivanje o ispravnom lancu, moraju koristiti subjektivan proces odlučivanja sudionika. To znači da se izvan lanca moraju savjetovati s preglednicima blokova, programerima, rudarima ili drugim izvorima kako bi odlučili koji lanac slijediti. To vrijedi, u slučaju razdvajanja, za čvorove koji sudjeluju u mreži, nove sudionike i čvorove koji odu i ponovno se pridruže.

### Skupoća koja se ne može krivotvoriti

Jedno od temeljnih fizičkih svojstava zdravog novca je da ga je vrlo skupo proizvesti, kako bi se zajamčilo da se ne može krivotvoriti. PoW tokenima daje tu skupoću, jer rudari snose goleme troškove podatkovnih centara i električne energije kako bi mogli graditi blokove. Zbog toga su PoW tokeni, poput $ETC i $BTC, u praksi nekrivotvorivi.

Jednostavno je objektivno provjeriti da vlasnikov BTC ili ETC nije krivotvoren, zahvaljujući vanjskom objektivnom mjerenju ugrađenom u zaglavlje svakog bloka, ali takav dokaz ne postoji u sustavima dokaza uloga. U PoS sustavima, budući da čvorovi i stakeri u sustavu bazu podataka s računima i stanjima mogu trivijalno zapisati, ne postoji objektivna skupoća, a provjera autentičnosti imovine mnogo je složenija, sklonija pogreškama i može zahtijevati skup hardver.

### Akumulirani rad

Budući da rudari u PoW blockchainima rade blok po blok, taj rad nije samo prepreka nepoštenim čvorovima da diraju u trenutačne ili najnovije blokove, nego se rad doista akumulira kako se lanac gradi. To znači da napadačima postaje eksponencijalno teže promijeniti ili krivotvoriti blokove zakopane dublje u lancu. Na primjer, u trenutku pisanja trebalo bi 340 dana sa 100% trenutačne računalne snage mreže Bitcoin da bi se poništio cijeli lanac.

U distribuiranim glavnim knjigama s PoS-om, budući da ne koriste PoW, poništavanje cijelog lanca trivijalno je u smislu računalnog rada, pa se može obaviti za nekoliko minuta.

## Hotelski ručnici

Čak i ako se argument zaštite okoliša za dokaz uloga uzme zdravo za gotovo, jasno je da PoS od lanaca zahtijeva žrtvovanje mnogih sigurnosnih jamstava koja inače pruža dokaz rada. Lanci s dokazom uloga mijenjaju otpornost na cenzuru za obećanje manje potrošnje energije. Osim marketinških trikova, taj kompromis čini se nema mnogo smisla kad se pragmatično procijene odgovornost i korisnost blockchaina u usporedbi s drugim dostupnim tehnologijama. Besplatnog ručka, naposljetku, nema.

Ali kad se tvrdnja o zaštiti okoliša _ne_ uzme zdravo za gotovo, izbor dokaza uloga počinje imati smisla. Poput hotela koji traži od gostiju da ponovno koriste ručnike kako bi „spasili planet”, stav o zaštiti okoliša kod PoS-a zgodno je i onaj koji bogati vlasnike tih valuta, koji stakingom mogu ostvarivati pasivni prihod. U njihovim očima staking im omogućuje da ubiru nagrade za pružanje iste usluge koju bi inače pružali rudari, „virtualno rudarenje” gotovo bez troška osim oportunitetnog troška zaključavanja uloga.

Bilo s dobrim namjerama ili ne, taj golem ekonomski poticaj objašnjava zašto je, unatoč gore istraženom smanjenju sigurnosti, posve razumljivo da je PoS postao tako popularan izbor među vlasnicima kriptovaluta i da je uspio pridobiti mnoge gorljive promotore.

> Dokaz uloga je kao hotel koji vas moli da ponovno koristite ručnike kako biste spasili planet. Na površini su namjere plemenite, ali u stvarnosti to njima donosi novac, a vama lošiju uslugu.

Uz sve poznate nedostatke, projekti koji se ipak odluče za dokaz uloga moraju ili biti _iznimno_ zabrinuti zbog potrošnje energije ili, što je možda vjerojatnije, ponajprije im je stalo do toga da staking ekonomski koristi stakerima. No i ta je briga pogrešno usmjerena, jer projekt može imati dugoročnu vrijednost samo ako pruža korisnost, a nju potkopavaju centralizacija i kompromisi koje dokaz uloga nameće.

Možda vlasnici takvih kovanica vjeruju da pružaju uslugu usporedivu s rudarenjem, ali oni ne pretvaraju vanjski trošak iz stvarnog svijeta u sigurnosnu korist, kao što to čini rudarenje. Umjesto toga _premještaju ležaljke na Titanicu_, preraspodjeljujući sebi vrijednost s drugih mjesta u mreži oporezivanjem onih koji ne ulažu kroz inflaciju.

U svakom slučaju, zbog svojstvenih kompromisa koje sustavi dokaza uloga zahtijevaju, to je još jedan znak da _otpornost na cenzuru suverenog razreda_ na tim lancima nije prioritet. Zato se ne mogu preporučiti za aplikacije koje bi mogle uzdrmati moćne institucije.
