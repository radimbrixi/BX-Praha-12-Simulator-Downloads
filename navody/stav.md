[← Domů](../README.md) · [Stažení](instalace.md)

# Co je ve vývojové alfě 0.26.12.19.1

Herní svět soustředí podrobné ulice a provozovny do Prahy 12. Do okolí pokračují vybrané silnice a železniční tratě. Metro pokrývá linky A, B, C a herní podobu plánované linky D. U části stanic je hranice světa u výstupních dveří. Stavba a provoz D ve hře jsou fikce podle návrhů.

## Novinky 19. prosince

- Při delším čekání na reakci uvidíš ukazatel načítání. U železničního posunu se nápověda pro plnou brzdu vejde do panelu.
- Při průjezdu výhybkami a změnami průřezu tunelu v metru lépe uvidíš směr trati.
- V [prohlížeči](web.md) si můžeš vedle samostatného metra vyzkoušet město. Načítání doprovází [průvodce se snímky a postupem pro každý bod SCORE](https://radimbrixi.github.io/BX-Praha-12-World-Simulator-Downloads/metro/pruvodce/).

## Kontrolní jízdy

Přehled shrnuje zkoušky průchodnosti, ovládání a zvuku z různých fází vývoje. Některé jízdy proběhly ve starších sestaveních. Uvedené počty a časy platí pro herní model. Míru podobnosti se skutečnou Prahou popisujeme [níže](#otevřené-připomínky).

| Místo a vstup | Pozorováno |
|---|---|
| [Auta v rozcestníku](mesto.md#auto-nebo-taxi) | Všech 15 vozů se rozjelo bez zakázky taxi. Zkouška přes klávesnici i myš ve třech rozlišeních. |
| [Nákladní auta](mesto.md#nákladní-vozy) | V rozcestníku jsme postupně vybrali všech osm vozů, včetně tahačů a bílého GAZu. |
| [Tankování](mesto.md#tankování) | Devět stojanů ze dvou stran, objednání v autě i pěšky, přerušení a kontrola účtenky. Ceny jsou herní. Přesná podoba tří areálů z ulice zůstává neověřená. |
| [Linka 341](mesto.md#autobus-a-tramvaj) | Na Hornocholupické jsme se rozjeli po kontaktu s osobním autem, dodávkou i tahačem. Čtyři autobusy, dva směry, celkem 24 zkoušek. Stejná auta na jiné výškové úrovni zůstala nedotčená. |
| [Památné stromy a les](mesto.md#mapa-a-okolí) | Jedenáct stromů v devíti lokalitách má na mapě značku, vlastní model koruny a u kmene tabulku. Výška a obvod vycházejí z evidovaných údajů. Větvení je odhad z fotografií. Po přesunu na čtyři mýtiny se v každém ze tří pohledů vykreslil terén. |
| Brzdy a místo zastavení | 8 100 zastavení s 38 variantami vozidel. Viditelnost kruhu a hranice nejbližšího cíle jsme zkontrolovali při příjezdu i návratu. |
| [Převozy sanitkou](sluzby.md#sanitka-na-čas) | Všech 25 úrovní, 50 úseků jízdy, nakládání i předání pacienta uvnitř polikliniky. Po opětovném spuštění zůstaly úrovně přístupné. |
| [Po hostech](sluzby.md#po-hostech) | Čtyři směny. Dvakrát bílý GAZ 3302, jednou Opel a jednou Mercedes. Naložení devíti kusů, vrátnice a všechny tři vzdálenosti hodu. Při zkoušce se auto mezi adresami přesunulo bez řízení. |
| [Poplatek a třídění](sluzby.md#jak-se-počítá-doplatek) | Kontrola sazby, daně a 512 kombinací druhu nákladu a čela kontejneru. V osmi zkouškách u chybného kontejneru zůstala věc v rukou. Polohu kontejnerů jsme odhadli ze snímků. |
| [Ochozy a restaurace](mesto.md#nad-obchody-na-sofijském-náměstí) | Osm průjezdů na kole, tři pěší příchody do Vratislava i s návratem. Rozměry jsou odhad podle skenu a starších fotografií. |
| [Návštěvy](mesto.md#na-návštěvě) | 35 zaklepání a pozvání, osm druhů zvířat, předání dárku a návrat ze dvou vnořených her. Obyvatelé i příběhy jsou vymyšlení. |
| [Kačerov](koleje.md#drezínou-do-krče) | Čtyři jízdy přes krytý most, zkouška zakrytí tunelů A až D a 24 míst s odstavnými kolejemi a depy. Délka krytí a přesné změny sklonu jsou odhadnuté. |
| [Most Inteligence](koleje.md#mise-do-krče-a-z-krče) | 12 souprav v obou směrech, 48 zastavení a 296 dveří. Jde o výběr pro simulátor, bez vazby na dnešní jízdní řád. |
| [Železnice z Krče](koleje.md#mise-do-krče-a-z-krče) | Osm jízd včetně zpátečních a 22 zastavení s obsluhou. |
| Vrbova pod mosty | Průjezd autem v obou směrech pod pěti mostními konstrukcemi. |
| [Sapa](mesto.md#tržnice-sapa) | Všech 103 vstupů a návratů, zapůjčení auta a rozjezd na parkovišti. |
| [Radnice](mesto.md#schody-na-radnici) | Všech 16 schodišťových ramen oběma směry, přístup do 221 místností. |
| [Přestup na Můstku](koleje.md#můstek-oběma-směry) | Čtyři oboustranné směrovky, osm čitelných stran. Průchod oběma směry včetně podest a schodů. Ve společné kontrole přestupů a východů prošlo všech 41 skupin. Koncové schody jsou ve hře bez dělicí zdi, výšky a šířky jsou přibližné. |
| Metro A–D | Kontrola značení na 71 nástupištích v členění po linkách. Na A–C jsme ve 31 stanicích upravili rozložení schodů nebo eskalátorů. |
| [Mycí drezína](koleje.md#služební-mycí-drezína) | Šest jízd přes spojky mezi linkami. Po opravě všech 12 napojení je průjezd volný. Do přidaných kolejišť jsme ověřili 60 vjezdů a návratů, dále propojení 646 úseků v datech a 26 výhybek v Krči. Dvě samostatné koleje v areálu depa nemají v mapě návaznost na síť. |
| Dveře autobusů | Bzučák, pohyb dveří a dovření ve všech osmi kombinacích vozů a kamer. |
| DONATE, pauza těsně před 2 hodinami a po nich | Po 7 199 s bez výzvy, po 7 200 s při pauze jedna pozvánka. Po načtení a dalších dvou hodinách se už sama neukázala. |
| Autorádio, opakovaný nástup a ruční přepínání | Kontrola všech 16 výsledků losování, osm nástupů a změn vozu, 23 + 12 + 4 stopy, návrat na skladbu a speciál při svozu. |
| Pepa a Venca | 16 800 kontrol úchopu madel v šesti režimech. Při 74 km/h ještě stojí na stupátkách, při 74,01 km/h už vlají. |
| [Počítač v bytě](pocitac.md) | Cesta ke stolu i zpět ve všech 35 bytech. BIOS, výběr her, komentář hostitelky s titulky, přiblížení a návrat přes Pause v rozlišeních 1280 × 720, 1920 × 1080 a 3840 × 2160. |
| [Podpora](../PODPORA.md) | Ověřené načtení kódu z obrázků 142 ploch metra a 19 nových míst v ulicích ve třech rozlišeních. |
| [SCORE podle čísel](skore.md) | Názvy a pořadí všech 106 činností i [ostatních 211 řádků](ukoly.md) odpovídají výpisu hry. Kontrola textu neznamená odehrání každé úrovně na zlato. |
| SCORE, zavřít a znovu načíst | Obnoveno 10 činností a 525 XP. Oslava se při načtení nezopakovala. |
| Oba výtahy, změna ukazatele a zvuku | 13 zastavení na kabinu. Do obou výtahů lze dojít od každého vchodu. |
| Výstraha na C, od stisku E při požadavku na jízdu | Kontrolka 1,74 s, křídla 5,82 s, doraz 7,06 s, odbrzdění 7,28 s, rozjezd 7,36 s. |

## Jak zopakovat kontrolu v domě

Na kole otevři **O → Tab**, napiš **Plovdivská 3266** a potvrď výběr. Za prvními dveřmi otevři přes **Z** zvonky a odemkni druhé dveře přes **E**. [Projdi k výtahům](mesto.md#plovdivská-3266). U vybrané kabiny stiskni **E**, počkej na otevření, přejdi přes práh a zvol cílové patro. Po jízdě vystup a otoč se ke dveřím.

| Kabina | Cíl po nástupu | Co má být vidět a slyšet |
|---|---|---|
| A, nákladní v přízemí | **4 → E** | Čtyři přepnutí, po výstupu zhasnutá červená kontrolka |
| B, osobní ve třetím patře | **Home → E** | Čtyři přepnutí, po výstupu ve sklepě zhasnutá červená kontrolka |

Při výstupu v patře bys měl vidět dvě okna a vlevo dveře ke schodům. Vrať se po schodech do přízemí a projdi proskleným přístavkem do dvora.

## Otevřené připomínky

- **Rajská zahrada** má [dvě úrovně podle DPP](https://www.dpp.cz/cestovani/bezbarierove-cestovani/metro/trasa-b/Rajska-zahrada). Jejich rozdíl 4,2 m je odhad. U 61 stanic A–C se výšky odvozují z terénu a technických údajů. Pro 31 z 58 mezistaničních úseků máme podklady k profilu, u 27 je sklon odhadnutý. Z Kačerova vlak nejdřív klesá a potom stoupá k Roztylům asi 33 ‰. Polohy změn sklonu vycházejí z proporcí [výkresu II.C](https://www.metroweb.cz/metro/stanice/linka_c/mapa2-II.C.gif).
- **Schody, vestibuly a přestupy** na A–C vycházejí ze 113 přímo přiřazených záznamů z celkem 386 v datech PID. Zbývajících 273 zahrnuje i varianty tras a výstupy na ulici. Na Smíchovském nádraží a Střížkově chybějí další ramena, na Pankráci a Ládví jsou nástupy posunuté ke koncům nástupiště. U přestupů a na D zatím chybějí přesné rozměry a úhly některých chodeb. Směrovky na nástupištích doplňují tabule na přestupech.
- **Zvuk** veřejné verze používá vlastní syntetické gongy a ruchy metra. Hlášení a zvuky výtahů jsou syntetické. Rozteče kolejových spojů a charakter jednotlivých vozů se dál upřesňují.
- **Kabina metra** dovolí přibrat až dva kolegy. Pro rozhovory kombinujeme 96 námětů, 288 point a 24 úvodů do 6 912 variant. Mezi příhodami je 3,5 až 6,5 sekundy ticha. Hlášení má přednost.
- **Chatky po hostech** jsme srovnali s [galerií ubytování](https://www.booking.com/hotel/cz/prague-retro-challenge-and-garden.cs.html). Rozměry jsou odhad, dvůr ve hře je světlejší a drobný nábytek jednodušší.
- **Příjem polikliniky** najdeš ve hře za stromem na parkovišti. Posádka vchází napravo od lékárny. Přesná shoda se skutečným vstupem a interiérem zůstává neověřená.
- **Domy a ulice** mají různou úroveň detailu. Pro Plovdivskou chybí původní výkres konkrétního vchodu. Typ D12 a popis domu pomohly s rozmístěním bytů a výtahů. U radnice známe polohu schodišť podle půdorysů. Výšky, šířky a počty stupňů jsou odhady. Ceny a nabídky prodejen jsou herní.
- **Tržnice Sapa** má 45 pojmenovaných provozoven. U dalších 58 stánků najdeš na štítu druh zboží nebo služby. Z 1 794 poloh aut odečtených z leteckých snímků se do modelu vešlo 1 645. Zbytek by zasahoval do průjezdů, dveří, zdí nebo jiných vozů. Přesná podoba jednotlivých průčelí zůstává neověřená.

## Podklady

[Otevřená data PID](https://pid.cz/o-systemu/opendata/) · [DPP a stanice D](https://www.dpp.cz/metro-d/stanice) · [IPR Praha](https://geoportalpraha.cz/data-a-sluzby/otevrena-data) · [ČÚZK](https://geoportal.cuzk.cz/) · [© přispěvatelé OpenStreetMap](https://www.openstreetmap.org/copyright) · [Podmínky a podklady](../CREDITS.md)

## Jak ohlásit chybu

Do [nové připomínky](https://github.com/radimbrixi/BX-Praha-12-World-Simulator-Downloads/issues/new) napiš číslo verze, místo, směr jízdy, typ vozu, poslední stisknutou klávesu a výsledek, který jsi čekal. Pomůže snímek s viditelným názvem zastávky. U zvuku přidej, při jakém pohybu měl zaznít.

**Číslování vydání** používá formát `0.RR.MM.DD.pořadí`. Úvodní 0 označuje vývojovou alfu. Číslo 0.26.12.19.1 patří prvnímu sestavení z 19. prosince 2026.
