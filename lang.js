/* Lhůtník web: čeština / angličtina.
   The pages are written in Czech; this script swaps visible text and a few attributes for English, keeps the Czech
   originals to switch back, and follows text that the pages draw later (the trade picker, the demos).
   Choice remembered on this device; the first visit follows the browser (Czech or Slovak → Czech, else English).
   Any element with data-lang-switch gets the CS / EN toggle. */
(() => {
  const KEY = "lh_lang";
  const EN = {
    // page titles and meta
    "Lhůtník: revize, STK, školení a pojistky na jednom místě": "Lhůtník: inspections, MOTs, training and insurance in one place",
    "Hlídá termíny Vaší firmy Excel a lístečky? Lhůtník hlídá revize, školení, STK, pojistky, majetek i limity dohod a včas pošle SMS nebo e-mail odpovědnému člověku. Zatím zdarma.": "Are spreadsheets and sticky notes keeping your company's deadlines? Lhůtník tracks inspections, training, MOTs, insurance, assets and contract hour limits, and texts or e-mails the person in charge in time. Free for now.",
    "Ukázky podle oboru · Lhůtník": "Demos by industry · Lhůtník",

    // header and nav
    "Přeskočit na obsah": "Skip to content",
    "Hlavní": "Main",
    "Řešení": "Solution",
    "Ukázka pro Váš obor": "Demo for your industry",
    "Cena": "Pricing",
    "Otázky": "FAQ",
    "Vyzkoušet zdarma": "Try it free",

    // hook
    "Hlídá termíny Vaší firmy Excel a lístečky na nástěnce?": "Are spreadsheets and sticky notes keeping your company's deadlines?",
    "Pak tohle nejspíš znáte": "Then you probably know this",
    "STK firemního auta propadla a nikdo si nevšiml": "The company car's MOT expired and nobody noticed",
    "po lhůtě": "overdue",
    "Revize stroje je po termínu a protokol nejde najít": "A machine inspection is overdue and the report can't be found",
    "Školení BOZP vyprší dřív, než si na něj někdo vzpomene": "Health and safety training expires before anyone remembers it",
    "za 9 dní": "in 9 days",
    "Brigádník na DPP se blíží k limitu 300 hodin": "A temp on a DPP contract is close to the 300-hour limit",
    "Ukažte mi řešení": "Show me the solution",
    "Lhůtník hlídá revize, STK, školení, pojistky a majetek na jednom místě. Zatím zdarma.": "Lhůtník tracks inspections, MOTs, training, insurance and assets in one place. Free for now.",
    "Přehled ve skutečné aplikaci Lhůtník na mobilu: 1 po lhůtě, 3 se blíží, 3 v pořádku": "Overview in the real Lhůtník app on a phone: 1 overdue, 3 due soon, 3 on track",
    "SMS od Lhůtníku": "Text from Lhůtník",
    "Lhutnik: 3 lhut k reseni, 1 po terminu. Podrobnosti v aplikaci.": "Lhutnik: 3 deadlines to handle, 1 overdue. Details in the app.",

    // solution
    "Na každý z těch problémů má Lhůtník odpověď": "Lhůtník has an answer to each of these",
    "Ráno otevřete jeden přehled a hned vidíte, co je po lhůtě, co se blíží a co je v pořádku.": "Open one overview in the morning and see right away what's overdue, what's coming up and what's fine.",
    "STK propadla a nikdo si nevšiml": "The MOT expired and nobody noticed",
    "Připomene včas": "Reminds you in time",
    "E-mailem nebo SMS 60, 30 a 7 dní předem a v den termínu, dny si nastavíte. Nikdo nemusí nic držet v hlavě.": "By e-mail or text 60, 30 and 7 days ahead and on the day; you choose the days. Nobody has to keep it in their head.",
    "Revize po termínu, protokol nejde najít": "Inspection overdue, report nowhere to be found",
    "Protokol u lhůty, další termín sám": "The report sits with the deadline, the next date sets itself",
    "Přílohy a certifikáty leží u každé lhůty. Po revizi kliknete „Splněno“ a Lhůtník naplánuje další termín. Údaje přečte i z fotky protokolu nebo z PDF.": "Attachments and certificates sit with each deadline. After an inspection you click “Done” and Lhůtník schedules the next one. It can even read the details from a photo or PDF of the report.",
    "Školení a prohlídky vyprší bez povšimnutí": "Training and medical checks expire unnoticed",
    "Ke každému člověku jeho termíny": "Every person has their own dates",
    "Školení, lékařské prohlídky a svěřený majetek u každého zaměstnance, s připomínkou dopředu.": "Training, medical checks and assigned equipment for every employee, with a reminder ahead of time.",
    "DPP přetáhne zákonný limit hodin": "A DPP contract goes over the legal hour limit",
    "Počítá hodiny na dohody": "Counts hours on contracts",
    "U DPP a DPČ sčítá hodiny a upozorní dřív, než se limit překročí.": "Adds up DPP and DPČ hours and warns you before the limit is crossed.",
    "Všechno v Excelu, hlídá to jeden člověk": "Everything in Excel, watched by one person",
    "Šablona pro Váš obor za pár minut": "A template for your industry in minutes",
    "Typické povinnosti oboru i s intervaly jsou předvyplněné. Doplníte jen data a lidi, s prvním nahráním pomůžeme.": "Your industry's typical obligations come pre-filled with their intervals. You add only the dates and people, and we help with the first upload.",

    // trade and role picker
    "Ukázka pro Váš obor a Vaši roli": "A demo for your industry and your role",
    "Obor": "Industry",
    "Jsem": "I am",
    "Vyzkoušet pro": "Try it for",
    "Autoservis": "Car service", "Gastro": "Restaurant", "Stavba": "Construction", "Sklad": "Warehouse", "Kancelář": "Office",
    "autoservis": "a car service", "gastro": "a restaurant", "stavbu": "construction", "sklad": "a warehouse", "kancelář": "an office",
    "Majitel": "Owner", "Manažer": "Manager", "Účetní": "Accountant",
    "Celou firmu vidíte na jedné obrazovce: co je po lhůtě, co se blíží a kdo to má na starosti.": "You see the whole company on one screen: what's overdue, what's coming up and who's in charge.",
    "Vidíte svůj tým: jeho lhůty, lidi a majetek. Po revizi kliknete „Splněno“ a další termín se naplánuje sám.": "You see your team: its deadlines, people and assets. After an inspection you click “Done” and the next date schedules itself.",
    "Dostanete náhled, který Vám majitel povolí, a měsíční podklad hodin na DPP a DPČ pro mzdy.": "You get the view the owner allows, plus a monthly export of DPP and DPČ hours for payroll.",
    "ročně": "yearly", "2 roky": "2 years", "5 let": "5 years", "6 měsíců": "6 months",
    "Na celou obrazovku": "Full screen",
    "Živá ukázka Lhůtníku": "Live Lhůtník demo",
    "Firma i data jsou smyšlené a nic se nikam neposílá. Na mobilu je pohodlnější": "The company and data are made up and nothing is sent anywhere. On a phone it's easier to",
    "otevřít ukázky na celou obrazovku": "open the demos full screen",

    // screenshots
    "Přehled: co je po lhůtě, co se blíží a co je v pořádku": "Overview: what's overdue, coming up and on track",
    "Přehled: po lhůtě, blíží se, v pořádku": "Overview: overdue, due soon, on track",
    "Povinnosti: každá lhůta se stavem a tlačítkem Splnit": "Obligations: every deadline with its status and a Complete button",
    "Povinnosti: stav a jedno kliknutí Splnit": "Obligations: status and one-click Complete",
    "Kalendář: všechny lhůty firmy v měsíci": "Calendar: all the company's deadlines in a month",
    "Kalendář: všechny lhůty v měsíci": "Calendar: all deadlines in a month",
    "Lidé: úvazky HPP a DPP a navázané lhůty": "People: HPP and DPP contracts and their deadlines",
    "Lidé: úvazky a jejich lhůty": "People: contracts and their deadlines",
    "Snímky ze skutečné aplikace Lhůtník na mobilu, ukázková firma Autoservis Novák.": "Screenshots from the real Lhůtník app on a phone, sample company Autoservis Novák.",

    // start
    "Začít": "Get started",
    "Pokud tohle řešíte, vyzkoušejte Lhůtník zdarma": "If this sounds familiar, try Lhůtník for free",
    "Účet si založíte sami za minutu. Bez karty, bez instalace, bez závazků.": "Create your account in a minute. No card, no installation, no commitment.",
    "Pokračovat přes Google": "Continue with Google",
    "Pokračovat přes Apple": "Continue with Apple",
    "Pracovním e-mailem": "With a work e-mail",
    "Zatím zdarma pro celou firmu.": "Free for the whole company for now.",
    "Založíte si účet": "Create an account",
    "Přes Google, Apple nebo pracovní e-mail.": "With Google, Apple or a work e-mail.",
    "Doplníte svoje lhůty": "Add your deadlines",
    "Šablona oboru je předvyplněná, data přečte i z fotky protokolu. S prvním nahráním rádi pomůžeme.": "The industry template is pre-filled and it reads dates from a photo of a report. We're happy to help with the first upload.",
    "Lhůtník hlídá a píše": "Lhůtník watches and writes",
    "Placenou verzi ohlásíme 30 dní předem a přejdete na ni, jen když budete chtít.": "We'll announce the paid version 30 days ahead, and you'll switch only if you want to.",

    // pricing
    "Zatím zdarma pro celou firmu": "Free for the whole company for now",
    "0 Kč": "CZK 0",
    "měsíčně": "a month",
    "Později 250 Kč měsíčně za celou firmu. Než začneme účtovat, dáme Vám vědět 30 dní předem a pokračovat budete, jen když budete chtít.": "Later CZK 250 a month for the whole company. Before we start charging we'll tell you 30 days ahead, and you'll continue only if you want to.",
    "Neomezeně povinností, lidí a majetku": "Unlimited obligations, people and assets",
    "Připomínky e-mailem i SMS v ceně": "E-mail and text reminders included",
    "Šablony podle oboru a čtení z fotky": "Industry templates and reading from photos",
    "Role majitel, manažer a účetní: manažer vidí svůj tým": "Owner, manager and accountant roles: a manager sees their team",
    "Dvoufázové ověření, data každé firmy oddělená": "Two-step verification, each company's data kept separate",
    "Kalendář, přílohy, export do Google Kalendáře": "Calendar, attachments, export to Google Calendar",

    // FAQ
    "Časté otázky": "Frequently asked questions",
    "Musím něco instalovat?": "Do I need to install anything?",
    "Ne. Lhůtník běží v prohlížeči na počítači i na mobilu. Přihlásíte se e-mailem nebo účtem Google či Apple.": "No. Lhůtník runs in the browser on a computer or phone. Sign in with e-mail or a Google or Apple account.",
    "Kolik stojí SMS?": "How much do texts cost?",
    "Připomínky jsou v ceně. Kdyby Vaše firma potřebovala opravdu hodně SMS, domluvíme se předem.": "Reminders are included. If your company needs a really large number of texts, we'll agree on it beforehand.",
    "Jde to propojit s Google Kalendářem?": "Does it connect to Google Calendar?",
    "Ano, lhůty exportujete do Google Kalendáře najednou (soubor .ics) nebo jednotlivě tlačítkem. Obousměrnou synchronizaci zatím nemáme.": "Yes, you export deadlines to Google Calendar all at once (an .ics file) or one by one with a button. Two-way sync isn't available yet.",
    "Jsou moje data v bezpečí?": "Is my data safe?",
    "Data každé firmy jsou oddělená, přístup řídí role a týmy, přihlášení podporuje dvoufázové ověření a přílohy jsou uložené soukromě.": "Each company's data is kept separate, access follows roles and teams, sign-in supports two-step verification, and attachments are stored privately.",
    "Co když skončím?": "What if I stop?",
    "Žádné závazky. Zrušíte kdykoli a svá data si můžete vyexportovat.": "No commitment. Cancel any time and export your data.",
    "Chcete se nejdřív na něco zeptat?": "Want to ask something first?",
    "Napište nám, odpovídáme do druhého dne.": "Write to us; we reply by the next day.",
    "Tento web nepoužívá cookies ani sledování.": "This site uses no cookies or tracking.",

    // demo picker page
    "Ukázky podle oboru": "Demos by industry",
    "Stejná aplikace, jiné povinnosti. Data jsou smyšlená a nic se neukládá.": "Same app, different obligations. The data is made up and nothing is saved.",
    "STK služebních vozů, revize zvedáků a kotle, lékařské prohlídky řidičů, brigádnice na DPP.": "MOTs for company cars, lift and boiler inspections, drivers' medical checks, a temp on a DPP.",
    "HACCP, revize plynu a chlazení, prohlídky pracovníků s potravinami, obsluha na DPP.": "HACCP, gas and refrigeration inspections, food handlers' medical checks, staff on a DPP.",
    "Revize lešení a ručního nářadí, prohlídky stavebních pracovníků, STK dodávky, řidičská oprávnění.": "Scaffolding and power tool inspections, construction workers' medical checks, the van's MOT, driving licences.",
    "Revize VZV a regálů, školení a prohlídky řidičů vozíků, kompletace na DPP.": "Forklift and racking inspections, forklift drivers' training and checks, order picking on a DPP.",
    "Revize elektroinstalace, BOZP a PO, pracovní smlouvy, STK služebního auta, nájem.": "Electrical inspection, health & safety and fire safety, employment contracts, the company car's MOT, the lease.",
    "Otevřít ukázku →": "Open the demo →",

    // demo app
    "Ukázka potřebuje zapnutý JavaScript.": "The demo needs JavaScript turned on.",
    "Ukázkové prostředí": "Demo environment",
    "Vytvořit účet": "Create account",
    "Ukončit demo": "End demo",
    "Přehled": "Overview", "Kalendář": "Calendar", "Povinnosti": "Obligations", "Lidé": "People", "Majetek": "Assets",
    "Záznamy": "Records", "Nastavení firmy": "Company settings",
    "Po lhůtě": "Overdue", "Blíží se": "Due soon", "V pořádku": "On track", "Doplnit datum": "Date missing", "Vše": "All",
    "Nejbližší lhůty": "Next deadlines",
    "Všechny povinnosti →": "All obligations →", "Všechny povinnosti": "All obligations",
    "Označit jako splněné": "Mark as done",
    "Označit jako hotové": "Mark as done",
    "Splněno": "Done",
    "Splnit": "Complete",
    "Upravit": "Edit",
    "Smazat": "Delete",
    "Zatím žádné lhůty": "No deadlines yet",
    "Přidejte povinnost v sekci Povinnosti.": "Add an obligation under Obligations.",
    "Lhůty ukázkové firmy. Zkuste přidat nebo splnit libovolnou položku.": "The sample company's deadlines. Try adding or completing any item.",
    "Nic tu není": "Nothing here",
    "V tomto filtru nemáte žádné povinnosti.": "No obligations in this filter.",
    "Zaměstnanci a brigádníci ukázkové firmy.": "The sample company's employees and temps.",
    "Zatím žádní lidé": "No people yet",
    "Přidejte první osobu, ať máte komu přiřadit lhůty.": "Add the first person so you can assign deadlines.",
    "Vozidla, stroje a vybavení, na která se vážou revize.": "Vehicles, machines and equipment that need inspections.",
    "Zatím žádný majetek": "No assets yet",
    "Přidejte stroj nebo vozidlo, ať k němu můžete navázat revizi.": "Add a machine or vehicle so you can link an inspection to it.",
    "Měsíční přehled všech lhůt ukázkové firmy.": "A monthly view of the sample company's deadlines.",
    "Předchozí měsíc": "Previous month", "Další měsíc": "Next month", "Dnes": "Today",
    "Po": "Mo", "Út": "Tu", "St": "We", "Čt": "Th", "Pá": "Fr", "So": "Sa", "Ne": "Su",
    "Na tento den nic nepřipadá.": "Nothing falls on this day.",
    "Vyberte den": "Pick a day",
    "Klikněte na den v kalendáři a uvidíte lhůty, které na něj připadají.": "Click a day in the calendar to see its deadlines.",
    "Nová povinnost": "New obligation", "Nová osoba": "New person", "Nový majetek": "New asset",
    "Přidat povinnost": "Add obligation", "Přidat osobu": "Add person", "Přidat majetek": "Add asset",
    "Upravit povinnost": "Edit obligation", "Upravit osobu": "Edit person", "Upravit majetek": "Edit asset",
    "Název": "Name", "Další termín": "Next date", "Opakování": "Repeats", "Odpovědná osoba": "Responsible person",
    "Kdo to hlídá": "Who looks after it", "Poznámka": "Note", "Jméno a příjmení": "Full name", "Typ úvazku": "Contract type",
    "Pozice": "Position", "Tým": "Team", "Evidenční číslo": "Registration number", "Umístění": "Location", "Kategorie": "Category",
    "Např. Revize elektroinstalace": "E.g. Electrical inspection", "Např. Automechanik": "E.g. Mechanic", "Např. Dílna": "E.g. Workshop",
    "Např. Vozík paletový": "E.g. Pallet truck", "Např. VO-03": "E.g. VO-03",
    "Bez opakování": "No repeat", "Každé 3 měsíce": "Every 3 months", "Každých 6 měsíců": "Every 6 months", "Každý rok": "Every year",
    "Každé 2 roky": "Every 2 years", "Každých 5 let": "Every 5 years",
    "Zrušit": "Cancel", "Uložit": "Save", "Zavřít": "Close", "Nikdo": "Nobody", "Žádná": "None", "Žádný": "None",
    "Jen v plné verzi": "Full version only",
    "V ukázce si můžete vyzkoušet přehled, kalendář, povinnosti, lidi a majetek. Ostatní části otevře vlastní účet.": "In the demo you can try the overview, calendar, obligations, people and assets. Your own account opens the rest.",
    "Co si v demu vyzkoušet": "What to try in the demo",
    "Klikněte na „Splněno“ a termín se posune o další interval.": "Click “Done” and the date moves on by one interval.",
    "Přidejte si vlastní povinnost s termínem a odpovědnou osobou.": "Add your own obligation with a date and a responsible person.",
    "Upravte lidi a majetek, ať vidíte, jak jdou dohromady.": "Edit people and assets to see how they fit together.",
    "Ukázková data jsou smyšlená a nic se neukládá. Po obnovení stránky začnete znovu.": "The sample data is made up and nothing is saved. Reload the page to start over.",

    // demo data: categories, contract types, roles, places, obligations, assets
    "Školení": "Training", "Lékařská prohlídka": "Medical check", "Řidičské oprávnění": "Driving licence", "Revize zařízení": "Equipment inspection",
    "Požární ochrana": "Fire safety", "Pojištění": "Insurance", "Smlouva": "Contract", "Jiné": "Other", "Vozidlo": "Vehicle",
    "Stroj": "Machine", "Stroje": "Machines", "Požární technika": "Fire equipment", "Brigádník": "Temp", "OSVČ": "Self-employed",
    "HPP": "Full-time", "DPP": "DPP", "DPČ": "DPČ", "DPP do 300 hodin ročně": "DPP up to 300 hours a year",
    "Asistentka": "Assistant", "Automechanik": "Mechanic", "Jednatelka": "Managing director", "Kuchař": "Cook", "Obsluha": "Waiting staff",
    "Obsluha příjmu": "Goods-in operator", "Stavbyvedoucí": "Site manager", "Strojník": "Machine operator", "Vedoucí dílny": "Workshop manager",
    "Vedoucí provozu": "Operations manager", "Vedoucí skladu": "Warehouse manager", "Zedník": "Bricklayer", "Řidič VZV": "Forklift driver",
    "Chodba": "Corridor", "Dílna": "Workshop", "Expedice": "Dispatch", "Hala A": "Hall A", "Hala B": "Hall B", "IT": "IT",
    "Kancelář stavby": "Site office", "Kompletace": "Order picking", "Kuchyně": "Kitchen", "Parkoviště": "Car park", "Provoz": "Operations",
    "Příjem": "Goods-in", "Sál": "Dining room", "Vedení": "Management", "Účetnictví": "Accounting",
    "Aktualizace pracovních smluv": "Update employment contracts", "BOZP školení zaměstnanců": "Staff health & safety training",
    "Bourací kladivo": "Demolition hammer", "Chladicí box": "Cold room", "Hasicí přístroj 6 kg": "Fire extinguisher 6 kg",
    "HACCP – kontrola": "HACCP check", "Kompresor 50 l": "Compressor 50 l", "Konvektomat": "Combi oven", "Lešení rámové": "Frame scaffolding",
    "Lékařská prohlídka – pracovníci s potravinami": "Medical check – food handlers", "Lékařská prohlídka – stavební pracovníci": "Medical check – construction workers",
    "Lékařská prohlídka – řidiči": "Medical check – drivers", "Lékařská prohlídka – řidiči VZV": "Medical check – forklift drivers",
    "Platnost řidičského oprávnění": "Driving licence expiry", "Platnost řidičských oprávnění": "Driving licences expiry",
    "Plynový sporák 6 hořáků": "Gas cooker, 6 burners", "Pojištění odpovědnosti firmy": "Company liability insurance",
    "Prodloužení nájemní smlouvy": "Lease renewal", "Regálový systém": "Racking system",
    "Revize a kontrola VZV (vysokozdvižné vozíky)": "Forklift inspection and check", "Revize a kontrola VZV": "Forklift inspection and check",
    "Revize chladicích zařízení": "Refrigeration inspection", "Revize elektrického ručního nářadí": "Power tool inspection",
    "Revize elektrických instalací": "Electrical installation inspection", "Revize hasicích přístrojů": "Fire extinguisher inspection",
    "Revize lešení": "Scaffolding inspection", "Revize plynového kotle": "Gas boiler inspection", "Revize plynových zařízení": "Gas equipment inspection",
    "Revize regálových systémů": "Racking inspection", "Revize zdvihacích zařízení (zvedáky)": "Lifting equipment inspection (lifts)",
    "Revize manipulační techniky (jeřáby)": "Handling equipment inspection (cranes)", "Školení obsluhy VZV": "Forklift operator training",
    "Školení BOZP – celý tým": "Health & safety training – whole team", "Školení obsluhy VZV (řidiči vozíků)": "Forklift operator training",
    "Školení požární ochrany": "Fire safety training", "STK – služební vozidla": "MOT – company vehicles",
    "STK – Ford Transit": "MOT – Ford Transit", "STK – Škoda Fabia": "MOT – Škoda Fabia", "STK – Škoda Octavia": "MOT – Škoda Octavia",
    "Zvedák dvousloupcový": "Two-post lift", "Server Synology": "Synology server", "Notebook Lenovo ThinkPad": "Lenovo ThinkPad laptop",
  };
  // text that is built around numbers and names
  const RULES = [
    [/^za (\d+) (dny|dní|den)$/, (m, n) => `in ${n} day${n === "1" ? "" : "s"}`],
    [/^přes (\d+) (dny|dní|den)$/, (m, n) => `${n} day${n === "1" ? "" : "s"} overdue`],
    [/^(\d+) lhůt v tomto měsíci$/, (m, n) => `${n} deadline${n === "1" ? "" : "s"} this month`],
    [/^\+(\d+) další$/, (m, n) => `+${n} more`],
    [/^Tým: (.+)$/, (m, x) => `Team: ${tr(x)}`],
    [/^Odpovídá: (.+)$/, (m, x) => `Responsible: ${x}`],
    [/^(\d+) navázaných lhůt$/, (m, n) => `${n} linked deadline${n === "1" ? "" : "s"}`],
    [/^Ukázková firma (.+) · (.+)$/, (m, a, b) => `Sample company ${a} · ${tr(b)}`],
    [/^(.+), ukázka$/, (m, a) => `${a}, demo`],
    [/^Konec dohody DPP – (.+)$/, (m, a) => `End of DPP contract – ${a}`],
    [/^(leden|únor|březen|duben|květen|červen|červenec|srpen|září|říjen|listopad|prosinec) (\d{4})$/, (m, mo, y) =>
      ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][
        ["leden", "únor", "březen", "duben", "květen", "červen", "červenec", "srpen", "září", "říjen", "listopad", "prosinec"].indexOf(mo)] + " " + y],
  ];
  const tr = (s) => {
    const k = s.replace(/\s+/g, " ").trim();
    if (!k) return s;
    let out = EN[k];
    if (out == null) for (const [re, fn] of RULES) { const m = k.match(re); if (m) { out = fn(...m); break; } }
    if (out == null) return s;
    return s.match(/^\s*/)[0] + out + s.match(/\s*$/)[0];
  };

  const saved = (() => { try { return localStorage.getItem(KEY); } catch (e) { return null; } })();
  let lang = saved === "cs" || saved === "en" ? saved
    : (/^(cs|sk)/i.test(navigator.language || "cs") ? "cs" : "en");

  const ORIG = new WeakMap();
  const ATTRS = ["alt", "aria-label", "title", "placeholder"];
  const skip = (el) => el.closest && el.closest("script,style,[data-lang-switch],[data-no-tr]");

  function doText(node) {
    if (!ORIG.has(node)) ORIG.set(node, node.data);
    const cs = ORIG.get(node);
    const want = lang === "en" ? tr(cs) : cs;
    if (node.data !== want) node.data = want;
  }
  function doAttrs(el) {
    for (const a of ATTRS) {
      if (!el.hasAttribute(a)) continue;
      const key = "data-cs-" + a;
      if (!el.hasAttribute(key)) el.setAttribute(key, el.getAttribute(a));
      const cs = el.getAttribute(key), want = lang === "en" ? tr(cs) : cs;
      if (el.getAttribute(a) !== want) el.setAttribute(a, want);
    }
  }
  function walk(root) {
    if (root.nodeType === 3) { if (!skip(root.parentElement)) doText(root); return; }
    if (root.nodeType !== 1 || skip(root)) return;
    doAttrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: (n) => (n.nodeType === 1 ? (skip(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) : NodeFilter.FILTER_ACCEPT),
    });
    for (let n = w.nextNode(); n; n = w.nextNode()) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
  }
  function head() {
    const t = document.querySelector("title");
    if (t) { if (!t.dataset.cs) t.dataset.cs = t.textContent; document.title = lang === "en" ? tr(t.dataset.cs) : t.dataset.cs; }
    const d = document.querySelector('meta[name="description"]');
    if (d) { if (!d.dataset.cs) d.dataset.cs = d.content; d.content = lang === "en" ? tr(d.dataset.cs) : d.dataset.cs; }
    document.documentElement.lang = lang;
  }
  function switches() {
    document.querySelectorAll("[data-lang-switch]").forEach((box) => {
      if (!box.firstChild) {
        box.classList.add("lang-sw");
        box.setAttribute("role", "radiogroup");
        box.setAttribute("aria-label", "Jazyk / Language");
        box.innerHTML = '<button type="button" role="radio" lang="cs" aria-label="Čeština">CS</button><button type="button" role="radio" lang="en" aria-label="English">EN</button>';
        box.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => set(b.lang)));
      }
      box.querySelectorAll("button").forEach((b) => b.setAttribute("aria-checked", String(b.lang === lang)));
    });
  }
  function apply() {
    head();
    if (document.body) walk(document.body);
    switches();
    document.querySelectorAll("iframe").forEach((f) => { try { f.contentWindow.LhLang && f.contentWindow.LhLang.set(lang, true); } catch (e) { /* other site */ } });
    window.dispatchEvent(new CustomEvent("lhlang", { detail: lang }));
  }
  function set(next, quiet) {
    if (next !== "cs" && next !== "en") return;
    lang = next;
    if (!quiet) { try { localStorage.setItem(KEY, next); } catch (e) { /* this visit only */ } }
    apply();
  }
  window.LhLang = { set, get lang() { return lang; }, tr: (s) => (lang === "en" ? tr(s) : s) };

  const css = document.createElement("style");
  css.textContent = ".lang-sw{display:inline-flex;flex:none;gap:2px;padding:2px;border:1px solid rgba(20,40,38,.16);border-radius:999px;background:rgba(255,255,255,.7)}" +
    ".lang-sw button{min-width:40px;min-height:32px;padding:0 10px;border:0;border-radius:999px;background:transparent;color:#5b6b69;font:600 13px/1 inherit;font-family:inherit;cursor:pointer}" +
    ".lang-sw button[aria-checked=true]{background:#13796f;color:#fff}.lang-sw button:focus-visible{outline:2px solid #13796f;outline-offset:2px}";
  document.head.appendChild(css);

  const start = () => {
    apply();
    new MutationObserver((ms) => {
      for (const m of ms) m.addedNodes.forEach((n) => { if (lang === "en") walk(n); if (n.nodeType === 1 && (n.matches("[data-lang-switch]") || n.querySelector("[data-lang-switch]"))) switches(); });
    }).observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
