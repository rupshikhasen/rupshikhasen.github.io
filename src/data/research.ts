// Author lists as provided. The site bolds "Sen R" automatically.
export type PubStatus = "published" | "in-press" | "under-review";

export interface Publication {
  authors: string;
  title: string;
  journal?: string; // omit for under-review papers
  year?: string;
  status: PubStatus;
  note?: string;
  url?: string;
  topic: string;
}

// Links verified against Crossref/PubMed (Dec 2026).

export const publications: Publication[] = [
  {
    authors: "Sen R, Mehta HB, Ballreich J, Rashidi E, Anderson G, Levy J, Alexander GC",
    title: "Use of Prior Authorization, Step Therapy, and Quantity Limits in the United States: A National Pharmacy Claims Analysis",
    journal: "American Journal of Managed Care",
    year: "2027",
    status: "in-press",
    note: "First author · Ahead of print",
    topic: "Drug policy",
  },
  {
    authors: "Qato DM, Wilder J, Ondanat Veetil SK, Li QJ, Sen R, Alexander GC",
    title: "Polypharmacy and Drug-Drug Interactions Among Older Adults",
    journal: "JAMA",
    year: "Oct 2026",
    status: "published",
    note: "336(15):1369",
    url: "https://doi.org/10.1001/jama.2026.17268",
    topic: "Medication safety",
  },
  {
    authors: "E JY, Maro JC, Muñoz MA, Cohet C, Sen R, Ryan P, Bray BD, Tcherny-Lessenot S, Alexander GC, Juhaeri J",
    title: "Strengthening Pharmacovigilance Signal Detection With Electronic Healthcare Data",
    journal: "Pharmacoepidemiology and Drug Safety",
    year: "Dec 2026",
    status: "published",
    note: "35(12):e70553",
    url: "https://doi.org/10.1002/pds.70553",
    topic: "Pharmacovigilance",
  },
  {
    authors: "Noorali AA, Hussain Merchant AA, Afzal N, Sen R, Junaid V, Khoja A, Al-Kindi S, Vaughan EM, Khan UI, Safdar NF, Virani SS, Sheikh S",
    title: "Built Environment and Cardiovascular Diseases - Insights from a Global Review",
    journal: "Current Atherosclerosis Reports",
    year: "Mar 2025",
    status: "published",
    note: "27(1):36",
    url: "https://doi.org/10.1007/s11883-025-01282-2",
    topic: "Cardiovascular",
  },
  {
    authors: "Qato DM, Wilder J, Ondanat Veetil SK, Li QJ, Sen R, Alexander GC",
    title: "Prescription and Over-the-Counter Medications and Dietary Supplement Use, Concurrent Use and Interacting Drug Regimens Among Older Adults in the U.S.",
    status: "under-review",
    topic: "Medication safety",
  },
  {
    authors: "Friberg E, Greene N, Pettersson E, Oelrich O, Fink K, Sen R, Schuller JC, Naditch-Brule L, Celzo F, Wong C, Vargas WS, Syed S, Turner T, Wallstroem E, E JY",
    title: "EDSS Progression-Free Status is Associated with Improved Long-Term Survival in Multiple Sclerosis: A Swedish Nationwide Landmark Cohort Study",
    status: "under-review",
    topic: "Neurology",
  },
];

export interface Presentation {
  title: string;
  authors?: string;
  meeting: string;
  location: string;
  date: string;
  sortDate: string;
  format: string;
  url?: string;
}

export const presentations: Presentation[] = [
  {
    title: "EDSS Progression-Free Status is Associated with Improved Long-Term Survival in Multiple Sclerosis: A Swedish Nationwide Landmark Cohort Study",
    authors: "Friberg E, Greene N, Pettersson E, Oelrich O, Fink K, Sen R, Schuller JC, Naditch-Brule L, Celzo F, Wong C, Vargas WS, Syed S, Turner T, Wallstroem E, E JY",
    meeting: "ECTRIMS 2026 · MENACTRIMS 2026",
    location: "Toronto · Riyadh",
    date: "Oct – Nov 2026",
    sortDate: "2026-10",
    format: "Oral presentation · Poster",
  },
  {
    title: "Complementary Strengths of Spontaneous Reporting Systems and Electronic Healthcare Data in Signal Detection: A Comparative Review",
    authors: "Sen R, Alexander GC, E JY, Juhaeri J",
    meeting: "ISPE 2026",
    location: "Milan",
    date: "2026",
    sortDate: "2026-08-b",
    format: "Spotlight poster",
  },
  {
    title: "Design and Effectiveness of FDA Risk Evaluation and Mitigation Strategies for Drug-Induced Liver Injury",
    authors: "Sen R, Bassin L, Toyserkani G, Blumentals WA, Alexander GC, E JY",
    meeting: "ISPE 2026",
    location: "Milan",
    date: "2026",
    sortDate: "2026-08-a",
    format: "Poster",
  },
  {
    title: "Use of Prior Authorization, Step Therapy, and Quantity Limits in the United States: A National Pharmacy Claims Analysis",
    authors: "Sen R, Mehta HB, Ballreich J, Rashidi E, Anderson G, Levy JF, Alexander GC",
    meeting: "ISPOR 2026",
    location: "Philadelphia",
    date: "May 2026",
    sortDate: "2026-05",
    format: "Poster (abstract in Value in Health 29(6):S222)",
    url: "https://doi.org/10.1016/j.jval.2026.03.1139",
  },
  {
    title: "Epidemiological model estimating life-years gained in patients with the STK11 mutation treated with Imfinzi (durvalumab), based on real-world data",
    meeting: "Florida Society of Clinical Oncology",
    location: "Florida",
    date: "Nov 2024",
    sortDate: "2024-11",
    format: "Presentation",
  },
];
