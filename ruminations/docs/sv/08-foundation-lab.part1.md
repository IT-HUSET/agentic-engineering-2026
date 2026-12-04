---
title: Foundation Lab
tab: Foundation Lab
token: lab
order: 8
depends_on: [shared/icons.md]
source: labs/foundation.md
---

# Foundation Lab

Eyebrow: Labb · Del 1

## Kör Core Loop för en funktion, en gång

Component: ”Core Loop” i rubriken sätts i accentfärgen.

Du bygger en riktig funktion i kursens todo-app, delade listor, från en idé på en rad till en mergad pull request. Varje steg lämnar en fil på disken som nästa steg läser, och slutar med en checklista och en storlekskontroll.

Component: under ingressen tre fakta som små chips med etikett, sedan två länkknappar: den första ifylld, den andra med bara kantlinje.

- Projektrot: `todo-app/`
- Branch: `feat/shared-lists`
- Funktion: delade listor, en ägare låter en annan registrerad användare se en av sina listor

Button: Läs hela labbet på GitHub → (https://github.com/IT-HUSET/agentic-engineering-2026/blob/main/labs/foundation.md)
Button: Öppna bildspelen → (https://it-huset.github.io/agentic-engineering-2026/slides/sv/index.html)

## Så tar du dig igenom labbet

Component: en kompakt ruta, kortad ur labs/foundation.md. Varje rad `Group:` börjar en rad i rutan: etiketten står i en smal vänsterspalt, i samma stil som etiketten Utgångsläge på ett stegkort, och punkterna i högerspalten. Varje punkt börjar med sin feta inledning och visar texten fram till första meningsslutet efter 18 ord; en längre rest fälls ihop bakom ”Mer”, som på stegkorten. De två kommandona under första punkten är en tät numrerad lista. Inga kort, siffror eller tipsruta.

Group: Innan du börjar

- **Projektroten är `todo-app/`.** Starta Claude Code där, från repots rot:
  1. `cd todo-app`
  2. `claude`

  Alla sökvägar i labbet, som `docs/specs/...`, är relativa till den.

Group: I varje steg

- **En ny session per steg.** De flesta steg slutar med en rad `Next (fresh session):`. Kör `/clear` och klistra sedan in raden. Varje steg läser filerna som det förra steget skrev, inte chatten. Där labbets ordning skiljer sig från en `Next`-rad gäller labbets ordning, och steget säger det.
- **`<feature-dir>`** är mappen som `clarify` skriver ut för din PRD i F2, till exempel `docs/specs/let-people-share-their-lists/`. Anteckna den. Kopieringsrutorna använder den referensmappen: heter din något annat byter du ut den när du klistrar in.
- **Rekommendationen är din att ändra.** `clarify`, `decide` och `plan` rekommenderar ett svar på varje fråga. En rekommendation som du godtar oläst är ett beslut som ingen har fattat: i F2, F3 och F4 ändrar eller avvisar du minst en och säger varför.
- **Ställ en följdfråga innan du kör `/clear`:** ”What in this are you least sure of, and what did you assume?” Svaret är borta när sessionen är det.
- **För en friktionslogg från första steget.** En issue på GitHub märkt `friction` varje gång du rättar agenten eller arbetsflödet står i vägen: var det hände, vad som hände, vad som borde ha hänt och var rättelsen hör hemma. Ingen fil i repot, eftersom allt i arbetskatalogen hamnar i agentens kontext. Det första kommandot på F1-kortet skapar etiketten.

Group: Medan en körning arbetar

- **Medan en körning arbetar.** Ändra ingen spårad fil och starta ingen andra skill-session i `todo-app/`: körningen committar hela filer från disk. Skriv anteckningar i `.agent_temp/` eller på papper, aldrig i den körande sessionen. Titta till körningen ofta, eftersom en skill stannar för dina svar. Varje långt steg säger vad du gör under tiden.

Group: Före eller efter de andra

- **Är du före de andra?** De flesta steg slutar med en valfri uppgift under Fördjupning. Ingen av dem ändrar vad nästa steg läser.
- **Kommer du in sent eller har kört fast?** `solutions/` i kursrepot har PRD, ADR:er, ordlista och FIS från en körning. För F5 kopierar du `plan.json` tillsammans med varje FIS.

## De sju stegen (F1–F7)

Interactive component: en stegrad med de sju stegen, F1 till F7, med ”/clear” mellan dem och varje stegs resultat under dess etikett. Piltangenterna flyttar längs raden. När ett steg väljs visas dess kort, tonat efter stegets Tint, i två kolumner. Huvudkolumnen: stegnumret, Skills, titeln, Input, en grön startlinje (3 px, grön accentfärg), en ljus ruta med de kommandon vars etikett saknar stegnummer (”Före steg 1.”, ”I vilket steg som helst.”) med etikettens inledning som en liten tagg, och sedan Steps som numrerad lista. Varje steg visar sin feta inledning och texten fram till första meningsslutet efter 18 ord; en längre rest fälls ihop bakom ”Mer om steget”. Under steget, bakom en tunn tonad vänsterlinje, står de poster vars etikett börjar med stegets nummer, i sin ordning och utan numret: ett kommando (etiketten och knappen ”Visa kommando” på samma rad, sedan kommandorutan med kopieringsknapp), en Prompt som ren text utan kopieringsknapp, en Example-länk eller en Text-rad som en liten pilnotis. En Stop-rad står mellan stegen där Steps-listan har den, som en röd linje (3 px) över listan med stoppikonen före texten. Sidokolumnen: Output-rutan (ikon, titel, text), Verify-checklistan, när steget har ett Studio-fält en lavendelfärgad ruta ”I AndThen Studio · valfritt” med Studio-kommandot och dess kopieringsknapp, texten och en länk till fliken Studio, Sizing check, när steget har ett Going deeper-fält en ruta ”Fördjupning · valfri” i samma stil som Sizing check, och knapparna Föregående och Nästa. Under 860 px staplas kolumnerna. Varje kommandoruta är dold från början bakom en knapp ”Visa kommando”, som på fliken Installation.

Component: Verify-punkterna är kryssrutor. Bockarna sparas bara i den här webbläsaren. En förloppsrad ovanför stegraden räknar bockarna i alla steg och har en knapp Återställ. Varje stegetikett visar sitt eget antal när minst en ruta är ibockad.

Hint under the card: Välj ett steg på raden, eller använd piltangenterna. Bocka av kontrollerna medan du arbetar. De sparas i den här webbläsaren.

### F1 – Orientera dig och installera

- Tint: rust
- Skills: now-what, init, describe
- Input: En klon av ditt eget repo, skapat från kursens repo, Claude Code inloggat och AndThen installerat enligt fliken Installation.
- Output: folder · Ett projekt som AndThen hittar i · Ett Document Index i CLAUDE.md, dokumentet Key Dev Commands och två rader i .gitignore, committade på din branch.
- Command: `gh label create friction --description "A row in the friction log" --color D93F0B` (Före steg 1. Öppna din friktionslogg: skapa etiketten en gång, var som helst i din klon)
- Command: `gh issue create --label friction --title "Friction: F2 – clarify accepted a vague answer" --body "Should have happened: it asks who 'anyone' is. Fix belongs: not sure yet."` (I vilket steg som helst. Logga en rad i samma stund som något händer, med egen titel och egen brödtext. Eller på github.com: Issues, New issue, Friction)
- Command: `git switch -c feat/shared-lists` (1. Skapa en branch)
- Command: `uv run pytest` (2. Kontrollera att arbetskatalogen är i gott skick)
- Command: `./run.sh` (2. Starta appen i en egen terminal och stoppa den med Ctrl-C)
- Command: `bash run.sh` (2. Eller det här, om ./run.sh svarar Permission denied)
- Prompt: Bygg ut modulens docstring (kommentar) i filen `src/app/utils.py` så att den säger vad varje hjälpfunktion är till för. (3. Fråga Claude Code. Det här är en prompt, inte ett skalkommando)
- Command: `git diff --stat` (3. Se hur stor ändringen är)
- Command: `git diff src/app/utils.py` (3. Läs diffen)
- Command: `uv run pytest` (3. Kör testerna igen)
- Example: 3. Genomarbetat exempel: så bedömer du diffen → (warmup)
- Command: `git restore src/app/utils.py` (3. Kasta ändringen när du är klar)
- Stop: **Stopp.** Gå inte vidare förrän `git status --short src/` inte skriver ut något och `uv run pytest` är grönt: från steg 4 läser och skriver AndThen i arbetskatalogen, så börja från ett rent utgångsläge.
- Command: `/andthen:now-what` (4. Låt den peka ut vägen för repot från todo-app/, och svara ja till init)
- Command: `/andthen:init` (5. now-what föreslår init, eller så kör du den själv)
- Command: `ls docs/KEY_DEVELOPMENT_COMMANDS.md` (5. Kontrollera verifieringspunkten i F1: CLAUDE.md har ett Project Document Index, och dess sökvägar finns)
- Example: 5. Genomarbetat exempel: så ser indexet ut → (index)
- Example: 7. Genomarbetat exempel: rätt storlek för delade listor → (dial)
- Command: `git status --short` (8. Se vad init skrev: bara CLAUDE.md, .gitignore och docs/KEY_DEVELOPMENT_COMMANDS.md ska synas)
- Command: `git add CLAUDE.md .gitignore docs` (8. Stagea per sökväg, aldrig git add -A)
- Command: `git commit -m "Set up AndThen"` (8. Committa installationen)
- Command: `git log --oneline -1` (8. Kontrollera committen: den senaste ska vara Set up AndThen)
- Command: `git status --short` (8. Kontrollera arbetskatalogen: inga M- eller A-rader kvar, bara ?? för lokala filer)
- Studio command: `andthen_studio` (Efter steg 5: starta den i en egen terminal, från todo-app/, och låt den köra under hela labbet)
- Studio: Project home visar vad Document Index pekar på. Fäll ut Project documents och öppna Key Dev Commands från sidopanelen. 0 plans stämmer just nu, och Models förblir tomt: `describe` skrev ingen modell här.

Steps:

1. **Skapa en branch.** Allt slutar i en pull request, och AndThen committar på den aktuella branchen: `git switch -c feat/shared-lists`.
2. **Uppvärmning (A): lär känna terrängen.** Kör `uv run pytest`. Starta sedan appen i en egen terminal med `./run.sh` eller `bash run.sh`, öppna http://localhost:8000 (demo@example.com / demo123) och klicka runt. Varje lista har en enda ägare, och ingenting delas. Stoppa appen med Ctrl-C.
3. **Uppvärmning (B): en ändring, inga skills.** Be agenten om något litet och ofarligt, till exempel att bygga ut modulens docstring i `src/app/utils.py` så att den säger vad varje hjälpfunktion är till för. Läs diffen och kör testerna igen. Kasta sedan ändringen med `git restore src/app/utils.py`.

   Stop line: stegets Stop-text står här, mellan stegen.

4. **Låt `now-what` peka ut vägen i ett repo utan AndThen.** Kör `/andthen:now-what` i Claude Code, startat i `todo-app/`. Den skriver ut Core Loop och erbjuder `init`: svara ja. Startade du i repots rot i stället? Starta om i `todo-app/`, annars skriver `init` indexet i rotens `CLAUDE.md`.
5. **`init`.** Den frågar ingenting här. Den lägger till Project Document Index och några korta avsnitt i `CLAUDE.md` och behåller det som redan står där, skriver dokumentet Key Dev Commands och lägger till två rader i `.gitignore`. Strunta så länge i de extra erbjudandena i sammanfattningen, och tacka nej till att byta namn på `CLAUDE.md` till `AGENTS.md`: labbet hänvisar till `CLAUDE.md`.
6. **`describe`: läs kartan över koden.** Kör den inte här. Läs det förberedda resultatet i `docs/` medan kursledaren kör den på skärmen. Saknas `todo-app/docs/`, eller är mappen tom, säger du till kursledaren innan du går vidare.
7. **Lär dig välja rätt storlek.** Lär dig de tre storlekarna och ingångstestet: kan du inte räkna upp tre acceptanskriterier börjar du med `clarify`, annars med `plan`.
8. **Committa installationen.** Stagea per sökväg, aldrig `git add -A`: `git add CLAUDE.md .gitignore docs`, sedan `git commit -m "Set up AndThen"`.

Verify:

- `uv run pytest` går igenom i en ren arbetskatalog.
- `CLAUDE.md` har ett Project Document Index, och dess sökvägar finns.
- `docs/KEY_DEVELOPMENT_COMMANDS.md` anger ett testkommando, och du har kört det för hand och det gick igenom.
- `.gitignore` innehåller `.agent_temp/`.
- Du har valt ett upptäckt krav som du skulle bekräfta och ett som du skulle ifrågasätta.
- Du kan formulera ingångstestet och de tre storlekarna.
- Etiketten `friction` finns, och du har loggat en rad i friktionsloggen för det här steget eller kan säga att det inte fanns någon.

Sizing check: Var appen värd `init` och `describe`? En kodbas som du ska arbeta i under flera veckor är värd båda, en gång, från början. Ett engångsskript är inte värt någotdera.

Going deeper: Starta en ny session i `todo-app/` och kör `/context` innan du skriver något annat. Vad är redan inläst, och vilken del lade `init` till? Öppna sedan `docs/decisions-discovered.md` och välj det upptäckta beslut som du inte skulle skriva under som det står. Säg vilket underlag du först skulle vilja ha. Skriv ingenting.

### F2 – Klargör

- Tint: red
- Skills: clarify
- Input: En rad, ”Let people share their lists.” Inget annat.
- Output: doc · prd.md · PRD:n i mappen för din funktion, plus uppgifterna under Proportionality och det ändrade icke-målet i docs/PRODUCT.md.
- Text: 2. Skriv tre acceptanskriterier för hand, i .agent_temp/f2-my-criteria.md
- Example: 2. Genomarbetat exempel: tre acceptanskriterier → (criteria)
- Stop: **Stopp.** Gå inte vidare förrän dina tre kriterier ligger i `.agent_temp/f2-my-criteria.md`: när `clarify` väl börjar fråga kan du inte längre skriva dina egna utan att påverkas.
- Command: `/andthen:clarify "let people share their lists"` (3. Kör intervjun, i en ny session)
- Command: `/andthen:clarify "let people share their lists. Only the owner can share a list, and a recipient can read it but never change it"` (3. Eller, om du är den i paret som lägger till två egna begränsningar: till exempel så här)
- Text: 3. Omfång: be om hela delningsriktningen i etapper, med bara läsrätt som första skiva. Lämna hur åtkomsten modelleras till F3
- Text: 3. Frågar den efter fas, skala och tekniska icke-mål: en prototyp, en handfull användare, en SQLite-fil, inga externa tjänster. Frågar den om design ska köras före planeringen: nej
- Command: `ls docs/specs/` (4. Hitta din <feature-dir>)
- Example: 4. Genomarbetat exempel: var PRD:n hamnar → (prd)
- Text: 5. Kontrollera icke-målet i docs/PRODUCT.md, be agenten rätta varje annan rad som fortfarande håller listor privata, och lägga till en rad i Decisions Log som ersätter den gamla
- Studio: Reader: öppna `prd.md` under Requirements. Hoppa med avsnittslistan till Out of Scope och Open Questions inför steg 6. Fäst en anteckning på ett avsnitt som du tvivlar på. Kopiera dina anteckningar som markdown till jämförelsen, eller skicka dem och låt `clarify` revidera PRD:n.

Steps:

1. **Stanna kvar i den luddiga idén.** Motstå frestelsen att designa. Vem kan du dela med, vad kan de göra och när upphör åtkomsten?
2. **För hand: skriv tre acceptanskriterier.** Spara dem i `.agent_temp/f2-my-criteria.md` innan någon skill körs. Driv ett av dem till ett besvärligt kantfall: en e-postadress utan konto, att dela två gånger, att dela med dig själv, att återkalla. Lägg till en rad om vad du skulle lämna utanför.

   Stop line: stegets Stop-text står här, mellan stegen.

3. **Med AndThen: kör intervjun.** Kör `clarify` i en ny session och låt den säga emot: svara medvetet vagt på en sak och se hur den gräver vidare. När intervjun kommer till omfånget ber du om hela delningsriktningen i etapper (delning, inbjudningar, roller, aviseringar), med bara läsrätt mellan registrerade användare som första skiva, och lämnar hur åtkomsten modelleras till F3. Svara på granskarens Note-frågor, men kontrollera först koden som en Note hänvisar till. Para ihop dig med en bordsgranne: en av er kör bara raden, den andra lägger till två begränsningar. Ändra eller avvisa minst en rekommendation och notera varför.
4. **Läs PRD:n.** Den hamnar i `docs/specs/<slug>/prd.md`, och den mappen är din `<feature-dir>`: anteckna den. Börja med MVP-gränsen, Out of Scope och `If`-reglerna. Innan du kör `/clear` frågar du: ”What in this PRD are you least sure of, and what did you assume?”
5. **Kontrollera icke-målet och gör klart jobbet.** I `docs/PRODUCT.md` ska icke-målet om delning nu vara snävat till det du fortfarande avvisar, eller borta. Be agenten rätta varje annan rad som fortfarande säger att listor bara är personliga, och lägga till en ny rad i Decisions Log som ersätter den gamla i stället för att skriva om den.
6. **Jämför med kriterierna som du skrev för hand.** Vad frågade den om som du missade, och tvärtom? Jämför ditt besvärliga kantfall med PRD:ns `If …, then the system shall …`-regler och läs vad Out of Scope parkerade. Lägg sedan din PRD bredvid din bordsgrannes: vad ändrade de två extra begränsningarna? Ingen av PRD:erna är den rätta.

Verify:

- Du kan räkna upp tre testbara acceptanskriterier ur PRD:n, varav en `If`-regel för ett oönskat tillstånd.
- Du kan säga vad den första skivan inte ska göra: inbjudningar, roller, aviseringar.
- En minsta levererbara skiva är namngiven: bara läsrätt, registrerade användare.
- De besvärliga kantfallen har ett förväntat beteende, eller ligger medvetet under Open Questions.
- `docs/PRODUCT.md` anger fas, skala och tekniska icke-mål, och säger inte längre att delning ligger utanför.
- Du ändrade eller avvisade minst en rekommendation och kan säga varför, och du kan peka ut en sak som din bordsgrannes prompt ändrade i deras PRD.
- Du loggade en rad i friktionsloggen för det här steget eller kan säga att det inte fanns någon.

Sizing check: Var delade listor värda en fullständig `clarify`? Ja, en enda rad förgrenar sig i ett dussin vägval. En mening utan verkliga frågetecken går till `implement-fix`.

Going deeper: Fler krav, för hand. Ta nästa skiva efter delning med bara läsrätt, att bjuda in någon som inte har något konto, och skriv tre acceptanskriterier för den i `.agent_temp/f2-next-slice.md`, varav ett för ett oönskat tillstånd. Hitta sedan raderna under Open Questions i din PRD som de kriterierna skulle tvinga dig att avsluta. Kör inte `clarify` på den: PRD:n förblir som den är.

### F3 – Besluta

- Tint: cream
- Skills: decide, domain --mode glossary
- Input: PRD:n från F2 och vägvalet i designen: hur modelleras ”den här användaren får se den listan”?
- Output: seal · ADR + ordlista · ADR:en för delningsmodellen i docs/adrs/ (en körning kan skriva fler än en), var och en med sin rad i docs/DECISIONS.md, och docs/UBIQUITOUS_LANGUAGE.md.
- Command: `/andthen:decide docs/specs/let-people-share-their-lists` (1. /andthen:decide <feature-dir>: avgör vägvalet, i en ny session)
- Text: 2. Läs ADR:erna i docs/adrs/ och deras rader i docs/DECISIONS.md, sedan varje rad i PRD:n som parkerade delningsmodellen, som nu nämner ADR:en
- Text: 2. decide avslutar med en Next-rad, oftast för plan. Kör den inte än: labbets ordning gäller, så namnge termerna och committa först
- Stop: **Stopp.** Gå inte vidare förrän du kan peka ut ADR:ens Reversal-rad och basalternativet som den valde bort: ordlistan namnger det som ADR:en avgjorde, så en felaktig ADR sprider sig till varje term.
- Command: `/andthen:domain --mode glossary shared lists` (3. Namnge termerna, i en ny session. Den frågar ingenting och skriver ingen Next-rad)
- Text: 4. Läs ordlistan i docs/UBIQUITOUS_LANGUAGE.md och jämför dess Avoid-kolumn med orden som PRD:n och ADR:en använder
- Command: `git status --short -uall` (5. Se vad F2 och F3 skrev: PRD:n, ändringarna i PRODUCT.md, ADR:erna, DECISIONS.md, ordlistan och CLAUDE.md)
- Command: `git add docs CLAUDE.md` (5. Stagea per sökväg. CLAUDE.md ligger utanför docs/, så ange den)
- Command: `git commit -m "Add shared-lists PRD, ADR and glossary"` (5. Committa designartefakterna)
- Command: `git status --short` (5. Kontrollera arbetskatalogen: inga M- eller A-rader kvar, bara ?? för lokala filer)
- Studio: Reader: öppna ADR:en under Architecture decisions och hitta Alternatives Considered i dess avsnittslista, och Reversal-raden under Consequences. Använd Explain på ett avsnitt som du inte kan placera. Decisions och Ubiquitous Language finns i sidopanelen.

Steps:

1. **Avgör vägvalet med `decide`.** Peka den på PRD:n. Innan den undersöker ber den dig bekräfta beslutspunkterna, sedan alternativen, kriterierna och vikterna: ändra minst en vikt eller ett kriterium och notera varför. Vill du styra den namnger du de tre alternativen: ACL per lista, workspace-ägarskap, inbjudningslänk. Medan den undersöker skriver du i `.agent_temp/f3-prediction.md` vilket alternativ du tror vinner, och varför. Godta, förfina eller gå djupare på rekommendationen, och lägg in ADR:en som `Accepted`.
2. **Läs ADR:en.** Den hamnar i `docs/adrs/` med en rad i `docs/DECISIONS.md`: läs den om delningsmodellen. Hitta Reversal-raden (envägsdörr eller tvåvägsdörr) och Alternatives Considered, där basalternativet ingår. Varje rad i PRD:n som parkerade delningsmodellen ska nu nämna ADR:en: gör någon inte det, säg åt sessionen att rätta den. Kör inte `plan`, som dess `Next`-rad föreslår, än.

   Stop line: stegets Stop-text står här, mellan stegen.

3. **Namnge termerna.** Kör ordlistan för delade listor i en ny session. Den frågar ingenting och skriver ingen `Next`-rad.
4. **Läs ordlistan.** Den hamnar i `docs/UBIQUITOUS_LANGUAGE.md`. Jämför dess Avoid-kolumn med orden som PRD:n och ADR:en använder. Ett förbud som du tycker är fel: be agenten ändra raden. Ett förbud som är rätt: notera termen, eftersom F4 kontrollerar att FIS:en använder ordlistans termer.
5. **Committa designartefakterna.** Kör `git status --short -uall` för att se varje ny fil. Stagea per sökväg, aldrig `git add -A`: `git add docs CLAUDE.md`, eftersom indexet i `CLAUDE.md` också har fått nya rader. Kör sedan `git commit -m "Add shared-lists PRD, ADR and glossary"`.

Verify:

- ADR:en för delningsmodellen anger ett alternativ, med de kriterier som avgjorde valet.
- Alternatives Considered innehåller basalternativet, och Reversal anger dörrtypen.
- `docs/DECISIONS.md` har en rad för varje ADR.
- Varje rad i PRD:n som parkerade delningsmodellen nämner ADR:en och lyder i övrigt som förut.
- Ordlistan har ett namn per begrepp, med förbjudna synonymer under Avoid, och du vet vilka ord i PRD:n och ADR:en som den förbjuder.
- Du ändrade minst en vikt eller ett kriterium innan undersökningen kördes och kan säga om det flyttade rekommendationen.
- Du loggade en rad i friktionsloggen för det här steget eller kan säga att det inte fanns någon.

Sizing check: Var det här vägvalet värt en ADR? För delningsmodellen, ja. En fråga som bara körbar kod kan besvara går till `spike` i stället.

Going deeper: Två uppgifter. **Vänd på din egen ADR**, utan någon skill: skriv tre rader om vad som måste gälla för den här appen för att tvåan ska vinna, fråga sedan agenten samma sak och jämför. Kan ingen av er svara, så var beslutet inte omstritt. **Ett andra beslut:** välj ett vägval ur PRD:ns Open Questions som hör till en senare fas, till exempel hur en inbjudan når någon utan konto, och kör `/andthen:decide "<vägvalet>"` i en ny session. Skriv in ADR:en som `Proposed`, inte `Accepted`. Den hamnar i `docs/adrs/` bredvid den första. Har du redan committat i steg 5 committar du den för sig: `git add docs`, sedan `git commit -m "Add proposed ADR"`. Den får inte röra skivan med bara läsrätt: gör den det har du valt ett vägval ur fel fas.

### F4 – Planera

- Tint: green
- Skills: plan, visualize
- Input: PRD:n, ADR:en och ordlistan. plan hittar dem via indexet, så du klistrar inte in något.
- Output: stack · plan.json + FIS per story · plan.json och en FIS per story bredvid den, varje story pending, plus eventuell ändring i PRD:n committad. En story är en vertikal skiva: en tunn bit av funktionen genom alla lager (data, routes, UI, tester) som du kan demonstrera för sig. plan avslutar med en Next-rad för exec-plan på FIS:en för story S01, men du kör den inte: F5 kör hela planen.
- Text: 1. Din facilitator går igenom en FIS på skärmen: första storyn i referensplanen, solutions/f4-shared-lists-whole-prd/s01-share-a-list-and-read-it-as-its-recipient.md
- Command: `/andthen:plan docs/specs/let-people-share-their-lists` (2. /andthen:plan <feature-dir>: planera PRD:n, i en ny session. Dagens längsta körning: läs varje fråga, ändra minst en rekommendation och kör inte exec-plan än)
- Text: 3. Läs plan.json: hur många stories, varje storys scope och dependsOn, eventuell OVERSIZE:-rad och om S01 är ett gående skelett
- Example: 3. Genomarbetat exempel: vad plan skrev → (plan-files)
- Text: 4. Läs FIS:en för story S01, <feature-dir>/s01-<name>.md, mot dina egna svar på de två kantfallen från steg 1
- Prompt: Vilket scenario i den här planen är svagast bevisat, och vad antog du om koden? (4. Fråga i samma session innan du kör /clear. Nämner svaret en verklig lucka säger du åt den att ändra FIS:en nu)
- Command: `/andthen:visualize docs/specs/let-people-share-their-lists/plan.json "story dependencies, and which stories could run at the same time"` (5. /andthen:visualize <feature-dir>/plan.json "…": se planen som en bild, i en ny session. Den skriver .agent_temp/visualize/plan.html)
- Command: `git diff` (6. Före F5, hoppa inte över det här: ändrade något svar PRD:n eller docs/PRODUCT.md, till exempel vilket avslag en begäran får?)
- Command: `git commit -m "Amend shared-lists PRD from planning" -- docs/specs/let-people-share-their-lists/prd.md docs/PRODUCT.md` (6. Har den ändrats och håller du med, committa PRD:n, och PRODUCT.md om den har ändrats, per sökväg)
- Command: `git status --short` (6. Kontrollera arbetskatalogen: bara plan.json och FIS-filerna är ocommittade. exec-plan committar dem med storyna)
- Studio: Plan board: efter steg 2 visar planen sina stories som kolumner med sina dependsOn-kanter, samma plan som du läste i steg 3. Öppna en story för att läsa dess FIS. I F5 följer tavlan körningen story för story.

Steps:

1. **Ta reda på vad en FIS är innan du får en.** Din facilitator går igenom den första FIS:en (Feature Implementation Specification) i referensplanen på skärmen: kontraktet som `exec-plan` bygger en story från. Titta efter Intent och Expected Outcomes, Acceptance Scenarios, What We're NOT Doing, Architecture Decision och Tasks med en `Verify`-rad. Svara sedan på två frågor för dig själv: vad händer när ägaren delar med en e-postadress som inte är registrerad, och hur skulle du se att en mottagare inte kan ändra listan? Steg 4 kontrollerar dina svar.
2. **Kör `plan` på PRD:n.** I en ny session. Det är dagens längsta körning, och den stannar flera gånger för dina svar. Läs varje fråga och ändra eller avvisa minst en rekommendation: ett svar som du inte läste är ett krav som du inte valde. Finns inget att säga emot? Välj en rad under `Assumed:` i det avslutande svaret som du skulle avgöra annorlunda och låt FIS:en ändras. Räkna med två till fyra stories: blir det fler än fyra, säg till din facilitator. Kör inte `exec-plan` än. Medan den arbetar läser du resten av referens-FIS:en.
3. **Läs planen.** Öppna `plan.json`: hur många stories, varje storys `scope` och `dependsOn`-kanterna mellan dem? Vilka stories skulle kunna köras samtidigt? En `OVERSIZE:`-rad betyder att en story är för stor för en körning: en väl skuren plan har ingen. Är story S01 ett gående skelett, den tunnaste vägen från ände till ände som de andra storyna bygger på?
4. **Läs FIS:en för story S01.** Svarar dess scenarier på de två frågorna från steg 1 så som du själv skulle ha gjort? Pekar dess Architecture Decision på din ADR? Innan du kör `/clear` frågar du: ”Which scenario in this plan is weakest proved, and what did you assume about the code?” Nämner svaret en verklig lucka säger du åt sessionen att ändra FIS:en.
5. **Se den som en bild.** Kör `visualize` på `plan.json` i en ny session. Den skriver `.agent_temp/visualize/plan.html`, som aldrig committas. Fick du de parallella storyna rätt i steg 3?
6. **Committa eventuella ändringar i PRD:n.** Dina svar kan ändra `prd.md`, och ibland `docs/PRODUCT.md`. Läs `git diff` och committa per sökväg om du håller med. Låt `plan.json` och FIS-filerna vara ocommittade: `exec-plan` committar dem med storyna.

Verify:

- Varje acceptansscenario är observerbart och har ett bevis.
- Varje scenario kan spåras till ett Expected Outcome.
- What We're NOT Doing är uttryckligt.
- Architecture Decision stämmer med din ADR, och FIS:en använder ordlistans termer.
- Varje story har lagom storlek för en körning: ingen `OVERSIZE:` är obesvarad, och varje story är en vertikal skiva som du kan demonstrera, inte ett lager.
- plan.json har varje story pending, och dependsOn-kanterna stämmer med det du läste i FIS-filerna.
- Du öppnade den visualiserade planen och kan peka ut två stories som skulle kunna köras samtidigt, eller säga varför ingen kan det.
- Du ändrade eller avvisade minst en rekommendation, eller fick en `Assumed:`-rad ändrad, och kan säga varför.
- Du loggade en rad i friktionsloggen för det här steget eller kan säga att det inte fanns någon.

Sizing check: Var en plan lagom mycket struktur? För delning med bara läsrätt, som berör datamodellen och behörigheterna, ja. För att byta namn på en knapp, nej: det är `implement-fix`. `plan` valde antalet stories, inte du: flera betyder att skivan var för stor för en körning.

Going deeper: Välj den story i din plan som du skulle ha skurit annorlunda. Har din plan en enda story använder du `solutions/f4-shared-lists-whole-prd/` i kursrepot i stället. Skriv i `.agent_temp/f4-my-cut.md` de två stories som du skulle göra av den: ett scenario var, och `dependsOn`-kanten mellan dem. Är var och en fortfarande en vertikal skiva som du kan demonstrera, eller skar du efter lager? Ändra ingenting i `<feature-dir>`.

### F5 – Implementera

- Tint: teal
- Skills: exec-plan
- Input: plan.json och en FIS per story från F4, med uv run pytest grönt och inget annat ocommittat: exec-plan committar dem story för story.
- Output: code · Kod + tester · Funktionen committad story för story, och varje story done i plan.json med en verifierad sammanfattning.
- Command: `pwd` (1. Kontrollera var du är: sökvägen ska sluta på todo-app)
- Command: `cd todo-app` (1. Gör den inte det går du dit från repots rot)
- Text: 2. Läs ### Implementation Tasks i FIS:en för story S01 innan du kör planen: en uppgift och dess Verify-rad
- Example: 2. Genomarbetat exempel: en uppgift och dess Verify-rad → (task)
- Stop: **Stopp.** Gå inte vidare förrän du kan säga vad en uppgifts Verify-rad bevisar, och bara plan.json och FIS-filerna är ocommittade: `exec-plan` bygger och committar varje story i en enda körning.
- Command: `/andthen:exec-plan docs/specs/let-people-share-their-lists/plan.json` (3. /andthen:exec-plan <feature-dir>/plan.json: kör varje story, i en ny session. Pekade plans Next-rad på en enda storys FIS gäller labbets ordning: kör planen)
- Text: 4. Läs ## Implementation Observations i slutet av varje FIS, <feature-dir>/s01-<name>.md och de andra: granskningsrättelser, DRIFT-rader, NOTICED BUT NOT TOUCHING
- Example: 4. Genomarbetat exempel: vad du ska peka ut → (observations)
- Command: `./run.sh` (5. Kontrollen i webbläsaren är din: starta appen från todo-app/ och öppna http://localhost:8000. Stoppa den med Ctrl-C)
- Text: 5. Eller be Claude i Claudes skrivbordsapp: starta appen här och öppna den i webbläsarpanelen
- Text: 5. Logga in som demo@example.com / demo123. Registrera en andra användare med en @example.com-adress i ett privat fönster i din egen webbläsare
- Text: 5. Dela en lista som demoanvändaren från listans inställningar (pennan). Ladda om det andra fönstret, kontrollera ”Shared with me” och återkalla sedan
- Studio: Plan board, öppen under steg 3: varje story flyttas till done när körningen committar den, utan att du laddar om. Öppna sedan en story för dess FIS och diffen för dess ändringar. Läs och skriv anteckningar, men skicka inga medan körningen pågår.

Steps:

1. **Börja i `todo-app/`.** `exec-plan` körs från projektroten, och sökvägen till planen är relativ till den. Kör `pwd` i den nya sessionen: slutar den inte på `todo-app` kör du först `cd todo-app` från repots rot.
2. **Läs en uppgift så som agenten kommer att läsa den.** Öppna FIS:en för story S01 och läs en uppgift och dess `Verify`-rad. Du äger syftet och gränserna, agenten äger koden inom dem.

   Stop line: stegets Stop-text står här, mellan stegen.

3. **Kör hela planen.** I en ny session. Frågar den om branchen stannar du på `feat/shared-lists`. Den kör storyna en i taget i `dependsOn`-ordning, var och en i en ny subagent: uppgifterna i FIS-ordning, var och en klarar sin `Verify`, sedan en ny granskare, sedan en commit per story. Den frågar inget mer, men behörighetsfrågor stoppar den, så titta till den. En röd grind är arbete att göra klart, och rapporten ger vägen ut. Läs listan `Decided without asking:` i rapporten: varje rad är ett val som du inte gjorde. Medan den arbetar skriver du i `.agent_temp/f5-predictions.md` filen som du skulle läsa noggrannast och raden i FIS:en som du tror att körningen måste gissa på. När story S01 blir `done` läser du dess Implementation Observations och sedan FIS:en för story S02, och pekar ut en rad som du skulle ändra och en som du kan bekräfta. Ändra ingenting. Jämför dina förutsägelser med rapporten innan du kör `/clear`.
4. **Läs vad den lärde sig.** `## Implementation Observations` längst ned i varje FIS listar granskningens rättelser, varje `#### DRIFT`-rad där koden medvetet avviker från specen och `NOTICED BUT NOT TOUCHING`-punkter. Bestäm för var och en: godta den, ta den till F6 eller lämna den till senare. I F7 gör `ship` de verkliga fällorna till lärdomar.
5. **Kontrollera den själv i en webbläsare.** Gröna tester är inte samma sak som att se den fungera. Starta appen från `todo-app/` med `./run.sh`. Logga in som `demo@example.com` / `demo123` och registrera en andra användare i ett privat fönster, med en `@example.com`-adress. Dela som demoanvändaren en lista från dess inställningar (pennan). Ladda om det andra fönstret: listan ligger under ”Shared with me”, utan kontroller för att ändra. Återkalla, ladda om, och den är borta. Delningar som du inte har gjort kommer från körningens visuella kontroller: bry dig inte om dem.

Verify:

- Rapporten säger `Scope: complete` och `Verification: passed`.
- I plan.json är varje story done, och dess verified.summary citerar en kontroll som kördes: kommando, slutstatus, resultatrad.
- Du har kört ett av de kommandona själv och fått samma resultat.
- `git log --oneline` visar en story-commit per story med trailerraderna `Story-ID:` och `Plan:`, `refactor`-commits där en förenklingsrunda ändrade något och en `chore`-commit för varje omgång upptäckter som fördes vidare, och `git status` är ren.
- Varje storys `completedTaskIds` i plan.json listar varje uppgift i dess FIS, och varje FIS har bara ändrats i sina två sista avsnitt, Discovered Requirements och Implementation Observations.
- I webbläsaren kan mottagaren läsa den delade listan men inte ändra den, och förlorar den efter en återkallelse.
- Varje storys `Reviewed:`-rad säger att en ny granskare har tittat, och du vet vad den lämnade öppet.
- Du loggade en rad i friktionsloggen för det här steget eller kan säga att det inte fanns någon. En körning som stannade, eller en kontroll som du fick göra om för hand, är en rad.

Sizing check: Var `exec-plan` på hela planen lagom mycket struktur? För en funktion över datamodellen och behörigheterna, ja: en beviskedja per uppgift och en ny kontext per story. En ändring på en mening har ingen FIS att köra: det är `implement-fix`. Parallella och obevakade körningar (`--worktree`, `--auto`) är katalogövning X5. Gröna tester bevisar scenarierna som `plan` skrev: om det var rätt scenarier är F6:s fråga.

Going deeper: Kunde storyna som tjockar till story S01 ha körts samtidigt? Kör `git show --stat` på varje story-commit och jämför filerna. Två stories som ändrade samma fil utan en `dependsOn`-kant mellan sig skulle ha kolliderat under `--worktree`. Skriv vad du hittar i `.agent_temp/f5-parallel.md`, och om du skulle lägga till en kant. Ändra ingenting: F6 läser planen som den är.

### F6 – Verifiera och granska

- Tint: lav
- Skills: review --fix
- Input: Den committade funktionen, plan.json med varje story done och FIS-filernas acceptansscenarier som din egen checklista.
- Output: checklist · Granskningsrapport · Fynd sorterade i Fix och Note, där Fix-fynden är genomförda och committade.
- Text: 1. Verifiera själv: hur skulle en läsare kunna skicka en ändring utan knappen? Hitta sedan det som nekar den, i routes och i tests/test_sharing.py
- Command: `uv run pytest` (2. Låt kontrollen i en route som ändrar data släppa igenom en läsare, och kör sedan testerna från todo-app/: minst ett måste fallera)
- Example: 2. Genomarbetat exempel: de tre dragen i referenskörningen → (falsify)
- Command: `git restore src/app/routes/todos.py` (2. Återställ kontrollen med git restore <file>, där <file> är filen som du ändrade. I referenskörningen:)
- Stop: **Stopp.** Gå inte vidare förrän `git status --short src/` inte skriver ut något: granskningen måste läsa din riktiga kontroll, inte den som du ändrade.
- Command: `/andthen:review --fix docs/specs/let-people-share-their-lists/plan.json` (3. /andthen:review --fix <feature-dir>/plan.json: kör granskningen, i en ny session från todo-app/. Jämför rapporten med det som du hittade)
- Example: 3. Genomarbetat exempel: vad granskningen lämnade efter sig → (review-output)
- Text: 4. Avgör själv varje Note i rapporten: rätta den, för in den som teknisk skuld eller stryk den. Ingen ”när jag ändå är här”-städning
- Command: `/clear` (5. Är körningens Next-rad Next (fresh session): /andthen:review …? Starta då en ny session)
- Command: `/andthen:review --fix docs/specs/let-people-share-their-lists/plan.json` (5. /andthen:review --fix <feature-dir>/plan.json: kör sedan uppföljningsgranskningen från todo-app/)
- Command: `uv run pytest` (6. Ingen fixrunda kvar? Kör testerna själv från todo-app/)
- Text: 7. PASS, eller FAIL med en Remediated-rad och varje fynd löst, och en Next-rad för ship, eller för en decide som du parkerar? Gå till F7. Läs annars vad som fortfarande blockerar
- Studio: Review report: öppna den under Review reports. Där finns utlåtandet, fyndindexet, täckningsmatrisen för stickprov på ett scenario och Remediation Status i slutet. En uppföljningsgranskning visas som en andra rapport bredvid den första.

Steps:

1. **Leta själv efter en lucka:** kan en läsare ändra en lista med bara läsrätt genom att skicka begäran direkt? Kontrollera att servern nekar den, inte bara att en knapp är dold. Om inte din ADR eller FIS avgjorde saken är en sak inte din bugg: en främling får 403 på routes för todos men 404 på routes för listor. Det fanns före funktionen (`GAP-D08` i `docs/requirements-discovered.md`).
2. **Falsifiera testet.** Ändra kontrollen på serversidan i en route som ändrar data så att den släpper igenom en läsare, till exempel läskontrollen i stället för ägarkontrollen. Kommentera inte bort den: en krasch får testerna att fallera av fel anledning. Kör `uv run pytest`: ett test för mottagaren måste fallera medan ägarens tester går igenom. Grönt betyder att testsviten ljuger. Återställ kontrollen med `git restore` och skriv det som du hittade i `.agent_temp/f6-hunt.md` innan granskningen startar.

   Stop line: stegets Stop-text står här, mellan stegen.

3. **Kör granskningen** och jämför rapporten med det som du hittade. Det är den tyngsta körningen för din kvot. Med `--fix` åtgärdar den Fix-fynden i en fixomgång, committar dem och anger varje utfall under `## Remediation Status`. Dess `Next`-rad, i skillens utdata, är oftast `ship`. `Next: blocked` betyder att ett CRITICAL- eller HIGH-fynd är uppskjutet: lös det före F7. En `decide` på rapporten: kör den inte, gå vidare till F7. Din rapport kommer inte att stämma med referenskörningens. Medan den arbetar gör du F5:s Fördjupning eller läser What stays and what goes i labbets F7.
4. **Avgör själv varje Note.** Körningen slutar med en enda fråga om alla Note-fynd: ta det lugnt här. Rätta den, för in den som teknisk skuld eller stryk den. En rekommendation att rätta något utanför den här funktionen är fortfarande din att tacka nej till.
5. **Kör uppföljningsgranskningen om körningen ber om en.** Är `Next`-raden `Next (fresh session): /andthen:review … --fix`? Skriv då `/clear` och klistra in den från `todo-app/`: sessionen som åtgärdade ett fynd ska inte bedöma det. Kommer ingen sådan rad hoppar du till steg 6.
6. **Kör `uv run pytest` själv** från `todo-app/`, efter den sista fixomgången. En körning före en senare fixomgång räknas inte längre.
7. **Gå vidare till F7 när den senaste rapporten säger PASS**, eller FAIL med en rad `**Remediated**:` och varje fynd löst, och dess `Next`-rad är för `ship` eller för en `decide` som du parkerar. Annars: lös det som `## Remediation Status` säger fortfarande blockerar.

Verify:

- Den senaste rapporten säger PASS, eller FAIL med en Remediated-rad och varje fynd löst. Inget CRITICAL- eller HIGH-fynd är öppet, och Next-raden är för ship, eller för en decide som du parkerar.
- Varje scenario kan spåras till bevis som kördes, och du har gjort stickprov på ett.
- En direkt begäran från en läsare nekas på serversidan, och ett test fallerar på avslaget om kontrollen försvagas.
- Varje Fix är löst, och varje Note är avgjord av dig.
- Varje uppföljningsgranskning som rapporten bad om har körts, och `uv run pytest` går igenom efter den sista fixrundan.
- Du loggade en rad i friktionsloggen för det här steget eller kan säga att det inte fanns någon. Ett fynd som du inte håller med om är en rad.

Sizing check: En fullständig granskning passar en ändring av behörigheter på routes som ändrar data. En textjustering på en rad behöver bara `review --quick`.

Going deeper: Falsifiera ett andra test, när ingen körning arbetar. Välj ett annat acceptansscenario, hitta kodraden som gör det sant, ändra den som du gjorde i steg 2 så att beteendet är borta, och kör `uv run pytest`. Sätt tillbaka den med `git restore <file>`. Rött i det scenariots test, inte en krasch överallt, betyder att testet skyddar beteendet. Grönt är ett fynd som granskningen inte rapporterade: logga det som en rad i friktionsloggen, med scenariot och testet.

### F7 – Leverera och lämna över

- Tint: rust
- Skills: ship, handoff
- Input: En granskad branch: plan.json med varje story done, en ren senaste granskning och Next-raden som den skrev ut, för ship, eller för en decide som du parkerar (steg 2 har ship-kommandot i båda fallen). Pull requesten går till ditt eget repo.
- Output: pr · Pull request + överlämning · En mergad pull request, nya lärdomar, en överlämning som en ny session kan fortsätta från och en friktionslogg där två rader har en utpekad rättelse.
- Command: `git remote -v` (1. Från todo-app/: origin ska vara ditt eget repo, <your-account>/agentic-engineering-2026, eftersom det är dit ship pushar och öppnar pull requesten)
- Command: `git status --short` (1. Vad är ocommittat? Oftast ingenting: review --fix committade sina rättelser)
- Command: `git log --oneline main..HEAD` (1. De commits som kommer att lämna din dator)
- Command: `git ls-files docs/specs/let-people-share-their-lists` (1. git ls-files <feature-dir>: spårade är prd.md, plan.json och FIS-filerna. Granskningsrapporten är gitignorerad)
- Stop: **Stopp.** Gå inte vidare förrän steg 1 ser rätt ut: `ship` committar det som är kvar och frågar sedan en gång innan den pushar och tar bort `plan.json` och FIS-filerna.
- Command: `/clear` (2. Starta en ny session)
- Command: `/andthen:ship docs/specs/let-people-share-their-lists/plan.json` (2. /andthen:ship <feature-dir>/plan.json: klistra in Next-raden från F6:s senaste körning, från todo-app/, eller skriv det här om raden var en decide som du parkerar)
- Text: 3. Nämner den öppet arbete? Svara nej och gå tillbaka till F6, om det inte är ett fynd som F6 parkerade för en decide. Läs annars vilka lärdomar den skriver och vad den bara rekommenderar
- Text: 4. Läs PR-texten innan du säger ja: syfte, utfall, bevis för vart och ett, envägsdörr eller tvåvägsdörr, var granskaren ska läsa noga, vad som är öppet och Ship summary
- Text: 4. Är ditt eget repo målet? Godta den rekommenderade borttagningen och säg ja. Är origin kursens repo eller en fork av det? Säg nej: den skriver ut titeln, brödtexten och kommandona. Ingen remote? Svara keep
- Text: 4. Pushade du inte? Kopiera titeln och brödtexten till .agent_temp/f7-pr.md nu: PR-texten finns bara i den här sessionen
- Command: `git ls-files docs/specs/let-people-share-their-lists` (5. git ls-files <feature-dir>: bara prd.md finns kvar, med en Shipped-rad överst)
- Command: `git log --oneline --stat -3` (5. Committen med lärdomarna och borttagningen av plan.json och FIS-filerna)
- Prompt: Visa Implementation Observations för de borttagna FIS-filerna ur git-historiken bredvid de nya punkterna i docs/LEARNINGS.md. (5. Fråga Claude Code. Varje ny punkt ska gå att spåra till en observation)
- Stop: **Stopp.** Gå inte vidare förrän varje ny punkt i lärdomarna kan spåras till en observation i en av de borttagna FIS-filerna: när branchen väl är mergad och borttagen är den historiken borta ur din klon.
- Text: 6. Merga på github.com: öppna pull requesten, välj Squash and merge, bekräfta och klicka sedan på Delete branch
- Command: `gh pr merge <PR URL> --squash --delete-branch` (6. Eller härifrån, med URL:en som ship skrev ut)
- Command: `git switch main` (6. Efter en merge på github.com uppdaterar du din klon: du står fortfarande på funktionsbranchen)
- Command: `git pull` (6. Hämta squash-committen till din main)
- Command: `git branch -D feat/shared-lists` (6. Ta bort den lokala branchen. -D, eftersom git inte ser squash-committen som samma ändringar)
- Stop: **Stopp.** Gå inte vidare förrän `git status -sb` skriver ut `## main...origin/main` och `git branch` inte längre listar `feat/shared-lists`: överlämningen ska beskriva det mergade arbetet. Pushade du inte, och blev det därför ingen merge? Gå vidare.
- Command: `/andthen:handoff "next: start my case on day 2 – labs/case-work.md, step 1"` (7. Lämna över och öppna sedan filen som den skriver under .agent_temp/handoff/)
- Command: `/clear` (8. Starta en ny session)
- Prompt: Resume from .agent_temp/handoff/handoff-<UTC-ts>.md (8. Klistra in raden för att fortsätta som handoff skrev ut, med dess tidsstämpel)
- Prompt: Vad är läget för arbetet med delade listor, och vad är nästa steg? (8. Fråga sedan, utan att skriva in något sammanhang igen)
- Command: `gh issue list --label friction` (9. Läs din friktionslogg igen)
- Command: `gh issue comment <number> --body "Route: a line in todo-app/CLAUDE.md – run uv run pytest before reporting done."` (9. Peka ut rättelsen för de två rader som kostade dig mest: en kommentar som anger en konkret ändring, med radens nummer)
- Studio: Walkthroughs: innan du mergar i steg 6 tar du fram en genomgång av pull requesten via dess nummer, eller av intervallet `main...feat/shared-lists`. Det är en agentkörning, så ge den några minuter. Gå sedan igenom dess fokuspunkter och markera varje fil som granskad. Efter en `ship` som tog bort bundeln visar startsidan 0 plans.

Steps:

1. **Titta innan du levererar.** Kör `git remote -v`, `git status --short`, `git log --oneline main..HEAD` och `git ls-files <feature-dir>` från `todo-app/`. `origin` ska vara ditt eget repo, `<your-account>/agentic-engineering-2026`: det är dit `ship` pushar och öppnar pull requesten. Arbetskatalogen ska vara ren, och loggen är det som lämnar din dator. `plan.json` och FIS-filerna är spårade, och granskningsrapporten är gitignorerad.

   Stop line: stegets Stop-text står här, mellan stegen.

2. **Kör `ship` i en ny session.** Skriv `/clear` (eller öppna en ny session) och klistra in raden `Next (fresh session):` från F6:s senaste körning, från `todo-app/`. Var raden en `decide` som du parkerar skriver du `/andthen:ship <feature-dir>/plan.json` i stället.
3. **Läs vad den gör innan den frågar.** Den kontrollerar först om det finns öppet arbete: en story som inte är done, ett öppet CRITICAL- eller HIGH-fynd (även ett uppskjutet) eller en bärande kontroll som fallerade i granskningen. Nämner den något svarar du nej och går tillbaka till F6, om det inte är ett fynd som du parkerade för en `decide`. Sedan skriver den de verkliga fällorna i Implementation Observations som punkter i `docs/LEARNINGS.md`, committar och frågar en gång innan något lämnar datorn: basbranchen, commits, titeln, brödtexten och om `plan.json` och FIS-filerna ska tas bort. Ett ja tar bara bort dem: `prd.md`, ADR:erna, ordlistan, koden och lärdomarna ligger kvar på `main`. Den erbjuder också skärmbilder, som labbet inte behöver. I det här labbet tar du bort och squash-mergar, i casearbetet svarar du keep.
4. **Läs PR-texten innan du säger ja.** När FIS-filerna är borttagna är det PR:en som bär syftet. Inleder den med vad ändringen är till för, utfallen och beviset för vart och ett, dörrtypen och vad som är öppet? Antalet tester i den kommer från före F6:s rättelser: säger texten inte det, låt en rad läggas till. Svara sedan: ditt eget repo som mål, godta borttagningen och säg ja; är `origin` kursens repo eller en fork av det, säg nej; ingen remote, svara keep. Pushade du inte? Kopiera titeln och brödtexten till `.agent_temp/f7-pr.md` nu.
5. **Kontrollera vad den lämnade.** Sa du ja visar `git ls-files <feature-dir>` bara `prd.md`, nu med en rad `> **Shipped**:`, och loggen visar committen med lärdomarna och borttagningen. Svarade du keep ligger bundeln kvar med en `shipped`-markering. Sa du nej tas ingenting bort och ingenting stämplas. Läs de nya punkterna i `docs/LEARNINGS.md`, ofta bara en, och be Claude visa de borttagna FIS-filernas observationer ur git-historiken bredvid dem: varje punkt ska gå att spåra till en.

   Stop line: stegets Stop-text står här, mellan stegen.

6. **Merga pull requesten.** På github.com väljer du **Squash and merge**, bekräftar och klickar på **Delete branch**: branchen blir en enda commit på `main`, och planfilerna når aldrig dess historik. Uppdatera sedan din klon: `git switch main`, `git pull` och `git branch -D feat/shared-lists`. Mergade du med `gh … --delete-branch`? Kör bara `git pull`. Pushade du inte? Hoppa över det här steget.

   Stop line: stegets Stop-text står här, mellan stegen.

7. **Lämna över.** Kör `handoff` med nästa fokus. Den skriver `.agent_temp/handoff/handoff-<UTC-ts>.md`: nästa fokus, var du står, öppna frågor, nästa skill och artefakterna med sökväg. Öppna filen: den ska ange artefakter med sökväg, inte klistra in dem. Hemligheter maskeras, men filen är inte privat.
8. **Testa överlämningen.** Skriv `/clear`, klistra in raden `Resume from …` och fråga vad läget är för arbetet med delade listor och vad nästa steg är. Den nya sessionen ska svara utan att du skriver in något igen: klarar den inte det rättar du överlämningen, inte prompten. Varje fråga som den måste ställa till dig är en rad i friktionsloggen, utom var ditt case-repo ligger.
9. **Läs din friktionslogg igen.** Kör `gh issue list --label friction` och välj de två rader som kostade dig mest. För var och en avgör du var rättelsen hör hemma, i den här ordningen: ett test eller en kontroll, specen, en skill eller hook, ett dokument som regelfilen pekar på och sist en rad i regelfilen. Skriv den som en kommentar, konkret. Stäng en rad först när dess rättelse finns.

Verify:

- PR-texten anger syfte, utfall, bevis per utfall och dörrtyp med vad som går sönder om den är fel, före alla detaljer per story.
- Sa du ja är plan.json och FIS-filerna borta från branchen, och prd.md finns kvar med en Shipped-rad.
- Varje ny punkt i lärdomarna kan spåras till en Implementation Observation i en FIS i git-historiken.
- Pushade du är pull requesten squash-mergad, och din klon står på en uppdaterad `main` där funktionsbranchen är borttagen.
- Överlämningen anger artefakter med sökväg i stället för att klistra in dem.
- En ny session kunde fortsätta enbart utifrån överlämningen.
- Du kan säga var `plan.json`, FIS-filerna, `prd.md` och granskningsrapporten finns nu och varför.
- Två rader i friktionsloggen har en kommentar med `Route:` som anger en konkret ändring.

Sizing check: En plan är värd hela avslutet. En rättelse som ryms i en mening kör `implement-fix` och sedan `ship`. En kort uppgift som blir klar under ett och samma pass behöver ingen överlämning.

Going deeper: Kontrollera utfallet, inte koden. I en ny session på `main` efter mergen kör du `/andthen:review --mode outcome <feature-dir>/prd.md`. Outcome-linsen läser det som byggdes mot problemet som PRD:n skulle lösa. F6:s granskning kör oftast den linsen också. Rapporterar den här körningen något som den inte gjorde? Gör den det, fråga vad som ändrades mellan de två körningarna.

