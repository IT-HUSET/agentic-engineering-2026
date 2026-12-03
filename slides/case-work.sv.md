---
source_sha: "67fafef69af589d58ccb64bacf16655c44208106"
---
# Casearbete – Processen är produkten (bildkälla)

> **Loopsteg:** hela loopen på ett case · **AndThen-skill:** loopens skills, routade av `now-what` · **Exempelfeature:** teamets case (ett förberett case, byggt i teamets nya repo)
> **Form:** kickoffbildspel, inte ett steg i formen Princip → Verifiera. Visas vid starten av casedagarna, och det vi spanar efter (Bild 8) ligger kvar på skärmen därefter.

Format: ett `---` per bild. Talaranteckningar i `> notes:`. Sparsam text på bilden.

---

## Bild 1 – Var vi är: loopen, igen, på ditt case

`clarify` → [`decide`] → `plan` → `exec-plan` → `review --fix` → `ship`

Grundpasset körde loopen en gång, på en feature vi valde. Nu kör du den på ett **case**, i ditt team, med fem gates som säger när ett steg verkligen är klart.

> notes: Sammanfatta i ett andetag: ni har gått igenom clarify, decide, plan, exec-plan, review och ship en gång, på delade listor. Det som ändras nu är ägaren (teamet), storleken (mer än en story) och kontrollen (gates som en facilitator godkänner mot filerna). Dela ut briefarna: ett förberett case per team, byggt från ett tomt repo (D15). Casestarten kommer först dag 2 (D44), steg för steg i `labs/case-work.md`. Håll bilden kort: energin ska vara ”kör”.

---

## Bild 2 – Kärnidén

> **Processen är produkten.**
>
> Du levererar artefaktspåret och de gates du passerat. Appen är beviset på att spåret bar, inte målet. Ett halvfärdigt case med alla gates passerade slår en polerad app där C2 hoppats över.

> notes: Säg det här vid kickoff och låt det stå på gate-tavlan alla tre dagar (D24). Varför: på Caseathon i september vann den snyggaste skärmen rummet och vände upp och ned på lärdomen (playbookens `docs/caseathon-facilitering.md`, R6). Med tre dagar finns tid att polera, så frestelsen är större. Idén avgör vad facilitatorn ber om vid varje checkpoint: filerna först, appen sist. Bild 8, det vi spanar efter, bygger in det.

---

## Bild 3 – Caseloopen

`clarify` → [`decide` · `domain` · `ui-ux-design`] → `plan` → `exec-plan` → `review --fix` → `ship`

- Hakparenteserna är **designsteget**, dimensionerat efter arbetet: `decide` när ett vägval är omstritt (C2 läser ADR:erna), **wireframes med `ui-ux-design` för varje case med UI**, före `plan`, och `domain` när **designkrokarna** i din brief slår till (X1, X3).
- **Dag 2 startar produkten, på `main`.** `clarify` i produktläge skriver `PRODUCT.md` (skriv *product scope* i kommandot, annars väljer den featureläge), `clarify` i featureläge ramar in MVP:n, `decide` väger stacken mot den, `implement-fix` sätter upp projektet. Efter C1 en gren för MVP:ns plan: [`labs/case-work.md`](../labs/case-work.md).
- Varje story körs i en **färsk session** när dess FIS är godkänd. Mellan stories reflekterar du (F5).
- Efter sista storyn: `review --fix` över `plan.json`, sedan `ship`.
- **Dimensionera först.** En mening är `implement-fix`, en feature är `plan` med en story, flera features är `plan` med flera. Småsaker tar lägsta nivån.

> notes: Ett case är en yttre loop, varje story en inre loop. HITL-arbete (där du ger input): `clarify`-intervjun, godkännande av PRD och ADR:er, reflektionen mellan stories, PR:en. Varje story körs AFK när dess FIS är godkänd (PB §2, §6). Caseathon hoppade över `plan` och `exec-plan` eftersom en dag var för kort. Tre dagar kör dem fullt på varje case. `now-what` routar när ett team är osäkert på nästa skill. Dimensioneringen är teamets: den hamnar i dimensioneringsloggen innan arbetet börjar.

---

## Bild 4 – Två loggar, som GitHub-issues

- **Friktionslogg.** En issue per rad, märkt `friction`, på samma sätt som du förde den i grundpasset. Du skriver raden när du rättar agenten: vad som hände, vad som borde ha hänt, var åtgärden hör hemma.
- **Dimensioneringslogg.** En issue per arbete, märkt `sizing`: arbetets storlek, vägen du valde och efteråt **rätt, för mycket eller för lite**.

Båda läses vid C2 och C5. Vid **varje redovisning** läser teamet upp en friktionsrad och säger var åtgärden hör hemma.

> notes: Issues i case-repot (D35): teamet kopierar `.github/ISSUE_TEMPLATE/` från deltagarrepot och skapar de två etiketterna vid casestarten. En rad stängs först när åtgärden finns, så de öppna raderna är det som återstår. Det som håller loggen vid liv är att teamet läser upp en rad vid var och en av R1–R5, och ett team som inte har någon ny rad sedan förra redovisningen får frågan ”när rättade ni agenten senast?”. Utanför arbetsträdet med flit: allt i ett arbetsträd hamnar förr eller senare i en agents kontext, och en rå logg läses som instruktioner (PB §14). Veckopasset eller passet vid casets slut routar varje friktionsrad till ett test, en spec, en rad i regelfilen eller en skill, och rensar den. Dimensioneringsloggen gör dimensioneringen konkret: teamet dimensionerar arbetet i förväg och bedömer storleken efteråt, vilket matar retrospektivet. Mallarna ligger i deltagarrepots `.github/ISSUE_TEMPLATE/`, och resten av case-kitet (`case-kit/`) är inte byggt än.

---

## Bild 5 – Fem gates, var och en med en artefakt

| Gate | Artefakt | Godkänd när |
|------|----------|-------------|
| **C1** Case inramat | case-repo på GitHub, `PRODUCT.md` med Proportionality-fakta, stack-ADR:er, `prd.md` | tre acceptanskriterier, varje stack-ADR anger alternativ, avgörande kriterium, konsekvens och dörrtyp, testkommandot går igenom på en ren klon, dimensioneringsvalet nedskrivet |
| **C2** Plan godkänd *(per PR)* | `plan.json`, en FIS per story, ADR:er, wireframes för ett case med UI | varje scenario har körbart bevis, inget öppet `OVERSIZE:`, varje ny ADR som vid C1, varje skärm har en wireframe, första planen ryms i en PR dag 2 |
| **C3** Första storyn grön *(per PR)* | storyns rad `done` med `verified.summary`, `Reviewed:`-rad, commit | summary citerar en körd kontroll, nästa FIS ändrad eller bekräftad |
| **C4** PR öppnad *(per PR)* | `review --fix`-rapport, PR öppnad av `ship` | `PASS` på varje lins (eller `FAIL` märkt `Remediated` med sina findings lösta), ingen öppen CRITICAL eller HIGH (`DEFERRED` räknas som öppet), PR-texten anger bevis per story och dörrtyp |
| **C5** Avslutat | repo med alla PR:er, demo, friktions- och dimensioneringslogg | demon visar de sex sakerna på Bild 8, en friktionsrad anger en harness-ändring |

Facilitatorn godkänner en gate **vid ert bord** när ni är redo. Fem gånger under de tre dagarna **redovisar** alla team **inför rummet**: besluten, lösningen, konsekvenserna och trade-offs, som vid en whiteboard, och vilka gates teamet har passerat. Facilitatorn väljer vem som förklarar.

> notes: C1 och C5 gäller caset, C2 till C4 gäller varje PR: AndThen knyter en `plan.json` och dess FIS till en gren, så en PR är en plan. Ett case kan ge flera PR:er, men den första är öppnad under dag 2. Två lager (D26): gates godkänns vid bordet i teamets egen takt, och fem redovisningar inför hela rummet (R1 till R5, nästa bild) synkar alla. I båda väljer facilitatorn slumpvis vem som förklarar, så att ingen kan lämna förståelsen åt en lagkamrat. Facilitatorn godkänner varje gate mot filerna, aldrig mot ett påstående: C1 mot artefakterna, C2 mot `plan.json` och en FIS, C3 genom att köra summary-kommandot, C4 genom att läsa PR-texten på GitHub, C5 mot de sex sakerna på Bild 8 (D13). Ett team som inte är grönt vid en gate får en facilitator vid bordet. Sökvägarna är AndThens standard: `docs/specs/<slug>/` rymmer `prd.md`, `plan.json` och `s{NN}-<name>.md`. ADR:er ligger i `docs/adrs/`.

---

## Bild 6 – Dag för dag

| Dag | Fokus |
|-----|-------|
| **1** | Grundpasset: loopen för en feature, en gång |
| **2** | **Casestart**: ert repo, `PRODUCT.md`, MVP:ns PRD, stacken, ett projektskelett, **C1** · **R1** på morgonen: caset inramat · **C2** · **R2** mitt på dagen: planen och besluten · **C3, C4** och första PR:en · **R3** i slutet av dagen |
| **3** | Nästa PR genom C2 till C4 · **R4** mitt på dagen: vad som ändrades, vad ni lärde er och arkitekturkollen (`describe` på den mergade MVP:n) · **C5** · fördjupning ur katalogen om tid finns · **R5**: slutredovisning och demo |

> notes: Placeringen är en rekommendation, ingen tidsplan (D44: grundpasset tar dag 1, och casestarten, `clarify`, C1 och R1 öppnar dag 2). Första planen är MVP:n, dimensionerad efter briefens demomål till två till fyra stories (D44): det som inte ryms i en PR dag 2 blir nästa plan, inte en större första plan. Ett team som blir klart tidigt tar nästa feature ur backloggen genom samma gates, och polerar aldrig en godkänd story. Facilitatorer: en per två–tre team, och dimensioneringsloggen läses vid C2 och C5.

---

## Bild 7 – Dag 2 är case-dagen

Mål: en **första PR**, öppnad genom C2, C3 och C4.

- **Gate-tavlan** styr dagen, inte tangentbordet.
- **Ingen `exec-plan` före godkänd C2.**
- C3 är bevis-gaten: `done` med en citerad summary. ”Ser rätt ut” och en exitkod ensam räknas inte.
- Ingen `ship` utan C4: verdikten först (`PASS` på varje lins), sedan PR:en.
- Facilitatorn säger **”visa artefakten”**, inte ”visa appen”.
- Dagen slutar med R3 och en uppdaterad tavla.

> notes: Dag 2 är där teamen frestas hoppa till kod, så där trycker faciliteringen hårdast (D24). Dagen öppnar med casestarten, `clarify` på MVP:n, C1 och R1 (D44). Tavlan visar var varje team står och vilken gate som är nästa. C2: teamet redovisar planen och besluten. Facilitatorn öppnar `plan.json`, läser en FIS och frågar den utvalda talaren vilket kommando som bevisar ett utvalt scenario och om planen ryms i en PR i dag. Ett team som kodar före C2 stoppas och gör C2 först. C3: facilitatorn kör summary-kommandot på en story per team. C4: läs PR-texten på GitHub och leta efter syfte, bevis per story och dörrtyp. Checkpointsamtalet börjar i filerna. Appen öppnas sist. Ett team utan PR säger vilken gate som stoppade, och den är dess första uppgift dag 3.

---

## Bild 8 – Det vi spanar efter

- **Demon gör det PRD:n lovade.** Måstena, inga bonusfeatures.
- **Varje story är klar på en citerad körning.** `verified.summary`, byggd i en färsk session.
- **Granskningen hittade något före demon.** Åtgärdat, eller medvetet parkerat under Note.
- **En friktionsrad anger en konkret ändring.** Nästa ändring i ditt harness.
- **Dimensioneringsvalet håller.** Minst en rad säger ”för mycket” eller ”för lite”.
- **Alla i teamet kan förklara.** Den utvalda talaren förklarar ett beslut, dess konsekvenser och trade-offs.

Inga poäng, ingen mall: vi pratar igenom det vid R5. Den snyggaste skärmen vinner ingenting här, och det gör inte antalet features heller.

> notes: Visa den här från kickoff och låt den ligga kvar, så att ingen siktar på fel mål (Caseathon D4 och R6). De sex punkterna är processen på sex rader, och varje punkt har en artefakt eller en person bakom sig: PRD och demo, raderna i `plan.json`, granskningsrapporten, friktionsloggen, dimensioneringsloggen och talaren som facilitatorn väljer (D26). Inga poäng, med flit (D24): du går igenom de sex med teamet vid R5 och C5, och en lucka är en fråga att ställa, inte ett poängavdrag. Den glansiga skärmen står med flit inte på listan.

---

## Bild 9 – Dra ur katalogen när en trigger slår till

| Övning | Dra den när |
|--------|-------------|
| **X1** Besluta och modellera | `clarify` visade ett vägval i lösningen, eller två namn på samma sak |
| **X2** UI/UX | caset behöver mer än MVP:ns wireframes: ett designsystem, mockups, en byggd skärm som ska kontrolleras |
| **X3** Strategisk design | flera subdomäner, eller en oklar modulgräns |
| **X4** Visa och publicera planen | någon utanför sessionen ska läsa planen, eller den ska till en tracker |
| **X5** Parallellisera, köra obevakat | efter C3, med två stories som inte beror på varandra |
| **X6** Kontext, brownfield, förvaltning | caset startar från befintlig kod, eller kontexten förfaller mellan dagar |
| **X7** Lita på testerna | sviten är opålitlig, en bugg har okänd orsak, en story är klar på svagt bevis |
| **X8** Shippa på djupet, backlog in | trackern matar `clarify`, eller Learnings-landningen ska förklaras |

Fördjupa er i slutet av dag 3 om tid finns, eller tidigare när en trigger slår till. Ingenting tilldelas, och facilitatorn kan peka på en trigger.

> notes: Katalogen är fördjupningar som teamet väljer (D17): i slutet av dag 3 om tid finns, tidigare när caset behöver det eller teamet är intresserat. Ingenting tilldelas. Triggern är ett observerbart faktum i teamets artefakter, och facilitatorn kan peka på den vid bordet. Tipset bär risken att ett case behöver X2 eller X7 och aldrig öppnar den. X1 och X3 tillämpar inslagen på dag 1 och lär inte ut teorin (D22). En övning är ingen gate: att dra en hoppar inte över C2 till C4. Övningarna ligger i `labs/x1-*.md` till `x8-*.md`.

---

## Bild 10 – Avslutningen

1. **Demo.** Visa de sex sakerna från Bild 8.
2. **Skörda friktionsloggen.** Routa varje rad till ett test, en spec, en regelfil eller en skill.
3. **Retrospektiv på dimensioneringen.** Var var strukturen för mycket eller för lite?
4. **Efter kursen.** En ändring per person i det egna harnesset.
5. **Landning.** `ship` har landat Learnings. Ta med case-repot med dess PR:er och plan-paket.

> notes: Routa friktionsraderna uppifrån och ned i tabellen i PB §14: en sensor först, sedan en skill, en återanvändbar prompt, ett dokument regelfilen indexerar, en rad i regelfilen, och ”ingenstans” när det hände en gång och orsaken är åtgärdad. Retrospektivet på dimensioneringen läser dimensioneringsloggarna sida vid sida. ”Efter kursen” är en konkret ändring per deltagare (PB §15 för teamutrullning). Landning: case-repot på GitHub med alla PR:er är det teamet behåller. Huruvida plan-paketen finns kvar i `main` avgörs av F7 Bild 4 (behållna genom svaret behåll på `ship`s fråga, eller i historiken genom en merge-commit efter radering).

---

## Bild 11 – Klart när C5 är passerad

- [ ] C1 passerad, och C2 till C4 för varje PR, synligt på gate-tavlan
- [ ] Demon visade de sex sakerna från Bild 8, med PRD:n som måttstock
- [ ] En friktionsrad anger en konkret ändring i ditt harness
- [ ] Dimensioneringsloggen är komplett, med minst en rad ”för mycket” eller ”för lite”
- [ ] Case-repot ligger på GitHub med sina PR:er, och du vet din ena ändring efter kursen

> notes: Det här är C5. Facilitatorn stänger gate-tavlan och kontrollerar sista raden mot Bild 8. Avslutande ord: arbetsflödet är den bestående färdigheten och verktyget dess bästa nuvarande implementation. AndThen kommer att se annorlunda ut om ett halvår. Loopen och vanan att dimensionera den gör det inte.
