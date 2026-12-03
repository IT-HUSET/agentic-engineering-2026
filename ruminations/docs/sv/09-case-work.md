---
title: Casearbete
tab: Casearbete
token: case
order: 9
depends_on: [shared/icons.md, TERMS.md]
source: labs/case-work.md
---

# Casearbete

Eyebrow: Labb · Del 2

## Ta en brief hela vägen till en mergad pull request

Component: ”mergad pull request” i rubriken sätts i accentfärgen.

Du får en brief på en sida och bygger den från ett tomt repo, ensam eller i ett team på två till fyra. ”Team” inkluderar ett team på en person. Nio steg tar dig från briefen till den första pull requesten, och varje gate kontrollerar filerna, inte den körande appen. Processen är produkten: du bedöms på artefaktspåret och de gates du har passerat, inte på hur snygg appen är.

Component: under ingressen tre fakta som små chips med etikett, sedan två länkknappar: den första ifylld, den andra med bara kantlinje.

- Utgångsläge: en brief på en sida och ett tomt repo
- Branch: `main` till och med C1, sedan `feat/mvp`
- Dag 2 slutar med: en första pull request som bygger MVP:n, genom gates C1 till C4, mergad före dag 3:s funktion

Button: Läs hela guiden på GitHub → (https://github.com/IT-HUSET/agentic-engineering-2026/blob/main/labs/case-work.md)
Button: Öppna bildspelet → (https://it-huset.github.io/agentic-engineering-2026/slides/sv/decks/case-work.html)

## Så arbetar ni som team

Component: en kompakt ruta, kortad ur labs/case-work.md och byggd som rutan på fliken Foundation Lab. Varje rad `Group:` börjar en rad i rutan: etiketten står i en smal vänsterspalt, i samma stil som etiketten Utgångsläge på ett stegkort, och punkterna i högerspalten. Varje punkt börjar med sin feta inledning och visar texten fram till första meningsslutet efter 18 ord; en längre rest fälls ihop bakom ”Mer”, som på stegkorten. Inga kort, siffror eller tipsruta.

Group: I ett team

- **En klon styr varje steg.** En person skriver, och de andra läser artefakten och svarar tillsammans på intervjun. Byt förare vid varje steg, så att alla har kört en skill innan facilitatorn väljer vem som förklarar.
- **En Definer och en Builder.** Från steg 7 säger Definer vad en story ska göra och när den är tillräckligt bra, och Builder kör den. Byt efter första storyn (steg 8).

Group: I varje steg

- **En ny session per steg.** Kör `/clear` före varje skill. Varje skill läser filerna som den förra skrev, inte chatten.
- **Guidens ordning går före en `Next`-rad.** Varje skill slutar med att skriva ut nästa kommando. Där den raden pekar åt ett annat håll säger steget det och ger skälet.
- **Rekommendationen är din att ändra.** Vid C2 frågar facilitatorn vilken rekommendation du ändrade och varför.
- **Storleken är ett val som du kan förklara.** Vid C2 frågar facilitatorn varför planen har de stories den har, och vid avslutningen var strukturen blev för stor eller för liten.
- **Logga friktion när den uppstår.** Varje gång du rättar agenten eller arbetsflödet står i vägen öppnar du en issue märkt `friction`, som i grundpasset.

Group: Brancher

- **`main` till och med C1, en branch efter det.** Steg 1 till 5 ramar in hela produkten (briefen, `PRODUCT.md`, MVP:ns PRD, stacken, skelettet) och går direkt till `main`: C1 godkänner dem vid ert bord. Från steg 6 hamnar allt på en featurebranch och når `main` genom en pull request, eftersom en plan och dess FIS-filer hör till en branch och en PR, och det är vad C2 till C4 kontrollerar.

Group: Medan en skill körs

- **Medan en skill körs** läser du den senaste artefakten eller förbereder nästa svar. Ingen ändrar en spårad fil eller pushar till den branch som körningen arbetar på.

## Hur stor är den första funktionen?

Eyebrow: Steg 3

Component: tre vita kort med rostfärgade siffror 01–03, som reglerna i Core Loop.

Den första funktionen är MVP:n: den minsta releasen som fortfarande låter dig visa briefens demomål. Inte alla musts, och ingenting utöver dem.

1. **Demomålet bestämmer storleken.** Vilka musts behöver demon på två minuter? De är MVP:n. De andra musts blir kvar i `PRODUCT.md`:s Roadmap Themes och blir dag 3:s funktion.
2. **Den ska rymmas i en pull request på dag 2.** I praktiken är det en plan på två till fyra stories: ett walking skeleton genom alla lager, sedan stories som fyller ut det. Fler än fyra är ett samtal med facilitatorn före C2.
3. **För mycket syns som en stor PRD.** Har MVP:n fler än ungefär tio krav, eller två demor, är det två funktioner. Flytta ut en nu. En större första plan är det vanligaste sättet att sluta dag 2 utan en pull request.

## De nio stegen (1–9)

Interactive component: Foundation Labs stegrad och stegkort, för nio steg numrerade 1 till 9, ritade av samma kod som labbet (sidans data är `var CASE`, labbets är `var LAB`) och med egna Verify-bockar. Varje etikett på raden visar numret och titeln, stegets resultat under sig och, för ett steg som slutar i en gate eller en redovisning, en liten tagg med koderna (`C1 · R1`). När ett steg väljs visas dess kort, tonat efter stegets Tint, i två kolumner som i labbet: numret, Skills, titeln, Input, den gröna startlinjen, Steps som numrerad lista med stegets kommandon, Prompt- och Text-rader under sig, och Stop-raderna mellan stegen. Sidokolumnen har Output-rutan, Verify-checklistan, en Gate-ruta och knapparna Föregående och Nästa; den har ingen Studio-ruta, Sizing check eller Going deeper. Varje fält `Gate:` (kod · namn · text) är en post i Gate-rutan: koden och namnet med fetstil, sedan texten. En kod som börjar med C är en gate som facilitatorn godkänner vid ert bord, en som börjar med R är en redovisning inför rummet. Ett steg utan Gate-fält har ingen Gate-ruta. Varje kommandoruta är dold från början bakom en knapp ”Visa kommando”. Under 860 px staplas kolumnerna.

Component: Verify-punkterna är kryssrutor. Bockarna sparas bara i den här webbläsaren, skilda från Foundation Labs, och delas av båda språken. En förloppsrad ovanför stegraden räknar bockarna i alla steg och har en knapp Återställ. Varje stegetikett visar sitt eget antal när minst en ruta är ibockad.

Hint under the card: Välj ett steg på raden, eller använd piltangenterna. Bocka av kontrollerna medan du arbetar. De sparas i den här webbläsaren.

### 1 – Casestart

- Tint: rust
- Skills: init
- Input: Briefen från din facilitator.
- Output: folder · Ditt case-repo · Ditt repo på GitHub med briefen, CLAUDE.md och friktionsetiketten, redo för AndThen.
- Command: `gh repo create <case-repo> --private --clone` (1. Skapa repot: nytt och tomt, ingen fork. Kör det i mappen där du vill ha det)
- Command: `cd <case-repo>` (1. Gå in i det)
- Command: `mkdir -p docs/case` (2. Gör plats för briefen och spara den sedan som docs/case/<case>.md)
- Command: `mkdir -p .github && cp -R <course-repo>/.github/ISSUE_TEMPLATE .github/` (3. Kopiera ärendemallen från kursrepot)
- Command: `gh label create friction --description "A row in the friction log" --color D93F0B` (3. Skapa etiketten)
- Command: `/andthen:init` (4. Starta claude i repot och kör sedan init)
- Command: `git add docs .github .gitignore CLAUDE.md && git commit -m "Case start: brief, friction log, init" && git push -u origin main` (6. Committa och pusha)

Steps:

1. **Skapa repot.** Ett repo per case, nytt och tomt, ingen fork. Det är ditt att behålla efter kursen.
2. **Lägg in briefen i repot, oförändrad.** Döp filen efter ditt case med en kort kebab-case-slug, till exempel `book-club`: sluggen blir namnet på din första spec-mapp. Spara briefen som `docs/case/<case>.md`. Den är indata till båda `clarify`-körningarna och förblir som den är: det du lär dig av den går in i `PRODUCT.md` och PRD:n, inte tillbaka i briefen.
3. **Sätt upp friktionsloggen.** Kopiera ärendemallen från kursrepot och skapa etiketten.
4. **Kör `init`.** I ett tomt repo ställer den en enda fråga: vad projektet är. Svara med en mening ur briefens sammanhang. Den väljer ingen stack och läser inte briefen. När den erbjuder extra dokument tar du inget just nu, och du kör inte `describe`: den kartlägger befintlig kod, och det finns ingen än.
5. **Låt granskningsrapporten bli committad.** Ta bort raden `*-andthen-*-review-*.md` ur `.gitignore`, eftersom C4-rapporten är en del av ditt spår.
6. **Committa och pusha.**

Verify:

- Repot ligger på GitHub, och **New issue** erbjuder friktionsmallen.
- `docs/case/<case>.md` innehåller briefen, oförändrad.
- `CLAUDE.md` har Document Index, och `.gitignore` listar inte längre granskningsrapporterna.

### 2 – Ramen för produkten

- Tint: red
- Skills: clarify
- Input: Briefen.
- Output: doc · docs/PRODUCT.md · Produktramen som varje senare skill läser: vision, användare, icke-mål, begränsningar och Proportionality-fakta.
- Command: `/andthen:clarify product scope: the product vision for docs/case/<case>.md` (1. Ange läget i kommandot: en brieffil tolkas som en funktion. I en ny session)
- Text: 2. Briefen besvarar det mesta av intervjun. Ditt jobb är luckorna: vilken användare MVP:n tjänar först, vad du inte ska bygga, stadiet (prototyp om inte briefen säger något annat) och vad demon på två minuter måste visa
- Text: 5. `Next`-raden: produktomfånget pekar på `domain --mode contexts`. Hoppa över den om inte briefen har flera tydligt åtskilda områden (X3). Gå till steg 3

Steps:

1. **Kör kommandot och kontrollera läget.** `clarify` väljer feature om inte något säger product, och den anger läget före sin första fråga. Den ska säga product. Säger den feature svarar du ”product scope” så byter den. Ingen `--brief`: den flaggan ignoreras i produktläge.
2. **Svara på intervjun.** De flesta svar finns redan i briefen, och luckorna i den är lämnade med avsikt. Låt de musts som briefen lämnade vaga vara öppna här: steg 3 avgör dem som rör MVP:n.
3. **Rätta den före skrivningen.** `clarify` spelar upp vad den har förstått och ber dig bekräfta. Rätta där, inte efteråt i filen.
4. **Läs `docs/PRODUCT.md`.** Icke-mål, begränsningar och Proportionality först: de raderna talar emot varje senare förslag, så se till att du håller med om dem. Vill du ändra något kör du samma kommando igen med det som ska ändras: `clarify` uppdaterar filen och börjar inte om.
5. **Committa och pusha.**

Verify:

- `clarify` angav produktläge före sin första fråga, och det finns ännu ingen PRD under `docs/specs/`.
- `docs/PRODUCT.md` har vision, användare, icke-mål, begränsningar och Proportionality (stadium, skala och de stående tekniska icke-målen).
- Roadmap Themes innehåller musts som teman, inte funktioner.
- Du håller med om icke-målen, begränsningarna och Proportionality.

### 3 – Ramen för MVP:n

- Tint: cream
- Skills: clarify
- Input: Briefen och `docs/PRODUCT.md`.
- Output: doc · prd.md · docs/specs/<case>/prd.md, PRD:n för din första pull request.
- Command: `/andthen:clarify docs/case/<case>.md – feature scope: the MVP, the musts the demo goal needs. docs/PRODUCT.md is the product frame.` (1. Samma brief, nu i featureläge, så att den inte följer ordet product i PRODUCT.md. I en ny session)
- Prompt: Vad i den här PRD:n är du mest osäker på, och vad antog du? (5. Fråga sessionen när du har läst PRD:n)

Steps:

1. **Kör `clarify` på samma brief, nu i featureläge.** Säg det i kommandot. Kontrollera läget den anger: den ska säga feature.
2. **Svara på intervjun.** De musts som briefen lämnade vaga avgörs här, och kantfallen med dem. Skillen föreslår en MVP-gräns: kontrollera den mot demomålet och ändra den om den är för bred.
3. **Design före planering: ja, om MVP:n har skärmar.** När den frågar om design körs före planering svarar du ja för ett case med UI: steg 6 ritar dem.
4. **Lämna stacken öppen.** Frågar `clarify` om teknik svarar du att stacken avgörs härnäst, med `decide`. En begränsning som är ett verkligt krav, som ”fungerar offline” eller ”inga betaltjänster”, hör hemma i PRD:n.
5. **Läs PRD:n.** Börja med MVP Boundary, Out of Scope och acceptanskriterierna. Fråga sedan sessionen vad den är mest osäker på.
6. **Committa och pusha till `main`.**

Verify:

- MVP:n är det demomålet behöver: inte alla musts, och ingenting utöver dem.
- Högst ungefär tio krav och en demo. Fler är två funktioner: flytta ut en nu.
- Minst tre acceptanskriterier (C1 kontrollerar det).
- Stacken står inte i PRD:n. Bara en begränsning som är ett verkligt krav gör det.

### 4 – Besluta stacken

- Tint: green
- Skills: decide
- Input: PRD:n och `docs/PRODUCT.md`.
- Output: seal · ADR:er · ADR:er i docs/adrs/, var och en med sin dörrtyp, registrerade i docs/DECISIONS.md.
- Command: `/andthen:decide docs/specs/<case>/ – include the tech stack: language, framework, storage, test runner. Compare at most three options per contested decision. Constraints: what our team knows, runs locally, no paid services.` (1. clarifys Next-rad är decide på din PRD-mapp. Lägg till stacken och dina begränsningar, så att den kommer med även om PRD:n inte nämner den)
- Text: 5. `Next`-raden: oftast `plan`. Guidens ordning gäller: skelettet först, så att C1 kan köra testkommandot

Steps:

1. **Kör `decide` på PRD-mappen.** Ingen AndThen-skill väljer en stack åt dig: stacken binder allt som kommer efter och är dyr att ändra, och det är vad `decide` är till för. Du beslutar den nu, inte före MVP:n, eftersom avvägningen nu väger verkliga krav.
2. **Kontrollera först dess lista över beslutspunkter.** Stacken och det övriga som PRD:n lämnar öppet, till exempel hur data lagras eller hur användare loggar in. Stryk eller slå ihop punkter som inte behöver en ADR, och lägg till dem den missade. Sedan frågar den ett beslut per fråga, vart och ett med en rekommendation.
3. **Väg avvägningen.** Ett omstritt beslut får en viktad jämförelse av alternativen, med det enklaste som kan fungera som ett av dem. Du bekräftar kriterierna och deras vikter innan den rekommenderar: ändra en vikt om den inte stämmer med dig, för det är den du får frågor om vid R1. Stacken du kan är ett starkt alternativ: ”det vi redan behärskar” hör hemma i avvägningen som ett kriterium med en vikt.
4. **Läs dörrtypen.** Varje beslut märks som en envägsdörr (dyr att ändra) eller en tvåvägsdörr. En envägsdörr får en andra bedömning av en ny subagent innan du bekräftar den. Språket och lagringen är oftast envägs, ett bibliotek tvåvägs.
5. **Läs varje ADR efter fyra saker, eftersom C1 kontrollerar alla fyra.** Alternatives Considered anger alternativen du vägde, Decision säger vilket kriterium som avgjorde, Consequences säger vad valet kostar dig och Reversal anger dörrtypen. Be sessionen fylla i en som saknas innan du committar. Committa ADR:erna tillsammans med `docs/DECISIONS.md` och pusha till `main`.

Verify:

- Varje ADR:s Alternatives Considered anger alternativen du vägde.
- Varje Decision säger vilket kriterium som avgjorde.
- Varje Consequences säger vad valet kostar dig.
- Varje Reversal anger dörrtypen.
- Du skrev in ett eget skäl för stacken i dess ADR, inte bara agentens rekommendation.

### 5 – Skelettet

- Tint: teal
- Skills: implement-fix, init
- Input: Stack-ADR:erna.
- Output: code · Skelett och ett test · Ett projekt som kör, med ett godkänt test och kommandona för att köra båda.
- Command: `/andthen:implement-fix "Scaffold the project per the stack ADRs in docs/adrs/: a run command, a test command, and one passing test. No features."` (1. Skapa skelettet)
- Command: `/andthen:init` (2. Kör init igen, så att den läser det nya manifestet och skriver kör- och testkommandona i docs/KEY_DEVELOPMENT_COMMANDS.md)
- Gate: C1 · Caset inramat · Kalla på din facilitator när du har: repot på GitHub, `docs/PRODUCT.md` med sina Proportionality-fakta, `prd.md` med minst tre acceptanskriterier, stack-ADR:erna, var och en med alternativen den vägde, kriteriet som avgjorde, en konsekvens och sin dörrtyp, och testkommandot som går igenom i en ren klon.
- Gate: R1 · Redovisning · Du presenterar caset, MVP-gränsen och stackbeslutet med dess avvägningar.
- Stop: **Stanna vid C1.** Gå vidare först när din facilitator har godkänt: från steg 6 hamnar arbetet på en branch.

Steps:

1. **Skapa skelettet med `implement-fix`.** Det är den minsta storleken i loopen: en mening arbete, inte en plan. Det är uppsättning, inte en funktion, så det bryter inte mot ”ingen `exec-plan` före C2”.
2. **Kör `init` igen.** Den läser det nya manifestet och skriver kör- och testkommandona i `docs/KEY_DEVELOPMENT_COMMANDS.md`.
3. **Committa och pusha till `main`.**
4. **Bevisa det i en ren klon.** Klona repot i en annan mapp och kör testkommandot från `docs/KEY_DEVELOPMENT_COMMANDS.md`. Det ska gå igenom där, utan uppsättning som bara din dator har. Det är kontrollen C1 kör.

Stop line: stegets Stop-text står här, efter sista steget.

Verify:

- Testkommandot från `docs/KEY_DEVELOPMENT_COMMANDS.md` går igenom i en ren klon.
- Skelettet är all kod som finns: ett kommando för att köra, ett testkommando och ett godkänt test, inga funktioner.
- Allt som C1 listar finns i repot, och du kan säga det i ett enda andetag.

### 6 – Branch, sedan wireframes för skärmarna

- Tint: lav
- Skills: ui-ux-design, domain --mode glossary
- Input: PRD:n, efter C1.
- Output: wireframe · Branch och wireframes · Branchen feat/mvp, en wireframe för varje skärm som MVP:n lägger till, och en ordlista vid behov.
- Command: `git switch main && git pull && git switch -c feat/mvp` (1. Starta branchen)
- Command: `/andthen:ui-ux-design wireframes for docs/specs/<case>/` (2. Wireframes, om ditt case har ett UI)
- Command: `/andthen:domain --mode glossary` (3. En ordlista, om clarify erbjöd en eller briefen använder två namn för samma sak)

Steps:

1. **Starta branchen.** Allt efter C1 hör till MVP:ns pull request: designen för dess skärmar, dess plan och dess kod. AndThen committar på den aktuella branchen och knyter en plan, dess FIS-filer och dess designmappar till den, så en plan är en branch och en PR.
2. **Wireframes, om ditt case har ett UI.** En skärm som ingen har ritat avgörs av agenten medan den bygger, och du möter dess val vid demon. Bara wireframes, inget designsystem: det och klickbara mockups hör till X2, inte till dag 2. Körningen listar varje skärm i `docs/wireframes/<feature>/page-inventory.md`, med tomma tillstånd, felvägar och laddningstillstånd, och skriver en gråskalig HTML-sida per skärm plus en `index.html` som länkar dem alla. Läs dem tillsammans: öppna `index.html`, gå igenom demomålet skärm för skärm och kontrollera varje acceptanskriterium mot skärmen där det sker. Ett tillstånd som saknas är billigare att rätta här än i en story. Committa dem: `plan` läser dem. Inget UI (ett API, ett CLI, ett bibliotek)? Hoppa över det här.
3. **En ordlista, om `clarify` erbjöd en** eller briefen använder två namn för samma sak. Ett namn per begrepp sparar en namnändring i varje story (X1 går djupare).

Verify:

- Du står på `feat/mvp`, inte på `main`.
- För ett case med UI: `index.html` länkar en wireframe för varje skärm, med tomma tillstånd, felvägar och laddningstillstånd, och de är committade.
- Varje acceptanskriterium kan knytas till skärmen där det sker.

### 7 – Planera

- Tint: rust
- Skills: plan
- Input: PRD:n och dess ADR:er.
- Output: stack · plan.json och en FIS per story · plan.json och en FIS per story i funktionsmappen.
- Command: `/andthen:plan docs/specs/<case>/` (1. Planera PRD:n, i en ny session)
- Gate: C2 · Planen godkänd · Facilitatorn öppnar `plan.json`, läser en FIS och frågar den utsedda talaren vilket kommando som bevisar ett scenario, varför planen har de stories den har, vilken dörrtyp ADR:n har och vilken rekommendation du ändrade. För ett case med UI öppnar facilitatorn också wireframes och frågar vilken skärm ett valt scenario sker på. En ADR som tillkommit sedan C1, genom `decide` eller `plan`, anger vägda alternativ, avgörande kriterium, en konsekvens och sin dörrtyp, som stack-ADR:erna. **Ingen `exec-plan` före C2.**
- Gate: R2 · Redovisning · Planen och dess beslut, inför rummet.
- Stop: **Stanna vid C2.** Ingen `exec-plan` förrän din facilitator har godkänt planen.

Steps:

1. **Kör `plan` på PRD-mappen.**
2. **Kontrollera antalet.** `plan` bestämmer hur många stories det blir, och med en MVP är den första ett walking skeleton. Räkna med två till fyra. Fler än så, eller en rad `OVERSIZE:`, betyder att MVP:n är för bred: smalna av PRD:ns MVP-gräns och planera om.
3. **Läs en FIS tillsammans.** Acceptansscenarierna och beviset för vart och ett. Varje scenario behöver ett kommando som bevisar det: `inspect:` är inget körbart bevis. För ett case med UI kontrollerar du att FIS:en bygger skärmarna i era wireframes.
4. **I ett team utser ni Definer och Builder** för första storyn.

Stop line: stegets Stop-text står här, efter sista steget.

Verify:

- Två till fyra stories, och ingen obesvarad rad `OVERSIZE:`.
- Varje acceptansscenario har ett kommando som bevisar det.
- För ett case med UI: FIS:en bygger skärmarna i era wireframes.
- Du kan säga varför planen har de stories den har, och vilken rekommendation du ändrade.

### 8 – Bygga

- Tint: green
- Skills: exec-plan
- Input: Den godkända planen.
- Output: code · Kod och tester · Varje story i plan.json done, var och en med ett citerat bevis.
- Command: `/andthen:exec-plan docs/specs/<case>/s01-<name>.md` (1. Bygg första storyn ensam: den är walking skeleton, och det den lär dig ändrar storyn efter den)
- Command: `/andthen:exec-plan docs/specs/<case>/plan.json` (3. Bygg resten)
- Gate: C3 · Första storyn grön · Storyns rad i `plan.json` är `done`, och `verified.summary` citerar en kontroll som kördes: kommandot, slutstatusen och resultatraden. ”Alla tester går igenom” räcker inte. Facilitatorn kör kommandot.
- Stop: **Stanna vid C3.** Bygg resten först när din facilitator har godkänt första storyn.

Steps:

1. **Bygg första storyn, ensam.** Två körningar, inte en: första storyn är walking skeleton, och det den lär dig ändrar storyn efter den.
   Stop line: stegets Stop-text står här, mellan stegen.
2. **Reflektera.** Vad lärde första storyn dig som nästa FIS inte vet? Ändra eller bekräfta nästa FIS. I ett team byter Definer och Builder plats.
3. **Bygg resten.** Den kör bara de stories som fortfarande är `pending`, en ny subagent för varje, och verifierar dem sedan tillsammans. En story som misslyckas stoppar de stories som beror på den, och rapporten visar vägen ut.
4. **Gå vidare till steg 9 först när varje storys rad är `done`.** `git log --oneline` visar en commit per story.

Verify:

- Första storyns rad är `done`, och `verified.summary` citerar kommandot, slutstatusen och resultatraden.
- Du ändrade eller bekräftade nästa FIS efter första storyn.
- Varje storys rad i `plan.json` är `done`.
- `git log --oneline` visar en commit per story.

### 9 – Granska, leverera och slå ihop

- Tint: teal
- Skills: review --fix, ship
- Input: Varje story `done`.
- Output: pr · En mergad pull request · MVP:ns pull request, mergad med en merge commit, med granskningsrapporten och plan-spåret kvar.
- Command: `/andthen:review --fix docs/specs/<case>/plan.json` (1. Granska hela funktionen)
- Command: `/andthen:ship docs/specs/<case>/plan.json` (3. Leverera. Den frågar en gång före pushen: svara push, och behåll plan-bundlen och eventuella designmappar)
- Command: `git switch main && git pull` (4. Efter mergen på GitHub uppdaterar du din klon)
- Gate: C4 · Granskningen godkänd · Visa facilitatorn rapporten innan du levererar: utlåtandet är `PASS` på varje lins (eller `FAIL` märkt `Remediated`, med alla fynd åtgärdade), och inget CRITICAL- eller HIGH-fynd är öppet.
- Gate: R3 · Redovisning · Din PR på GitHub, eller gaten som stoppade dig, vilket blir din första uppgift på dag 3.
- Stop: **Stanna vid C4.** Leverera först när din facilitator har sett rapporten.

Steps:

1. **Granska hela funktionen.** `review --fix` på `plan.json`.
2. **Committa granskningsrapporten.** Steg 1 gjorde det möjligt.

   Stop line: stegets Stop-text står här, mellan stegen.

3. **Leverera.** Den frågar en gång före pushen. Svara **push** och **keep** för plan-bundlen och eventuella designmappar, eftersom spåret är produkten i casearbete, tvärtom mot grundpasset. Är en story inte `done` namnger `ship` den och frågar om den ska leverera ändå: svara nej och gör färdigt den i steg 8. Dag 2 slutar med R3.
4. **Slå ihop efter R3.** På GitHub mergar du PR:en med **Create a merge commit**, inte squash, så att varje storys commit blir kvar i `main`:s historik. Uppdatera sedan din klon. Merga före dag 3:s funktion startar: dess `clarify` och arkitekturkontrollen arbetar båda på den mergade `main`.

Verify:

- Granskningsrapporten är committad: `PASS` på varje lins (eller `FAIL` märkt `Remediated`), och inget CRITICAL- eller HIGH-fynd är öppet.
- Du svarade push och keep vid `ship`, och varje story var `done`.
- PR:en är mergad med en merge commit, inte squashad.
- Din klon står på en aktuell `main`.

## Nästa pull request

Eyebrow: Dag 3

Component: numrerade vita kort (01–05), vart och ett med rubrik och text, följda av en notisruta, som installationsstegen. Ett kort kan ha ett kommando i en mörk ruta med kopieringsknapp, dold bakom en knapp ”Visa kommando”.

De musts som blev kvar i `PRODUCT.md`:s Roadmap Themes blir nästa funktion, och den kör samma loop från den mergade `main`.

1. **Ram in den på `main`.** `clarify` i featureläge, med en beskrivning av funktionen på en rad som indata, så att dess spec får en egen mapp under `docs/specs/`. Sedan `decide` om dess `Next`-rad säger det. Committa och pusha.
2. **Branch.** En ny branch för funktionen.
   Command: `git switch -c feat/<feature>`
3. **Wireframes, plan och C2.** Wireframes för nya skärmar (steg 6), sedan `plan` och C2 (steg 7).
4. **Bygg.** `exec-plan` på första storyn, C3, sedan `exec-plan` på planen för resten (steg 8).
5. **Granska, leverera och slå ihop.** `review --fix`, C4, `ship`, sedan merge (steg 9).

Note: R4 vid lunchtid presenterar den andra planen, vad du ändrade efter den första och arkitekturkontrollen nedan. Blir du klar tidigt tar du nästa must. Polera aldrig en godkänd story. Dagen slutar med C5 och R5: se [labböversikten](https://github.com/IT-HUSET/agentic-engineering-2026/blob/main/labs/README.md#2-case-work) och bild 8 i bildspelet.

## Arkitekturkontrollen

Eyebrow: Före R4

Component: numrerade vita kort (01–04), vart och ett med rubrik, text och ett valfritt kommando, följda av en notisruta, som korten för dag 3.

ADR:erna säger vad ni tänkte bygga. Efter den första pull requesten säger koden vad ni byggde. `describe` kartlägger kod som finns, så nu har den något att kartlägga.

1. **Kör `describe` på den mergade `main`.** Den skriver `docs/ARCHITECTURE.md` (hur delarna hänger ihop, ur koden) och `docs/decisions-discovered.md`, de beslut som koden fattar och som inget dokument anger. Läs båda.
   Command: `/andthen:describe`
2. **Stämmer strukturen med ADR:erna?** En modul, ett beroende eller ett datalager som ingen ADR nämner är ett beslut som någon fattade utan teamet.
3. **Vilka upptäckta beslut spelar roll?** Dess `Next`-rad är `decide` på `docs/decisions-discovered.md`. Kör den för de beslut som binder längre än en story eller är dyra att ändra, och låt resten stå kvar som upptäckta.
4. **Visa ett vid R4.** Ett upptäckt beslut och vad du gjorde med det: en ny ADR, en rättelse i nästa plan eller ett medvetet ”det står kvar”.

Note: Committa `docs/ARCHITECTURE.md` och eventuella nya ADR:er före den andra planen, så att dess FIS-författare läser dem.

## Var saker finns

Component: en tabell med tre kolumner, Fil, Skrivs av och Vad det är.

| Fil | Skrivs av | Vad det är |
| - | - | - |
| `docs/case/<case>.md` | Du, steg 1 | Briefen, oförändrad |
| `CLAUDE.md` | `init` | Regelfilen och Document Index, läses varje tur |
| `docs/PRODUCT.md` | `clarify` i produktläge | Visionen, användarna, icke-målen, begränsningarna och Proportionality |
| `docs/adrs/`, `docs/DECISIONS.md` | `decide` | En ADR per beslut med sin dörrtyp, och registret |
| `docs/KEY_DEVELOPMENT_COMMANDS.md` | `init`, efter skelettet | Kör- och testkommandona |
| `docs/ARCHITECTURE.md`, `docs/decisions-discovered.md` | `describe`, dag 3 | Strukturen som den är byggd, och beslut som koden fattar och som ingen ADR anger |
| `docs/specs/<case>/prd.md` | `clarify` i featureläge | MVP:ns krav. Den överlever branchen |
| `docs/wireframes/<feature>/` | `ui-ux-design`, steg 6 | En HTML-wireframe per skärm, `page-inventory.md`, `index.html` |
| `docs/specs/<case>/plan.json`, `s{NN}-<name>.md` | `plan` | Planen och en FIS per story |
| Issues märkta `friction` | Du | Friktionsloggen, utanför arbetskatalogen |

## Vanliga fallgropar

Component: en tabell med två kolumner, Fallgrop och Gör så här i stället.

| Fallgrop | Gör så här i stället |
| - | - |
| Köra `describe` på det tomma repot | Hoppa över den. Den kartlägger kod som du redan har. |
| Starta featurebranchen vid casestarten, eller arbeta planen på `main` | `main` till och med C1, sedan en branch. PR:en är planen, varken mer eller mindre. |
| En enda `clarify`-körning rakt till en PRD för hela briefen | Först produktomfång för `PRODUCT.md`, sedan featureomfång för MVP:n. |
| Redigera `PRODUCT.md` för hand efter steg 2 | Det går bra för ett stavfel. För innehåll kör du steg 2:s kommando igen med ändringen, så att den frågar och spelar upp. |
| `clarify` på briefen ger en PRD under `docs/specs/` i steg 2 | Den kördes i featureläge. Ta bort den mappen och kör steg 2:s kommando igen, med orden *product scope*. |
| Ta stacken som agenten rekommenderar utan ett eget skäl | Skriv ditt skäl i ADR:n. Den utsedda talaren får frågan om det vid R1. |
| Besluta stacken innan MVP:ns PRD finns | Avvägningen behöver krav att väga. Produkt, sedan MVP, sedan `decide`. |
| Avgöra varje tekniskt val i steg 4 | Stacken och de vägval som binder längre än en story. `plan` avgör valen som bara gäller en story. |
| En MVP med alla musts | Demomålet bestämmer storleken. Det som inte ryms i en PR på dag 2 är dag 3:s funktion. |
| Kod före C2 | Stanna och gör C2. Skelettet är den enda koden före den. |
| Hela planen i en körning | Första storyn ensam, C3, sedan resten. Första storyn är den som lär de andra. |
| `ship` med en story som inte är `done` | Svara nej när `ship` frågar. Gör färdigt storyn i steg 8 först. |
| Dag 3:s funktion påbörjad innan MVP:ns PR är mergad | Merga först, med en merge commit, och hämta `main`. |
| Planera ett UI-case utan wireframes | Steg 6 först. Då bygger `plan` era skärmar, inte sådana som agenten hittar på. |
| Ett designsystem eller mockups på dag 2 | Wireframes räcker för MVP:n. Resten är X2. |
| ”Det fungerar, titta på appen” | Gaterna börjar i filerna. Appen öppnas sist. |

## Härnäst

Component: en rad knappar. Den första byter till fliken Foundation Lab och är ifylld, den andra byter till fliken Core Loop, den tredje öppnar labböversikten på GitHub; den andra och den tredje har bara kantlinje.

- Tillbaka till Foundation Lab → (lab)
- Tillbaka till Core Loop → (loop)
- Läs labböversikten på GitHub → (https://github.com/IT-HUSET/agentic-engineering-2026/blob/main/labs/README.md)
