(() => {
  "use strict";

  const STORAGE_KEY = "hospital-pharmacy-mastery-state-v1";

  const units = [
    { number: "1", title: "Hospital and Hospital Pharmacy Organisation" },
    { number: "2", title: "Budget and Hospital Drug Policy" },
    { number: "3", title: "Hospital Pharmacy Services" },
    { number: "4", title: "Manufacture of Pharmaceutical Preparations" },
    { number: "5", title: "Continuing Professional Development Programs" }
  ];

  const unitTitle = Object.fromEntries(units.map((unit) => [unit.number, unit.title]));

  const topicSeeds = [
    {
      id: "hospital-organisation-functions",
      unit: "1",
      title: "Hospital - its Organisation and functions",
      subtopics: ["Organisation", "Functions", "Staff and service coordination"],
      definition: "A hospital is a planned health care institution where departments, staff, infrastructure, records, medicines, and services are arranged to diagnose, treat, prevent disease, rehabilitate patients, and educate people.",
      core: "clear organisation helps every department know its duty, patient flow, communication route, and safety responsibility.",
      why: "without organisation, patients wait longer, medicines reach late, records become confused, and errors become more likely.",
      workflow: ["Identify the patient need", "Guide the patient to the correct department", "Use staff and infrastructure in a planned way", "Coordinate pharmacy, ward, laboratory, and support services", "Review workload statistics and improve service"],
      realLife: "It is like a well-run public service office where each counter has a defined duty and the visitor is moved to the right place without confusion.",
      hospital: "In an emergency case, the casualty unit, laboratory, pharmacy, ward, and billing section must work in order so treatment starts quickly.",
      mistakes: ["Writing only a textbook definition", "Forgetting patient care functions", "Ignoring staff, infrastructure, and workload statistics"],
      keywords: ["Hospital", "Organisation", "Functions", "Staff", "Infrastructure", "Workload statistics"]
    },
    {
      id: "hospital-pharmacy-organisation-management",
      unit: "1",
      title: "Hospital pharmacy - Organisation and management",
      subtopics: ["Organisation", "Management", "Hospital pharmacy services"],
      definition: "Hospital pharmacy organisation and management is the planned arrangement of pharmacy staff, space, stock, records, procedures, finance, and service responsibilities inside a hospital.",
      core: "the hospital pharmacy must receive medicines, store them safely, issue them correctly, support wards, maintain records, and guide safe medicine use.",
      why: "good management prevents stock-outs, wastage, wrong issue, poor documentation, and unsafe therapy.",
      workflow: ["Define pharmacy sections and reporting lines", "Plan staff duty and workload", "Manage medicine purchase, storage, and issue", "Control finance and records", "Review service quality with hospital teams"],
      realLife: "It is like managing a busy medicine center where every shelf, bill, staff member, and patient request must be traceable.",
      hospital: "When a ward requests an injection urgently, the pharmacy can respond only if storage, staffing, records, and issue procedures are organised.",
      mistakes: ["Mentioning only dispensing", "Leaving out finance and material management", "Not connecting pharmacy work with hospital departments"],
      keywords: ["Hospital pharmacy", "Organisation", "Management", "Materials", "Finance", "Records"]
    },
    {
      id: "organizational-structure-staff-infrastructure-workload",
      unit: "1",
      title: "Organizational structure - Staff, Infrastructure and workload statistics",
      subtopics: ["Staff", "Infrastructure", "Workload statistics"],
      definition: "Organizational structure shows who works in the hospital pharmacy, what resources are available, how responsibilities are divided, and how workload is measured.",
      core: "staff roles, counters, stores, sterile areas, records, and workload data are aligned so service is predictable.",
      why: "a pharmacy cannot plan duties, space, and stock unless it knows the work volume and staff capacity.",
      workflow: ["List pharmacy sections", "Assign pharmacist and support staff duties", "Provide infrastructure for storage and dispensing", "Collect workload statistics", "Adjust staffing and workflow using the data"],
      realLife: "It resembles a timetable for a college laboratory where people, rooms, equipment, and batches are arranged before practical work starts.",
      hospital: "If outpatient prescriptions rise during fever season, workload statistics help the pharmacy add counters or staff shifts.",
      mistakes: ["Writing staff names without responsibilities", "Ignoring infrastructure", "Not explaining how workload statistics guide planning"],
      keywords: ["Organizational structure", "Staff", "Infrastructure", "Workload statistics", "Duty allocation"]
    },
    {
      id: "materials-finance-management",
      unit: "1",
      title: "Management of materials and finance",
      subtopics: ["Materials", "Finance", "Records"],
      definition: "Management of materials and finance means planning, purchasing, storing, issuing, accounting, and monitoring medicines and money used by the hospital pharmacy.",
      core: "medicine availability and financial control must move together so the hospital can treat patients without wastage.",
      why: "poor control causes expired stock, emergency purchases, budget overflow, and shortage of essential drugs.",
      workflow: ["Estimate medicine requirement", "Prepare purchase and budget plans", "Receive and store materials", "Issue stock with records", "Audit cost, expiry, and consumption"],
      realLife: "It is like running a household monthly budget, but with lifesaving medicines and strict records.",
      hospital: "A pharmacy may keep enough insulin for diabetic patients while avoiding excess stock that expires in storage.",
      mistakes: ["Treating finance as only billing", "Forgetting expiry and audit", "Not linking material planning with patient demand"],
      keywords: ["Materials", "Finance", "Budget", "Purchase", "Expiry", "Audit"]
    },
    {
      id: "roles-responsibilities-hospital-pharmacist",
      unit: "1",
      title: "Roles and responsibilities of hospital pharmacist",
      subtopics: ["Roles", "Responsibilities", "Patient safety"],
      definition: "The hospital pharmacist is the medicine expert in the hospital who manages drug supply and supports safe, effective, economical, and rational medicine use.",
      core: "the pharmacist connects procurement, storage, distribution, clinical support, patient counseling, committees, and documentation.",
      why: "medicines can heal or harm, so a trained pharmacist is needed to check quality, dose, interactions, storage, and use.",
      workflow: ["Procure and store medicines", "Dispense and distribute accurately", "Check prescriptions and doses", "Counsel patients and support wards", "Maintain records and participate in committees"],
      realLife: "A pharmacist works like a safety checker for medicines before they reach the patient.",
      hospital: "Before a patient receives an antibiotic, the pharmacist can check allergy, dose, route, stock, and stewardship guidance.",
      mistakes: ["Writing only dispensing", "Ignoring counseling and committee work", "Missing documentation and patient safety"],
      keywords: ["Hospital pharmacist", "Dispensing", "Counseling", "Patient safety", "Documentation", "Committees"]
    },
    {
      id: "budget-preparation-implementation",
      unit: "2",
      title: "The Budget - Preparation and implementation",
      subtopics: ["Preparation", "Implementation", "Monitoring"],
      definition: "A hospital pharmacy budget is a financial plan that estimates the money required for medicines, equipment, staff support, storage, and services for a defined period.",
      core: "budgeting turns expected workload and medicine need into approved spending and controlled implementation.",
      why: "a budget prevents sudden shortage, uncontrolled spending, and poor service planning.",
      workflow: ["Collect previous consumption and workload data", "Estimate future medicine and service needs", "Prepare cost and priority lists", "Get approval and allocate funds", "Monitor spending and correct variance"],
      realLife: "It is similar to planning exam expenses before the semester so important needs are paid first.",
      hospital: "A pharmacy budget may reserve funds for emergency medicines, antibiotics, sterile products, and storage equipment.",
      mistakes: ["Writing only purchase cost", "Ignoring implementation", "Not mentioning monitoring and variance"],
      keywords: ["Budget", "Preparation", "Implementation", "Finance", "Workload", "Variance"]
    },
    {
      id: "hospital-drug-policy",
      unit: "2",
      title: "Hospital drug policy",
      subtopics: ["Drug selection", "Drug use", "Rational therapy"],
      definition: "Hospital drug policy is a written set of rules for selecting, procuring, prescribing, dispensing, distributing, monitoring, and reviewing medicines in the hospital.",
      core: "it gives one standard direction for safe, rational, and economical medicine use.",
      why: "without a policy, different units may use medicines differently, causing irrational therapy, high cost, and safety risk.",
      workflow: ["Select essential and approved medicines", "Use formulary and committee decisions", "Guide prescribing and distribution", "Monitor safety and use", "Review and update policy"],
      realLife: "It is like a rulebook for a college laboratory so every student follows the same safety method.",
      hospital: "A drug policy can restrict high-end antibiotics unless approved by the proper team.",
      mistakes: ["Calling it only a list of drugs", "Ignoring monitoring", "Forgetting committee involvement"],
      keywords: ["Hospital drug policy", "Rational use", "Formulary", "PTC", "Guidelines", "Monitoring"]
    },
    {
      id: "pharmacy-therapeutic-committee",
      unit: "2",
      title: "Pharmacy and Therapeutic Committee (PTC)",
      subtopics: ["Committee", "Drug evaluation", "Policy decisions"],
      definition: "The Pharmacy and Therapeutic Committee is a hospital committee that evaluates medicines and recommends policies for safe, effective, and economical drug therapy.",
      core: "PTC links doctors, pharmacists, nurses, and administrators so drug decisions are evidence based and hospital wide.",
      why: "medicine selection and use need expert review, not isolated individual preference.",
      workflow: ["Review medicine requests", "Evaluate safety, efficacy, cost, and need", "Approve formulary changes", "Frame drug use policies", "Audit outcomes and update decisions"],
      realLife: "It is like a college academic committee that approves useful books and removes unsuitable ones from the course list.",
      hospital: "PTC may decide whether a new injectable antibiotic should be added to the hospital formulary.",
      mistakes: ["Not mentioning multidisciplinary members", "Writing only formulary work", "Ignoring audit and review"],
      keywords: ["PTC", "Committee", "Drug evaluation", "Formulary", "Policy", "Audit"]
    },
    {
      id: "hospital-formulary",
      unit: "2",
      title: "Hospital formulary",
      subtopics: ["Approved drug list", "Drug information", "Standard prescribing"],
      definition: "A hospital formulary is an official list of medicines approved for use in the hospital, usually with dosage forms, strengths, indications, restrictions, and prescribing guidance.",
      core: "it standardizes medicine availability and helps prescribers choose safe, cost-effective drugs.",
      why: "too many unapproved medicines increase cost, confusion, and storage burden.",
      workflow: ["Select drugs through PTC", "List dosage form, strength, and use", "Set restrictions where needed", "Distribute formulary information", "Review and update the list"],
      realLife: "It is like an approved textbook list for a course, so everyone studies from reliable material.",
      hospital: "A doctor checks the formulary to prescribe an available antihypertensive medicine in the correct strength.",
      mistakes: ["Defining it as a simple stock list", "Forgetting restrictions", "Not connecting it with PTC"],
      keywords: ["Hospital formulary", "Approved drug list", "Dosage form", "Strength", "Restriction", "PTC"]
    },
    {
      id: "hospital-committees",
      unit: "2",
      title: "Hospital committees",
      subtopics: ["Hospital committees", "Coordination", "Quality improvement"],
      definition: "Hospital committees are organized groups of hospital members who review specific service areas, make decisions, improve quality, and protect patient safety.",
      core: "committees convert hospital problems into documented decisions, actions, and follow-up.",
      why: "complex hospital work needs shared review instead of one-person decisions.",
      workflow: ["Identify committee purpose", "Include responsible members", "Review data and problems", "Record decisions and actions", "Follow up improvement"],
      realLife: "It is like a school committee that handles timetable, discipline, and examination issues separately.",
      hospital: "A committee may review medicine safety incidents and recommend changes in storage or labeling.",
      mistakes: ["Listing committees without functions", "Ignoring minutes and follow-up", "Not linking committees to quality"],
      keywords: ["Hospital committees", "Quality", "Minutes", "Coordination", "Follow-up"]
    },
    {
      id: "infection-committee",
      unit: "2",
      title: "Infection committee",
      subtopics: ["Infection control", "Surveillance", "Prevention"],
      definition: "The infection committee is a hospital committee that plans, monitors, and improves infection prevention and control activities.",
      core: "it reduces hospital-acquired infections through surveillance, hygiene practices, antibiotic guidance, and staff education.",
      why: "infection spread increases patient harm, length of stay, antibiotic use, and hospital cost.",
      workflow: ["Monitor infection data", "Set prevention practices", "Guide disinfection and isolation", "Support antibiotic control", "Train staff and review outbreaks"],
      realLife: "It is like a cleanliness and safety team that prevents problems before they spread.",
      hospital: "During an outbreak in a ward, the infection committee reviews cases and strengthens hand hygiene and isolation measures.",
      mistakes: ["Writing only cleaning", "Ignoring surveillance", "Not linking infection control with antibiotic use"],
      keywords: ["Infection committee", "Infection control", "Surveillance", "Prevention", "Antibiotic use"]
    },
    {
      id: "research-ethical-committee",
      unit: "2",
      title: "Research and ethical committee",
      subtopics: ["Research review", "Ethics", "Patient rights"],
      definition: "The research and ethical committee reviews hospital research proposals to protect patient rights, safety, consent, confidentiality, and scientific fairness.",
      core: "it ensures that research in the hospital is ethical before patients or data are involved.",
      why: "research without ethical review can harm patients, misuse data, or create unfair treatment.",
      workflow: ["Receive research proposal", "Check scientific need and risk", "Review consent and confidentiality", "Approve or ask for changes", "Monitor approved research"],
      realLife: "It is like a permission and safety check before students conduct a sensitive project.",
      hospital: "A clinical study using patient records must be reviewed for privacy and ethical approval.",
      mistakes: ["Writing only approval", "Forgetting informed consent", "Ignoring confidentiality and monitoring"],
      keywords: ["Research committee", "Ethical committee", "Consent", "Confidentiality", "Patient rights"]
    },
    {
      id: "developing-therapeutic-guidelines",
      unit: "2",
      title: "Developing therapeutic guidelines",
      subtopics: ["Guideline development", "Treatment steps", "Standard therapy"],
      definition: "Therapeutic guidelines are written recommendations that guide the selection, dose, route, duration, and monitoring of therapy for common hospital conditions.",
      core: "guidelines convert policy and evidence into practical treatment steps for prescribers and pharmacists.",
      why: "standard guidance reduces irrational prescribing, variation, delay, and avoidable adverse effects.",
      workflow: ["Identify common condition", "Review accepted treatment options", "Define drug, dose, route, and duration", "Set monitoring and referral points", "Review and update regularly"],
      realLife: "It is like a recipe card that helps different cooks make the same safe dish.",
      hospital: "A pneumonia guideline can state first-line antibiotic, duration, dose adjustment, and escalation rules.",
      mistakes: ["Writing only drug names", "Forgetting monitoring", "Not mentioning updates"],
      keywords: ["Therapeutic guidelines", "Dose", "Route", "Duration", "Monitoring", "Standard therapy"]
    },
    {
      id: "hospital-pharmacy-newsletter",
      unit: "2",
      title: "Hospital pharmacy communication - Newsletter",
      subtopics: ["Communication", "Newsletter", "Drug information"],
      definition: "A hospital pharmacy newsletter is a regular pharmacy communication that shares drug information, policy updates, safety alerts, formulary changes, and practice reminders.",
      core: "it keeps hospital staff updated using clear, brief, and reliable medicine information.",
      why: "good communication prevents outdated practice, repeated doubts, and unsafe medicine use.",
      workflow: ["Choose important updates", "Verify information", "Write clear brief notes", "Distribute to hospital staff", "Collect feedback and plan next issue"],
      realLife: "It is like a class notice board that tells everyone the latest important academic information.",
      hospital: "A newsletter can inform wards about a new formulary antibiotic restriction or a storage alert.",
      mistakes: ["Making it too long", "Using unverified information", "Not targeting hospital staff needs"],
      keywords: ["Newsletter", "Communication", "Drug information", "Safety alert", "Formulary update"]
    },
    {
      id: "procurement-warehousing",
      unit: "3",
      title: "Procurement and warehousing of drugs and pharmaceuticals",
      subtopics: ["Procurement", "Warehousing", "Drug storage"],
      definition: "Procurement and warehousing cover the selection, purchase, receipt, storage, record keeping, and issue of drugs and pharmaceuticals in the hospital pharmacy.",
      core: "the right medicine must be bought from the right source, stored under the right condition, and issued with the right records.",
      why: "poor procurement and storage can cause shortage, high cost, expired stock, and unsafe medicines.",
      workflow: ["Estimate demand", "Select approved suppliers and products", "Purchase and receive stock", "Check quality, quantity, batch, and expiry", "Store and issue using records"],
      realLife: "It is like buying groceries for a hostel kitchen, but every item must be checked, stored, and recorded because patients depend on it.",
      hospital: "Temperature-sensitive injections are received, checked, and stored in cold chain conditions before ward issue.",
      mistakes: ["Ignoring supplier selection", "Not checking batch and expiry", "Mixing storage conditions"],
      keywords: ["Procurement", "Warehousing", "Supplier", "Batch", "Expiry", "Storage"]
    },
    {
      id: "inventory-control",
      unit: "3",
      title: "Inventory control",
      subtopics: ["Definition", "ABC", "VED", "EOQ", "Lead time", "Safety stock"],
      definition: "Inventory control is the systematic control of medicine stock so required items are available in the correct quantity at the correct time with minimum waste and cost.",
      core: "it balances availability, cost, storage space, expiry risk, and patient safety.",
      why: "hospitals cannot stop treatment because stock is unavailable, and they cannot waste money by overstocking.",
      workflow: ["Classify items by value and criticality", "Set reorder level and safety stock", "Calculate economic order quantity where useful", "Track lead time", "Review stock, expiry, and movement"],
      realLife: "It is like keeping enough exam pens ready without buying so many that most dry out unused.",
      hospital: "Emergency medicines need safety stock, while high-cost medicines need strict ABC review.",
      mistakes: ["Confusing ABC with VED", "Ignoring lead time", "Not checking expiry and slow-moving stock"],
      keywords: ["Inventory control", "ABC", "VED", "EOQ", "Lead time", "Safety stock"]
    },
    {
      id: "abc-inventory-control",
      unit: "3",
      title: "ABC method of inventory control",
      subtopics: ["A items", "B items", "C items"],
      definition: "ABC analysis classifies inventory based on annual consumption value into A, B, and C groups so costly items receive stricter control.",
      core: "A items have high value and need close monitoring, B items need moderate control, and C items need simple routine control.",
      why: "the hospital can focus time and supervision on items that affect the budget most.",
      workflow: ["Calculate annual consumption value", "Rank items from highest to lowest value", "Classify into A, B, and C", "Apply strict control to A items", "Review purchase and stock records regularly"],
      realLife: "It is like watching expensive belongings more carefully than low-cost stationery.",
      hospital: "A costly injection may be an A item and should be purchased carefully with tight stock records.",
      mistakes: ["Classifying by importance instead of value", "Ignoring annual consumption", "Using the same control for all items"],
      keywords: ["ABC", "Annual consumption value", "A items", "B items", "C items", "Cost control"]
    },
    {
      id: "ved-inventory-control",
      unit: "3",
      title: "VED method of inventory control",
      subtopics: ["Vital", "Essential", "Desirable"],
      definition: "VED analysis classifies medicines based on criticality into Vital, Essential, and Desirable categories.",
      core: "vital items must never be unavailable, essential items should be reliably available, and desirable items can be controlled with lower priority.",
      why: "patient safety depends on having critical medicines even when they are not the costliest items.",
      workflow: ["List medicines by clinical criticality", "Mark vital, essential, and desirable items", "Set higher safety stock for vital items", "Review shortages urgently", "Coordinate with clinicians for priority decisions"],
      realLife: "It is like keeping emergency contact numbers and first-aid items ready before optional items.",
      hospital: "Adrenaline injection may be treated as vital because delay can be life-threatening.",
      mistakes: ["Classifying by price instead of criticality", "Allowing vital stock-outs", "Not involving clinical judgment"],
      keywords: ["VED", "Vital", "Essential", "Desirable", "Criticality", "Safety stock"]
    },
    {
      id: "eoq-lead-time-safety-stock",
      unit: "3",
      title: "EOQ, lead time and safety stock",
      subtopics: ["EOQ", "Lead time", "Safety stock"],
      definition: "EOQ, lead time, and safety stock are inventory tools used to decide order quantity, expected supply delay, and extra reserve stock.",
      core: "EOQ aims for economical ordering, lead time predicts when to reorder, and safety stock protects against delay or sudden demand.",
      why: "these tools prevent both stock-out and unnecessary overstocking.",
      workflow: ["Estimate demand and ordering cost", "Calculate or decide economical order quantity", "Measure supplier lead time", "Fix reorder level", "Maintain safety stock for critical items"],
      realLife: "It is like ordering notebooks before they finish, considering shop delivery time and keeping one extra notebook for emergencies.",
      hospital: "If a supplier needs seven days to deliver IV fluids, the pharmacy reorders before stock reaches the seven-day requirement plus safety stock.",
      mistakes: ["Ordering only after stock becomes zero", "Ignoring supplier delay", "Keeping safety stock for every item without priority"],
      keywords: ["EOQ", "Lead time", "Safety stock", "Reorder level", "Demand", "Ordering cost"]
    },
    {
      id: "drug-distribution-hospital",
      unit: "3",
      title: "Drug distribution in the hospital",
      subtopics: ["Distribution methods", "Ward supply", "Prescription supply"],
      definition: "Drug distribution in the hospital is the organized movement of medicines from pharmacy stores to wards, departments, or patients according to approved methods and records.",
      core: "distribution must deliver the correct medicine, dose, quantity, route, time, and documentation.",
      why: "safe distribution reduces medication errors, delay, misuse, and unaccounted stock.",
      workflow: ["Receive medicine request or prescription", "Check patient, drug, dose, and stock", "Pack or issue through the approved method", "Record issue and return", "Review errors, shortages, and ward feedback"],
      realLife: "It is like sending exam papers to the correct classroom with strict counting and signatures.",
      hospital: "A ward medicine request is checked by pharmacy before drugs are issued and documented.",
      mistakes: ["Ignoring records", "Confusing ward stock with patient-specific issue", "Not checking dose and identity"],
      keywords: ["Drug distribution", "Ward supply", "Prescription", "Records", "Medication error"]
    },
    {
      id: "individual-prescription-method",
      unit: "3",
      title: "Individual prescription method",
      subtopics: ["Patient-specific issue", "Prescription checking", "Dispensing"],
      definition: "The individual prescription method supplies medicines to a patient based on that patient's prescription after pharmacy checking and dispensing.",
      core: "medicine issue is linked directly to one patient's prescription.",
      why: "patient-specific checking can reduce wrong medicine and unnecessary ward stock.",
      workflow: ["Receive prescription", "Check patient details and medicine order", "Dispense required quantity", "Label and send to patient or ward", "Record issue and resolve doubts"],
      realLife: "It is like giving each student the exact book listed in that student's request form.",
      hospital: "A discharged patient receives medicines prepared according to the individual discharge prescription.",
      mistakes: ["Issuing without checking patient identity", "Giving excess quantity", "Poor labeling"],
      keywords: ["Individual prescription", "Patient-specific", "Dispensing", "Labeling", "Prescription checking"]
    },
    {
      id: "floor-stock-method",
      unit: "3",
      title: "Floor stock method",
      subtopics: ["Ward stock", "Replenishment", "Control"],
      definition: "The floor stock method keeps selected medicines in the ward or floor for use when needed, with periodic replenishment and control by the pharmacy.",
      core: "commonly used medicines are available near patient care areas, but stock must be limited and monitored.",
      why: "floor stock speeds urgent care but can increase misuse or loss if poorly controlled.",
      workflow: ["Decide approved ward stock list", "Store medicines in ward under safe conditions", "Use stock for patients as needed", "Record use and balance", "Replenish and audit by pharmacy"],
      realLife: "It is like keeping common classroom supplies in the classroom, while extra stock remains in the office.",
      hospital: "A ward may keep normal saline, dressing materials, or selected emergency medicines as approved floor stock.",
      mistakes: ["Keeping too many medicines", "No ward records", "Ignoring storage and expiry checks"],
      keywords: ["Floor stock", "Ward stock", "Replenishment", "Audit", "Expiry"]
    },
    {
      id: "unit-dose-drug-distribution",
      unit: "3",
      title: "Unit dose drug distribution method",
      subtopics: ["Unit dose", "Patient-specific dose", "Medication safety"],
      definition: "The unit dose drug distribution method supplies medicines in ready-to-administer single doses for individual patients, usually for a defined dosing period.",
      core: "each dose is prepared, packed, labeled, and checked for a particular patient and administration time.",
      why: "unit dose distribution improves medication safety, accountability, and control of unused medicines.",
      workflow: ["Review patient medication order", "Prepare single-dose packages", "Label with patient and drug details", "Deliver doses to ward", "Record administration, returns, and changes"],
      realLife: "It is like packing one meal portion for one named person instead of leaving a large container for everyone.",
      hospital: "A patient receives one labeled tablet dose for the morning round instead of a whole strip being kept at bedside.",
      mistakes: ["Poor labeling", "Not updating changed orders", "Skipping return and reconciliation"],
      keywords: ["Unit dose", "Single dose", "Patient-specific", "Medication safety", "Accountability"]
    },
    {
      id: "narcotic-controlled-distribution",
      unit: "3",
      title: "Distribution of Narcotic and other controlled substances",
      subtopics: ["Narcotic drugs", "Controlled substances", "Records"],
      definition: "Distribution of narcotic and controlled substances is the strict issue, storage, documentation, and reconciliation of medicines with abuse potential or legal control.",
      core: "access is restricted, every issue is recorded, and stock balance must match physical count.",
      why: "these medicines can cause harm, misuse, diversion, and legal problems if not controlled.",
      workflow: ["Store in secure controlled area", "Issue only against authorized order", "Record patient, prescriber, quantity, and balance", "Verify stock by physical count", "Report discrepancy immediately"],
      realLife: "It is like handling examination answer sheets, where every bundle is counted, signed, and protected.",
      hospital: "Morphine issue to a ward requires authorized documentation and stock balance checking.",
      mistakes: ["Incomplete records", "Unsecured storage", "Not reconciling balance after issue"],
      keywords: ["Narcotic", "Controlled substance", "Secure storage", "Authorization", "Reconciliation"]
    },
    {
      id: "central-sterile-supply-services",
      unit: "3",
      title: "Central sterile supply services - Role of pharmacist",
      subtopics: ["Central sterile supply", "Sterilization", "Pharmacist role"],
      definition: "Central sterile supply services provide cleaned, sterilized, stored, and distributed sterile items for hospital use, with pharmacist involvement in quality and safe handling where applicable.",
      core: "sterile supply protects patients from contamination during procedures and medicine preparation.",
      why: "non-sterile instruments or materials can cause infection and treatment failure.",
      workflow: ["Receive used or required items", "Clean and prepare for sterilization", "Sterilize using approved method", "Store sterile packs properly", "Issue and monitor sterility records"],
      realLife: "It is like ensuring laboratory glassware is cleaned and sterilized before practical use.",
      hospital: "Sterile dressing packs or sterile preparation materials are supplied to wards and procedure areas with proper labeling.",
      mistakes: ["Confusing cleaning with sterilization", "Ignoring expiry of sterile packs", "Poor storage after sterilization"],
      keywords: ["Central sterile supply services", "Sterilization", "Sterile pack", "Contamination", "Quality control"]
    },
    {
      id: "antibiotic-stewardship-program",
      unit: "3",
      title: "Role of hospital pharmacist in antibiotic stewardship program in hospital",
      subtopics: ["Antibiotic stewardship", "Pharmacist role", "Rational antibiotic use"],
      definition: "Antibiotic stewardship is a hospital program that promotes the right antibiotic, dose, route, duration, and review to improve outcomes and reduce resistance.",
      core: "the hospital pharmacist supports antibiotic selection, monitoring, dose optimization, policy adherence, and education.",
      why: "wrong or excessive antibiotic use can cause resistance, adverse effects, and higher cost.",
      workflow: ["Review antibiotic prescription", "Check dose, route, duration, culture data, and allergy", "Recommend guideline-based changes", "Monitor response and de-escalation", "Educate staff and record outcomes"],
      realLife: "It is like using a strong tool only when needed, in the right way, so it remains useful later.",
      hospital: "A pharmacist may suggest changing from broad-spectrum antibiotic to a narrower option after culture results.",
      mistakes: ["Writing only infection control", "Ignoring dose and duration", "Not mentioning resistance and review"],
      keywords: ["Antibiotic stewardship", "Resistance", "Culture data", "De-escalation", "Dose optimization"]
    },
    {
      id: "sterile-formulations-parenterals",
      unit: "4",
      title: "Sterile formulations - large and small volume parenterals",
      subtopics: ["Large volume parenterals", "Small volume parenterals", "Sterility"],
      definition: "Sterile formulations are preparations free from viable microorganisms, and parenterals are sterile products intended for administration by injection or infusion.",
      core: "large and small volume parenterals require aseptic preparation, suitable containers, correct labeling, and sterility assurance.",
      why: "parenteral products bypass many body defenses, so contamination can cause serious infection or harm.",
      workflow: ["Prepare clean area and materials", "Use aseptic technique", "Check formulation, volume, and container", "Label and inspect product", "Store and supply under required conditions"],
      realLife: "It is like preparing food for a person with no chance to filter contamination, so cleanliness must be extremely strict.",
      hospital: "IV fluids and injectable medicines are handled carefully so the patient receives a sterile product.",
      mistakes: ["Ignoring aseptic technique", "Poor labeling", "Not distinguishing large and small volume products"],
      keywords: ["Sterile formulation", "Large volume parenteral", "Small volume parenteral", "Aseptic technique", "Sterility"],
      selfStudy: true
    },
    {
      id: "manufacture-ointments-liquids-creams",
      unit: "4",
      title: "Manufacture of ointments, liquids, and creams",
      subtopics: ["Ointments", "Liquids", "Creams"],
      definition: "The manufacture of ointments, liquids, and creams involves preparing semisolid and liquid pharmaceutical dosage forms with correct ingredients, mixing, quality checks, packaging, and labeling.",
      core: "the preparation must be uniform, stable, properly packed, and suitable for the intended route of use.",
      why: "poor manufacturing can cause dose variation, instability, contamination, and patient misuse.",
      workflow: ["Check formula and ingredients", "Measure accurately", "Mix or dissolve in correct order", "Perform quality and appearance checks", "Pack, label, and store properly"],
      realLife: "It is like making a recipe where ingredient order, mixing, and container choice affect the final result.",
      hospital: "A hospital pharmacy may prepare a topical cream or oral liquid when an available commercial form is unsuitable.",
      mistakes: ["Inaccurate measurement", "Poor mixing", "Wrong container or label"],
      keywords: ["Ointment", "Liquid", "Cream", "Mixing", "Packaging", "Labeling"],
      selfStudy: true
    },
    {
      id: "manufacture-tablets-granules-capsules-powders",
      unit: "4",
      title: "Manufacturing of tablets, granules, capsules, and powders",
      subtopics: ["Tablets", "Granules", "Capsules", "Powders"],
      definition: "Manufacturing of tablets, granules, capsules, and powders involves converting measured drug and excipient materials into solid dosage forms with uniform content and acceptable quality.",
      core: "solid dosage preparation needs accurate weighing, blending, size control, filling or compression, quality checks, and packaging.",
      why: "patients depend on each unit containing the correct drug amount and being stable during storage.",
      workflow: ["Weigh drug and excipients", "Blend or granulate uniformly", "Compress tablets or fill capsules where needed", "Check weight, appearance, and quality", "Pack and label with storage instructions"],
      realLife: "It is like dividing one large batch of study notes into equal packets so every student receives the same content.",
      hospital: "A pharmacy may prepare divided powders or capsules for a dose that is not available commercially.",
      mistakes: ["Poor mixing", "Unequal weight", "Weak packaging and storage instructions"],
      keywords: ["Tablet", "Granule", "Capsule", "Powder", "Blending", "Quality check"],
      selfStudy: true
    },
    {
      id: "total-parenteral-nutrition",
      unit: "4",
      title: "Total parenteral nutrition",
      subtopics: ["Parenteral nutrition", "Nutrients", "Aseptic compounding"],
      definition: "Total parenteral nutrition is the sterile intravenous supply of nutrients such as glucose, amino acids, lipids, electrolytes, vitamins, and trace elements when oral or enteral feeding is not possible or adequate.",
      core: "TPN is a complete nutrition support system that requires individualized calculation, aseptic preparation, compatibility checking, labeling, and monitoring.",
      why: "incorrect TPN can cause infection, metabolic imbalance, incompatibility, or inadequate nutrition.",
      workflow: ["Assess patient nutrition need", "Calculate nutrients and fluid volume", "Compound aseptically with compatibility checks", "Label and store correctly", "Monitor glucose, electrolytes, infection signs, and response"],
      realLife: "It is like giving the body a complete meal through a vein when the digestive route cannot be used.",
      hospital: "A patient after major gastrointestinal surgery may receive TPN prepared and monitored with pharmacist support.",
      mistakes: ["Ignoring aseptic preparation", "Forgetting compatibility", "Not monitoring electrolytes and glucose"],
      keywords: ["Total parenteral nutrition", "TPN", "Amino acids", "Lipids", "Electrolytes", "Aseptic compounding"]
    },
    {
      id: "continuing-professional-development",
      unit: "5",
      title: "Continuing professional development programs",
      subtopics: ["Professional development", "Learning updates", "Competency"],
      definition: "Continuing professional development programs are planned learning activities that help hospital pharmacists maintain and improve knowledge, skills, ethics, and professional performance.",
      core: "CPD keeps practice updated after formal education through training, reflection, evidence review, and skill improvement.",
      why: "medicine use, hospital policies, and patient safety practices change continuously.",
      workflow: ["Identify learning need", "Attend training or study update", "Apply learning in practice", "Reflect on improvement", "Document CPD activity"],
      realLife: "It is like a driver renewing skill and rule knowledge so travel remains safe.",
      hospital: "A pharmacist attends a workshop on antibiotic stewardship and then improves ward review practice.",
      mistakes: ["Treating CPD as only attendance", "Not applying learning", "No documentation or reflection"],
      keywords: ["Continuing professional development", "CPD", "Competency", "Reflection", "Documentation"]
    },
    {
      id: "education-training",
      unit: "5",
      title: "Education and training",
      subtopics: ["Education", "Training", "Skill development"],
      definition: "Education and training in hospital pharmacy develop the knowledge, practical skills, communication, and safe work habits required for pharmacy staff and learners.",
      core: "education builds understanding, while training builds correct performance in real hospital tasks.",
      why: "untrained staff can make errors in dispensing, storage, labeling, sterile handling, and communication.",
      workflow: ["Assess learning needs", "Plan teaching and practical sessions", "Demonstrate correct method", "Supervise practice", "Evaluate and give feedback"],
      realLife: "It is like learning both theory and driving practice before safely driving on the road.",
      hospital: "New pharmacy staff are trained on controlled substance records and ward issue procedures before independent duty.",
      mistakes: ["Only giving lectures", "No practical demonstration", "No evaluation or feedback"],
      keywords: ["Education", "Training", "Skill development", "Supervision", "Evaluation"]
    },
    {
      id: "radio-pharmaceuticals-handling-packaging",
      unit: "5",
      title: "Radio Pharmaceuticals - Handling and packaging",
      subtopics: ["Radio Pharmaceuticals", "Handling", "Packaging"],
      definition: "Radio Pharmaceuticals are pharmaceutical preparations containing radioactive material, and their handling and packaging require special safety, shielding, labeling, and documentation.",
      core: "the aim is to protect staff, patients, and environment while maintaining product identity and safe use.",
      why: "radioactive materials can expose people to radiation if time, distance, shielding, packaging, and records are not controlled.",
      workflow: ["Verify product identity and activity", "Use protective handling and shielding", "Package in suitable labeled container", "Document receipt, issue, and disposal", "Follow safety instructions and monitoring"],
      realLife: "It is like carrying a fragile and hazardous item in a protected box with clear warning labels.",
      hospital: "A nuclear medicine product is handled with shielding and labeled packaging before being sent for the intended procedure.",
      mistakes: ["Poor shielding", "Incomplete labels", "Ignoring documentation and disposal"],
      keywords: ["Radio Pharmaceuticals", "Radiopharmaceuticals", "Handling", "Packaging", "Shielding", "Radiation safety"]
    },
    {
      id: "professional-relations-practices",
      unit: "5",
      title: "Professional Relations and practices of hospital pharmacist",
      subtopics: ["Professional relations", "Practice standards", "Communication"],
      definition: "Professional relations and practices of the hospital pharmacist include ethical behavior, respectful teamwork, clear communication, accountability, and safe pharmacy practice with hospital staff and patients.",
      core: "good professional relations help the pharmacist work effectively with doctors, nurses, administrators, patients, and other pharmacy staff.",
      why: "medicine safety depends on teamwork, trust, documentation, and clear communication.",
      workflow: ["Communicate respectfully", "Clarify prescriptions and doubts", "Document actions", "Support team decisions with drug knowledge", "Maintain ethics and patient confidentiality"],
      realLife: "It is like a group project where the final result improves when each member communicates clearly and respects roles.",
      hospital: "A pharmacist discusses a dose adjustment with a doctor and nurse, documents the change, and helps the patient receive safer therapy.",
      mistakes: ["Poor communication", "Ignoring confidentiality", "Not documenting professional decisions"],
      keywords: ["Professional relations", "Ethics", "Communication", "Confidentiality", "Teamwork", "Hospital pharmacist"]
    }
  ];

  const glossaryMeanings = {
    "ABC": "Inventory classification based on annual consumption value: A items are high value, B items are moderate value, and C items are low value.",
    "Aseptic technique": "A method of working that prevents contamination by microorganisms during preparation or handling.",
    "Audit": "A systematic check of records, practice, stock, or outcomes to find whether standards are followed.",
    "Authorization": "Formal permission from an approved person or system before an action is done.",
    "Budget": "A planned estimate of money needed and how it will be used.",
    "Central sterile supply services": "A hospital service that prepares, sterilizes, stores, and supplies sterile items.",
    "Confidentiality": "Keeping patient or hospital information private and shared only with proper authority.",
    "Controlled substance": "A medicine with legal control because it can be misused or cause dependence.",
    "CPD": "Continuing professional development, a structured way to keep professional knowledge and skills updated.",
    "De-escalation": "Changing from broad or strong antibiotic therapy to a narrower suitable option when data allows.",
    "Dispensing": "Preparing and issuing medicine with proper checking, labeling, and instructions.",
    "EOQ": "Economic order quantity, the order quantity that balances ordering cost and holding cost.",
    "Formulary": "An approved list of medicines for hospital use with useful prescribing information.",
    "Hospital": "An organized health care institution that provides diagnosis, treatment, prevention, rehabilitation, and education services.",
    "Hospital drug policy": "Hospital rules that guide medicine selection, purchase, prescribing, dispensing, distribution, and monitoring.",
    "Hospital pharmacist": "The medicine expert in the hospital who manages supply and supports safe, rational drug use.",
    "Infection committee": "A hospital committee that plans and monitors infection prevention and control.",
    "Infrastructure": "The physical facilities, equipment, rooms, counters, stores, and systems needed for work.",
    "Inventory control": "The systematic control of stock availability, cost, expiry, and movement.",
    "Lead time": "The time between placing an order and receiving the stock.",
    "Newsletter": "A regular written communication that shares updates, safety alerts, and drug information.",
    "Narcotic": "A legally controlled medicine with strong pain-relieving action and misuse potential.",
    "Organisation": "A planned arrangement of people, departments, resources, and responsibilities.",
    "Pharmacy and Therapeutic Committee": "A hospital committee that reviews medicines and drug policies for safe and economical therapy.",
    "Procurement": "The process of selecting, purchasing, receiving, and documenting medicines or materials.",
    "Radio Pharmaceuticals": "Pharmaceutical preparations containing radioactive material for diagnosis or treatment use.",
    "Radiopharmaceuticals": "Pharmaceutical preparations containing radioactive material for diagnosis or treatment use.",
    "Reconciliation": "Checking records against actual stock or patient therapy to find and correct differences.",
    "Research and ethical committee": "A committee that reviews research for patient safety, consent, privacy, and fairness.",
    "Safety stock": "Extra stock kept to prevent shortage during delay or sudden demand.",
    "Sterile formulation": "A preparation free from viable microorganisms.",
    "Therapeutic guidelines": "Written treatment recommendations for drug, dose, route, duration, and monitoring.",
    "Total parenteral nutrition": "Complete nutrient supply given intravenously when normal feeding is not possible or enough.",
    "Unit dose": "A single ready-to-administer dose prepared for a specific patient or dose time.",
    "VED": "Inventory classification based on criticality: Vital, Essential, and Desirable.",
    "Warehousing": "Safe storage, arrangement, record keeping, and issue of stock."
  };

  const topics = topicSeeds.map((topic, index) => ({
    ...topic,
    order: index + 1,
    unitTitle: unitTitle[topic.unit],
    searchText: [
      topic.title,
      topic.unit,
      unitTitle[topic.unit],
      topic.definition,
      topic.core,
      topic.why,
      topic.workflow.join(" "),
      topic.subtopics.join(" "),
      topic.keywords.join(" ")
    ].join(" ").toLowerCase()
  }));

  const topicById = Object.fromEntries(topics.map((topic) => [topic.id, topic]));
  const topicsByUnit = units.map((unit) => ({
    ...unit,
    topics: topics.filter((topic) => topic.unit === unit.number)
  }));

  const stateDefaults = () => ({
    completed: {},
    bookmarks: {},
    notes: {},
    quizScores: {},
    revisionCounts: {},
    studySeconds: 0,
    lastTopic: topics.find((topic) => topic.unit === "3")?.id || topics[0].id,
    theme: "light",
    textScale: 1,
    speed: 1,
    voiceName: "",
    autoNext: false,
    dailyGoal: 2,
    weeklyGoal: 10,
    examDate: "",
    streakDate: "",
    streakCount: 0,
    mockExam: null
  });

  let state = loadState();
  let voices = [];
  let currentUtterance = null;
  let lastSpeech = { text: "", mode: "English", topicId: "" };
  let deferredInstallPrompt = null;
  let toastTimer = null;
  let pomodoroInterval = null;
  let pomodoroSeconds = 25 * 60;
  let mockInterval = null;
  let selectedFragment = null;

  const els = {};

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    cacheElements();
    applyTheme();
    applyTextScale();
    buildNav();
    bindEvents();
    loadVoices();
    route();
    updateShell();
    registerServiceWorker();
    startStudyClock();
    touchStudyDate();
  }

  function cacheElements() {
    els.main = document.getElementById("main");
    els.unitNav = document.getElementById("unitNav");
    els.sidebar = document.getElementById("sidebar");
    els.menuToggle = document.getElementById("menuToggle");
    els.globalSearch = document.getElementById("globalSearch");
    els.voiceSelect = document.getElementById("voiceSelect");
    els.speedSelect = document.getElementById("speedSelect");
    els.completionBadge = document.getElementById("completionBadge");
    els.focusPanel = document.getElementById("focusPanel");
    els.focusContent = document.getElementById("focusContent");
    els.closeFocus = document.getElementById("closeFocus");
    els.toast = document.getElementById("toast");
    els.readingRuler = document.getElementById("readingRuler");
    els.installApp = document.getElementById("installApp");
  }

  function bindEvents() {
    window.addEventListener("hashchange", route);

    els.menuToggle.addEventListener("click", () => {
      document.body.classList.toggle("sidebar-open");
    });

    els.closeFocus.addEventListener("click", closeFocusPanel);

    els.globalSearch.addEventListener("input", () => {
      const query = els.globalSearch.value.trim();
      if (query) {
        renderSearch(query);
      } else {
        route();
      }
    });

    els.speedSelect.value = String(state.speed);
    els.speedSelect.addEventListener("change", () => {
      state.speed = Number(els.speedSelect.value);
      saveState();
      if (currentUtterance) {
        toast("New speed applies to the next audio playback.");
      }
    });

    els.voiceSelect.addEventListener("change", () => {
      state.voiceName = els.voiceSelect.value;
      saveState();
    });

    document.getElementById("textMinus").addEventListener("click", () => {
      state.textScale = Math.max(0.86, Number((state.textScale - 0.08).toFixed(2)));
      saveState();
      applyTextScale();
    });

    document.getElementById("textPlus").addEventListener("click", () => {
      state.textScale = Math.min(1.34, Number((state.textScale + 0.08).toFixed(2)));
      saveState();
      applyTextScale();
    });

    document.querySelectorAll("[data-theme]").forEach((button) => {
      button.addEventListener("click", () => {
        state.theme = button.dataset.theme;
        saveState();
        applyTheme();
      });
    });

    document.addEventListener("click", handleDocumentClick);
    document.addEventListener("change", handleDocumentChange);
    document.addEventListener("input", handleDocumentInput);
    document.addEventListener("keydown", handleKeyboard);

    document.addEventListener("mousemove", (event) => {
      if (!els.readingRuler.hidden) {
        els.readingRuler.style.top = `${Math.max(0, event.clientY - 16)}px`;
      }
    });

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      els.installApp.hidden = false;
    });

    els.installApp.addEventListener("click", async () => {
      if (!deferredInstallPrompt) {
        toast("Install is available after loading on GitHub Pages or another HTTPS host.");
        return;
      }
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      els.installApp.hidden = true;
    });
  }

  function handleDocumentClick(event) {
    const topicLink = event.target.closest("[data-topic-link]");
    if (topicLink) {
      event.preventDefault();
      els.globalSearch.value = "";
      navigate(topicLink.dataset.topicLink);
      document.body.classList.remove("sidebar-open");
      return;
    }

    const viewButton = event.target.closest("[data-view]");
    if (viewButton) {
      event.preventDefault();
      els.globalSearch.value = "";
      navigate(viewButton.dataset.view);
      document.body.classList.remove("sidebar-open");
      return;
    }

    const action = event.target.closest("[data-action]");
    if (action) {
      event.preventDefault();
      runAction(action.dataset.action, action);
      return;
    }

    const card = event.target.closest(".flashcard");
    if (card && card.closest(".flashcard-zone, .utility-view")) {
      card.classList.toggle("is-flipped");
      return;
    }

    const interactive = event.target.closest("[data-kind]");
    if (interactive && interactive.closest(".lesson-view, .utility-view")) {
      event.preventDefault();
      openFocusFor(interactive);
    }
  }

  function handleDocumentChange(event) {
    const toggle = event.target.closest("[data-state-toggle]");
    if (toggle) {
      state[toggle.dataset.stateToggle] = toggle.checked;
      saveState();
    }

    const plannerField = event.target.closest("[data-planner-field]");
    if (plannerField) {
      const field = plannerField.dataset.plannerField;
      if (field === "dailyGoal" || field === "weeklyGoal") {
        state[field] = Math.max(1, Number(plannerField.value || 1));
      } else {
        state[field] = plannerField.value;
      }
      saveState();
      renderPlanner();
    }

    const pomodoroMode = event.target.closest("[data-pomodoro-mode]");
    if (pomodoroMode) {
      pomodoroSeconds = Number(pomodoroMode.value) * 60;
      updatePomodoroDisplay();
    }
  }

  function handleDocumentInput(event) {
    const note = event.target.closest("[data-note-topic]");
    if (note) {
      state.notes[note.dataset.noteTopic] = note.value;
      saveState();
    }
  }

  function handleKeyboard(event) {
    const active = document.activeElement;
    const inForm = active && ["INPUT", "TEXTAREA", "SELECT"].includes(active.tagName);
    if (!inForm && event.key.toLowerCase() === "n") {
      const topic = currentTopic();
      if (topic) {
        const next = adjacentTopic(topic.id, 1);
        if (next) navigate(next.id);
      }
    }
    if (!inForm && event.key.toLowerCase() === "p") {
      const topic = currentTopic();
      if (topic) {
        const prev = adjacentTopic(topic.id, -1);
        if (prev) navigate(prev.id);
      }
    }
    if (event.key === "Enter") {
      const interactive = event.target.closest && event.target.closest("[data-kind]");
      if (interactive) {
        openFocusFor(interactive);
      }
    }
  }

  function runAction(action, element) {
    const topic = currentTopic() || topicById[element.dataset.topic] || topicById[state.lastTopic];
    const topicId = element.dataset.topic || topic?.id;

    if (action === "listenEnglish") speakTopic(topic, "English");
    if (action === "listenTanglish") speakTopic(topic, "Tanglish");
    if (action === "pauseAudio") pauseSpeech();
    if (action === "resumeAudio") resumeSpeech();
    if (action === "stopAudio") stopSpeech();
    if (action === "replayAudio") replaySpeech();
    if (action === "speakSelection") speakSelection();
    if (action === "speakText") speakText(element.dataset.text || "", "Selection", topicId);
    if (action === "voicePreset") selectVoicePreset(element.dataset.preset);
    if (action === "revisionPlaylist") speakRevisionPlaylist(topic);
    if (action === "toggleRuler") toggleRuler();
    if (action === "toggleBookmark") toggleBookmark(topicId);
    if (action === "markComplete") markComplete(topicId);
    if (action === "printPage") window.print();
    if (action === "submitQuiz") submitQuiz(topicId);
    if (action === "resetQuiz") renderTopic(topicId);
    if (action === "savePlanner") saveState();
    if (action === "startPomodoro") startPomodoro();
    if (action === "pausePomodoro") pausePomodoro();
    if (action === "resetPomodoro") resetPomodoro();
    if (action === "startMock") startMockExam();
    if (action === "finishMock") finishMockExam();
    if (action === "resetMock") resetMockExam();
    if (action === "clearBookmarks") clearBookmarks();
  }

  function navigate(hash) {
    if (location.hash.slice(1) === hash) {
      route();
    } else {
      location.hash = hash;
    }
  }

  function route() {
    const hash = decodeURIComponent(location.hash.slice(1)) || "dashboard";
    clearIntervalsForView();
    if (topicById[hash]) {
      renderTopic(hash);
      return;
    }
    if (hash === "dashboard") renderDashboard();
    else if (hash === "question-bank") renderQuestionBank();
    else if (hash === "flashcards") renderFlashcardView();
    else if (hash === "glossary") renderGlossaryView();
    else if (hash === "planner") renderPlanner();
    else if (hash === "mock-exam") renderMockExam();
    else if (hash === "bookmarks") renderBookmarks();
    else renderDashboard();
    updateShell();
  }

  function clearIntervalsForView() {
    if (mockInterval) {
      clearInterval(mockInterval);
      mockInterval = null;
    }
  }

  function renderDashboard() {
    const completedCount = topics.filter((topic) => state.completed[topic.id]).length;
    const percent = completionPercent();
    const avg = averageQuizScore();
    const recommended = recommendedTopics(6);
    const weak = weakTopics();
    const strong = strongTopics();

    els.main.innerHTML = `
      <div class="dashboard">
        <section class="source-band">
          <div class="section-head">
            <div>
              <span class="lesson-kicker">Syllabus locked</span>
              <h1>Hospital Pharmacy Mastery</h1>
              <p>The visible uploaded syllabus image topics are the source for this static offline study platform.</p>
            </div>
            <button class="primary-button" type="button" data-topic-link="${escapeAttr(state.lastTopic || topics[0].id)}">Continue</button>
          </div>
        </section>

        <section class="utility-panel">
          <div class="metric-grid">
            <div class="metric"><strong>${percent}%</strong><span>Completion</span></div>
            <div class="metric"><strong>${completedCount}/${topics.length}</strong><span>Topics done</span></div>
            <div class="metric"><strong>${formatStudyTime(state.studySeconds)}</strong><span>Study time</span></div>
            <div class="metric"><strong>${avg === null ? "New" : `${avg}%`}</strong><span>Quiz average</span></div>
          </div>
        </section>

        <section class="utility-panel">
          <div class="section-head">
            <h2>Visible Syllabus Units</h2>
            <button class="ghost-button" type="button" data-action="printPage">Print</button>
          </div>
          <div class="unit-card-grid">
            ${topicsByUnit.map((unit) => renderUnitCard(unit)).join("")}
          </div>
        </section>

        <section class="utility-panel">
          <div class="section-head">
            <h2>Daily Recommended Topics</h2>
            <span class="pill">Streak ${state.streakCount || 0}</span>
          </div>
          <div class="search-grid">
            ${recommended.map((topic) => renderSearchResult(topic, "Recommended")).join("")}
          </div>
        </section>

        <section class="utility-panel">
          <div class="revision-grid">
            <div class="revision-card">
              <h2>Weak Topics</h2>
              ${weak.length ? `<ul class="clean-list">${weak.map((topic) => `<li><button class="ghost-button" type="button" data-topic-link="${topic.id}">${escapeHTML(topic.title)}</button></li>`).join("")}</ul>` : "<p>No weak topics yet. Take quizzes to detect weak areas.</p>"}
            </div>
            <div class="revision-card">
              <h2>Strong Topics</h2>
              ${strong.length ? `<ul class="clean-list">${strong.map((topic) => `<li><button class="ghost-button" type="button" data-topic-link="${topic.id}">${escapeHTML(topic.title)}</button></li>`).join("")}</ul>` : "<p>Strong topics will appear after quiz scores of 80% or above.</p>"}
            </div>
          </div>
        </section>
      </div>
    `;
    updateShell();
  }

  function renderUnitCard(unit) {
    const done = unit.topics.filter((topic) => state.completed[topic.id]).length;
    return `
      <article class="unit-card">
        <div class="section-head">
          <h3>Unit ${unit.number}: ${escapeHTML(unit.title)}</h3>
          <span class="badge">${done}/${unit.topics.length}</span>
        </div>
        <ul>
          ${unit.topics.map((topic) => `<li><a href="#${topic.id}">${escapeHTML(topic.title)}</a></li>`).join("")}
        </ul>
      </article>
    `;
  }

  function renderTopic(topicId) {
    const topic = topicById[topicId];
    if (!topic) return;

    state.lastTopic = topic.id;
    state.revisionCounts[topic.id] = state.revisionCounts[topic.id] || 0;
    touchStudyDate();
    saveState();

    const prev = adjacentTopic(topic.id, -1);
    const next = adjacentTopic(topic.id, 1);
    const bookmarked = Boolean(state.bookmarks[topic.id]);
    const completed = Boolean(state.completed[topic.id]);

    els.main.innerHTML = `
      <article class="lesson-view" data-topic="${topic.id}">
        <section class="lesson-header">
          <span class="lesson-kicker">Unit ${topic.unit}: ${escapeHTML(topic.unitTitle)}${topic.selfStudy ? " | Self-study topic" : ""}</span>
          <div class="lesson-title-row">
            <h1>${escapeHTML(topic.title)}</h1>
            <div class="lesson-actions">
              ${prev ? `<button class="ghost-button" type="button" data-topic-link="${prev.id}">Prev</button>` : ""}
              ${next ? `<button class="ghost-button" type="button" data-topic-link="${next.id}">Next</button>` : ""}
              <button class="${bookmarked ? "primary-button" : "ghost-button"}" type="button" data-action="toggleBookmark" data-topic="${topic.id}">${bookmarked ? "Bookmarked" : "Bookmark"}</button>
              <button class="${completed ? "primary-button" : "ghost-button"}" type="button" data-action="markComplete" data-topic="${topic.id}">${completed ? "Completed" : "Mark done"}</button>
              <button class="ghost-button" type="button" data-action="printPage">Print</button>
            </div>
          </div>
          <p>${escapeHTML(topic.definition)}</p>
          <div class="keyword-row">${topic.keywords.map((keyword) => keywordChip(keyword)).join("")}</div>
        </section>

        ${renderAudioConsole(topic)}

        <div class="lesson-grid">
          <div class="lesson-body" id="lessonBody">
            ${renderLearningModes(topic)}
            ${renderSteps(topic)}
            ${renderVisualLearning(topic)}
            ${renderExamTrainer(topic)}
            ${renderRevision(topic)}
            ${renderQuestionBankForTopic(topic)}
          </div>
          <div class="side-stack">
            ${renderQuiz(topic)}
            ${renderFlashcards(topic)}
            ${renderNotes(topic)}
          </div>
        </div>
      </article>
    `;

    closeFocusPanel(false);
    updateShell();
    els.main.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderAudioConsole(topic) {
    return `
      <section class="audio-console" aria-label="Audio learning">
        <div class="section-head">
          <div>
            <h2>Audio Learning</h2>
            <p class="muted">Listen before reading, then use selected text audio for word, sentence, line, or paragraph revision.</p>
          </div>
          <div class="mode-controls">
            <label><input type="checkbox" data-state-toggle="autoNext" ${state.autoNext ? "checked" : ""}> Auto next</label>
          </div>
        </div>
        <div class="audio-row">
          <button class="primary-button" type="button" data-action="listenEnglish" data-topic="${topic.id}">Listen in English</button>
          <button class="primary-button" type="button" data-action="listenTanglish" data-topic="${topic.id}">Listen in Tanglish</button>
          <button class="ghost-button" type="button" data-action="pauseAudio">Pause</button>
          <button class="ghost-button" type="button" data-action="resumeAudio">Resume</button>
          <button class="ghost-button" type="button" data-action="stopAudio">Stop</button>
          <button class="ghost-button" type="button" data-action="replayAudio">Replay</button>
        </div>
        <div class="audio-controls">
          <button class="ghost-button" type="button" data-action="speakSelection" data-topic="${topic.id}">Speak selection</button>
          <button class="ghost-button" type="button" data-action="revisionPlaylist" data-topic="${topic.id}">Revision playlist</button>
          <button class="ghost-button" type="button" data-action="voicePreset" data-preset="male">Male voice</button>
          <button class="ghost-button" type="button" data-action="voicePreset" data-preset="female">Female voice</button>
          <button class="ghost-button" type="button" data-action="voicePreset" data-preset="natural">Natural voice</button>
          <button class="ghost-button" type="button" data-action="toggleRuler">Reading ruler</button>
        </div>
        <div class="answer-block">
          <strong>Audio script preview:</strong>
          ${pBlock(audioScript(topic, "English"))}
        </div>
      </section>
    `;
  }

  function renderLearningModes(topic) {
    const formal = `${topic.definition} In formal hospital pharmacy study, this topic is explained through ${topic.core} It is assessed by definition, objectives, workflow, pharmacist role, records, and patient safety outcome.`;
    const simple = `${topic.title} means ${topic.core} The main idea is simple: ${topic.why}`;
    const tanglish = `Indha topic-la main point enna na, ${topic.core} Hospital-la idhu important, because ${topic.why} Exam-la definition, steps, pharmacist role, and patient safety points clear-a write panna marks varum.`;
    const eli10 = `Imagine a hospital task must reach the right patient safely. This topic teaches the rule, the people, and the steps that make that happen without confusion.`;
    const professor = `Professor view: start with the definition, connect it to hospital service, explain the sequence, mention records and checks, add the pharmacist role, and finish with the safety or economy benefit.`;
    const story = `Story: A hospital need appears. The pharmacy team follows ${topic.workflow.slice(0, 3).join(", ").toLowerCase()}, then checks records and outcome. Because the process is followed, the patient receives safer care.`;
    const scenario = `Scenario: If ${topic.mistakes[0].toLowerCase()}, the pharmacist should return to the standard workflow, document the correction, and communicate with the concerned hospital team.`;

    return `
      <section class="lesson-section">
        <h2>Understanding From Zero Level</h2>
        ${textBlock("Formal English explanation", formal)}
        ${textBlock("Simple English explanation", simple)}
        ${textBlock("Tanglish explanation", tanglish)}
        ${textBlock("Explain-like-I-am-10 version", eli10)}
        ${textBlock("Professor-style version", professor)}
      </section>

      <section class="lesson-section">
        <h2>Examples, Use, and Importance</h2>
        ${textBlock("Real-life example", topic.realLife)}
        ${textBlock("Hospital example", topic.hospital)}
        ${textBlock("Story-based explanation", story)}
        ${textBlock("Scenario-based explanation", scenario)}
        ${textBlock("Why it matters", topic.why)}
        ${textBlock("Where it is used", `It is used in ${topic.unitTitle.toLowerCase()} work, especially when hospital staff need safe, traceable, and standard medicine service.`)}
        <h3>Common mistakes</h3>
        <ul class="clean-list">${topic.mistakes.map((mistake) => `<li>${interactiveInline(mistake)}</li>`).join("")}</ul>
        <h3>FAQs</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Question</th><th>Answer</th></tr></thead>
            <tbody>
              <tr><td>${interactiveInline(`Why is ${topic.title} important?`)}</td><td>${interactiveInline(topic.why)}</td></tr>
              <tr><td>${interactiveInline("What should a hospital pharmacist focus on?")}</td><td>${interactiveInline(`The pharmacist should focus on ${topic.core}`)}</td></tr>
              <tr><td>${interactiveInline("What is the exam-safe way to present it?")}</td><td>${interactiveInline("Write definition, purpose, steps, examples, role of pharmacist, common mistakes, and conclusion.")}</td></tr>
            </tbody>
          </table>
        </div>
        <h3>Important keywords</h3>
        <div class="keyword-row">${topic.keywords.map((keyword) => keywordChip(keyword)).join("")}</div>
        ${textBlock("Summary", `${topic.title} is studied because ${topic.why} The core exam memory is: ${topic.workflow.join(" -> ")}.`)}
        ${textBlock("Conclusion", `A good answer should show that ${topic.title} improves hospital pharmacy practice by making care safer, clearer, economical, and better documented.`)}
      </section>
    `;
  }

  function renderSteps(topic) {
    return `
      <section class="lesson-section">
        <h2>Step-by-step Explanation</h2>
        <ol class="step-list">
          ${topic.workflow.map((step) => `<li data-kind="step" data-text="${escapeAttr(step)}" tabindex="0">${interactiveInline(step)}</li>`).join("")}
        </ol>
      </section>
    `;
  }

  function renderVisualLearning(topic) {
    return `
      <section class="lesson-section">
        <h2>Visual Learning</h2>
        <h3>Process chart</h3>
        ${renderFlowchart(topic)}
        <h3>Mind map</h3>
        ${renderMindMap(topic)}
        <h3>Comparison table</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Part</th><th>Meaning</th><th>Hospital use</th><th>Exam point</th></tr></thead>
            <tbody>
              <tr><td>${interactiveInline("Definition")}</td><td>${interactiveInline(topic.definition)}</td><td>${interactiveInline(topic.hospital)}</td><td>${interactiveInline("Underline the core term and purpose.")}</td></tr>
              <tr><td>${interactiveInline("Purpose")}</td><td>${interactiveInline(topic.why)}</td><td>${interactiveInline("Used to keep hospital pharmacy service safe and traceable.")}</td><td>${interactiveInline("Write purpose after definition.")}</td></tr>
              <tr><td>${interactiveInline("Workflow")}</td><td>${interactiveInline(topic.workflow.join(" -> "))}</td><td>${interactiveInline("Follow the sequence in real service work.")}</td><td>${interactiveInline("Draw this as a flowchart for long answers.")}</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderExamTrainer(topic) {
    const twoMark = `${topic.title}: ${topic.definition} Main importance: ${topic.why}`;
    const fiveMark = [
      `Definition: ${topic.definition}`,
      `Need: ${topic.why}`,
      `Main steps: ${topic.workflow.join("; ")}.`,
      `Hospital example: ${topic.hospital}`,
      "Conclusion: It improves safety, economy, documentation, and patient care."
    ];
    const tenMark = [
      ["Definition", topic.definition],
      ["Introduction", `${topic.title} is a syllabus topic under Unit ${topic.unit}, ${topic.unitTitle}. It connects hospital service with medicine safety and organized pharmacy practice.`],
      ["Main explanation", topic.workflow.join("; ")],
      ["Diagram or flowchart", "Use the process chart shown above. Draw 4 to 6 boxes and connect them in sequence."],
      ["Advantages", "Improves patient safety, reduces confusion, supports records, saves time, and helps hospital teams work consistently."],
      ["Disadvantages or limitations", "Needs trained staff, regular records, time for review, and coordination between departments."],
      ["Applications", topic.hospital],
      ["Conclusion", `Proper practice of ${topic.title} makes hospital pharmacy service safer, more rational, and exam-ready.`]
    ];

    return `
      <section class="lesson-section">
        <h2>Exam Writing Trainer</h2>
        <div class="answer-block">
          <h3>2-mark answer</h3>
          ${pBlock(twoMark)}
        </div>
        <div class="answer-block">
          <h3>5-mark answer</h3>
          <ol>${fiveMark.map((point) => `<li>${interactiveInline(point)}</li>`).join("")}</ol>
        </div>
        <div class="answer-block">
          <h3>10-mark answer</h3>
          ${tenMark.map(([heading, text]) => `<h3>${escapeHTML(heading)}</h3>${pBlock(text)}`).join("")}
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Exam need</th><th>How to write</th></tr></thead>
            <tbody>
              <tr><td>${interactiveInline("University-style answer")}</td><td>${interactiveInline("Use headings, flowchart, short paragraphs, examples, and conclusion.")}</td></tr>
              <tr><td>${interactiveInline("Topper answer")}</td><td>${interactiveInline("Adds pharmacist role, hospital example, records, and safety impact.")}</td></tr>
              <tr><td>${interactiveInline("Average answer")}</td><td>${interactiveInline("Usually gives definition and few points, but misses flowchart and examples.")}</td></tr>
              <tr><td>${interactiveInline("Good answer")}</td><td>${interactiveInline("Definition, need, steps, advantages, limitations, hospital example, conclusion.")}</td></tr>
              <tr><td>${interactiveInline("Examiner expectations")}</td><td>${interactiveInline("Clear syllabus terms, correct sequence, practical pharmacy role, and neat presentation.")}</td></tr>
              <tr><td>${interactiveInline("Mark distribution")}</td><td>${interactiveInline("Definition 1, introduction 1, steps 3, diagram 1, applications 1, advantages or limitations 1, conclusion 1, keywords 1.")}</td></tr>
              <tr><td>${interactiveInline("Keywords to underline")}</td><td>${interactiveInline(topic.keywords.join(", "))}</td></tr>
              <tr><td>${interactiveInline("Where to draw diagrams")}</td><td>${interactiveInline("After introduction, before the main explanation.")}</td></tr>
              <tr><td>${interactiveInline("How much to write")}</td><td>${interactiveInline("2 marks: 3 to 4 lines. 5 marks: half to one page. 10 marks: one and half to two pages with flowchart.")}</td></tr>
              <tr><td>${interactiveInline("Time management")}</td><td>${interactiveInline("2 marks: 2 minutes. 5 marks: 7 minutes. 10 marks: 14 to 16 minutes.")}</td></tr>
              <tr><td>${interactiveInline("How to score full marks")}</td><td>${interactiveInline("Use syllabus words, avoid vague statements, include workflow, pharmacist role, examples, and conclusion.")}</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderRevision(topic) {
    const oneMinute = `${topic.title}: ${topic.definition} Remember: ${topic.workflow.slice(0, 3).join(", ")}.`;
    const fiveMinute = `Definition, purpose, steps, hospital example, common mistakes, and keywords: ${topic.keywords.join(", ")}.`;
    const oneHour = `Read the formal explanation, redraw the flowchart twice, write the 5-mark answer, attempt the quiz, and flip the flashcards.`;
    const oneDay = `Revise this topic with adjacent Unit ${topic.unit} topics and compare definitions, workflow, pharmacist role, and records.`;
    const lastNight = `Memorize definition, ${topic.workflow.length} steps, one hospital example, and the 10-mark structure.`;
    const examDay = `Write neat headings. Underline ${topic.keywords.slice(0, 4).join(", ")}. Draw the flowchart if the answer is 5 or 10 marks.`;
    const mnemonic = topic.workflow.map((step) => step.trim()[0]).join("").toUpperCase();

    return `
      <section class="lesson-section">
        <h2>Revision System</h2>
        <div class="revision-grid">
          ${revisionCard("One-minute revision", oneMinute)}
          ${revisionCard("Five-minute revision", fiveMinute)}
          ${revisionCard("One-hour revision", oneHour)}
          ${revisionCard("One-day revision", oneDay)}
          ${revisionCard("Last-night revision", lastNight)}
          ${revisionCard("Exam-day revision", examDay)}
          ${revisionCard("Mnemonic", `${mnemonic}: use the first letter of each workflow step as a recall chain.`)}
          ${revisionCard("Tanglish recall trick", `Definition first, steps next, example last. Idha order-la recall panna answer neat-a varum.`)}
          ${revisionCard("Must-remember points", topic.keywords.join(", "))}
        </div>
      </section>
    `;
  }

  function renderQuestionBankForTopic(topic) {
    const shortQuestions = buildShortQuestions(topic);
    const longQuestions = buildLongQuestions(topic);
    return `
      <section class="lesson-section">
        <h2>Question Bank</h2>
        <div class="question-grid">
          <article class="question-card">
            <h3>2-mark questions</h3>
            <ol>${shortQuestions.slice(0, 3).map((q) => `<li>${interactiveInline(q)}</li>`).join("")}</ol>
          </article>
          <article class="question-card">
            <h3>5-mark questions</h3>
            <ol>${shortQuestions.slice(2, 5).map((q) => `<li>${interactiveInline(q)}</li>`).join("")}</ol>
          </article>
          <article class="question-card">
            <h3>10-mark questions</h3>
            <ol>${longQuestions.map((q) => `<li>${interactiveInline(q)}</li>`).join("")}</ol>
          </article>
          <article class="question-card">
            <h3>Very important questions</h3>
            <ol>
              <li>${interactiveInline(`Define and explain ${topic.title}.`)}</li>
              <li>${interactiveInline(`Write the role of hospital pharmacist in ${topic.title}.`)}</li>
              <li>${interactiveInline(`Draw a flowchart for ${topic.title}.`)}</li>
            </ol>
          </article>
        </div>
      </section>
    `;
  }

  function renderQuiz(topic) {
    const questions = buildQuiz(topic);
    const previous = state.quizScores[topic.id];
    return `
      <section class="quiz-box">
        <div class="section-head">
          <h2>Quiz</h2>
          ${previous ? `<span class="badge">Best ${previous.best}%</span>` : ""}
        </div>
        <form id="quizForm" data-quiz-topic="${topic.id}">
          ${questions.map((question, index) => `
            <div class="quiz-question">
              <fieldset>
                <legend>${index + 1}. ${escapeHTML(question.q)}</legend>
                ${question.options.map((option, optionIndex) => `
                  <label>
                    <input type="radio" name="q-${index}" value="${optionIndex}">
                    ${escapeHTML(option)}
                  </label>
                `).join("")}
              </fieldset>
            </div>
          `).join("")}
          <div class="question-actions">
            <button class="primary-button" type="button" data-action="submitQuiz" data-topic="${topic.id}">Submit quiz</button>
            <button class="ghost-button" type="button" data-action="resetQuiz" data-topic="${topic.id}">Reset</button>
          </div>
        </form>
        <div id="quizResult"></div>
      </section>
    `;
  }

  function renderFlashcards(topic) {
    const cards = buildFlashcards(topic);
    return `
      <section class="flashcard-zone">
        <div class="section-head">
          <h2>Flashcards</h2>
          <span class="pill">${cards.length} cards</span>
        </div>
        <div class="flashcard-grid">
          ${cards.map(renderFlashcard).join("")}
        </div>
      </section>
    `;
  }

  function renderNotes(topic) {
    return `
      <section class="notes-box">
        <h2>Personal Notes</h2>
        <textarea data-note-topic="${topic.id}" placeholder="Save your own revision notes here">${escapeHTML(state.notes[topic.id] || "")}</textarea>
      </section>
    `;
  }

  function renderSearch(query) {
    const normalized = query.toLowerCase();
    const topicMatches = topics.filter((topic) => topic.searchText.includes(normalized));
    const glossaryMatches = glossaryEntries().filter((entry) => `${entry.term} ${entry.definition}`.toLowerCase().includes(normalized));
    const questionMatches = topics.filter((topic) => [
      ...buildShortQuestions(topic),
      ...buildLongQuestions(topic),
      ...buildQuiz(topic).map((q) => q.q)
    ].join(" ").toLowerCase().includes(normalized));

    els.main.innerHTML = `
      <section class="utility-view">
        <div class="source-band">
          <h1>Search Results</h1>
          <p>${topicMatches.length + glossaryMatches.length + questionMatches.length} local matches for "${escapeHTML(query)}".</p>
        </div>
        <section class="utility-panel">
          <h2>Topics</h2>
          <div class="search-grid">${topicMatches.map((topic) => renderSearchResult(topic, "Topic")).join("") || "<p>No topic matches.</p>"}</div>
        </section>
        <section class="utility-panel">
          <h2>Definitions and Keywords</h2>
          <div class="glossary-grid">
            ${glossaryMatches.map((entry) => renderGlossaryCard(entry)).join("") || "<p>No glossary matches.</p>"}
          </div>
        </section>
        <section class="utility-panel">
          <h2>Questions</h2>
          <div class="search-grid">${questionMatches.map((topic) => renderSearchResult(topic, "Question match")).join("") || "<p>No question matches.</p>"}</div>
        </section>
      </section>
    `;
    updateShell();
  }

  function renderQuestionBank() {
    els.main.innerHTML = `
      <section class="utility-view">
        <div class="source-band">
          <div class="section-head">
            <div>
              <span class="lesson-kicker">All visible topics</span>
              <h1>Question Bank</h1>
              <p>Expected, frequently asked, previous-year style, 2-mark, 5-mark, and 10-mark practice questions.</p>
            </div>
            <button class="ghost-button" type="button" data-action="printPage">Print</button>
          </div>
        </div>
        ${topics.map((topic) => `
          <article class="utility-panel">
            <div class="section-head">
              <h2>Unit ${topic.unit}: ${escapeHTML(topic.title)}</h2>
              <button class="ghost-button" type="button" data-topic-link="${topic.id}">Open lesson</button>
            </div>
            <div class="question-grid">
              <div class="question-card"><h3>2-mark</h3><ol>${buildShortQuestions(topic).slice(0, 3).map((q) => `<li>${interactiveInline(q)}</li>`).join("")}</ol></div>
              <div class="question-card"><h3>5-mark</h3><ol>${buildShortQuestions(topic).slice(2, 5).map((q) => `<li>${interactiveInline(q)}</li>`).join("")}</ol></div>
              <div class="question-card"><h3>10-mark</h3><ol>${buildLongQuestions(topic).map((q) => `<li>${interactiveInline(q)}</li>`).join("")}</ol></div>
            </div>
          </article>
        `).join("")}
      </section>
    `;
  }

  function renderFlashcardView() {
    els.main.innerHTML = `
      <section class="utility-view">
        <div class="source-band">
          <div class="section-head">
            <div>
              <span class="lesson-kicker">Flip revision</span>
              <h1>Flashcards</h1>
              <p>Click any card to flip between question and answer.</p>
            </div>
            <button class="ghost-button" type="button" data-action="printPage">Print</button>
          </div>
        </div>
        ${topics.map((topic) => `
          <section class="flashcard-zone">
            <div class="section-head">
              <h2>${escapeHTML(topic.title)}</h2>
              <button class="ghost-button" type="button" data-topic-link="${topic.id}">Open lesson</button>
            </div>
            <div class="flashcard-grid">${buildFlashcards(topic).map(renderFlashcard).join("")}</div>
          </section>
        `).join("")}
      </section>
    `;
  }

  function renderGlossaryView() {
    els.main.innerHTML = `
      <section class="utility-view">
        <div class="source-band">
          <div class="section-head">
            <div>
              <span class="lesson-kicker">Smart dictionary</span>
              <h1>Glossary</h1>
              <p>Definitions are limited to visible syllabus terms and their direct keywords.</p>
            </div>
            <button class="ghost-button" type="button" data-action="printPage">Print</button>
          </div>
        </div>
        <section class="utility-panel">
          <div class="glossary-grid">
            ${glossaryEntries().map((entry) => renderGlossaryCard(entry)).join("")}
          </div>
        </section>
      </section>
    `;
  }

  function renderPlanner() {
    const countdown = examCountdown();
    const recommended = recommendedTopics(Number(state.dailyGoal || 2));
    els.main.innerHTML = `
      <section class="utility-view">
        <div class="source-band">
          <span class="lesson-kicker">Study planner</span>
          <h1>Planner and Pomodoro</h1>
          <p>Goals, streak, countdown, and timer are saved in localStorage.</p>
        </div>
        <section class="planner-panel">
          <h2>Goals</h2>
          <div class="planner-grid">
            <label class="planner-field">Daily topics
              <input type="number" min="1" max="${topics.length}" value="${state.dailyGoal}" data-planner-field="dailyGoal">
            </label>
            <label class="planner-field">Weekly topics
              <input type="number" min="1" max="${topics.length}" value="${state.weeklyGoal}" data-planner-field="weeklyGoal">
            </label>
            <label class="planner-field">Exam date
              <input type="date" value="${escapeAttr(state.examDate || "")}" data-planner-field="examDate">
            </label>
            <div class="metric"><strong>${countdown}</strong><span>Exam countdown</span></div>
          </div>
        </section>
        <section class="planner-panel">
          <div class="section-head">
            <h2>Daily Recommended Topics</h2>
            <span class="pill">Streak ${state.streakCount || 0}</span>
          </div>
          <div class="search-grid">${recommended.map((topic) => renderSearchResult(topic, "Today")).join("")}</div>
        </section>
        <section class="planner-panel pomodoro">
          <h2>Pomodoro Timer</h2>
          <div class="timer-display" id="pomodoroDisplay">${formatTimer(pomodoroSeconds)}</div>
          <div class="timer-row">
            <select data-pomodoro-mode aria-label="Pomodoro mode">
              <option value="25">25-minute mode</option>
              <option value="50">50-minute mode</option>
              <option value="15">Custom 15-minute mode</option>
            </select>
            <button class="primary-button" type="button" data-action="startPomodoro">Start</button>
            <button class="ghost-button" type="button" data-action="pausePomodoro">Pause</button>
            <button class="ghost-button" type="button" data-action="resetPomodoro">Reset</button>
          </div>
        </section>
      </section>
    `;
    updatePomodoroDisplay();
  }

  function renderMockExam() {
    if (!state.mockExam) {
      els.main.innerHTML = `
        <section class="utility-view">
          <div class="source-band">
            <span class="lesson-kicker">3-hour simulation</span>
            <h1>Mock Exam Mode</h1>
            <p>Random questions are selected from the visible syllabus topics. Written answers stay in this browser only.</p>
          </div>
          <section class="mock-panel">
            <h2>Start Full Exam</h2>
            <p>Duration: 3 hours. Format: short answers, long answers, flowchart prompts, and answer sheet mode.</p>
            <button class="primary-button" type="button" data-action="startMock">Start mock exam</button>
          </section>
        </section>
      `;
      return;
    }

    const remaining = mockRemainingSeconds();
    els.main.innerHTML = `
      <section class="utility-view">
        <div class="source-band">
          <div class="section-head">
            <div>
              <span class="lesson-kicker">Mock exam running</span>
              <h1>Answer Sheet Mode</h1>
            </div>
            <div class="timer-display" id="mockTimer">${formatTimer(remaining)}</div>
          </div>
        </div>
        <section class="mock-panel">
          <div class="question-actions">
            <button class="primary-button" type="button" data-action="finishMock">Finish and review</button>
            <button class="ghost-button" type="button" data-action="printPage">Print answer sheet</button>
            <button class="danger-button" type="button" data-action="resetMock">Reset exam</button>
          </div>
        </section>
        ${state.mockExam.questions.map((question, index) => `
          <section class="mock-panel mock-sheet">
            <h2>Question ${index + 1}: ${escapeHTML(question.type)}</h2>
            ${pBlock(question.text)}
            <textarea data-mock-answer="${index}" placeholder="Write your answer here">${escapeHTML(state.mockExam.answers[index] || "")}</textarea>
            <p class="muted">Expected keywords: ${escapeHTML(question.keywords.join(", "))}</p>
          </section>
        `).join("")}
      </section>
    `;

    document.querySelectorAll("[data-mock-answer]").forEach((textarea) => {
      textarea.addEventListener("input", () => {
        state.mockExam.answers[textarea.dataset.mockAnswer] = textarea.value;
        saveState();
      });
    });

    startMockTimer();
  }

  function renderBookmarks() {
    const bookmarked = topics.filter((topic) => state.bookmarks[topic.id]);
    els.main.innerHTML = `
      <section class="utility-view">
        <div class="source-band">
          <div class="section-head">
            <div>
              <span class="lesson-kicker">Saved study</span>
              <h1>Bookmarks and Notes</h1>
              <p>Bookmarks and personal notes are stored in localStorage.</p>
            </div>
            <button class="danger-button" type="button" data-action="clearBookmarks">Clear bookmarks</button>
          </div>
        </div>
        <section class="utility-panel">
          <h2>Bookmarked Topics</h2>
          <div class="bookmark-grid">
            ${bookmarked.length ? bookmarked.map((topic) => `
              <article class="bookmark-card">
                <h3>${escapeHTML(topic.title)}</h3>
                <p>${escapeHTML(topic.definition)}</p>
                <button class="ghost-button" type="button" data-topic-link="${topic.id}">Open lesson</button>
              </article>
            `).join("") : "<p>No bookmarks yet.</p>"}
          </div>
        </section>
        <section class="utility-panel">
          <h2>Personal Notes</h2>
          <div class="bookmark-grid">
            ${topics.filter((topic) => state.notes[topic.id]).map((topic) => `
              <article class="bookmark-card">
                <h3>${escapeHTML(topic.title)}</h3>
                <p>${escapeHTML(state.notes[topic.id])}</p>
                <button class="ghost-button" type="button" data-topic-link="${topic.id}">Open lesson</button>
              </article>
            `).join("") || "<p>No notes saved yet.</p>"}
          </div>
        </section>
      </section>
    `;
  }

  function renderFlowchart(topic) {
    const steps = topic.workflow.slice(0, 5);
    const width = 760;
    const nodeWidth = 132;
    const gap = 18;
    return `
      <div class="diagram-wrap">
        <svg viewBox="0 0 ${width} 170" role="img" aria-label="${escapeAttr(topic.title)} process chart">
          ${steps.map((step, index) => {
            const x = 20 + index * (nodeWidth + gap);
            const y = 42;
            const line = index < steps.length - 1 ? `<line class="diagram-line" x1="${x + nodeWidth}" y1="85" x2="${x + nodeWidth + gap}" y2="85"></line>` : "";
            return `
              ${line}
              <g class="diagram-node diagram-label" data-kind="diagram label" data-text="${escapeAttr(step)}" tabindex="0">
                <rect x="${x}" y="${y}" width="${nodeWidth}" height="86"></rect>
                <text x="${x + nodeWidth / 2}" y="${y + 28}" text-anchor="middle">${svgTspans(step, x + nodeWidth / 2, y + 28, 17)}</text>
              </g>
            `;
          }).join("")}
        </svg>
      </div>
    `;
  }

  function renderMindMap(topic) {
    const terms = topic.keywords.slice(0, 6);
    const positions = [
      [88, 48],
      [310, 36],
      [532, 48],
      [88, 164],
      [310, 176],
      [532, 164]
    ];
    return `
      <div class="diagram-wrap">
        <svg viewBox="0 0 620 230" role="img" aria-label="${escapeAttr(topic.title)} mind map">
          <rect x="230" y="85" width="160" height="60" rx="8" fill="var(--primary)" opacity="0.95"></rect>
          <text x="310" y="112" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">${svgTspans("Core topic", 310, 112, 18)}</text>
          ${terms.map((term, index) => {
            const [x, y] = positions[index];
            return `
              <line class="diagram-line" x1="310" y1="115" x2="${x + 44}" y2="${y + 22}"></line>
              <g class="diagram-node diagram-label" data-kind="diagram label" data-text="${escapeAttr(term)}" tabindex="0">
                <rect x="${x}" y="${y}" width="112" height="48"></rect>
                <text x="${x + 56}" y="${y + 21}" text-anchor="middle">${svgTspans(term, x + 56, y + 21, 14)}</text>
              </g>
            `;
          }).join("")}
        </svg>
      </div>
    `;
  }

  function svgTspans(text, x, y, maxChars) {
    const words = text.split(/\s+/);
    const lines = [];
    let line = "";
    words.forEach((word) => {
      const next = line ? `${line} ${word}` : word;
      if (next.length > maxChars && line) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    });
    if (line) lines.push(line);
    return lines.slice(0, 4).map((item, index) => `<tspan x="${x}" dy="${index === 0 ? 0 : 16}">${escapeHTML(item)}</tspan>`).join("");
  }

  function buildQuiz(topic) {
    const related = topics.filter((candidate) => candidate.id !== topic.id);
    const unitPeer = related.find((candidate) => candidate.unit === topic.unit) || related[0];
    const otherPeer = related.find((candidate) => candidate.unit !== topic.unit) || related[1];
    const keyword = topic.keywords[0];
    const lastStep = topic.workflow[topic.workflow.length - 1];
    const firstStep = topic.workflow[0];

    return [
      {
        q: `What is the main purpose of ${topic.title}?`,
        options: [shortOption(topic.why), "To avoid all documentation", `To replace ${unitPeer.title}`, "To remove pharmacist involvement"],
        answer: 0,
        explain: topic.why
      },
      {
        q: `Which first step fits ${topic.title}?`,
        options: [firstStep, "Skip checking", "Issue without records", "Use only memory"],
        answer: 0,
        explain: `The workflow begins with: ${firstStep}.`
      },
      {
        q: `Which keyword belongs to this topic?`,
        options: [keyword, otherPeer.keywords[0], "Unrelated ward decoration", "Random online content"],
        answer: 0,
        explain: `${keyword} is a syllabus keyword for ${topic.title}.`
      },
      {
        q: `Which common mistake should be avoided?`,
        options: [topic.mistakes[0], "Writing the definition clearly", "Drawing a relevant flowchart", "Using hospital example"],
        answer: 0,
        explain: topic.mistakes[0]
      },
      {
        q: `Where is ${topic.title} mainly used?`,
        options: [shortOption(topic.hospital), "Only outside hospital practice", "Only for decorative records", "Only for unrelated community topics"],
        answer: 0,
        explain: topic.hospital
      },
      {
        q: "A good 5-mark answer should include:",
        options: ["Definition, need, steps, hospital example, conclusion", "Only one sentence", "Only a diagram without explanation", "Only unrelated examples"],
        answer: 0,
        explain: "A structured 5-mark answer needs definition, need, steps, example, and conclusion."
      },
      {
        q: `The final review point in this workflow is:`,
        options: [lastStep, "Throw away records", "Avoid communication", "Ignore patient safety"],
        answer: 0,
        explain: `The workflow ends with: ${lastStep}.`
      },
      {
        q: `Which unit contains ${topic.title}?`,
        options: [`Unit ${topic.unit}: ${topic.unitTitle}`, `Unit ${otherPeer.unit}: ${otherPeer.unitTitle}`, "No visible syllabus unit", "External syllabus unit"],
        answer: 0,
        explain: `${topic.title} is under Unit ${topic.unit}: ${topic.unitTitle}.`
      },
      {
        q: "What should be underlined in exam answers?",
        options: [topic.keywords.slice(0, 3).join(", "), "Only filler words", "Only page number", "Only the title of another topic"],
        answer: 0,
        explain: "Underline exact syllabus keywords."
      },
      {
        q: "Which answer style usually scores better?",
        options: ["Definition plus workflow plus pharmacist role plus hospital example", "Long paragraph without headings", "Unrelated theory", "Only copied title"],
        answer: 0,
        explain: "Structured answers are easier for examiners to read and mark."
      }
    ];
  }

  function buildShortQuestions(topic) {
    return [
      `Define ${topic.title}.`,
      `Write the importance of ${topic.title} in hospital pharmacy.`,
      `List the steps involved in ${topic.title}.`,
      `Mention the role of hospital pharmacist in ${topic.title}.`,
      `Write common mistakes and important keywords for ${topic.title}.`
    ];
  }

  function buildLongQuestions(topic) {
    return [
      `Explain ${topic.title} with definition, flowchart, pharmacist role, hospital example, advantages, limitations, and conclusion.`,
      `Discuss ${topic.title} as a hospital pharmacy syllabus topic and write how it improves patient safety, documentation, and rational practice.`
    ];
  }

  function buildFlashcards(topic) {
    return [
      { front: `Define ${topic.title}.`, back: topic.definition },
      { front: "Why does it matter?", back: topic.why },
      { front: "Main workflow", back: topic.workflow.join(" -> ") },
      { front: "Hospital example", back: topic.hospital },
      { front: "Important keywords", back: topic.keywords.join(", ") }
    ];
  }

  function renderFlashcard(card) {
    return `
      <article class="flashcard" tabindex="0" role="button" aria-label="Flip flashcard">
        <div class="flashcard-inner">
          <div class="flash-face flash-front">${interactiveInline(card.front)}</div>
          <div class="flash-face flash-back">${interactiveInline(card.back)}</div>
        </div>
      </article>
    `;
  }

  function submitQuiz(topicId) {
    const topic = topicById[topicId];
    const form = document.querySelector(`[data-quiz-topic="${CSS.escape(topicId)}"]`);
    if (!topic || !form) return;
    const questions = buildQuiz(topic);
    let score = 0;
    const explanations = questions.map((question, index) => {
      const chosen = form.querySelector(`input[name="q-${index}"]:checked`);
      const value = chosen ? Number(chosen.value) : -1;
      const correct = value === question.answer;
      if (correct) score += 1;
      return `<li><strong>Q${index + 1}:</strong> ${correct ? "<span class='result-good'>Correct</span>" : "<span class='result-risk'>Review</span>"} - ${escapeHTML(question.explain)}</li>`;
    });
    const percent = Math.round((score / questions.length) * 100);
    const previous = state.quizScores[topicId]?.best || 0;
    state.quizScores[topicId] = {
      best: Math.max(previous, percent),
      last: percent,
      attempts: (state.quizScores[topicId]?.attempts || 0) + 1
    };
    if (percent >= 80) state.completed[topicId] = true;
    saveState();
    updateShell();
    const result = document.getElementById("quizResult");
    result.innerHTML = `
      <div class="answer-block">
        <h3>Result: ${percent}%</h3>
        <p>${percent >= 80 ? "Strong topic. Keep revising with flashcards." : "Weak-area detected. Revisit the workflow, keywords, and exam answer structure."}</p>
        <ol>${explanations.join("")}</ol>
      </div>
    `;
    toast(`Quiz saved: ${percent}%`);
  }

  function openFocusFor(element) {
    const text = (element.dataset.text || element.textContent || "").trim();
    if (!text) return;
    if (selectedFragment) selectedFragment.classList.remove("selected-fragment");
    selectedFragment = element;
    selectedFragment.classList.add("selected-fragment");
    const lessonBody = document.getElementById("lessonBody");
    if (lessonBody) lessonBody.classList.add("focus-dim");
    document.body.classList.add("focus-open");

    const topic = currentTopic() || topicById[state.lastTopic];
    const entry = findGlossaryEntry(text, topic);
    const related = topic ? topic.keywords.filter((keyword) => normalize(text).includes(normalize(keyword)) || normalize(keyword).includes(normalize(text))).slice(0, 5) : [];
    const original = truncate(text, 420);

    els.focusContent.innerHTML = `
      <h3>${escapeHTML(capitalize(element.dataset.kind || "selection"))}</h3>
      <div class="focus-block">
        <strong>Original text</strong>
        ${pBlock(original)}
      </div>
      <div class="focus-block">
        <strong>Simple English meaning</strong>
        ${pBlock(entry ? entry.simple : simpleMeaning(original, topic))}
      </div>
      <div class="focus-block">
        <strong>Tanglish explanation</strong>
        ${pBlock(entry ? entry.tanglish : `Idhu ${topic?.title || "lesson"} oda important point. Simple-a solla, ${simpleMeaning(original, topic)}`)}
      </div>
      <div class="focus-block">
        <strong>Real-life example</strong>
        ${pBlock(topic?.realLife || "Use it like a clear checklist in a real task.")}
      </div>
      <div class="focus-block">
        <strong>Hospital example</strong>
        ${pBlock(topic?.hospital || "In hospital practice, this point supports safe pharmacy service.")}
      </div>
      <div class="focus-block">
        <strong>Exam importance</strong>
        ${pBlock(`Use this point in definitions, flowcharts, keywords, or short explanatory lines. Underline exact syllabus terms when relevant.`)}
      </div>
      <div class="focus-block">
        <strong>Related keywords</strong>
        <div class="keyword-row">${(related.length ? related : topic?.keywords.slice(0, 5) || []).map((keyword) => keywordChip(keyword)).join("")}</div>
      </div>
      ${entry ? `
        <div class="focus-block">
          <strong>Pronunciation</strong>
          ${pBlock(entry.pronunciation)}
        </div>` : ""}
      <div class="focus-block">
        <button class="primary-button" type="button" data-action="speakText" data-text="${escapeAttr(original)}" data-topic="${topic?.id || ""}">Listen</button>
        <button class="ghost-button" type="button" data-action="revisionPlaylist" data-topic="${topic?.id || ""}">Revision notes</button>
      </div>
    `;
  }

  function closeFocusPanel(removeSelection = true) {
    document.body.classList.remove("focus-open");
    const lessonBody = document.getElementById("lessonBody");
    if (lessonBody) lessonBody.classList.remove("focus-dim");
    if (removeSelection && selectedFragment) {
      selectedFragment.classList.remove("selected-fragment");
      selectedFragment = null;
    }
  }

  function speakTopic(topic, mode) {
    if (!topic) return;
    speakText(audioScript(topic, mode), mode, topic.id);
  }

  function audioScript(topic, mode) {
    if (mode === "Tanglish") {
      return `Topic: ${topic.title}. Indha topic meaning: ${topic.definition}. Main idea: ${topic.core} Why important: ${topic.why} Steps: ${topic.workflow.join(". ")}. Hospital example: ${topic.hospital}. Exam tip: definition, steps, pharmacist role, keywords, and conclusion write pannunga.`;
    }
    return `Topic: ${topic.title}. Definition: ${topic.definition} Main idea: ${topic.core} Why it matters: ${topic.why} Step by step: ${topic.workflow.join(". ")}. Hospital example: ${topic.hospital}. Exam tip: write definition, steps, pharmacist role, keywords, diagram, and conclusion.`;
  }

  function speakRevisionPlaylist(topic) {
    if (!topic) return;
    state.revisionCounts[topic.id] = (state.revisionCounts[topic.id] || 0) + 1;
    saveState();
    const text = [
      `One minute revision for ${topic.title}.`,
      topic.definition,
      `Must remember workflow: ${topic.workflow.join(". ")}.`,
      `Keywords: ${topic.keywords.join(", ")}.`,
      `Exam answer: definition, need, steps, diagram, example, pharmacist role, conclusion.`
    ].join(" ");
    speakText(text, "Revision", topic.id);
  }

  function speakText(text, mode = "Selection", topicId = "") {
    if (!text.trim()) {
      toast("Select text or open a topic first.");
      return;
    }
    if (!("speechSynthesis" in window)) {
      toast("Speech synthesis is not available in this browser.");
      return;
    }
    stopSpeech();
    currentUtterance = new SpeechSynthesisUtterance(text);
    currentUtterance.rate = Number(state.speed || 1);
    const voice = voices.find((item) => item.name === state.voiceName);
    if (voice) currentUtterance.voice = voice;
    currentUtterance.onend = () => {
      currentUtterance = null;
      if (state.autoNext && topicId && topicById[topicId] && mode !== "Selection") {
        const next = adjacentTopic(topicId, 1);
        if (next) {
          navigate(next.id);
          setTimeout(() => speakTopic(next, mode === "Tanglish" ? "Tanglish" : "English"), 450);
        }
      }
    };
    lastSpeech = { text, mode, topicId };
    window.speechSynthesis.speak(currentUtterance);
  }

  function pauseSpeech() {
    if ("speechSynthesis" in window) window.speechSynthesis.pause();
  }

  function resumeSpeech() {
    if ("speechSynthesis" in window) window.speechSynthesis.resume();
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    currentUtterance = null;
  }

  function replaySpeech() {
    if (lastSpeech.text) speakText(lastSpeech.text, lastSpeech.mode, lastSpeech.topicId);
  }

  function speakSelection() {
    const text = window.getSelection().toString().trim();
    if (!text) {
      toast("Select a word, sentence, line, or paragraph first.");
      return;
    }
    speakText(text, "Selection", currentTopic()?.id || state.lastTopic);
  }

  function loadVoices() {
    if (!("speechSynthesis" in window)) {
      els.voiceSelect.innerHTML = `<option>Speech unavailable</option>`;
      els.voiceSelect.disabled = true;
      return;
    }
    const apply = () => {
      voices = window.speechSynthesis.getVoices();
      els.voiceSelect.innerHTML = `<option value="">Browser default voice</option>${voices.map((voice) => `<option value="${escapeAttr(voice.name)}">${escapeHTML(voice.name)}${voice.lang ? ` (${escapeHTML(voice.lang)})` : ""}</option>`).join("")}`;
      els.voiceSelect.value = state.voiceName || "";
    };
    apply();
    window.speechSynthesis.onvoiceschanged = apply;
  }

  function selectVoicePreset(preset) {
    if (!voices.length) {
      toast("Browser voices are still loading.");
      return;
    }
    const patterns = {
      male: /male|david|mark|george|alex|ravi|kumar|daniel/i,
      female: /female|zira|susan|linda|samantha|heera|lekha|veena/i,
      natural: /natural|neural|premium|online|enhanced/i
    };
    const found = voices.find((voice) => patterns[preset].test(`${voice.name} ${voice.lang}`)) || voices[0];
    state.voiceName = found.name;
    els.voiceSelect.value = found.name;
    saveState();
    toast(`${capitalize(preset)} voice selected if available.`);
  }

  function toggleRuler() {
    els.readingRuler.hidden = !els.readingRuler.hidden;
  }

  function markComplete(topicId) {
    state.completed[topicId] = !state.completed[topicId];
    saveState();
    updateShell();
    renderTopic(topicId);
  }

  function toggleBookmark(topicId) {
    if (state.bookmarks[topicId]) delete state.bookmarks[topicId];
    else state.bookmarks[topicId] = Date.now();
    saveState();
    renderTopic(topicId);
  }

  function clearBookmarks() {
    state.bookmarks = {};
    saveState();
    renderBookmarks();
  }

  function startPomodoro() {
    if (pomodoroInterval) return;
    pomodoroInterval = setInterval(() => {
      pomodoroSeconds = Math.max(0, pomodoroSeconds - 1);
      updatePomodoroDisplay();
      if (pomodoroSeconds <= 0) {
        pausePomodoro();
        toast("Pomodoro complete.");
      }
    }, 1000);
  }

  function pausePomodoro() {
    if (pomodoroInterval) clearInterval(pomodoroInterval);
    pomodoroInterval = null;
  }

  function resetPomodoro() {
    pausePomodoro();
    const mode = document.querySelector("[data-pomodoro-mode]");
    pomodoroSeconds = Number(mode?.value || 25) * 60;
    updatePomodoroDisplay();
  }

  function updatePomodoroDisplay() {
    const display = document.getElementById("pomodoroDisplay");
    if (display) display.textContent = formatTimer(pomodoroSeconds);
  }

  function startMockExam() {
    const shortPool = shuffle(topics.flatMap((topic) => buildShortQuestions(topic).map((text) => ({ type: "Short answer", text, keywords: topic.keywords, topic: topic.id }))));
    const longPool = shuffle(topics.flatMap((topic) => buildLongQuestions(topic).map((text) => ({ type: "Long answer", text, keywords: topic.keywords, topic: topic.id }))));
    const flowPool = shuffle(topics.map((topic) => ({ type: "Diagram or flowchart", text: `Draw and explain the flowchart for ${topic.title}.`, keywords: topic.keywords, topic: topic.id })));
    const questions = [...shortPool.slice(0, 6), ...longPool.slice(0, 3), ...flowPool.slice(0, 2)];
    state.mockExam = {
      startedAt: Date.now(),
      durationSeconds: 180 * 60,
      questions,
      answers: {}
    };
    saveState();
    renderMockExam();
  }

  function finishMockExam() {
    if (!state.mockExam) return;
    const answered = Object.values(state.mockExam.answers || {}).filter((answer) => answer.trim()).length;
    const total = state.mockExam.questions.length;
    const review = state.mockExam.questions.map((question, index) => `
      <article class="question-card">
        <h3>Q${index + 1}: ${escapeHTML(question.type)}</h3>
        ${pBlock(question.text)}
        <p><strong>Self-review keywords:</strong> ${escapeHTML(question.keywords.join(", "))}</p>
        <p><strong>Checklist:</strong> definition, headings, flowchart where needed, hospital example, pharmacist role, conclusion.</p>
      </article>
    `).join("");
    state.mockExam = null;
    saveState();
    els.main.innerHTML = `
      <section class="utility-view">
        <div class="source-band">
          <span class="lesson-kicker">Score review mode</span>
          <h1>Mock Exam Review</h1>
          <p>Answered ${answered}/${total}. Use the checklist to score your written answers manually.</p>
        </div>
        <section class="utility-panel">
          <div class="question-grid">${review}</div>
          <button class="primary-button" type="button" data-view="mock-exam">New mock exam</button>
        </section>
      </section>
    `;
  }

  function resetMockExam() {
    state.mockExam = null;
    saveState();
    renderMockExam();
  }

  function startMockTimer() {
    const timer = document.getElementById("mockTimer");
    if (!timer) return;
    mockInterval = setInterval(() => {
      const remaining = mockRemainingSeconds();
      timer.textContent = formatTimer(remaining);
      if (remaining <= 0) {
        clearInterval(mockInterval);
        mockInterval = null;
        finishMockExam();
      }
    }, 1000);
  }

  function mockRemainingSeconds() {
    if (!state.mockExam) return 0;
    const elapsed = Math.floor((Date.now() - state.mockExam.startedAt) / 1000);
    return Math.max(0, state.mockExam.durationSeconds - elapsed);
  }

  function buildNav() {
    els.unitNav.innerHTML = topicsByUnit.map((unit) => `
      <section class="unit-group">
        <h3>Unit ${unit.number}: ${escapeHTML(unit.title)}</h3>
        ${unit.topics.map((topic) => `
          <button class="topic-link" type="button" data-topic-link="${topic.id}">
            <span>${escapeHTML(topic.title)}</span>
            <small>${state.completed[topic.id] ? "Done" : `U${topic.unit}`}</small>
          </button>
        `).join("")}
      </section>
    `).join("");
  }

  function updateShell() {
    els.completionBadge.textContent = `${completionPercent()}%`;
    document.querySelectorAll(".topic-link").forEach((button) => {
      const id = button.dataset.topicLink;
      button.classList.toggle("active", location.hash.slice(1) === id);
      button.classList.toggle("completed", Boolean(state.completed[id]));
      const small = button.querySelector("small");
      if (small) small.textContent = state.completed[id] ? "Done" : `U${topicById[id]?.unit || ""}`;
    });
  }

  function applyTheme() {
    document.body.classList.remove("theme-dark", "theme-contrast");
    if (state.theme === "dark") document.body.classList.add("theme-dark");
    if (state.theme === "contrast") document.body.classList.add("theme-contrast");
  }

  function applyTextScale() {
    document.documentElement.style.setProperty("--font-scale", state.textScale);
  }

  function registerServiceWorker() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("service-worker.js").catch(() => {
        toast("Offline cache activates on GitHub Pages or a local HTTP server.");
      });
    }
  }

  function startStudyClock() {
    setInterval(() => {
      if (!document.hidden) {
        state.studySeconds += 30;
        saveState();
        const hash = location.hash.slice(1);
        if (hash === "dashboard") updateDashboardMetricOnly();
      }
    }, 30000);
  }

  function updateDashboardMetricOnly() {
    const metrics = document.querySelectorAll(".metric strong");
    if (metrics.length >= 3) metrics[2].textContent = formatStudyTime(state.studySeconds);
  }

  function touchStudyDate() {
    const today = dateKey(new Date());
    if (state.streakDate === today) return;
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    state.streakCount = state.streakDate === dateKey(yesterday) ? (state.streakCount || 0) + 1 : 1;
    state.streakDate = today;
    saveState();
  }

  function glossaryEntries() {
    const terms = new Map();
    Object.keys(glossaryMeanings).forEach((term) => terms.set(normalize(term), term));
    topics.forEach((topic) => {
      topic.keywords.forEach((keyword) => terms.set(normalize(keyword), keyword));
      topic.subtopics.forEach((subtopic) => terms.set(normalize(subtopic), subtopic));
    });
    return [...terms.values()].sort((a, b) => a.localeCompare(b)).map((term) => {
      const definition = glossaryMeanings[term] || glossaryMeanings[findGlossaryKey(term)] || `A syllabus keyword connected to hospital pharmacy topic practice: ${term}.`;
      return {
        term,
        definition,
        simple: definition,
        tanglish: `${term} na hospital pharmacy-la use panna important syllabus word. Meaning: ${definition}`,
        pronunciation: term.replace(/\bPTC\b/g, "P T C").replace(/\bEOQ\b/g, "E O Q").replace(/\bVED\b/g, "V E D").replace(/\bABC\b/g, "A B C")
      };
    });
  }

  function findGlossaryEntry(text, topic) {
    const entries = glossaryEntries();
    const normalizedText = normalize(text);
    return entries.find((entry) => normalize(entry.term) === normalizedText)
      || entries.find((entry) => normalizedText.includes(normalize(entry.term)) && normalize(entry.term).length > 3)
      || (topic ? entries.find((entry) => topic.keywords.some((keyword) => normalize(keyword) === normalize(entry.term))) : null);
  }

  function findGlossaryKey(term) {
    const normalized = normalize(term);
    return Object.keys(glossaryMeanings).find((key) => normalize(key) === normalized);
  }

  function renderGlossaryCard(entry) {
    return `
      <article class="glossary-card" data-kind="glossary term" data-text="${escapeAttr(entry.term)}" tabindex="0">
        <h3>${escapeHTML(entry.term)}</h3>
        <p>${escapeHTML(entry.definition)}</p>
        <p><strong>Simple:</strong> ${escapeHTML(entry.simple)}</p>
        <p><strong>Tanglish:</strong> ${escapeHTML(entry.tanglish)}</p>
        <p><strong>Pronunciation:</strong> ${escapeHTML(entry.pronunciation)}</p>
        <button class="ghost-button" type="button" data-action="speakText" data-text="${escapeAttr(entry.term)}">Audio pronunciation</button>
      </article>
    `;
  }

  function renderSearchResult(topic, label) {
    return `
      <article class="search-result">
        <span class="pill">${escapeHTML(label)}</span>
        <h3>${escapeHTML(topic.title)}</h3>
        <p>${escapeHTML(topic.definition)}</p>
        <button class="ghost-button" type="button" data-topic-link="${topic.id}">Open lesson</button>
      </article>
    `;
  }

  function textBlock(title, text) {
    return `<h3>${escapeHTML(title)}</h3>${pBlock(text)}`;
  }

  function pBlock(text) {
    return `<p class="interactive-block" data-kind="paragraph" data-text="${escapeAttr(text)}" tabindex="0">${interactiveInline(text)}</p>`;
  }

  function interactiveInline(text) {
    const escaped = escapeHTML(text);
    const sentenceParts = escaped.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [escaped];
    return sentenceParts.map((sentence) => {
      const rawSentence = decodeEntities(sentence).trim();
      const words = sentence.split(/(\s+)/).map((part) => {
        if (/^\s+$/.test(part)) return part;
        const plain = cleanWord(decodeEntities(part));
        return `<span class="word" data-kind="word" data-text="${escapeAttr(plain || decodeEntities(part))}" tabindex="0">${part}</span>`;
      }).join("");
      return `<span class="sentence" data-kind="sentence" data-text="${escapeAttr(rawSentence)}" tabindex="0">${words}</span>`;
    }).join(" ");
  }

  function keywordChip(keyword) {
    return `<span class="keyword-chip" data-kind="keyword" data-text="${escapeAttr(keyword)}" tabindex="0">${escapeHTML(keyword)}</span>`;
  }

  function revisionCard(title, text) {
    return `
      <article class="revision-card">
        <h3>${escapeHTML(title)}</h3>
        ${pBlock(text)}
      </article>
    `;
  }

  function simpleMeaning(text, topic) {
    if (topic) {
      return `${truncate(text, 160)} is a point connected to ${topic.title}. In simple words, remember it with this idea: ${topic.core}`;
    }
    return `${truncate(text, 160)} is an important study point from the visible syllabus.`;
  }

  function completionPercent() {
    return Math.round((topics.filter((topic) => state.completed[topic.id]).length / topics.length) * 100);
  }

  function averageQuizScore() {
    const scores = Object.values(state.quizScores).map((score) => score.best).filter(Number.isFinite);
    if (!scores.length) return null;
    return Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);
  }

  function weakTopics() {
    return topics.filter((topic) => state.quizScores[topic.id] && state.quizScores[topic.id].best < 70).slice(0, 6);
  }

  function strongTopics() {
    return topics.filter((topic) => state.quizScores[topic.id] && state.quizScores[topic.id].best >= 80).slice(0, 6);
  }

  function recommendedTopics(count) {
    const unfinished = topics.filter((topic) => !state.completed[topic.id]);
    const weak = weakTopics();
    return [...weak, ...unfinished.filter((topic) => !weak.includes(topic))].slice(0, count);
  }

  function currentTopic() {
    const view = document.querySelector(".lesson-view");
    return view ? topicById[view.dataset.topic] : null;
  }

  function adjacentTopic(topicId, direction) {
    const index = topics.findIndex((topic) => topic.id === topicId);
    if (index < 0) return null;
    return topics[index + direction] || null;
  }

  function examCountdown() {
    if (!state.examDate) return "Set date";
    const target = new Date(`${state.examDate}T00:00:00`);
    const today = new Date();
    const diff = Math.ceil((target - new Date(today.getFullYear(), today.getMonth(), today.getDate())) / 86400000);
    if (diff < 0) return "Past";
    if (diff === 0) return "Today";
    return `${diff} days`;
  }

  function formatStudyTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return `${hours}h ${rest}m`;
  }

  function formatTimer(seconds) {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return [hrs, mins, secs].map((part) => String(part).padStart(2, "0")).join(":");
  }

  function shortOption(text) {
    return truncate(text.replace(/\.$/, ""), 96);
  }

  function truncate(text, length) {
    if (!text) return "";
    return text.length > length ? `${text.slice(0, length - 3)}...` : text;
  }

  function capitalize(text) {
    return text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
  }

  function normalize(text) {
    return String(text || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  }

  function cleanWord(text) {
    return String(text || "").replace(/^[^a-zA-Z0-9]+|[^a-zA-Z0-9]+$/g, "");
  }

  function escapeHTML(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function escapeAttr(value) {
    return escapeHTML(value).replace(/\n/g, " ");
  }

  function decodeEntities(value) {
    const textarea = document.createElement("textarea");
    textarea.innerHTML = value;
    return textarea.value;
  }

  function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function dateKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }

  function loadState() {
    const base = stateDefaults();
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        ...base,
        ...saved,
        completed: { ...base.completed, ...(saved.completed || {}) },
        bookmarks: { ...base.bookmarks, ...(saved.bookmarks || {}) },
        notes: { ...base.notes, ...(saved.notes || {}) },
        quizScores: { ...base.quizScores, ...(saved.quizScores || {}) },
        revisionCounts: { ...base.revisionCounts, ...(saved.revisionCounts || {}) }
      };
    } catch {
      return base;
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function toast(message) {
    clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.classList.add("show");
    toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2600);
  }
})();
