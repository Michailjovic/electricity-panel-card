# Roadmapa — Electricity Panel Card

Pracovní plán dalšího vývoje. Stav k v5.1.0 (2026-06-10).

---

## Fáze 1 — Stabilizace základu → v5.2.0

### 1.1 Extrakce čisté logiky + unit testy
Výpočetní funkce (`_buildFullDaySlots`, `_isNTAt`, `_calcDailyCost`, `_ntRemainingMins`,
day-type logika) vytáhnout z komponenty do `src/utils.ts` a pokrýt testy (vitest).

**Proč:** tyhle funkce nepotřebují UI ani HA — jdou testovat automaticky v CI.
Je to pojistka: až budeme měnit zdroj rozvrhu (Fáze 2) a výpočet nákladů (Fáze 3),
testy okamžitě odhalí, že např. NT okno přes půlnoc nebo DST den počítáme špatně.
Nulový dopad na výkon karty — testy běží jen v CI, do bundle se nedostanou.

- [x] `src/utils.ts` — přesun čistých funkcí (bez `this`, vstupy parametrem)
- [x] `vitest` jako devDependency, `npm test`, job v validate.yml
- [x] Testy: sloty (vč. půlnoci, DST, neseřazených oken), `isNTAt`, cost integrace, day-type
- [x] **Test precedence zdrojů (zafixovat!):** reálný HDO switch (stav + historie) je vždy
      autoritativní; rozvrh/integrace pouze fallback (před prvním záznamem historie)
      a predikce budoucnosti. Hardwarová čtečka přepíná s odchylkou minut oproti
      rozvrhu — karta musí vždy interpretovat vůči reálnému stavu.

### 1.3 Indikace nesouladu switch × rozvrh (standardní chování, ne opt-in)
HDO switch (hardwarová čtečka) je **vždy zdroj pravdy**, dokud je dostupný
a vyplněný v GUI. Rozvrh je plán — a když se rozcházejí, karta to řekne.

**Specifikace chování HDO baru:**
- [x] Switch dostupný, souhlasí s rozvrhem → dnešní stav (beze změny)
- [x] Switch říká VT, rozvrh už NT → bar ukazuje **VT** + poznámka:
      „NT měl začít v HH:MM (před X min)"
- [x] Switch říká NT, rozvrh ještě VT → bar ukazuje **NT** + poznámka:
      „NT začal dříve — plán HH:MM"
- [x] Symetricky pro konec NT (předčasný / opožděný konec)
- [x] Nesoulad > ~120 min → nejde o zpoždění, ale o špatný rozvrh/day-type:
      místo rostoucí delty zobrazit „neodpovídá rozvrhu" (přesný práh doladit)
- [x] Switch unavailable nebo nevyplněný → tarif odvodit z rozvrhu a **explicitně
      označit** „podle rozvrhu" (místo dnešního šedého unavailable baru);
      šedý bar zůstává jen když není ani rozvrh
- [x] Progress bar slotu v HDO baru řídit reálným stavem (start = skutečné
      přepnutí switche, konec = plánovaný konec z rozvrhu)
- [x] Lokalizace cs/en; testy na všechny čtyři kombinace nesouladu

### 1.2 Sloučení NT přes půlnoc (GUI fajfka)
NT končící 24:00 + NT začínající 00:00 zobrazit v rozvrhu a horním panelu jako jedno
souvislé okno (countdown pak ukazuje skutečný konec, ne půlnoc).

- [x] Config: `hdo.merge_midnight: boolean` (default false), checkbox v editoru
- [x] Čistě prezentační vrstva — interní výpočty zůstávají per kalendářní den
- [x] Pozor na "zbývá NT dnes" — při merge ukazovat až do konce sloučeného okna

---

## Fáze 2 — Rozvrh z entity místo hardcoded presetů → v5.3.0

Cíl: zrušit závislost na ručně udržovaných PRE tabulkách v kódu.

**Průzkum (2026-08-03):** ani ČEZ, ani PRE nemají otevřené veřejné API — ČEZ
distribuce vyžaduje EAN + CAPTCHA (řeší se OCR na backendu), PRE se dá jen
scrapovat z HTML stavové stránky. Karta běží v prohlížeči bez backendu, takže
přímé napojení na tyto weby nedává smysl (CORS, žádné úložiště přihlašovacích
údajů) — správně to řeší komunitní HA integrace (Python), karta jen čte
entitu. Nejbohatší ověřený formát: `sensor.cez_hdo_schedule_*` z
[ha_cez_distribuce](https://github.com/Cmajda/ha_cez_distribuce) — atribut
`schedule` = pole `{start, end, tariff: "NT"|"VT"}` (ISO časy, 7 dní dopředu).
Ekvivalent pro PRE jsem nenašel — `parseScheduleEntity` je proto tolerantní
k pár aliasům klíčů (`from`/`to`, `value`/`is_low`, …), ne jen k jednomu tvaru.

- [x] Config: `hdo.schedule_entity` — sensor, jehož atributy obsahují NT okna
      (cíleno na ověřený formát `ha_cez_distribuce`, tolerantně i k aliasům)
- [x] Parser atributů → přímo `Window[]` (start/end v ms), ne `TariffDay` —
      entita už řeší konkrétní datum, den-týdne/svátek se tu neodvozuje;
      `buildFullDaySlots`/`isNTAt`/`resolveHdoStatus` teď berou `Window[]`
      jednotně bez ohledu na zdroj (viz `ElectricityPanelCard._scheduleWindows`)
- [x] Priorita zdrojů: `schedule_entity` → `tariff_preset` → manuální `schedule`
- [x] Editor: pole pro entitu + indikace, který zdroj rozvrhu je právě aktivní
- [x] Debug log: vypsat naparsovaný rozvrh při `debug: true`
- [x] Testy parseru (navazuje na 1.1)
- [x] Presety v kódu ponechat jako fallback, ale označit za zamrzlé (neudržovat)

---

## Fáze 3 — Statistiky a souhrn nákladů (design-first) → v5.4.x

**Zásada: nejdřív oditerovat design (mockupy), až pak kód.** Karta je už teď
informačně hustá — nové prvky musí být sbalitelné a volitelné.

### 3.1 Design iterace
- [x] HTML mockupy 3 variant umístění (sbalitelná sekce pod HDO blokem /
      samostatná karta `electricity-costs-card` / tab v bloku rozvrhu) —
      2026-08-03, interaktivní widget v konverzaci (Cowork), zatím nesoučást repa
- [x] **Rozhodnuto: varianta „tab v rozvrhu"** — blok rozvrhu dostane druhou
      záložku „Náklady" vedle „Rozvrh"; bez nárůstu výšky karty, cena za to je
      že rozvrh a náklady nejdou vidět současně (přijatelné)
- [x] Granularita: přepínač **Dnes / 7 dní / Měsíc** uvnitř záložky Náklady;
      NT vs VT jako jeden stacked bar (2 segmenty) + legenda kWh/Kč pod ním
- [x] Default: záložka „Rozvrh" aktivní při otevření karty (náklady jsou
      druhý krok, ne první věc, kterou uživatel vidí)

### 3.2 Přechod na long-term statistics
- [x] `recorder/statistics_during_period` (`period: '5minute'`, od půlnoci) —
      v5.1.8. `_calcDailyCost` teď pro každou entitu zvlášť preferuje
      `_statsCache`, a jen když pro ni statistiky chybí, spadne zpět na
      dosavadní raw-history trapezoidal (`_historyCache` + `accumulateTariffWh`,
      beze změny). Nová `ntFractionOfInterval` dělí bucket přesně podle
      switch-transition/window bodů (ne jen midpoint test) — přesnější než
      raw-history metoda i pro hrubší 5min/hour granularitu.
- [x] **Ověřeno na reálné instanci** (2026-08-12) — statistiky fungují.
- [x] Zúžit raw-history fetch zpět na `graph_hours` — v5.1.11. Raw history je
      teď zase čistě graf/sparkline okno; cost calc jede přes statistiky
      (midnight-anchored vlastním WS voláním), raw-history fallback zůstává
      jen pro entity bez statistik.

### 3.3 Souhrn nákladů
- [x] Dle vítězného návrhu z 3.1 (varianta C) — v5.1.9. Blok rozvrhu má
      záložky „Rozvrh"/„Náklady" (jen když jsou nastavené `nt_price`/`vt_price`,
      jinak beze změny). Náklady: přepínač Dnes/7 dní/Měsíc, NT/VT stacked
      bar + legenda, celkem, u 7 dní/Měsíc druhý řádek (průměr/den, odhad
      měsíce). Počítá se z `main_meter` fází (celá instalace, ne součet
      okruhů). Odhad měsíce = lineární extrapolace z průměru měsíce k datu
      (`estimateMonthCost`) — záměrně bez váhování všední/víkend nebo podle
      poměru NT/VT v rozvrhu; pokud to bude nepřesné, doladíme.
- [x] **Ověřeno na reálné instanci** (2026-08-12) — 7 dní/Měsíc počítá
      správně, částky sedí.

### 3.3b Přesnost: energy senzory místo mean-W aproximace
Vzniklo z otázky (2026-08-04), jak vlastně HA ukládá historii a jestli se
dá napojit na Energy dashboard přímo. Zjištění: dlouhodobé (hodinové)
statistiky se nemažou nikdy — jen krátkodobé 5minutové a raw historie
(`purge_keep_days`, výchozích 10 dní) se downsamplují do nich a pak mažou.
Takže 3.2/3.3 na to už byly napojené správně. Energy dashboard navíc nemá
vlastní úložiště — čte/zapisuje do stejných `statistics` tabulek přes
stejné WS API. Rozdíl je jen v tom, na jaký typ senzoru se dashboard dívá:
skutečný energy (kWh, `state_class: total_increasing`) místo power (W,
`measurement`) — pro energy senzor HA v `statistics_during_period` vrací
přesnou `change` hodnotu (bez aproximace mean × doba).

- [x] `main_meter.energy_today` / `circuit.energy` (existující config pole,
      dosud jen pro zobrazení) — v5.1.10 mají přednost před power senzory
      všude, kde se počítá cena (badge hlavního měřiče, badge okruhů, Náklady
      tab, všechna 3 období). Fallback na power (Fáze 3.2) jen když energy
      senzor nemá use statistiky.
- [ ] **Ověřit na reálné instanci:** debug log `energy stats: N/M energy
      entities have usable 5minute 'change' statistics` — potřeba
      zkontrolovat, že se to skutečně použije místo power aproximace a že
      částky sedí (zvlášť po půlnočním resetu `energy_today`, HA by ho měl
      zvládnout sám přes `last_reset`, ale chceme to vidět na reálných datech).

---

## Fáze 4 — Komunita a publikace → v6.0.0

- [x] README sekce **Recommended automations** — v5.1.11. 3 YAML příklady
      (bojler on/off na NT, per-okruh overload notifikace, hlavní jistič
      overload notifikace) + poznámka, že karta zůstává čistě vizuální vrstva
- [x] **Rozhodnuto (2026-08-12): karta bude jen anglicky.** Cs lokalizace
      odstraněna celá — v5.1.12. `localize.ts` zjednodušen na jednu
      anglickou sadu, config pole `language` pryč, editor ztratil selektor
      Language (nikdy neměl cs verzi, byl tedy nekonzistentní). README
      aktualizováno. Breaking change (viz CHANGELOG), ale bez dopadu na
      YAML configy — `language` klíč karta jednoduše ignoruje.
- [ ] Aktualizovat screenshoty, projít a11y — a11y potřebuje živě
      renderovanou kartu, screenshoty reálný dashboard; zatím neřešeno.
- [ ] Test zájmu: post ve Facebook skupině Home Assistant CZ/SK
- [ ] Při reálném zájmu: submission do HACS default store (repo už splňuje
      technické požadavky — validace, dist, README s obrázky)

---

## Fáze 5 — Vizuální redesign → v5.2.2 … v5.7.0

Vychází z `docs/DESIGN-REVIEW.md` (rozbor z 2026-08-19). Jádro zjištění: karta
nepůsobí přeplácaně počtem prvků, ale tím, že spolu příliš prvků soupeří o
stejnou barvu — `#22c55e` nesla šest nesouvisejících významů, `#f59e0b` čtyři.

Mockupy: `docs/mockup-design-A-B.html` (před/po pro A+B),
`docs/mockup-koncepty.html` (čtyři koncepty vzhledu, vybrán „Rozvaděč").

### 5.1 Oprava `follow_theme` → v5.2.2

Funkční chyba, ne estetika: sedm napevno zadaných barev se nemapovalo na
světlé HA téma, takže část karty na něm nešla přečíst.

- [x] `.phase-power`, `.spark-lbl-max/min`, `.spark-hover-line`,
      `.timeline-now`, `.toggle.off`, `.status-dot.off/.none` → theme proměnné
- [x] Runtime defaulty `sparkline_ref_color` a `age_ok_color` → theme proměnné
- [x] Editor: hint „Leave unset to follow the theme", swatch už nesugeruje bílou
- [x] Ověřeno na sestavené kartě v obou tématech (render harness, ne jen mockup)

### 5.2 Balíček A — barevná disciplína → v5.3.0

Pravidlo: **jedna barva = jeden význam.**

- [x] Zelená/červená výhradně tarif; amber výhradně varování
      (`.nt-hint` přebarven z amber na akcent — je to informace, ne varování)
- [x] Stav zapnuto → `--ep-accent` (dnes `#16a34a`), status-dot tamtéž
- [x] Zrušit zelený `.circuit-card.is-on` levý okraj — stav už nesou tečka
      a přepínač; `border-left` zůstane výhradně pro `critical`
- [x] `_loadColor` → neutrál → amber → červená (žádná zelená pod 55 %)
- [x] Výchozí `sparkline_color` → neutrální modrošedá `#7c8ba1`
- [x] Nový token `--ep-neutral` v obou paletách

### 5.3 Balíček B — hierarchie a rytmus → v5.4.0

- [x] Tři úrovně povrchu; vnořené buňky **světlejší** než rodič
      (nový token `--ep-surface-2`; na světlém tématu se vztah obrací)
- [x] Elevace: hlavní měřič stín bez okraje, okruhy povrch+okraj, jističe okraj
- [x] Typografická škála 9 velikostí → 5 (10/11/13/16/24)
- [x] Radius 4/8/999, výšky tracků 3 px inline / 6 px blok, spacing po 4 px
- [x] `tabular-nums` všude, kde se čísla mění v čase
- [x] Okraje `0.5px` → `1px`, `--ep-accent` zesílen na `#7aa2e3`
- [x] Ověřeno: karta vyrostla o ~15 % (1003 → 1151 px) — viz 5.5

### 5.4 `view: panel` — rozvaděč na DIN liště → v5.5.0

Nový **volitelný** režim; `view: classic` zůstává výchozí.

- [x] Nová config pole: `position` a `phase` u okruhu, blok `panel:`
      (`rail_size`, `main_breaker`, `module_spark`, `show_main`) + editor
- [x] Modul jističe: páčka (červená = zapnuto, konvence evropských jističů),
      hladina zatížení, fázový proužek, číslo pozice; 3f jistič = 3 moduly
- [x] Grafy ve třech úrovních: mikro-graf v modulu → detail s velkým grafem →
      porovnání více modulů na společné časové ose s přepínačem společné osy Y
- [x] 3f detail ukazuje L1/L2/L3 vedle sebe na společném měřítku
- [x] Zařízení za jističem v detailu (skupiny, kanály, „hloupá" jako poznámky)
- [x] Pořadí v tomto režimu: tarif + timeline dne → rozvaděč → detail →
      rozvrh a náklady (timeline je jen jednou, nahoře); od v5.7.0 je
      „tarif" skříň elektroměru s HDO přijímačem
- [x] Čisté funkce + testy: `comparePosition`, `buildRails`, `loadPercent`,
      `phaseShares` (+18 testů, celkem 101)
- [x] Porovnání rozpadá 3f modul na jeho tři fáze (v5.6.0) — porovnat hlavní
      jistič s 3f okruhem je otázka o fázích, ne o součtech
- [x] Vodorovné rolování lišty pro celý rozvaděč v jedné řadě (v5.6.0)
- [ ] **Fázová bilance u hlavního jističe** — průměr/špička za 24 h / 7 dní /
      30 dní + největší odběry na fázi. Vyžaduje dlouhé okno ze statistik
      (`_rangeStatsCache` už podobná data tahá pro Náklady), proto vyčleněno
      do samostatného kroku → po v5.11.0 (posunuto za grafiku modulu 5.6, aby se
      kreslila rovnou do nového vzhledu). **Záměrně bez automatického návrhu
      přerovnání** — topná sezóna a léto mají jiný profil, jednorázová rada
      by lhala; karta ukáže čísla za zvolené okno a rozhodnutí nechá na
      člověku.

### 5.5 Hustota → zvážit po 5.3

- [ ] `density: compact | normal` — balíček B sám zvedá výšku karty o ~14 %;
      compact (jistič = jeden řádek) je zamýšlená odpověď, ne návrat k dnešnímu
      rozestupu

### 5.6 Grafika modulu (design-first) → v5.7.0

Modul jističe jako skutečně nakreslený objekt místo HTML boxů — jen pro
`view: panel`, classic se nemění.

- [x] Mockup tří úrovní realismu: `docs/mockup-grafika-modulu.html`
      (A dnešní · B stylizovaná ilustrace pod krytem · C poloreálná otevřená
      rozvodnice), obě témata, šířky 34/50/70 px, elektroměr + HDO přijímač
- [x] Rozhodnutí (2026-09-30):
      - **Varianta B** a **nahrazuje** dosavadní vzhled `view: panel` —
        žádný přepínač starý/nový
      - páčka zůstává **červená = zapnuto**, stav nese i její poloha
      - tarif přebírá **elektroměr (T1/T2) + HDO přijímač**; tarifní pruh,
        hlavička lišty i přípojnice v panel view mizí, denní timeline zůstává
      - nové pole `module: breaker | meter` (výchozí `breaker`), žádná
        automatika podle `switch`
      - barvy fází zůstávají naše (fialová/tyrkysová/modrá)
      - potisk jmenovitého proudu jen z `max_current` / `panel.main_breaker`,
        bez charakteristiky B/C
      - měřič: jen proud, bez zlomku a bez hladiny zatížení
      - bez `main_meter` ukáže elektroměr součet okruhů; bez `hdo` přijímač chybí
      - fázová bilance se posouvá na v5.8.0 (po rozboru UX → v5.9.0, po rozboru dokumentace → po v5.11.0)
- [x] Implementace (v5.7.0): SVG tělo v px souřadnicích přes ResizeObserver,
      barvy CSS třídami, text HTML překryvem, bez SVG filtrů; úrovně detailu
      34–43 / 44–59 / 60+ px; záslepky na volných pozicích; čisté funkce
      `positionWidth`, `moduleLod`, `fmtModuleW` (+10 testů, celkem 111)

---

### 5.7 Rozbor UX po v5.7.0 → v5.7.1, v5.8.0, v5.8.1 …

Podklad: `docs/UX-REVIEW-5.7.md` (24 nálezů, render s reálnou konfigurací).

- [x] **E — opravy bez změny rozložení** (v5.7.1): non-scaling stroke
      v grafech, `0 W` / `—` / `?` na modulu, pásma zatížení 50/80/95 %,
      kontrast `--ep-text-dim`/`--ep-mprint`, neutrální LED, `<wbr>` v názvech,
      zásahové plochy, vyblednutí okraje lišty + odrolování k výběru
- [x] **F1 — interakce** (v5.8.0): klik nahradí výběr, porovnání přes
      přepínač „compare", klik na modul nikdy nepřepíná; každé on/off
      v panel view potvrzované v kartě; výchozí detail = hlavní jistič;
      zalamování lišty na úzké kartě
- [x] **F2 — horní část** (v5.8.1, `docs/mockup-horni-cast.html`): osa
      s hodinami v HDO přijímači, registr T1/T2 v displeji, pruhy fází
      `výkon · proud`, bez `main_meter` fáze jen když jdou přiřadit všechny
      okruhy, jednotný zápis času
- [ ] **G — grafy:** osa Y od nuly, časová osa + sdílený kurzor, tarifní
      pásma za grafem
- [ ] **H — detail a modul:** 3f zařízení po fázích, škála písma
      modulu, metriky jako mřížka, rozvrh jen NT okna, akcent jen interakce

### 5.8 Karta jako dokumentace rozvaděče → v5.8.2, v5.9.0 …

Hlavní účel karty je vědět, co visí na kterém jističi; měření je druhé.
Dnes je seznam zařízení až pod grafem, po jednom jističi, a na otázku „na
kterém jističi je myčka" karta neodpoví.

- [x] **Opravy** (v5.8.2): `?` u zařízení, které neodpovídá, `0 W` u měřeného
      bez odběru, součty skupin, oddělovače metrik, pořadí v detailu, README
- [x] **Legenda a hledání** (v5.9.0): všechny jističe a jejich zařízení
      viditelné bez klikání, hledání podle zařízení a filtr místností
      (místnost z HA), detail začíná zařízeními, vypnutí jističe vypíše, co
      všechno tím zhasne
      - [x] Rozhodnuto (2026-12-24): **varianta A — kartičky**, ne schéma
      - [x] Rozhodnuto (2026-12-24): bez výběru je pod lištou **legenda**,
            hlavní jistič po kliknutí na HL
- [ ] **Datový model a editor** (v5.10.0): `phase` a `room` u zařízení, `label`
      a `note` u okruhu, rychlé zadání (jeden řádek = jedno zařízení),
      kontrola mezer v dokumentaci
- [ ] **Štítek na dvířka** (v5.11.0): generuje ho přímo karta z konfigurace —
      pásek v měřítku 17,5 mm na pozici a seznam zařízení k tisku. Otevřít až
      na pokyn, zapojení v obýváku se teď mění

---

## Odloženo / zamítnuto

| Položka | Stav | Poznámka |
|---|---|---|
| Interaktivní sparkliny (tooltip, přepínání okna na kartě) | **Hotovo — v5.2.0** | Implementováno 2026-08-12 podle schváleného mockupu. Hover tooltip + tlačítka 1h/3h/6h/24h u hlavního měřiče. Řešeno bez performance rizika, které bylo důvodem odkladu — přímá DOM manipulace místo lit re-renderu. |
| Neměřený zbytek okruhu | **Zamítnuto** | Rozdíly měřidel různých výrobců jsou očekávané, informace netřeba trvale zobrazovat. |
| FVE režim (export, self-consumption) | **Odloženo** | Hodnota až pro veřejné publikum — po Fázi 4. |
| Spotové ceny (OTE) | **Odloženo** | Tamtéž; potenciálně silný odlišovák pro HACS verzi. |
| Akční alerty (volání služeb z karty) | **Zamítnuto v kartě** | Karta není backend monitoring — řeší sekce Recommended automations (Fáze 4). |

---

## Verzování

| Fáze | Verze | Typ |
|---|---|---|
| 1 — testy + midnight merge | 5.2.0 | minor |
| 2 — rozvrh z entity | 5.3.0 | minor |
| 3 — statistiky + náklady | 5.4.0+ | minor |
| 5.1 — oprava follow_theme | 5.2.2 | patch (bugfix) |
| 5.2 — balíček A (barvy) | 5.3.0 | minor |
| 5.3 — balíček B (hierarchie) | 5.4.0 | minor |
| 5.4 — view: panel | 5.5.0 | minor |
| 5.4 — doladění panelu | 5.5.1, 5.6.0 | patch + minor |
| 5.6 — grafika modulu (varianta B) | 5.7.0 | minor |
| 5.7 — UX opravy (E) | 5.7.1 | patch |
| 5.7 — interakce (F1) | 5.8.0 | minor |
| 5.7 — horní část (F2) | 5.8.1 | patch |
| 5.8 — opravy pro dokumentaci | 5.8.2 | patch |
| 5.8 — legenda a hledání | 5.9.0 | minor |
| 5.8 — datový model a editor | 5.10.0 | minor |
| 5.8 — štítek na dvířka | 5.11.0 | minor |
| 5.4 — fázová bilance | po 5.11.0 | minor |
| 4 — publikace | 6.0.0 | major (public release) |

> Pozn.: řádky Fází 1–3 jsou původní plán, ne to, co se skutečně vydalo —
> Fáze 1–3 doběhly v řadě 5.2.x. Verze u Fáze 5 odpovídají realitě.
