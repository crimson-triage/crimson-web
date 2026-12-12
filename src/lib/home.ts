import type { TierId } from "@/lib/tiers";

/** Every case on the site is made up. Keep the "made up" labels on screen. */
export type SampleCase = {
  id: string;
  name: string;
  title: string;
  text: string;
  tier: TierId;
};

export const HERO_CASES: readonly SampleCase[] = [
  { id: "h1", name: "Rohan M.", title: "Facial swelling", text: "Face swollen since last night, with fever.", tier: "crimson" },
  { id: "h2", name: "Aisha K.", title: "Broken filling", text: "Sharp pain when chewing on the left side.", tier: "amber" },
  { id: "h3", name: "Meera S.", title: "Recurring toothache", text: "Comes and goes for about a week.", tier: "green" },
  { id: "h4", name: "Vikram P.", title: "Bleeding gums", text: "A little bleeding when brushing. No pain.", tier: "green" },
  { id: "h5", name: "Neha D.", title: "Root canal check-in", text: "Follow-up after treatment last month.", tier: "blue" },
];

/** The case that a patient update moves from Green up to Amber. */
export const MOVED_CASE_ID = "h3";

export const DASHBOARD_CASES: readonly Pick<SampleCase, "id" | "name" | "title" | "tier">[] = [
  { id: "d1", name: "Rohan M.", title: "Facial swelling", tier: "crimson" },
  { id: "d2", name: "Aisha K.", title: "Broken filling", tier: "amber" },
  { id: "d3", name: "Meera S.", title: "Recurring toothache", tier: "green" },
  { id: "d4", name: "Vikram P.", title: "Bleeding gums", tier: "green" },
  { id: "d5", name: "Neha D.", title: "Root canal check-in", tier: "blue" },
  { id: "d6", name: "Arjun T.", title: "Suture check", tier: "blue" },
];

export const NEW_CASE = {
  id: "d7",
  name: "Priya N.",
  title: "Cold sensitivity",
  tier: "amber" as TierId,
  quote: "Tooth hurts when I drink cold water. Swelling started this morning.",
  facts: "Pain, swelling · 7/10 · 2 photos",
  summary: "Summary: sensitivity to cold with new swelling; seen today.",
};

export const SYMPTOMS = ["Pain", "Swelling", "Bleeding", "Trauma"] as const;

/** SVG path data for the 24x24 dashboard icons. */
export const ICONS = {
  queue: "M4 6h16M4 12h16M4 18h10",
  cases: "M6 3h12v18H6zM9 8h6M9 12h6M9 16h4",
  patients: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1.5-4.5 4.5-6.5 8-6.5s6.5 2 8 6.5",
  follow: "M12 7v5l3 2M20.5 12a8.5 8.5 0 1 1-2.5-6",
  night: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z",
  closed: "M5 12l4 4 10-10",
  reports: "M7 3h7l5 5v13H7zM14 3v5h5",
  settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M2 12h3M19 12h3",
} as const;

export type IconName = keyof typeof ICONS;

export const DASHBOARD_MENU: readonly { icon: IconName; label: string }[] = [
  { icon: "queue", label: "Queue" },
  { icon: "cases", label: "Cases" },
  { icon: "patients", label: "Patients" },
  { icon: "follow", label: "Follow-ups" },
  { icon: "night", label: "Off-hours" },
  { icon: "closed", label: "Closed cases" },
  { icon: "reports", label: "Reports" },
  { icon: "settings", label: "Clinic settings" },
];

export type Feature = { id: "reports" | "follow-ups" | "off-hours"; tag: string; color: string; title: string; body: string };

export const FEATURES: readonly Feature[] = [
  {
    id: "reports",
    tag: "REPORTS",
    color: "#111111",
    title: "A report for every case",
    body: "Each case becomes a clean PDF: the complaint, symptoms, photos, the suggested tier and the dentist's decision. Ready to print, file or share.",
  },
  {
    id: "follow-ups",
    tag: "BLUE · FOLLOW-UPS",
    color: "#0637F3",
    title: "Follow-ups that don't slip",
    body: "Recovered cases move to Blue. When the follow-up time you set has passed, Crimson asks: follow up on this case?",
  },
  {
    id: "off-hours",
    tag: "OFF-HOURS",
    color: "#0A2537",
    title: "Nights and weekends, covered",
    body: "When the clinic is closed, urgent cases reach your on-call dentist, who can review them or send the patient to a partner hospital.",
  },
];

export const WITHOUT_CRIMSON = [
  "Patients are seen in the order they arrive.",
  "The front desk guesses who's urgent.",
  "Messages after hours wait until morning.",
  "Follow-ups live in someone's memory.",
  "Case notes are spread across paper and chats.",
] as const;

export const WITH_CRIMSON = [
  "The most urgent patient is seen first.",
  "AI suggests the tier. The dentist decides.",
  "Urgent cases reach the on-call dentist.",
  "Crimson asks when it's time to follow up.",
  "Every case has one clean report.",
] as const;