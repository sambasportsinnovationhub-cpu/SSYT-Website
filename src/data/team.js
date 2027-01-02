// Single source of truth for the people shown on the site. The Home page's
// "Leadership Structure" section and the /team page both read from here, so
// the two can't drift apart. Order matters: it's the display order.
//
// `img` is relative to /public/img. Photos are face-centred 256x256 crops
// made from the originals in public/img1/TEAM (see CLAUDE.md).

// Shown with red roles. Entries marked `ownRow` each sit on their own centred
// row (the Patron, then the Senior Strategic Partnerships Advisor), above the
// executive team.
export const LEADERSHIP = [
  { img: "team-anastasia-musili.jpg", name: "ANASTASIA MUSILI", role: "PATRON", ownRow: true },
  { img: "team-juma-mwatsefu.jpg", name: "JUMA MWATSEFU", role: "SENIOR STRATEGIC PARTNERSHIPS ADVISOR", ownRow: true },
  { img: "team-mohamed-mwachausa.jpg", name: "MOHAMED MWACHAUSA Hsc", role: "EXECUTIVE DIRECTOR" },
  { img: "team-khakim-mwatondo.jpg", name: "KHAKIM MWATONDO", role: "DEPUTY EXECUTIVE DIRECTOR" },
  { img: "omar mwandaro.jpg", name: "OMAR MWANDARO", role: "FINANCE MANAGER" },
  { img: "team-cephas-juma.jpg", name: "CEPHAS JUMA", role: "PROGRAMS COORDINATOR" },
];

// Shown with gold roles on /team.
export const TEAM = [
  { img: "team-mwanaisha-kuwania.jpg", name: "MWANAISHA KUWANIA", role: "HEAD OF GENDER, SRHR AND SPECIAL PROGRAMS" },
  { img: "team-salim-malumbo-2.jpg", name: "SALIM MALUMBO", role: "HEAD OF MONITORING & EVALUATION" },
  { img: "team-mahmoud-ali-markthur.jpg", name: "MAHMOUD ALI MARKTHUR", role: "HEAD OF WELFARE DEPARTMENT" },
  { img: "team-biasha-said.jpg", name: "BIASHA SAID", role: "HEAD OF SAFEGUARDING DEPARTMENT" },
  { img: "team-juma-ali.jpg", name: "JUMA ALI (BABU G)", role: "HEAD OF CREATIVE ARTS" },
  { img: "team-amina-chombo.jpg", name: "AMINA CHOMBO", role: "HEAD OF MEDIA DEPARTMENT" },
  { img: "team-bakari-bugu-bakari.jpg", name: "BAKARI BUGU BAKARI", role: "HEAD OF SPORTS DEPARTMENT" },
  { img: "team-swabri-mshindo.jpg", name: "SWABRI MSHINDO", role: "HEAD OF DIGITAL AND INNOVATIONS HUB" },
  { img: "team-ali-mabavu-2.jpg", name: "ALI MABAVU", role: "PROJECT OFFICER" },
  { img: "team-linah-kakuphi.jpg", name: "LINAH KAKUPHI", role: "MENTOR | PSYCHOLOGIST" },
  { img: "team-lilian-madonye.jpg", name: "LILIAN MADONYE", role: "MENTOR | PSYCHOLOGIST" },
];
