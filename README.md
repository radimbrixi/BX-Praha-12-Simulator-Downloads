# BX Praha 12 Simulator

**Vývojová alfa · 0.26.12.16.3 · Windows x64 · Čeština**

Vyjeď ze Sofijského náměstí na kole, převezmi tramvaj a v Libuši dojdi na nástupiště metra D. Na Pankráci můžeš přestoupit na C nebo v Krči pokračovat jako strojvedoucí. Hra spojuje průzkum Prahy 12 s řízením vozidel, přepravou cestujících, prací městských služeb a létáním z Točné.

**[Stáhnout hru pro Windows · ZIP · 1,40 GB](https://github.com/radimbrixi/BX-Praha-12-Simulator-Downloads/releases/download/0.26.12.16.3/BX-Praha-12-Simulator-0.26.12.16.3-Windows-x64.zip)** &nbsp; · &nbsp; [Všechna vydání](https://github.com/radimbrixi/BX-Praha-12-Simulator-Downloads/releases) &nbsp; · &nbsp; [Návod pro notebook](navody/instalace.md)

**[DONATE · Podpoř autora našeho Matrixu](PODPORA.md)** &nbsp; · &nbsp; [Podmínky hraní](LICENSE.md) &nbsp; · &nbsp; [Autoři a zdroje](CREDITS.md)

Hraješ zdarma bez registrace i po dvou hodinách. Doporučený příspěvek 450 Kč je dobrovolný. Ve hře otevřeš QR platbu přes **Ctrl + G**.

![Pěší zóna na Sofijském náměstí v herním modelu Modřan](snimky/namesti.png)

## První spuštění

1. Balíček si stáhni bez přihlášení. V [Assets u vydání 0.26.12.16.3](https://github.com/radimbrixi/BX-Praha-12-Simulator-Downloads/releases/tag/0.26.12.16.3) vyber **BX-Praha-12-Simulator-0.26.12.16.3-Windows-x64.zip**. Automatický archiv „Source code“ obsahuje zdejší návody a obrázky.
2. V Průzkumníku zvol **Extrahovat vše** do nové zapisovatelné složky. Nech pohromadě všechny rozbalené složky včetně `Game`, `Runtime` a skryté složky `.data`. Hra má vlastní Godot a .NET a po rozbalení funguje offline.
3. Dvojklikem spusť **BX Praha 12 Simulator.cmd**. Při prvním načtení dej hře čas na sestavení ulic. V titulku vývojové verze se může objevit „DEBUG“.
4. **Enter** začne na Sofijském náměstí. **F1** otevře rozcestník. **← →** mění skupinu, **↑ ↓** vybírá činnost a **Enter** ji spustí. Aktuální ovládání zobrazíš přes **Esc**.

| [Město a doprava](navody/mesto.md) | [Metro a železnice](navody/koleje.md) |
|---|---|
| [![Pohled do kabiny tramvaje včetně kamery dveří](snimky/ridic.png)](navody/mesto.md) | [![Prosklená stanice Vyšehrad](snimky/vysehrad.png)](navody/koleje.md) |
| Kolo, motorka, chůze, půjčování aut, taxi, autobusy, tramvaje, domy a obchody. | A–D, přestupy, mycí drezína, S8, nákladní vlaky, posun a most Inteligence. |
| [**Zásahy a služby**](navody/sluzby.md) | [**Létání a volný čas**](navody/sluzby.md) |
| [![Záchrana z okna panelového domu](snimky/hasici.png)](navody/sluzby.md) | [![Let z Točné nad krajinou](snimky/letiste.png)](navody/sluzby.md) |
| Městská policie, Policie ČR, hasiči, záchranná plošina, svoz skla a rozvoz na paletách. | Výběr ze 13 letadel, vrtulník, bikepark, vyjížďky, meditační les a knihovna. |

![Rozcestník F1 s nabídkou činností](snimky/volba-cinnosti.png)

## Tři cesty na vyzkoušení

| Chci… | Začni takhle |
|---|---|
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

V této verzi je **67 činností, 158 úkolů a 7 časových trofejí**. Otevři **F1 → S** a vyber si další úkol. Postup se ukládá do složky `Saves`. Při přenosu na druhý počítač ji přenes zvlášť.

[Co už bylo otestováno a kde model ještě nesedí](navody/stav.md) · [Zdroje a přesnost](navody/stav.md#podklady) · [Hlášení chyb](https://github.com/radimbrixi/BX-Praha-12-Simulator-Downloads/issues/new)

Snímky pocházejí z herních testů v různých fázích vývoje. Na starších záběrech může být jiný počet aktivit nebo starší popis kláves.
