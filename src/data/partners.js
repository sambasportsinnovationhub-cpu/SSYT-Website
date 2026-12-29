import { PARTNER_LOGOS } from "./partnerLogos";

// Partners and funders, as supplied by the organization on 2026-12-29.
// Group order and the order within each group follow the organization's
// list. `full` spells out an acronym; `mono` overrides the badge letters.
// Some names were lightly tidied ("Msa" -> Mombasa, "Africa Union" ->
// African Union, "Troup" -> Troupe); nothing was added.
//
// Logos live in public/img/partners (map in partnerLogos.js).

export const PARTNER_GROUPS = [
  {
    id: "government",
    title: "Government",
    icon: "fa-landmark",
    partners: [
      { name: "County Governments", mono: "CG", full: "Kwale, Mombasa, Kilifi, Taita Taveta, Lamu, Tana River, Nairobi, Turkana and Migori" },
      { name: "County Commissioners" },
      { name: "NGAO", full: "National Government Administration Officers" },
      { name: "County Director of Education", mono: "CDE" },
      { name: "State Department for Gender", mono: "SDG" },
      { name: "State Department for Youth Affairs", mono: "SDY" },
      { name: "State Department for Children Services", mono: "SDC" },
      { name: "Probation and Aftercare Services", mono: "PAS" },
      { name: "Judiciary", mono: "JUD" },
      { name: "Kenya Prisons Service", mono: "KPS" },
      { name: "NYS", full: "National Youth Service" },
      { name: "Kenya Police Service", mono: "KP" },
      { name: "KWS", full: "Kenya Wildlife Service" },
      { name: "NEMA", full: "National Environment Management Authority" },
      { name: "KFS", full: "Kenya Forest Service" },
    ],
  },
  {
    id: "commissions",
    title: "Commissions & Authorities",
    icon: "fa-balance-scale",
    partners: [
      { name: "NACADA", full: "National Authority for the Campaign Against Alcohol and Drug Abuse" },
      { name: "NCIC", full: "National Cohesion and Integration Commission" },
      { name: "NCTC", full: "National Counter Terrorism Centre" },
      { name: "Coast Development Authority", mono: "CDA" },
    ],
  },
  {
    id: "un",
    title: "UN Bodies",
    icon: "fa-globe",
    partners: [
      { name: "UNODC", full: "United Nations Office on Drugs and Crime" },
      { name: "UNOCT", full: "United Nations Office of Counter-Terrorism" },
      { name: "UNDP", full: "United Nations Development Programme" },
      { name: "UN Women", mono: "UNW" },
    ],
  },
  {
    id: "international",
    title: "International Partners",
    icon: "fa-globe-africa",
    partners: [
      { name: "US Embassy", mono: "US", full: "U.S. Embassy Nairobi" },
      { name: "European Union", mono: "EU" },
      { name: "IGAD", full: "Intergovernmental Authority on Development" },
      { name: "African Union", mono: "AU" },
      { name: "Kerk in Actie", mono: "KiA" },
      { name: "Cordaid", mono: "CA" },
      { name: "Plan International", mono: "PI" },
      { name: "Fazil Chinoy Fellowship", mono: "FCF" },
      { name: "FHI 360", mono: "FHI" },
      { name: "Grand Challenges Canada", mono: "GCC" },
    ],
  },
  {
    id: "corporate",
    title: "Corporates",
    icon: "fa-building",
    partners: [
      { name: "KPA", full: "Kenya Ports Authority" },
      { name: "KMA", full: "Kenya Maritime Authority" },
      { name: "KMFRI", full: "Kenya Marine and Fisheries Research Institute" },
      { name: "Kenya Ferry Services", mono: "KF" },
      { name: "Base Titanium", mono: "BT" },
      { name: "Kombani Homes Limited", mono: "KH" },
      { name: "Kenya Bixa Ltd", mono: "KB" },
      { name: "Al Mahrous Lounge and Barbershop", mono: "AM" },
      { name: "Adams Grooming", mono: "AG" },
    ],
  },
  {
    id: "national-csos",
    title: "National Civil Society",
    icon: "fa-hands-helping",
    partners: [
      { name: "Baraza Media Lab", mono: "BML" },
      { name: "Swahilipot Hub Foundation", mono: "SH" },
      { name: "KCDF", full: "Kenya Community Development Foundation" },
      { name: "NCCK", full: "National Council of Churches of Kenya" },
      { name: "Stretchers Youth Organization", mono: "SYO" },
      { name: "KUPPET", full: "Kenya Union of Post Primary Education Teachers" },
      { name: "Reachout Centre Trust", mono: "RCT" },
      { name: "Teens Watch Centre", mono: "TW" },
    ],
  },
  {
    id: "local-csos",
    title: "Local Civil Society",
    icon: "fa-seedling",
    partners: [
      { name: "Coalition of Creatives", mono: "CoC" },
      { name: "Wahapahapa Waste Management Org", mono: "WW" },
      { name: "Green Minds Youth Org", mono: "GM" },
      { name: "Young Generation Talent Nurture", mono: "YG" },
      { name: "HUDA" },
      { name: "HURIA" },
      { name: "Licodep", mono: "LCD" },
    ],
  },
  {
    id: "media",
    title: "Media",
    icon: "fa-broadcast-tower",
    partners: [
      { name: "Radio Kaya", mono: "RK" },
      { name: "Citizen TV", mono: "CTV" },
      { name: "KTN" },
      { name: "K24" },
      { name: "NTV" },
    ],
  },
  {
    id: "creatives",
    title: "Creatives & Arts",
    icon: "fa-palette",
    partners: [
      { name: "Kaya Records", mono: "KR" },
      { name: "Coalition of Creatives", mono: "CoC" },
      { name: "Baraza Media Lab", mono: "BML" },
      { name: "Jukwaa Arts Troupe", mono: "JA" },
      { name: "Shade of Samba Troupe", mono: "SoS" },
      { name: "Matuga Arts Troupe", mono: "MA" },
      { name: "Kwale Arts Troupe", mono: "KA" },
    ],
  },
];

export function partnerMono(p) {
  return p.mono || p.name.slice(0, 6);
}

export function partnerSlug(p) {
  return p.name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function partnerLogo(p) {
  return PARTNER_LOGOS[partnerSlug(p)] || null;
}

// Distinct organizations (a few appear in two groups).
export const PARTNER_COUNT = new Set(
  PARTNER_GROUPS.flatMap((g) => g.partners.map((p) => p.name))
).size;

// The Home "Our Partners" slider shows every partner, ungrouped: these
// first, then the rest taken in turn from each group (so similar logos, such
// as the government offices that share the coat of arms, are spread out).
// Partners with a logo come before those still shown as a monogram.
const SLIDER_FIRST = [
  "US Embassy",
  "European Union",
  "UNDP",
  "UN Women",
  "Plan International",
  "Kerk in Actie",
  "Cordaid",
  "FHI 360",
  "African Union",
  "UNODC",
];

export const SLIDER_PARTNERS = (() => {
  const all = PARTNER_GROUPS.flatMap((g) => g.partners);
  const byName = new Map(all.map((p) => [p.name, p]));
  const seen = new Set();
  const out = [];
  const add = (p) => { if (p && !seen.has(p.name)) { seen.add(p.name); out.push(p); } };
  SLIDER_FIRST.forEach((n) => add(byName.get(n)));
  const queues = PARTNER_GROUPS.map((g) => [...g.partners]);
  const rest = [];
  while (queues.some((q) => q.length)) queues.forEach((q) => { if (q.length) rest.push(q.shift()); });
  rest.filter((p) => partnerLogo(p)).forEach(add);
  rest.filter((p) => !partnerLogo(p)).forEach(add);
  return out;
})();
