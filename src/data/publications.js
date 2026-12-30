// The organisation's newsletters, magazine and concept note, shown in the
// Blog's "Newsletters & Publications" section and read on-site at
// /publications/<slug> (src/pages/Publication.jsx). The Home hero slides
// show every publication with `hero: true`, in this order.
//
// Like the Strategic Plan, each document is shown as page images
// (public/publications/<slug>/page-NN.jpg, rendered from the PDF with pdf.js
// at 1100px wide, or 1430px for landscape pages, JPEG quality 0.72). The PDFs
// themselves stay in public/img1/Reports/New/ and are never served.
//
// Titles are the organisation's own wording (2026-12-30). Summaries and
// contents come from the documents themselves; `contents` page numbers are
// PDF page numbers (the reader's), not the numbers printed in the document.

export const PUBLICATIONS = [
  {
    slug: "newsletter-home-of-wellness-and-mentorship",
    title: "Newsletter – Home of Wellness and Mentorship",
    kind: "Newsletter",
    summary:
      "Our Wellness & Mentorship Newsletter: supporting football clubs, Soccer 4 Peace, the circle of wellness, safe neighbourhoods for children, value-based education, the Diani Regatta and more.",
    pages: 20,
    pageWidth: 1100,
    pageHeight: 1506,
    cover: { w: 720, h: 1010, sm: 360, smh: 505 },
    hero: true,
    coverAlt:
      "Cover of the Samba Quarterly Edition newsletter “Home of Wellness and Mentorship”, with trophies behind the title and the SambaSports Youth Trust logo",
    contents: [
      { title: "SambaSports Youth Trust", page: 3 },
      { title: "Supporting Football Clubs", page: 4 },
      { title: "Soccer 4 Peace", page: 6 },
      { title: "Circle of Wellness", page: 7 },
      { title: "Youth Empowerment Pageant", page: 8 },
      { title: "Safe Neighbourhood for Children", page: 9 },
      { title: "Value-Based Education", page: 10 },
      { title: "Talent Exposure to Nairobi", page: 12 },
      { title: "Shaping Tomorrow’s Leaders", page: 13 },
      { title: "Shared Futures", page: 14 },
      { title: "The Diani Regatta", page: 15 },
      { title: "Coach Training on Safety", page: 16 },
      { title: "Our Events & Festivals", page: 18 },
    ],
  },
  {
    slug: "july-newsletter-sports-for-peace",
    title: "Updated July News – Global Evidence That Sports for Peace Works",
    kind: "July Edition",
    summary:
      "The July edition: what the global evidence says about sport for peace and preventing violent extremism, alongside our own Sports for Development work with young people in Kwale.",
    pages: 32,
    pageWidth: 1100,
    pageHeight: 1506,
    cover: { w: 720, h: 999, sm: 360, smh: 500 },
    hero: true,
    coverAlt:
      "Cover of the July edition, “Global Evidence That Sports for Peace Works”, showing two smiling boys hugging on a football pitch, with UN, German Cooperation and GIZ logos",
    contents: [
      { title: "The Youth Philosophy", page: 2 },
      { title: "About SambaSports Youth Trust", page: 3 },
      { title: "Event Report: UN Global Sports Programme", page: 6 },
      { title: "Diani Beach Zero Plastic Pollution Festival", page: 14 },
      { title: "Supporting Football Clubs", page: 16 },
      { title: "Value-Based Education", page: 22 },
      { title: "Leadership, Mentorship and Exposure", page: 25 },
      { title: "Coaches Training on Discipline & Safety", page: 28 },
      { title: "International Women’s Day & SDG Mini-Olympics", page: 30 },
    ],
  },
  {
    slug: "diani-beach-zero-plastic-pollution-festival-2027",
    title: "Diani Beach Zero Plastic Festival 2027",
    kind: "Concept Note",
    summary:
      "Concept note for 5–8 June 2027 at Diani Beach, Kwale County: from World Environment Day to World Oceans Day, turning an annual beach gathering into a coastal movement against plastic pollution.",
    pages: 12,
    pageWidth: 1430,
    pageHeight: 1011,
    landscape: true,
    cover: { w: 1000, h: 707, sm: 500, smh: 353 },
    hero: true,
    coverAlt:
      "Cover of the concept note “Diani Beach Zero Plastic Pollution Festival 2027: From Festival to Movement”, 5–8 June 2027, with young people playing football on the beach",
    contents: [
      { title: "Executive Summary", page: 2 },
      { title: "Background and Track Record", page: 3 },
      { title: "The Coastal Challenge", page: 4 },
      { title: "Overall Goal", page: 5 },
      { title: "Five Programme Pillars", page: 6 },
      { title: "Four-Day Festival Programme", page: 7 },
      { title: "Expected Results and 2027 Targets", page: 8 },
      { title: "Theory of Change", page: 9 },
      { title: "Governance and Implementation", page: 10 },
      { title: "Implementation Timeline", page: 11 },
      { title: "Call to Partnership", page: 12 },
    ],
  },
  {
    slug: "samba-quarterly-mr-and-mrs-samba-2027",
    title: "Samba Quarterly Edition – Mr. & Mrs. Samba 2027",
    kind: "Special Edition",
    summary:
      "Beyond the Spotlight: the four-month journey of the Mr & Ms Samba Youth Leadership Academy, from registration and the residential boot camp to graduation at the Gala Day.",
    pages: 52,
    pageWidth: 1100,
    pageHeight: 1557,
    cover: { w: 720, h: 1019, sm: 360, smh: 510 },
    // Not on the Home hero, at the organisation's request (2026-12-30).
    hero: false,
    coverAlt:
      "Cover of the Samba Quarterly special edition “Beyond the Spotlight”, showing a young man in a blue shirt walking the runway",
    contents: [
      { title: "Editor’s Note", page: 3 },
      { title: "Youth in Action: The Journey", page: 5 },
      { title: "The Journey at a Glance", page: 6 },
      { title: "The Purpose: Why Mr & Ms Samba?", page: 8 },
      { title: "The Process", page: 10 },
      { title: "Foundations of Growth", page: 12 },
      { title: "Footprints, Not Plastic", page: 14 },
      { title: "Every Child Deserves Protection", page: 18 },
      { title: "16 Days of Activism", page: 20 },
      { title: "Leadership Meets Government", page: 21 },
      { title: "The Milestones", page: 22 },
      { title: "The Challenges", page: 23 },
      { title: "The High Moments", page: 24 },
      { title: "Moments That Matter", page: 26 },
      { title: "Graduation Day: The Gala", page: 28 },
      { title: "Mombasa Hall of Fame", page: 32 },
      { title: "Meet the Winners", page: 36 },
      { title: "The Runners-Up and Fellows", page: 40 },
      { title: "The Impact", page: 44 },
      { title: "Thank You, Swahilipot Hub", page: 47 },
      { title: "Thank You, County of Mombasa", page: 48 },
      { title: "Our Partners", page: 50 },
    ],
  },
];

export const HERO_PUBLICATIONS = PUBLICATIONS.filter((p) => p.hero);

export function findPublication(slug) {
  return PUBLICATIONS.find((p) => p.slug === slug) || null;
}

export const publicationPath = (p) => `/publications/${p.slug}`;

export function coverSrc(p, small = false) {
  return `/img/publications/${p.slug}-cover${small ? `-${p.cover.sm}` : ""}.webp`;
}

export function coverSrcSet(p) {
  return `${coverSrc(p, true)} ${p.cover.sm}w, ${coverSrc(p)} ${p.cover.w}w`;
}

export function pageSrc(p, n) {
  return `/publications/${p.slug}/page-${String(n).padStart(2, "0")}.jpg`;
}

export function pageAlt(p, n) {
  return n === 1 ? p.coverAlt : `${p.title}, page ${n} of ${p.pages}`;
}
