# BX Praha 12 Simulator

**Vývojová alfa · 0.26.12.16.4 · Windows x64 · Čeština**

Vyjeď ze Sofijského náměstí na kole, převezmi tramvaj a v Libuši dojdi na nástupiště metra D. Na Pankráci můžeš přestoupit na C nebo v Krči pokračovat jako strojvedoucí. Hra spojuje průzkum Prahy 12 s řízením vozidel, přepravou cestujících, prací městských služeb a létáním z Točné.

**[Stáhnout hru pro Windows · ZIP · 1,40 GB](https://github.com/radimbrixi/BX-Praha-12-Simulator-Downloads/releases/download/0.26.12.16.4/BX-Praha-12-Simulator-0.26.12.16.4-Windows-x64.zip)** &nbsp; · &nbsp; [Všechna vydání](https://github.com/radimbrixi/BX-Praha-12-Simulator-Downloads/releases) &nbsp; · &nbsp; [Návod pro notebook](navody/instalace.md)

**[DONATE · Podpoř autora našeho Matrixu](PODPORA.md)** &nbsp; · &nbsp; [Podmínky hraní](LICENSE.md) &nbsp; · &nbsp; [Autoři a zdroje](CREDITS.md)

Hraješ zdarma bez registrace i po dvou hodinách. Doporučený příspěvek 450 Kč je dobrovolný. Podporu otevřeš a zavřeš klávesou **I**.

![Pěší zóna na Sofijském náměstí v herním modelu Modřan](snimky/namesti.png)

## První spuštění

1. Balíček si stáhni bez přihlášení. V [Assets u vydání 0.26.12.16.4](https://github.com/radimbrixi/BX-Praha-12-Simulator-Downloads/releases/tag/0.26.12.16.4) vyber **BX-Praha-12-Simulator-0.26.12.16.4-Windows-x64.zip**. Automatický archiv „Source code“ obsahuje zdejší návody a obrázky.
2. V Průzkumníku zvol **Extrahovat vše** do nové zapisovatelné složky. Nech pohromadě všechny rozbalené složky včetně `Game`, `Runtime` a skryté složky `.data`. Hra má vlastní Godot a .NET a po rozbalení funguje offline.
3. Dvojklikem spusť **BX Praha 12 Simulator.cmd**. Při prvním načtení dej hře čas na sestavení ulic. V titulku vývojové verze se může objevit „DEBUG“.
4. **Enter** začne na Sofijském náměstí. **F1** otevře rozcestník. **← →** mění skupinu, **↑ ↓** vybírá činnost a **Enter** ji spustí. Aktuální ovládání zobrazíš přes **Esc**.

| [Město a doprava](navody/mesto.md) | [Metro a železnice](navody/koleje.md) |
|---|---|
| [![Pohled do kabiny tramvaje včetně kamery dveří](snimky/ridic.png)](navody/mesto.md) | [![Prosklená stanice Vyšehrad](snimky/vysehrad.png)](navody/koleje.md) |
| Kolo, motorka, chůze, půjčování aut, taxi, autobusy, tramvaje, domy a obchody. | A–D, přestupy, mycí drezína, S8, nákladní vlaky, posun a most Inteligence. |
| [**Zásahy a služby**](navody/sluzby.md) | [**Létání a volný čas**](navody/sluzby.md) |
| [![Záchrana z okna panelového domu](snimky/hasici.png)](navody/sluzby.md) | [![Let z Točné nad krajinou](snimky/letiste.png)](navody/sluzby.md) |
| Sanitka na čas, odvoz po hostech, obě policejní hlídky, hasiči, svoz skla a rozvoz na paletách. | Výběr ze 13 letadel, vrtulník, bikepark, vyjížďky, meditační les a knihovna. |

![Rozcestník F1 s nabídkou činností](snimky/volba-cinnosti.png)

## Nově ve verzi 0.26.12.16.4

| [Sanitka na čas](navody/sluzby.md#sanitka-na-čas) | [Po hostech](navody/sluzby.md#po-hostech) |
|---|---|
| ![Posádka sanitky s nosítky před domem](snimky/sanitka.png) | ![GAZela naložená rozebranými postelemi a nábytkem](snimky/po-hostech.png) |
| **F1 → A → 1**. Vyjeď od polikliniky pro pacienta v Soukalově ulici. Předáním pacienta si otevřeš další z pěti úrovní. | **F1 → Svoz odpadu → 7**. Nalož všech devět kusů do bílého GAZu, u stopky vystup a domluv se ve vrátnici. Obsluha si prohlédne každý kus. |
| [Pod mosty do Braníka](navody/koleje.md#mise-do-krče-a-z-krče) | [Procházka Sapou](navody/mesto.md#tržnice-sapa) |
| ![Podjezd ve Vrbově ulici](snimky/vrbova.png) | ![Ulička, stánky a zaparkovaná auta v Sapě](snimky/sapa.png) |
| Vrbovou projeď pod železnicí a Jižní spojkou. Za řízením vlaku vyber přes **F1 → P → M** osobní nebo nákladní jízdu do Krče. | Projdi si 103 provozoven. U zaparkovaného vozu si přes **F** můžeš domluvit zapůjčení. |

V **F1 → Auta** si vybereš vůz pro volnou jízdu. Auta teď brzdí výrazně rychleji. U cíle se na silnici objeví barevný kruh. Při výjezdu sanitky se automaticky rozblikají majáky. Po návratu sleduj posádku s pacientem až dovnitř polikliniky.

Po [radnici](navody/mesto.md#schody-na-radnici) teď můžeš chodit po schodech. V metru vyzkoušej upravené přestupy, výhybky mycí drezíny a nové směrovky. [Přehled přesnosti modelu](navody/stav.md) uvádí i místa, kde se ještě liší od skutečnosti.

## Čtyři cesty na vyzkoušení

| Chci… | Začni takhle |
|---|---|
| Projet se v Porsche 911 | **F1 → C → 6**. [V nabídce Auta](navody/mesto.md#auto-nebo-taxi) vybereš kterýkoli z 15 vozů pro volnou jízdu. |
| Přestoupit z tramvaje na metro | **Z** spustí tramvaj. V Libuši otevři dveře přes **E**, vystup přes **F**, dojdi ke vstupu D a pokračuj po eskalátoru. U otevřených dveří zvoleného vlaku stiskni **F**. |
| Najít jiné nákladní vlaky než Brejlovce | **F1 → F8** zobrazí celou skupinu vlaků. Prvních pět voleb zahrnuje náklad a vlečky. **F1 → P** spustí elektrickou 163 z Krče. |
| Projít dům se dvěma výtahy | Na kole otevři **O → Tab**, napiš **Plovdivská 3266** a potvrď. Vejdi a přivolej kabinu přes **E**. Nastup, šipkami zvol patro a potvrď **E**. |

## Co vyzkoušet v této alfě

- [Autorádio](navody/radio.md) přepínej čárkou a tečkou. Rádio EX’STYLE má 23 skladeb. Rádio Brixí hraje cyklus Fortep a dvě části Mystické mše. Na Rádiu Kvintesence uslyšíš čtyři české písně kapely.
- Zkus **Delete → 1**. Při svozu objemného odpadu uslyšíš speciál o soutěži Česko Slovensko má talent. [Pepa a Venca](navody/sluzby.md#svoz-a-rozvoz) za jízdy komentují zatáčky a výmoly.

- [Plovdivská 3266](navody/mesto.md#plovdivská-3266) má oba vchody. Přivolej si osobní výtah, poslechni si změny pater a z okna v desátém se podívej do dvora. Nákladním se svez do sklepa.
- [V metru](navody/koleje.md#pohled-strojvedoucího) porovnej odjezdové hodiny, zrcátko a dva záběry z nástupiště. Projdi obě patra Rajské zahrady a vyzkoušej přestup na Můstku.
- [U vrátnice sběrného dvora](navody/sluzby.md#sběrný-dvůr-generála-šišky) se zastav a počkej, na co se tě obsluha zeptá.

## Rozsah a přesnost

V této verzi je **73 činností, 167 úkolů, 7 časových trofejí a 12 výzev navíc**. Otevři **F1 → S** a vyber si další úkol. Postup se ukládá do složky `Saves`. Při přenosu na druhý počítač ji přenes zvlášť.

[Co už bylo otestováno a kde model ještě nesedí](navody/stav.md) · [Zdroje a přesnost](navody/stav.md#podklady) · [Hlášení chyb](https://github.com/radimbrixi/BX-Praha-12-Simulator-Downloads/issues/new)

Snímky pocházejí z herních testů v různých fázích vývoje. Na starších záběrech může být jiný počet aktivit nebo starší popis kláves.
