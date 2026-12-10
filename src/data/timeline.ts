export interface TimelineItem {
  title: string;
  company: string;
  image?: string;
  date: string;
  sortDate: string;
  points: string[];
  type: "work" | "education";
}

// Source: CV "Rupshikha_Sen_resume_postdoc_dec26" (Dec 2026).
export const timeline: TimelineItem[] = [
  {
    title: "Postdoctoral Researcher",
    company: "Sanofi & Johns Hopkins University",
    image: "/img/logos/jhu.png",
    date: "May '25 – present",
    sortDate: "2025-05",
    points: [
      "Pharmacoepidemiology and pharmacovigilance initiatives within the specialty-care pipeline, using real-world evidence and advanced signal detection for drug safety assessments.",
      "Leads a national analysis of drug utilization management strategies to evaluate drug policy and economics, from protocol design through manuscript.",
      "Designs research protocols and uses R for data management and visualization, focusing on REMS and therapeutic areas including multiple sclerosis and Parkinson's disease.",
    ],
    type: "work",
  },
  {
    title: "Oncology Outcomes Research Intern",
    company: "AstraZeneca · Gaithersburg, MD",
    image: "/img/logos/az.png",
    date: "Jun '24 – Aug '24",
    sortDate: "2024-06",
    points: [
      "Observational research for the Lung Oncology team using healthcare claims, medical records and survey data. Contributed to cost-effectiveness and budget-impact studies.",
      "Evidence on treatment patterns, testing patterns and prescription trends using Optum, IQVIA PharMetrics Plus and Flatiron CGDB/EHR.",
      "Epidemiological models to inform the evidence base for FDA approval.",
    ],
    type: "work",
  },
  {
    title: "Master of Health Science, Epidemiology",
    company: "Johns Hopkins Bloomberg School of Public Health · Baltimore, MD",
    image: "/img/logos/jhu.png",
    date: "Sep '22 – May '24",
    sortDate: "2022-09",
    points: [
      "Delta Omega (Alpha chapter) · Master's Tuition Scholarship · Center Scholar, Center for Drug Effectiveness Research · Doctoral-level grade in comprehensive exams.",
      "Coursework: epidemiology, biostatistics, drug development, clinical trials management, the U.S. healthcare system, health economics.",
    ],
    type: "education",
  },
  {
    title: "Research Assistant, Department of Epidemiology",
    company: "Johns Hopkins University · Baltimore, MD",
    image: "/img/logos/jhu.png",
    date: "Dec '22 – May '24",
    sortDate: "2022-12",
    points: [
      "Designed and implemented retrospective cohort methods for longitudinal analysis.",
      "Analyzed real-world EHR data in R for 1.2M+ people living with HIV to study long COVID.",
      "Planned epidemiologic and regression methods for time-varying analysis.",
    ],
    type: "work",
  },
  {
    title: "Drug Safety Physician (Pfizer BNT162b2 vaccine)",
    company: "Indegene · Bengaluru, India",
    image: "/img/logos/indegene.png",
    date: "Apr '21 – Aug '22",
    sortDate: "2021-04",
    points: [
      "Optimized Oracle Argus safety systems for a 3× increase in safety data turnover.",
      "Causality assessment of adverse event reports for drug safety signal studies, including serious events.",
      "Worked with international stakeholders on FDA, MHRA-UK, EMA and PMDA requirements.",
    ],
    type: "work",
  },
  {
    title: "Associate Dentist",
    company: "Dr. Chandra's Dental Clinic · New Delhi, India",
    image: "/img/logos/dentistry.png",
    date: "Mar '20 – Mar '21",
    sortDate: "2020-03",
    points: [
      "Diagnosed oral pathoses; performed surgical procedures, restorations, root canal treatment and prostheses.",
      "Ran day-to-day clinic operations, inventory, billing and records.",
    ],
    type: "work",
  },
  {
    title: "House Surgeon",
    company: "Rajiv Gandhi University of Health Sciences · Bengaluru, India",
    image: "/img/logos/dscds.png",
    date: "Aug '18 – Nov '19",
    sortDate: "2018-08",
    points: [
      "Rotated through 8 dental specialties; treatment plans for 150+ patients including oral cancer cases.",
      "Primary dentist at 3 public health centres; organized government-funded rural outreach programs.",
    ],
    type: "work",
  },
  {
    title: "Bachelor of Dental Surgery (DDS equivalent)",
    company: "Rajiv Gandhi University of Health Sciences · Karnataka, India",
    image: "/img/logos/rguhs.png",
    date: "Sep '14 – Nov '19",
    sortDate: "2014-09",
    points: [
      "Best Outgoing Student (All-rounder). University top 10 in Pharmacology and Oral & Maxillofacial Surgery.",
    ],
    type: "education",
  },
];
