[← Domů](../README.md) · [Stažení](instalace.md)

# Co je ve vývojové alfě 0.26.12.16.3

Herní svět soustředí podrobné ulice a provozovny do Prahy 12. Do okolí pokračují vybrané silnice a železniční tratě. Metro pokrývá linky A, B, C a herní podobu plánované linky D. U části stanic je hranice světa u výstupních dveří. Stavba a provoz D ve hře jsou fikce podle návrhů.

## Kontrolní jízdy

Výsledky z vývoje a kontrol tohoto vydání. Průchodnost, zvuk a podobnost s předlohou se hodnotí samostatně.

| Místo a vstup | Pozorováno |
|---|---|
| Nové rozbalení ZIP, start z přibaleného Godotu a .NET | Čisté rozbalení 909 souborů, kontrola obsahu a spuštění. V nové složce 12 snímků z přestupu v Libuši při 1920 × 1080. |
| Tramvaj Libuš, otevřít dveře a přestoupit do D | 58,8 m pěšky k portálu, pak 73,9 m chodbou, nástup F a odjezd po E a W. |
| A–C projet oběma směry a vystoupit | 122 zastavení, 120 cest v halách a 10 přestupů. Zkouška ověřuje průchodnost. |
| B na dvou mostech a ve třech uzavřených úsecích | 4 boční průhledy z 10, zakrytých všech 10 stropů. |
| Obchody a platba ve zlatnictví | 225 prahů, po čištění za 120 Kč zůstalo z 2 000 Kč celkem 1 880 Kč. |
| DONATE, pauza těsně před 2 hodinami a po nich | Po 7 199 s bez výzvy, po 7 200 s při pauze jedna pozvánka. Po načtení a dalších dvou hodinách se už sama neukázala. |
| Autorádio, opakovaný nástup a ruční přepínání | Kontrola všech 16 výsledků losování, osm nástupů a změn vozu, 23 + 12 + 4 stopy, návrat na skladbu a speciál při svozu. |
| Pepa a Venca | 16 656 kontrol kontaktu s madly, pohyb po rázu a při zatáčení. Snímky ze svozu papíru ve třech rozlišeních. |
| SCORE, zavřít a znovu načíst | Obnoveno 10 činností a 525 XP. |
| Oba výtahy, změna ukazatele a zvuku | 13 zastavení na kabinu. Po novém spuštění rozbalené kopie proběhlo při jízdě P → 4 i 3 → sklep všech 8 zvukových přepnutí ve stejném kroku 20 ms jako změna číslice. |
| Rajská zahrada, obě úrovně a oba směry | Sedm vstupních bodů, cesta po obou schodištích a přestup mezi směry. |
| Výstraha na C, od stisku E při požadavku na jízdu | Kontrolka 1,74 s, křídla 5,82 s, doraz 7,06 s, odbrzdění 7,28 s, rozjezd 7,36 s. |
| Marine Centrum | Devět mapových záběrů bez stálé značky, trasy i nápisu. Na budově zůstávají obě cedule. |

## Jak zopakovat kontrolu v domě

Na kole otevři **O → Tab**, napiš **Plovdivská 3266** a potvrď výběr. Před zvonkem použij **E**. Před zvolenou kabinou dej **E**, počkej na otevření, přejdi přes práh a zvol cílové patro. Po jízdě vystup a otoč se ke dveřím.

| Kabina | Cíl po nástupu | Co má být vidět a slyšet | Naměřeno v rozbalené hře |
|---|---|---|---|
| A, nákladní v přízemí | **4 → E** | Čtyři přepnutí, po výstupu zhasnutá červená | 0 až 11,2 m, 4/4, nejslabší přepnutí 0,109 RMS |
| B, osobní ve třetím patře | **Home → E** | Čtyři přepnutí, po výstupu ve sklepě zhasnutá červená | 8,4 až −2,8 m, 4/4, nejslabší přepnutí 0,112 RMS |

RMS zde udává sílu signálu ve 20 ms zvukového výstupu hry. Práh testu je 0,068. Po vypnutí zvuku se obě kabiny dál pohybovaly s výstupem 0. Stav kontrolek ověřil zvlášť test průchodu domem na všech podlažích. Vykreslení domu prošlo kontrolou na 81 snímcích při 1280 × 720, 1920 × 1080 a 3840 × 2160.

## Otevřené připomínky

- **Rajská zahrada** má [dvě úrovně podle DPP](https://www.dpp.cz/cestovani/bezbarierove-cestovani/metro/trasa-b/Rajska-zahrada). Jejich rozdíl 4,2 m je odhad. U 61 nástupišť A–C se výšky odvozují z terénu a technických údajů. Mezi stanicemi se sklon dopočítává. Počty eskalátorů se podařilo částečně doložit ve 33 stanicích.
- **Přestupy a vestibuly** jsou modelové. Můstek má dvě chodby a tři dvojice eskalátorů. Zbývá ověřit úhly, poloměry a podesty zejména u dalších přestupů a na D. V Motole má být vestibul pod nástupištěm. Ve hře se zatím jde nahoru.
- **Zvuk** veřejné verze používá vlastní syntetické gongy a ruchy metra. Hlášení a zvuky výtahů jsou syntetické. Rozteče kolejových spojů a charakter jednotlivých vozů se dál upřesňují.
- **Domy a ulice** mají různou úroveň detailu. U Plovdivské jde o typovou dispozici D12. Původní výkres konkrétní sekce, výrobce a rychlosti výtahů nejsou potvrzeny. Ceny a nabídky prodejen jsou herní. U dalších míst zbývá prověřit fasády, chodníky, pruhy a tvary návěstidel.

## Podklady

[Otevřená data PID](https://pid.cz/o-systemu/opendata/) · [DPP a stanice D](https://www.dpp.cz/metro-d/stanice) · [IPR Praha](https://geoportalpraha.cz/data-a-sluzby/otevrena-data) · [ČÚZK](https://geoportal.cuzk.cz/) · [© přispěvatelé OpenStreetMap](https://www.openstreetmap.org/copyright) · [Podmínky a podklady](../CREDITS.md)

## Jak ohlásit chybu

Do [nové připomínky](https://github.com/radimbrixi/BX-Praha-12-Simulator-Downloads/issues/new) napiš číslo verze, místo, směr jízdy, typ vozu, poslední stisknutou klávesu a výsledek, který jsi čekal. Pomůže snímek s viditelným názvem zastávky. U zvuku přidej, při jakém pohybu měl zaznít.

**Číslování vydání** používá formát `0.RR.MM.DD.pořadí`. Úvodní 0 označuje vývojovou alfu. Číslo 0.26.12.16.3 patří třetímu sestavení ze 16. prosince 2026.
