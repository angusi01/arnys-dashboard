/* ============================================================
   ARNYS — STATIC DATA STORE
   All plan data from v2 plan + prospectus
   ============================================================ */

// ——— DEFAULT CONFIG (persisted to localStorage, overridable in Settings) ———
const ARNYS_DEFAULTS = {
  openrouterKey: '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',
  selectedModel: 'meta-llama/llama-3.3-70b-instruct:free',
  fxRate: 0.570,
  arrivalDate: '2027-03-01'
};

const ARNYS_DATA = {

  // ——— GO / PAUSE / KILL ———
  goConditions: [
    { id: 'g1', text: 'A credible legal pathway exists for all 3 founders (or at minimum for the operating structure intended).', status: 'pending', notes: '' },
    { id: 'g2', text: 'Group can realistically reach workable or comfortable funding threshold (€24k+ combined).', status: 'pending', notes: '' },
    { id: 'g3', text: 'Tropea-belt residential and commercial options still fit the modeled economics.', status: 'pending', notes: '' },
    { id: 'g4', text: 'Grant support remains possible even if not guaranteed (Resto al Sud still open).', status: 'pending', notes: '' },
  ],
  pauseConditions: [
    { id: 'p1', text: "Legal route is unclear OR Nick's heritage route is unresolved and visa quota timing is uncertain.", status: 'pending', notes: '' },
    { id: 'p2', text: 'Group cash pool looks likely to stall below the workable range (~€24,220).', status: 'pending', notes: '' },
    { id: 'p3', text: 'No remotely credible trade site has emerged from remote scouting.', status: 'pending', notes: '' },
  ],
  killConditions: [
    { id: 'k1', text: 'Immigration turns out materially harder than assumed for 2+ founders.', status: 'pending', notes: '' },
    { id: 'k2', text: 'Group cannot fund pre-grant setup and runway without financial stress.', status: 'pending', notes: '' },
    { id: 'k3', text: 'Actual site economics make year-one trading model structurally negative even in a reasonable peak season.', status: 'pending', notes: '' },
  ],

  // ——— TASKS — CRITICAL PATH ———
  criticalTasks: [
    { id: 'ct1', title: 'Engage Italian immigration lawyer', owner: 'Nick', priority: 'critical', deadline: 'Jun 2026', done: false, notes: "Audit Nick's jure sanguinis chain first" },
    { id: 'ct2', title: 'Obtain Codice Fiscale (all 3)', owner: 'Nick', priority: 'critical', deadline: 'Jun 2026', done: false, notes: 'Via Italian Consulate Sydney/Melbourne' },
    { id: 'ct3', title: 'Apostille Australian documents via DFAT', owner: 'Nick', priority: 'high', deadline: 'Aug 2026', done: false, notes: 'Passports, degrees, birth certs, police checks — takes weeks' },
    { id: 'ct4', title: 'Apply Lavoro Autonomo visa (Angus + Ryan)', owner: 'Angus', priority: 'critical', deadline: 'Sep 2026', done: false, notes: 'Decreto Flussi quota: 650/yr nationally. Submit same window.' },
    { id: 'ct5', title: 'Angus: HECS balance + ATO departure advice', owner: 'Angus', priority: 'high', deadline: 'Jul 2026', done: false, notes: 'HECS does not pause overseas. Get current balance + repayment model.' },
    { id: 'ct6', title: 'Services Australia: Certificate of Coverage', owner: 'All', priority: 'high', deadline: 'Aug 2026', done: false, notes: 'Bilateral social security agreement — prevents double contributions' },
    { id: 'ct7', title: 'Remote scouting: commercial units Tropea', owner: 'Angus', priority: 'medium', deadline: 'Oct 2026', done: false, notes: 'Idealista, Immobiliare.it — filter affitto commercial' },
    { id: 'ct8', title: 'Engage Calabria commercialista', owner: 'Angus', priority: 'high', deadline: 'Nov 2026', done: false, notes: 'Hospitality + foreign founder experience. Request fee quotes.' },
    { id: 'ct9', title: 'Financial model → business-plan format', owner: 'Angus', priority: 'high', deadline: 'Dec 2026', done: false, notes: 'Invitalia template required for Resto al Sud submission' },
    { id: 'ct10', title: 'Angus: resign from Youi', owner: 'Angus', priority: 'critical', deadline: 'Before grant approval', done: false, notes: 'Resto al Sud requires NO permanent employment at approval time' },
  ],

  // ——— TASKS — ANGUS ———
  angusTasks: [
    { id: 'a1', title: 'Build master tracker (tasks, budgets, deadlines, documents)', owner: 'Angus', priority: 'critical', deadline: 'May 2026', done: false },
    { id: 'a2', title: 'InspectIQ: assess income continuity from Italy', owner: 'Angus', priority: 'high', deadline: 'Jun 2026', done: false, notes: 'Confirm AU clients OK with Italian-based contractor' },
    { id: 'a3', title: 'HECS balance + ATO non-resident advice', owner: 'Angus', priority: 'critical', deadline: 'Jun 2026', done: false },
    { id: 'a4', title: 'ATO: notify change of tax residency', owner: 'Angus', priority: 'high', deadline: 'Before departure', done: false, notes: 'Lodge non-resident return for departure year. CGT event I1 check.' },
    { id: 'a5', title: 'Lavoro Autonomo visa application', owner: 'Angus', priority: 'critical', deadline: 'Sep 2026', done: false, notes: 'Allow 3-6 months. Premises address + Comune clearance required first.' },
    { id: 'a6', title: 'Research commercial premises Tropea belt', owner: 'Angus', priority: 'medium', deadline: 'Ongoing', done: false, notes: 'Idealista.it, Immobiliare.it, local Facebook groups' },
    { id: 'a7', title: 'Convert v2 financial model → business plan workbook', owner: 'Angus', priority: 'high', deadline: 'Dec 2026', done: false, notes: 'Must be in Invitalia template format for Resto al Sud' },
    { id: 'a8', title: 'Resign from Youi (coordinate with grant approval timing)', owner: 'Angus', priority: 'critical', deadline: 'Before grant approval', done: false },
    { id: 'a9', title: 'Set up SPID (on arrival)', owner: 'Angus', priority: 'high', deadline: 'Week 1 in Italy', done: false, notes: 'Via Poste Italiane or authorised provider. Required for Invitalia.' },
    { id: 'a10', title: 'Register personal Partita IVA (InspectIQ)', owner: 'Angus', priority: 'high', deadline: 'Month 1 in Italy', done: false, notes: 'Get commercialista advice on Forfettario vs SRLs shareholding conflict first' },
  ],

  // ——— TASKS — RYAN ———
  ryanTasks: [
    { id: 'r1', title: 'Define menu scope: coffee, food, drinks', owner: 'Ryan', priority: 'high', deadline: 'Jun 2026', done: false, notes: 'Lean format. No full kitchen. Espresso + pastries + cold drinks + simple food.' },
    { id: 'r2', title: 'Draft equipment list: essential vs nice-to-have', owner: 'Ryan', priority: 'high', deadline: 'Jul 2026', done: false, notes: 'Used 2-group espresso machine, grinder, display fridge, prep bench, oven' },
    { id: 'r3', title: 'Validate 3-founder daytime-only operations model', owner: 'Ryan', priority: 'medium', deadline: 'Aug 2026', done: false },
    { id: 'r4', title: 'Map supplier categories (coffee, dairy, produce, drinks)', owner: 'Ryan', priority: 'medium', deadline: 'Sep 2026', done: false },
    { id: 'r5', title: 'HACCP certification research (Italian language course)', owner: 'Ryan', priority: 'high', deadline: 'Oct 2026', done: false, notes: 'HACCP courses typically Italian only. All food handlers must complete.' },
    { id: 'r6', title: 'Site condition checklist for commercial unit inspection', owner: 'Ryan', priority: 'medium', deadline: 'Nov 2026', done: false },
    { id: 'r7', title: 'Service flow design: 3-person morning/midday operations', owner: 'Ryan', priority: 'medium', deadline: 'Dec 2026', done: false },
    { id: 'r8', title: 'HACCP training (on arrival)', owner: 'Ryan', priority: 'critical', deadline: 'Before opening', done: false, notes: 'Cannot open food venue without HACCP certification. Book in advance.' },
  ],

  // ——— TASKS — NICK ———
  nickTasks: [
    { id: 'n1', title: 'Collect family documents: birth/marriage/naturalisation records', owner: 'Nick', priority: 'critical', deadline: 'May 2026', done: false, notes: 'Need full Italian ancestor chain. Any naturalisation date is crucial.' },
    { id: 'n2', title: 'Engage Italian immigration lawyer — heritage audit', owner: 'Nick', priority: 'critical', deadline: 'Jun 2026', done: false, notes: 'Single most important first step. Determine chain validity.' },
    { id: 'n3', title: 'Compile group document pack (all 3 founders)', owner: 'Nick', priority: 'high', deadline: 'Jul 2026', done: false, notes: 'Passports, birth certs, degrees, police checks, apostilles' },
    { id: 'n4', title: 'Codice Fiscale applications (all 3)', owner: 'Nick', priority: 'critical', deadline: 'Jun 2026', done: false, notes: 'Via Italian Consulate in Australia before departure' },
    { id: 'n5', title: 'Coordinate DFAT apostilles', owner: 'Nick', priority: 'high', deadline: 'Aug 2026', done: false, notes: 'Takes weeks. Start early. All official AU docs need apostille.' },
    { id: 'n6', title: 'Permesso di Soggiorno — file within 8 days of arrival', owner: 'Nick', priority: 'critical', deadline: 'Day 8 in Italy', done: false, notes: 'Via Portale Immigrazione (post office kit). Non-negotiable deadline.' },
    { id: 'n7', title: 'Anagrafe registration — within 20 days of arrival', owner: 'Nick', priority: 'critical', deadline: 'Day 20 in Italy', done: false, notes: 'Register at local anagrafe in Parghelia or Zambrone.' },
    { id: 'n8', title: 'PEC email setup (all 3 founders)', owner: 'Nick', priority: 'high', deadline: 'Month 1 in Italy', done: false, notes: 'Posta Elettronica Certificata. Required for all formal Italian communications. Via Aruba, Legalmail, Namirial.' },
    { id: 'n9', title: 'Digital signature (firma digitale) — all 3 founders', owner: 'Nick', priority: 'high', deadline: 'Month 1 in Italy', done: false, notes: 'Required for Invitalia portal and business filings.' },
  ],

  // ——— DOCUMENTS ———
  documents: [
    { id: 'd1', name: 'Passport (valid)', owner: 'All', apostille: false, status: 'owned' },
    { id: 'd2', name: 'Birth certificate', owner: 'All', apostille: true, status: 'owned' },
    { id: 'd3', name: 'Police check (AFP)', owner: 'All', apostille: true, status: 'pending' },
    { id: 'd4', name: 'University degree / qualifications', owner: 'Angus', apostille: true, status: 'owned' },
    { id: 'd5', name: 'Italian ancestor birth certificate', owner: 'Nick', apostille: true, status: 'pending' },
    { id: 'd6', name: 'Italian ancestor marriage certificate', owner: 'Nick', apostille: true, status: 'pending' },
    { id: 'd7', name: 'Italian ancestor naturalisation record (critical)', owner: 'Nick', apostille: false, status: 'pending' },
    { id: 'd8', name: 'Codice Fiscale', owner: 'All', apostille: false, status: 'pending' },
    { id: 'd9', name: 'Certificate of Coverage (Services Australia)', owner: 'All', apostille: false, status: 'pending' },
    { id: 'd10', name: 'Proof of funds / bank statements', owner: 'All', apostille: false, status: 'pending' },
    { id: 'd11', name: 'ATO departure advice letter', owner: 'Angus', apostille: false, status: 'pending' },
    { id: 'd12', name: 'Health insurance evidence', owner: 'All', apostille: false, status: 'pending' },
  ],

  // ——— EQUIPMENT ———
  equipment: [
    { id: 'eq1', name: '2-group espresso machine (used commercial)', category: 'Coffee', priority: 'Essential', cost: 3500, source: 'Used equipment dealer / eBay Italy' },
    { id: 'eq2', name: 'Commercial espresso grinder', category: 'Coffee', priority: 'Essential', cost: 800, source: 'Used' },
    { id: 'eq3', name: 'Display fridge (pastries/drinks)', category: 'Food service', priority: 'Essential', cost: 1200, source: 'New or used' },
    { id: 'eq4', name: 'Under-counter drinks fridge', category: 'Beverages', priority: 'Essential', cost: 600, source: 'Used' },
    { id: 'eq5', name: 'Prep bench (stainless)', category: 'Food service', priority: 'Essential', cost: 400, source: 'Used restaurant supply' },
    { id: 'eq6', name: 'Countertop oven / pastry warmer', category: 'Food service', priority: 'Essential', cost: 500, source: 'New' },
    { id: 'eq7', name: 'POS system (tablet + receipt printer)', category: 'Tech', priority: 'Essential', cost: 600, source: 'Square / SumUp Italy' },
    { id: 'eq8', name: 'Outdoor terrace tables + chairs (6 sets)', category: 'Furniture', priority: 'Essential', cost: 1200, source: 'Local furniture supplier' },
    { id: 'eq9', name: 'Indoor seating (4 tables)', category: 'Furniture', priority: 'Essential', cost: 800, source: 'Local' },
    { id: 'eq10', name: 'Water filtration unit (espresso quality)', category: 'Coffee', priority: 'High', cost: 350, source: 'Specialist supplier' },
    { id: 'eq11', name: 'Coffee knock box, tamper, accessories', category: 'Coffee', priority: 'Essential', cost: 150, source: 'Online' },
    { id: 'eq12', name: 'Signage + menu boards', category: 'Branding', priority: 'High', cost: 500, source: 'Local print shop' },
    { id: 'eq13', name: 'WiFi router (public + POS)', category: 'Tech', priority: 'Essential', cost: 120, source: 'Local electronics' },
    { id: 'eq14', name: 'Blender (smoothies/frappé)', category: 'Beverages', priority: 'Nice-to-have', cost: 200, source: '' },
    { id: 'eq15', name: 'Juicer', category: 'Beverages', priority: 'Nice-to-have', cost: 150, source: '' },
  ],

  // ——— MENU SCOPE ———
  menuSections: [
    {
      title: 'Coffee & Hot Drinks',
      items: ['Espresso', 'Doppio', 'Macchiato', 'Cappuccino', 'Flat White', 'Long Black', 'Latte', 'Cortado', 'Iced Coffee', 'Caffè Freddo', 'Hot Chocolate']
    },
    {
      title: 'Pastries & Light Food',
      items: ['Cornetti (plain, jam, cream)', 'Brioche', 'Tramezzini (pressed rolls)', 'Toasted panini', 'Focaccia slices', 'Daily pastry', 'Granita (summer)']
    },
    {
      title: 'Cold Drinks & Beer',
      items: ['Still / sparkling water', 'Soft drinks', 'Fresh orange juice', 'Iced tea', 'Aperol Spritz (peak)', 'Local beer (cold)', 'Prosecco (summer)']
    },
    {
      title: 'Aussie Specials',
      items: ['Dampa twisties (signature)', 'Vegemite toast (novelty)', 'Flat white (point of difference)', 'Anzac biscuits (seasonal)']
    }
  ],

  // ——— SUPPLIERS ———
  suppliers: [
    { icon: '☕', name: 'Coffee roaster', note: 'Source local Calabrian or premium Sicilian. Establish direct wholesale account.', priority: 'Critical' },
    { icon: '🥐', name: 'Pastry / cornetti supplier', note: 'Local forno (bakery). Daily delivery or bake fresh. Relationship-based.', priority: 'Critical' },
    { icon: '🥛', name: 'Dairy (milk, cream)', note: 'Local distributor. Whole milk for espresso. Volume discount once established.', priority: 'Critical' },
    { icon: '🍺', name: 'Beer & beverages', note: 'Conad / Eurospin wholesale or local beverage distributor. IVA 22% on alcohol.', priority: 'High' },
    { icon: '🧀', name: 'Cold cuts & deli for tramezzini', note: 'Local macelleria or distributor. Prosciutto, salami, provolone.', priority: 'High' },
    { icon: '🧴', name: 'Cleaning & consumables', note: 'Monthly order. Local supermarket or cash-and-carry (Metro).', priority: 'Medium' },
  ],

  // ——— HERITAGE STEPS ———
  heritageSteps: [
    { num: 1, title: 'Identify the Italian ancestor', desc: 'Full name, birth date/place in Italy, emigration date to Australia. This is the start of the jure sanguinis chain.' },
    { num: 2, title: 'Locate the naturalisation record (CRITICAL)', desc: 'The key question: did the Italian ancestor naturalise as an Australian citizen BEFORE or AFTER the birth of the next generation in the chain? Naturalisation BEFORE breaks the chain — no citizenship passes through.' },
    { num: 3, title: 'Trace each generation in the chain', desc: "Every person between the Italian ancestor and Nick must have been born before their parent naturalised as a foreign citizen. The chain can pass through females since 1948 under Constitutional Court rulings." },
    { num: 4, title: 'Collect all civil documents', desc: 'Birth, death, and marriage certificates for each generation. Italian comune records, Australian Registry of Births Deaths and Marriages, Archives New South Wales, etc.' },
    { num: 5, title: 'Engage Italian immigration lawyer', desc: "Do not attempt jure sanguinis without specialist legal review. The lawyer will confirm the chain's validity, identify gaps, and advise on the municipality consulate process (either in Australia or Italy)." },
    { num: 6, title: 'Outcome: citizenship or fallback', desc: "If the chain is valid → Nick files for citizenship by descent, bypassing visa quota entirely. If the chain is broken → Nick applies via Lavoro Autonomo like Angus and Ryan. Know this answer before any visa decision." },
  ],

  // ——— ARRIVAL CHECKLIST ———
  arrivalChecklist: [
    { label: 'Register at local Anagrafe', note: 'Within 20 days of arrival. Not 90.', status: 'upcoming' },
    { label: 'Apply for Permesso di Soggiorno', note: 'Within 8 days via Portale Immigrazione post office kit.', status: 'upcoming' },
    { label: 'Set up SPID (digital identity)', note: 'Via Poste Italiane. Required for Invitalia, government portals.', status: 'upcoming' },
    { label: 'Set up PEC email', note: 'Posta Elettronica Certificata. Via Aruba/Legalmail/Namirial. Required for all formal Italian comms.', status: 'upcoming' },
    { label: 'Obtain firma digitale (digital signature)', note: 'Required for business filings and Invitalia portal.', status: 'upcoming' },
    { label: 'Open Italian bank account', note: 'Bring Codice Fiscale + passport + Permesso di Soggiorno. Unicredit / Intesa / BancoPosta.', status: 'upcoming' },
    { label: 'Angus: Register Partita IVA personally', note: 'Only if continuing InspectIQ/consulting. Get commercialista advice on Forfettario vs SRLs conflict first.', status: 'upcoming' },
  ],

  // ——— GRANT CHECKLIST ———
  grantChecklist: [
    { label: 'Age 18–55 at application (all 3 founders)', note: 'Born 2001/2002 — all qualify.', status: 'complete' },
    { label: 'Resident in Calabria OR relocating within 120 days of approval', note: 'March 2027 arrival → apply April/May 2027.', status: 'upcoming' },
    { label: 'No active business as of 21 June 2017', note: 'Arnys SRLs is new. InspectIQ in Italy is new activity.', status: 'pending' },
    { label: 'No prior national self-employment subsidy in last 3 years', note: 'Verify individually. None known.', status: 'pending' },
    { label: 'No permanent employment contract at time of application', note: 'Angus MUST resign from Youi before/at approval. Critical.', status: 'pending' },
    { label: 'SPID + PEC + firma digitale operational', note: 'Required for Invitalia portal submission.', status: 'upcoming' },
    { label: 'Italian company (SRLs) incorporated', note: 'Must exist before application. Camera di Commercio VV.', status: 'upcoming' },
    { label: 'Business plan in Invitalia template', note: 'With financial projections and eligible cost breakdown.', status: 'pending' },
    { label: 'Supplier quotes/invoices for eligible costs', note: 'Fit-out, equipment, IT systems. Not VAT, not consultancy.', status: 'pending' },
  ],

  // ——— GRANT APPLICATION STEPS ———
  grantSteps: [
    { num: 1, title: 'Arrive + establish Calabrian residency', desc: 'Register at Anagrafe within 20 days. Must be resident in eligible southern region (Calabria qualifies).' },
    { num: 2, title: 'Set up SPID + PEC + firma digitale', desc: 'All three required to access the Invitalia portal. Cannot submit without them.' },
    { num: 3, title: 'Open Italian business bank account', desc: 'Grant disbursement cannot be made to foreign accounts. Italian account required.' },
    { num: 4, title: 'Incorporate Arnys SRLs', desc: 'Via notaio. Register with Camera di Commercio Vibo Valentia. Obtain company Partita IVA (ATECO 56.10.30).' },
    { num: 5, title: 'Obtain supplier quotes for eligible expenditure', desc: 'Fit-out, equipment, IT. Must match the spending plan in the business plan. VAT, consultancy, and wages are NOT eligible.' },
    { num: 6, title: 'Prepare business plan in Invitalia template', desc: 'Financial projections, market analysis, team details, investment budget. Angus leads this. Commercialista should review.' },
    { num: 7, title: 'Submit via Invitalia portal', desc: 'Rolling (no fixed deadline — until funds exhausted). Earlier is better. Applications evaluated in chronological order within 60 days.' },
    { num: 8, title: 'Await evaluation (up to 60 days)', desc: 'Invitalia may request additional documents. Have all paperwork ready to respond fast.' },
    { num: 9, title: 'Approval → commence eligible spend', desc: 'Once approved, begin committing the agreed expenditure. Keep all invoices and receipts.' },
    { num: 10, title: 'Disbursement', desc: '50% non-repayable grant + 50% zero-interest 8-year loan (2-year pre-amortisation). Expect 4–8 months total from submission to cash in account.' },
  ],

  // ——— TIMELINE ITEMS ———
  timelineItems: [
    { date: 'Apr 2026', title: 'Plan v2 + Prospectus Complete', desc: 'Arnys plan finalised. This dashboard built.', dot: 'dot-done' },
    { date: 'May–Jun 2026', title: 'Immigration Lawyer Engaged', desc: "Nick: family heritage audit begins. Angus + Ryan: Lavoro Autonomo pathway confirmed.", dot: 'dot-current' },
    { date: 'Jun–Jul 2026', title: 'HECS + ATO + Services Australia', desc: 'All founders: HECS balances, ATO departure advice, Certificate of Coverage.', dot: 'dot-current' },
    { date: 'Aug 2026', title: 'DFAT Apostilles Complete', desc: 'All required Australian documents apostilled. Codice Fiscale applications lodged.', dot: 'dot-upcoming' },
    { date: 'Sep 2026', title: 'Lavoro Autonomo Visa Applications', desc: 'Angus + Ryan submit at Italian Consulate. Must match Decreto Flussi quota window.', dot: 'dot-critical' },
    { date: 'Oct–Dec 2026', title: 'Commercialista Engaged', desc: 'Calabria-based accountant with hospitality + foreign founder experience. Business plan preparation begins.', dot: 'dot-upcoming' },
    { date: 'Dec 2026 – Feb 2027', title: 'Business Plan Finalised', desc: 'Invitalia-format plan, financial projections, equipment quotes ready for grant submission.', dot: 'dot-upcoming' },
    { date: 'Mar 2027', title: '✈ ARRIVAL — Tropea Belt', desc: 'Founders arrive. Settle into Parghelia/Zambrone. Register Anagrafe. Permesso di Soggiorno (day 8).', dot: 'dot-critical' },
    { date: 'Mar–Apr 2027', title: 'SPID + PEC + Bank Account + SRLs', desc: 'All admin infrastructure in place. SRLs incorporated via notaio.', dot: 'dot-upcoming' },
    { date: 'Apr 2027', title: 'Commercial Lease Signed', desc: 'Tropea unit secured (reviewed by Italian lawyer before signing). Fit-out begins.', dot: 'dot-upcoming' },
    { date: 'Apr–May 2027', title: 'Invitalia Application Submitted', desc: 'Resto al Sud application via portal. HACCP plan and licences in progress.', dot: 'dot-upcoming' },
    { date: 'Late May 2027', title: '☕ ARNYS SOFT OPENS', desc: 'Limited hours, test offer, build local awareness. No revenue pressure.', dot: 'dot-upcoming' },
    { date: 'Jul–Aug 2027', title: 'First Peak Season', desc: 'Full operations. Target €350/day. Make-or-break revenue months.', dot: 'dot-upcoming' },
    { date: 'Autumn 2027', title: 'Grant Disbursement Expected', desc: 'Invitalia approval → cash arrives. Invest in fit-out upgrades + equipment.', dot: 'dot-upcoming' },
    { date: 'Winter 2027–28', title: 'Reduced Hours + Year 2 Planning', desc: 'Remote work top-up. €3,126 year 1 surplus as base for year 2 improvements.', dot: 'dot-upcoming' },
  ],

  // ——— PRE-DEPARTURE TIMELINE ———
  preDeparture: [
    { date: 'Now (Apr 2026)', title: 'Heritage audit + immigration lawyer', desc: "Nick's jure sanguinis chain — single most important first action.", dot: 'dot-current' },
    { date: 'May–Jun 2026', title: 'ATO + HECS + Codice Fiscale', desc: 'HECS balance from ATO. Codice Fiscale at Italian Consulate.', dot: 'dot-upcoming' },
    { date: 'Jun–Aug 2026', title: 'Apostilles via DFAT', desc: 'Birth certs, degrees, police checks, passports. Allow 4-6 weeks minimum.', dot: 'dot-upcoming' },
    { date: 'Sep 2026', title: 'Lavoro Autonomo visa lodgement', desc: 'Premises clearance from Comune/Camera di Commercio required first.', dot: 'dot-critical' },
    { date: 'Oct–Dec 2026', title: 'Remote commercial scouting', desc: 'Tropea commercial units online. Shortlist 3-5 candidates with site-visit potential.', dot: 'dot-upcoming' },
    { date: 'Dec 2026', title: 'Business plan complete', desc: 'Invitalia template, financial model, equipment quotes.', dot: 'dot-upcoming' },
    { date: 'Jan–Feb 2027', title: 'Final preparations + departure fund locked', desc: 'Each founder at minimum $20k AUD. Group fund >€24,220.', dot: 'dot-upcoming' },
    { date: 'Mar 2027', title: 'Depart Australia', desc: 'March is the ideal arrival window. Allows setup before May shoulder season begins.', dot: 'dot-critical' },
  ],

  // ——— SETUP BUDGET ———
  setupBudget: [
    { item: 'Lease deposit + first month', low: 1500, high: 2500, working: 2000 },
    { item: 'Fit-out and light refurbishment', low: 5000, high: 9000, working: 7000 },
    { item: 'Core equipment (espresso, fridge, prep)', low: 10000, high: 15000, working: 12000 },
    { item: 'Seating and outdoor furniture', low: 2000, high: 4000, working: 3000 },
    { item: 'Legal/company/compliance/HACCP', low: 2000, high: 3500, working: 2750 },
    { item: 'Opening stock', low: 2500, high: 3500, working: 3000 },
  ],

  // ——— VISA PATHWAYS ———
  visaPathways: [
    {
      title: 'Lavoro Autonomo — Article 26, TUI',
      recommended: true,
      badge: 'Recommended — Angus + Ryan',
      body: 'Best fit for non-EU founders opening a commercial business. Requires prior authorisation from Camera di Commercio, proof of funds (~€8,500/year personal income), suitable accommodation. Subject to Decreto Flussi quota (650/year nationally — can fill on day 1). Apply at Italian Consulate in Australia. Timeline: 3–6 months. KEY: premises address + Comune clearance required BEFORE visa application.'
    },
    {
      title: 'Jure Sanguinis (Citizenship by Descent)',
      recommended: false,
      badge: 'Nick — if chain is valid',
      body: 'Bypasses visa/quota system entirely. Italian citizenship by descent through Italian ancestors. Chain breaks if ancestor naturalised as foreign citizen before birth of next generation. Engage immigration lawyer immediately to audit the chain. Does NOT automatically help Angus or Ryan.'
    },
    {
      title: 'Digital Nomad Visa',
      recommended: false,
      badge: 'Angus only — transitional',
      body: 'Only applicable if earning income remotely from non-Italian clients. Angus may use this as an initial entry mechanism if InspectIQ generates qualifying remote income. Get specific legal advice on whether the café role breaks this visa condition. NOT the primary vehicle for running an Italian café.'
    },
    {
      title: 'Italia Startup Visa (ISV)',
      recommended: false,
      badge: 'If Arnys qualifies as innovative startup',
      body: 'Only viable if Arnys is structured as an "innovative startup" registered in MIMIT special section. A standard café does not qualify. A tech-enabled café (app ordering, proprietary software) MAY qualify — relevant given Angus\'s SaaS background. Requires €50k/founder liquid capital + ≥15% R&D spend. Faster (30-day Nulla Osta) but harder to qualify.'
    }
  ],
};

// ——— RUNTIME STATE (seeded from ARNYS_DEFAULTS; config fields overridden by bootstrapConfig() in app.js) ———
window.ARNYS_STATE = {
  goGates: {
    go: ARNYS_DATA.goConditions.map(c => ({ ...c })),
    pause: ARNYS_DATA.pauseConditions.map(c => ({ ...c })),
    kill: ARNYS_DATA.killConditions.map(c => ({ ...c })),
  },
  tasks: {
    critical: ARNYS_DATA.criticalTasks.map(c => ({ ...c })),
    angus: ARNYS_DATA.angusTasks.map(c => ({ ...c })),
    ryan: ARNYS_DATA.ryanTasks.map(c => ({ ...c })),
    nick: ARNYS_DATA.nickTasks.map(c => ({ ...c })),
  },
  docs: ARNYS_DATA.documents.map(d => ({ ...d })),
  equipment: ARNYS_DATA.equipment.map(e => ({ ...e })),
  fxRate: ARNYS_DEFAULTS.fxRate || 0.570,
  arrivalDate: ARNYS_DEFAULTS.arrivalDate || '2027-03-01',
  chatHistory: [],
};

function saveState() {
  // In-memory only — state lives in window.ARNYS_STATE for this session
}
