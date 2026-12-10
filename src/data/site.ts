// Single source of truth for personal details. Edit here; every page reads from it.
// Sources: CV "Rupshikha_Sen_resume_postdoc_dec26" and publication list (Dec 2026).
export const site = {
  name: "Rupshikha Sen",
  credentials: "BDS, MHS",
  role: "Postdoctoral Researcher · Pharmacoepidemiology",
  affiliation: "Sanofi & Johns Hopkins University",
  tagline:
    "My research uses claims, electronic health records and pharmacovigilance data to study drug safety, medication use and drug policy.",
  description:
    "Rupshikha Sen, BDS, MHS. Postdoctoral researcher in pharmacoepidemiology at Sanofi and Johns Hopkins University.",
  email: "rupshikhasen@gmail.com",
  cv: "/cv/Rupshikha_Sen_CV.pdf",
  photo: "/img/profile-pic.jpg",
};

export const navigation = [
  { name: "Home", href: "/" },
  { name: "Research", href: "/research" },
  { name: "Experience", href: "/experience" },
] as const;

export const focusAreas = [
  {
    title: "Pharmacovigilance & Signal Detection",
    body: "Signal detection with spontaneous reports and electronic healthcare data. Evaluation of FDA REMS programs for drug-induced liver injury.",
    icon: "shield",
  },
  {
    title: "Drug Utilization & Policy",
    body: "Use of prior authorization, step therapy and quantity limits in the United States, from national pharmacy claims.",
    icon: "chart",
  },
  {
    title: "Medication Safety in Older Adults",
    body: "Polypharmacy, over-the-counter and supplement use, and drug-drug interactions among older adults in the U.S.",
    icon: "pill",
  },
  {
    title: "Neurology and Oncology Outcomes",
    body: "Long-term outcomes in multiple sclerosis and Parkinson's disease. Survival modeling in lung cancer.",
    icon: "database",
  },
];

export const teaching = [
  { code: "140.621", name: "Statistical Methods in Public Health I" },
  { code: "140.622", name: "Statistical Methods in Public Health II" },
  { code: "340.721", name: "Epidemiologic Inference in Public Health I" },
  { code: "340.645", name: "Introduction to Clinical Trials" },
];

export const certificates = [
  { name: "Pharmacoepidemiology and Drug Safety", date: "May 2023" },
  { name: "Clinical Trials", date: "May 2023" },
  { name: "Public Health Economics", date: "May 2024" },
];

export const trainingProjects = [
  { title: "Cost-effectiveness model", body: "Excel decision tree and Markov model deriving QALYs and the ICER for rivaroxaban plus standard of care vs. standard of care alone." },
  { title: "Phase 3 design for FDA submission", body: "Study design for a therapeutic COVID-19 vaccine with primary and secondary efficacy, effectiveness and safety endpoints." },
  { title: "Vaccine registry design", body: "Population, recruitment and data collection for a post-approval registry to inform FDA regulation of a new vaccine." },
  { title: "Clinical trial protocol", body: "Remdesivir plus standard of care vs. placebo plus standard of care in people living with HIV." },
];
