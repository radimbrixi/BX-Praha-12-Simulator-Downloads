[← Domů](../README.md)

# Hraní na druhém počítači

**Windows x64 · vývojová alfa 0.26.12.17.1**

1. Otevři [veřejné vydání](https://github.com/radimbrixi/BX-Praha-12-World-Simulator-Downloads/releases/tag/0.26.12.17.1). Hru i návody získáš bez účtu na GitHubu.
2. V oddílu **Assets** stáhni [BX-Praha-12-Simulator-0.26.12.17.1-Windows-x64.zip](https://github.com/radimbrixi/BX-Praha-12-World-Simulator-Downloads/releases/download/0.26.12.17.1/BX-Praha-12-Simulator-0.26.12.17.1-Windows-x64.zip). Vedle je malý soubor s koncovkou `.sha256` pro kontrolu stažení.
3. Nech na disku místo pro ZIP i rozbalenou hru. V Průzkumníku klikni na ZIP pravým tlačítkem a vyber **Extrahovat vše**. Pro každou verzi použij novou složku, kam můžeš zapisovat.
4. Uvnitř najdeš **BX Praha 12 Simulator.cmd**. Spusť ho dvojklikem. Při načítání se sestavuje terén, doprava i fasády. Další kopii hry mezitím nespouštěj.
5. Až uvidíš nabídku, stiskni **Enter** nebo **F1**. Přes **Esc** zobrazíš nápovědu, v této pauze hru ukončíš klávesou **Q**.

![Úvodní obrazovka s výběrem činnosti](../snimky/rozcestnik.png)

## Uložený postup

Po ukončení hry si z původní složky zkopíruj celou složku **Saves** vedle složky **Game** v novém umístění. Pokud už jsi hrál na obou počítačích, nejdřív si obě složky zálohuj. Hra automaticky neslučuje dva různé postupy. Přes **F1 → S** po spuštění ověř počet činností a XP. ZIP je bez osobního postupu hráče.

## Když se hra nespustí

| Co vidíš | Co zkontrolovat |
|---|---|
| Jen návod a obrázky | Vrať se k vydání a vyber soubor s koncovkou **Windows-x64.zip**. |
| Hlášku o chybějících souborech | Rozbal celý archiv včetně **Runtime**, **.data** a **Game**. Nepřenášej samotný spouštěč. |
| Potíže se zápisem skóre | Přesuň rozbalenou hru do vlastní složky v Dokumentech. |
| Prázdné okno nebo pád | Zkontroluj, že jde o 64bitová Windows. Při hlášení připoj model grafiky, verzi ovladače a přesný text chyby. |

Ve Windows může ochrana počítače odmítnout nepodepsanou vývojovou verzi. V takovém případě nech zabezpečení zapnuté a nahlas přesné znění chyby.

## Kontrola archivu

Ve složce se staženým ZIP a jeho souborem SHA-256 otevři PowerShell. Příkaz má vrátit **True**.

```powershell
$zip = 'BX-Praha-12-Simulator-0.26.12.17.1-Windows-x64.zip'
(Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash -eq ((Get-Content -LiteralPath "$zip.sha256") -split '\s+')[0]
```

[První jízda](mesto.md) · [Vlaky a metro](koleje.md) · [Služby a výlety](sluzby.md)
