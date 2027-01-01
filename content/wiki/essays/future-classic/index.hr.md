---
title: Budućnost Classica
summary: Pregled budućeg razvoja i načina donošenja odluka u ekosustavu Ethereum Classica, utemeljen na njegovoj povijesti i načelima.
translation: machine
---

Za razliku od mnogih drugih blockchain projekata, Ethereum Classic nema središnji organizacijski odbor koji donosi odluke, pa se o tome što ulazi u protokol odlučuje kroz organski, meritokratski sustav koji nastaje sam od sebe, a ne odozgo. Iako takav pristup isprva nije zamišljen da donese eksplozivan rast, taj se kompromis prihvaća radi dugoročne održivosti, a ustrajnost Ethereum Classica postavila ga je u snažan položaj za sljedeću fazu rasta, kada mrežni učinci počnu ubrzavati prihvaćanje poput grude snijega.

U ovom ćemo odjeljku raščlaniti taj proces, dati opći pregled trenutačnog stanja ETC-a i ukratko opisati neke moguće nadogradnje o kojima se trenutačno raspravlja i koje bi se mogle pojaviti na obzoru ETC-a.

## Postupak nadogradnje

Ethereum Classic, kao i Bitcoin, nema plan razvoja u tradicionalnom smislu razvoja softvera, nego proces koji omogućuje da se dobre značajke provedu ako i kada se pojave i ako ih zajednica odobri.

### ECIP-ovi

[Postupak Ethereum Classic Improvement Proposal (ECIP)](/ecips/) način je na koji razvojna zajednica raspravlja o nadogradnjama Ethereum Classica i temeljito ih provjerava. Postupak je otvoren i svatko može doprinijeti izradom nacrta ECIP-a koji bi jednog dana mogao biti uključen u Ethereum Classic.

### Polako i bez lomljenja

Uvođenje novih značajki obično zahtijeva golemu podršku ili barem izostanak značajnog protivljenja u zajednici Ethereum Classica, pa je ETC, kao i BTC, prilično oprezan u tehnološkom razvoju. Budući da nema središnje skupine koja bi naginjala odlukama o tome koje se nadogradnje provode, prijetnja razdvajanja lanca zbog snažnog otpora znači da su hard forkovi na ETC-u obično sigurni, postupni i prije svega nesporni.

Umjesto mentaliteta „idi brzo i lomi stvari”, koji može nanijeti financijsku štetu ako nešto pođe po zlu, značajne se nadogradnje obično dugo promišljaju, doteruju i testiraju prije uvođenja u protokol, kako bi se konsenzus pravilno postigao _prije_ forka.

Osim toga, pazi se da, koliko god je moguće, ugovori postavljeni još 2015. mogu vjerno raditi zauvijek i da se očuva _Code is Law_.

To ne znači da ETC ne može inovirati kad se ukaže prilika. Jedan takav primjer je [fork Thanos](/thanos/), koji je iskoristio rast veličine Ethereumova DAG-a kako bi povećao sigurnost, omogućivši da ETC rudari kategorija GPU-ova koja bi inače bila napuštena, što je za Ethereum Classic bila laka nadogradnja od koje svi dobivaju.

### Naslijeđene inovacije

Ethereum Classic održava kompatibilnost s Ethereum Virtual Machineom, pa nasljeđuje sve inovacije nastale na drugim EVM lancima, uključujući sustave ugovora, razvojne alate, biblioteke i druge opće koncepte koje su financirali i razvili prvenstveno za te druge lance.

Optimistic Rollupovi, obećavajuća tehnologija drugog sloja koja poboljšava skalabilnost transakcijama izvan lanca, izvrstan su primjer. Zahvaljujući prirodi slobodnog softvera otvorenog koda, projekti i timovi koji nisu imali nikakve veze s Ethereum Classicom potrošili su milijune dolara na istraživanje i razvoj. Ta je inovacija, zahvaljujući općoj kompatibilnosti s EVM-om, neizravno povećala korisnost i vrijednost ETC-a.

### Ethereum kao testna mreža

Jedna od prednosti tog pristupa je da Ethereum Classic može stajati sa strane i promatrati kako drugi lanci preuzimaju rizik uvođenja novih značajki. Tek nakon što se pokažu sigurnima i djelotvornima, dobre se značajke mogu uvesti uz minimalan rizik i razvojni napor.

Na taj se način drugi EVM lanci mogu smatrati testnim mrežama Ethereum Classica s poticajima, uz mnogo strože testiranje nego što bi ga mogla pružiti tradicionalna testna mreža.

## Pogled naprijed

Ovaj je odjeljak napisan u siječnju 2022., prije nego što je Ethereum 2022-09-15 prešao na dokaz uloga u [[merge|The Mergeu]].

U trenutku pisanja upravo je stigla 2022., a ETC godinu počinje naglim porastom aktivnosti. Organski se okupio niz novih [aplikacija](/apps/) i korisnika, a ekosustav ETC-a počinje pokazivati znakove mrežnih učinaka, koji će ubrzati prihvaćanje kako mreža postaje korisnija i vrjednija.

Nedavni rast djelomično je zasluga rastuće vojske stvaratelja sadržaja i influencera Ethereum Classica koji izrađuju [videozapise](/videos/) i memove i potiču prihvaćanje putem društvenih mreža.

### Merge

Mainnet lanac Ethereuma™, unatoč manjim kašnjenjima, sve je bliže dovršetku prelaska s dokaza rada na dokaz uloga, poznatog kao _The Merge_. Za Ethereum Classic to će biti iznimno važan događaj, jer će novoizbačeni GPU rudari vjerojatno tražiti druge lance za rudarenje, a Ethereum Classic je očit izbor.

Prelazak rudara s ETH-a na ETC vjerojatno će donijeti novi val zanimanja za ekosustav Ethereum Classica, povećati sigurnost mreže te ubrzati prihvaćanje i vrijednost mreže.

Osim toga, ako se tijekom ili nakon „Mergea” pojave kratkoročni problemi, možda zbog nepredviđenih problema teorije igara ili iskorištavanja protokola zbog dodatne složenosti, Ethereum Classic bit će spreman ponuditi rezervni lanac koji ostaje na provjerenom današnjem protokolu Ethereuma. Dugoročno će prelazak na dokaz uloga vjerojatno dovesti do daljnje centralizacije mainneta Ethereuma™, što ga čini ranjivim na druge vrste društvenih napada, na koje će ETC i dalje ostati otporan.

### Verzioniranje EVM-a

Budući da Ethereum Classic želi održati _Code is Law_ desetljećima, ako ne i stoljećima, značajka velike korisnosti bit će _verzioniranje_ postavljenih ugovora. To donosi nekoliko značajnih prednosti za dugoročan rad i održavanje Ethereum Classica, ponajprije znatno olakšava održavanje _Code is Law_ uz zadržavanje fleksibilnosti za nadogradnju izvršavanja ugovora u budućnosti.

Umjesto brige o tome bi li promjena protokola, poput nove cijene gasa, pokvarila stare ugovore, verzioniranje bi značilo da se postavljeni kod uvijek izvršava na kompatibilnoj verziji EVM-a prema broju bloka na kojem je postavljen. Uz to, budući ugovori mogli bi dobrovoljno uključiti funkcionalnost koja bi inače pokvarila stare ugovore, pa bi Ethereum Classic mogao ponuditi novu tehnologiju, poput shema potpisa, dodavanja ili izmjene ponašanja opkodova i tako dalje, bez utjecaja na postojeće aplikacije.

Iako bi radili na drugoj verziji EVM-a, budući ugovori i dalje bi mogli komunicirati sa starim ugovorima preko istog (ili prevedenog) API-ja kako bi se očuvala interoperabilnost. Čini se da verzioniranje nema očitih nedostataka osim dodatne složenosti potrebne za njegovu provedbu.

### Drugi sloj

Sve je jasnije da se blockchaini mogu razumno skalirati samo u slojevima. Dok Bitcoinova mreža Lightning predvodi to obećavajuće novo područje, Ethereum slijedi u obliku kanala stanja (State Channels), Optimistic Rollupova, zk-Rollupova i drugih tehnologija u nastajanju.

Drugi sloj obećava odgovarajuća jamstva decentralizacije i neovisnosti o povjerenju uz mnogo veću propusnost transakcija, tako što stanjem upravlja izvan lanca, a osnovni lanac koristi za namirenje tog stanja. U teoriji, mnogi sustavi drugog sloja nemaju gornju granicu broja transakcija u sekundi i mogu zadovoljiti potrebe na razini civilizacije.

S EVM-om Ethereum Classica i predanošću dokazu rada, koji će s vremenom dominirati rudarenjem ETCHasha, ETC će biti jedan od rijetkih izbora za osnovni sloj suverenog razreda koji može podržati cijeli raspon L2 rješenja.
