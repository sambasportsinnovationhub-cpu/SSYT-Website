// Content for the About page "Strategic Plan" section and the /strategic-plan
// reader. Everything here is taken from the organization's Strategic Plan
// 2024-2028 document (source PDF: public/img1/Strategic Plan/). Page numbers
// refer to that document and to the page images in public/strategic-plan/.

export const PLAN_PAGE_COUNT = 41;
// Size of the rendered page images (public/strategic-plan/page-NN.jpg).
export const PLAN_PAGE_WIDTH = 1100;
export const PLAN_PAGE_HEIGHT = 1424;

export const planPageSrc = (n) => `/strategic-plan/page-${String(n).padStart(2, "0")}.jpg`;

export const PLAN_GOAL =
  "To be a regional hub offering a safe space for youth to access transformative opportunities and skills to catalyze their growth.";

export const PLAN_OBJECTIVES = [
  {
    short: "Partnerships for Peace & Cohesion",
    icon: "fa-handshake",
    sdgs: [16],
    page: 21,
    statement:
      "To foster strategic partnerships that contribute to a prosperous, diverse and cohesive community living harmoniously in our region.",
    summary:
      "We will work with peace-building and conflict-resolution actors, national and county government, bilateral partners and interfaith groups to build safer, more inclusive communities. We will also pilot new ideas such as family sensitization models, peace caravans and cross-border sensitization.",
    outcomes: [
      "Peace-building stakeholders have more capacity and engagement, so community tensions and conflicts are addressed.",
      "Communities have greater capability and resilience, creating a safer environment for growth.",
    ],
    actions: [
      "Build a network with like-minded NGOs and local stakeholders to co-create, co-design and mobilize resources.",
      "Map stakeholders and carry out needs assessments.",
      "Train stakeholders in conflict resolution.",
      "Equip young people with employability and entrepreneurship skills, and link them to opportunities.",
    ],
  },
  {
    short: "Life Skills, Rights & Justice",
    icon: "fa-balance-scale",
    sdgs: [3],
    page: 23,
    statement:
      "To enhance awareness and life skills among adolescents and young people around Education, Careers, Mentorship, and ASRHR (Adolescent Sexual and Reproductive Health and Rights) to amplify their voices and access to justice.",
    summary:
      "Young people will learn how to stay safe through sports, fun and games. We will train trusted community members as SRHR ambassadors, called Rafikis (friends of young people), so young people can get advice and referrals to health services. We will also work with magistrates, local administration and security officers so that rights violations reach justice.",
    outcomes: [
      "Young people, adolescents, women and men know their rights and responsibilities, and take part in addressing safeguarding cases.",
    ],
    actions: [
      "Family Fun Days, “Cool Neighbourhood” initiatives and child-protection caravans.",
      "A network of ASRHR champions using the Rafiki model.",
      "Skills on reusable sanitary towels for both girls and boys.",
      "Mentorship, role modelling and motivational sessions in schools.",
      "Pro bono legal services for the community.",
    ],
  },
  {
    short: "Relational Wellness & Mental Health",
    icon: "fa-heartbeat",
    sdgs: [3],
    page: 25,
    statement:
      "To create a relational wellness platform for sensitization among young people and caregivers that builds referral pathways for psychological support.",
    summary:
      "We will move from trauma-informed to healing-centred approaches, helping communities see mental health in terms of hope, wellness, relationships and self-acceptance. We will also revive positive traditions such as Rhome storytelling and Moro gatherings, so young people in distress can find support from elders and adults.",
    outcomes: [
      "A reliable mental wellness platform built on healing-centred approaches.",
      "An informed, inclusive community with hope and a positive outlook on the future.",
    ],
    actions: [
      "Wellness forums for youth, adolescents and caregivers.",
      "Wellness ambassadors drawn from trained circle keepers and youth mentors in Maskanis and villages.",
      "Pilot child-friendly wellness and happiness clubs in primary schools.",
      "Podcasts and social media campaigns on wellness practices.",
      "Record the knowledge of wellness elders so cultural pathways to healing are not lost.",
    ],
  },
  {
    short: "Climate Action & Environment",
    icon: "fa-leaf",
    sdgs: [11, 12, 13, 15],
    page: 27,
    statement:
      "To foster environmental consciousness, sustainability, biodiversity and climate action through greener partnerships in the regional spaces.",
    summary:
      "We will use schools, madrasas, clubs and women's groups to champion the “triple R” of reducing, reusing and recycling waste, and to build a culture of climate justice from the early grades.",
    outcomes: [
      "A healthy, rich and bio-diverse environment.",
      "An environmentally conscious and sustainable community.",
    ],
    actions: [
      "Workshops, events and campaign drives on eco-friendly practices.",
      "Environmental education in primary schools and madrasas.",
      "Competitions and exhibitions on youth-led plastic recycling and waste management.",
      "A mapped, reliable network of environmental and climate actors.",
    ],
  },
  {
    short: "Sports for Development Resource Centre",
    icon: "fa-trophy",
    sdgs: [],
    page: 29,
    statement:
      "To establish a sports for development resource center for transforming the lives of young people through nurturing marketable talents in sports and arts.",
    summary:
      "We will set up a Talent Resource Centre for soccer, rugby, basketball, netball, volleyball, tennis, board games, swimming, music and scriptwriting. Trained local coaches, visits from legendary professionals and exposure trips to Mombasa, Nairobi and abroad will help young talent grow and be seen.",
    outcomes: [
      "A multipurpose centre for identifying, nurturing, developing and promoting talent.",
      "Improved wellness, relationships and livelihoods among adolescents and youth.",
    ],
    actions: [
      "Train local coaches in as many disciplines as possible.",
      "Partner with established clubs, academies and institutions to nurture and market talent.",
      "Hold regular sports and arts contests, and introduce Minor Olympics across all disciplines.",
      "Skits expos, talent shows and quarterly debates between institutions.",
    ],
  },
];

// The plan's program model (document pages 16-20).
export const PLAN_APPROACHES = [
  {
    name: "TISAs",
    icon: "fa-futbol",
    text: "Targeted Integrated Sports, Arts, life skills and value infusion. Football matches are followed by break-out sessions on life skills, values and safeguarding, and the day ends with a panel where young people question their leaders.",
  },
  {
    name: "GalPower Fun Days",
    icon: "fa-female",
    text: "Traditional, bonding games such as coconut grating, basketry and beadwork, with play breaks on topics like SGBV, menstrual hygiene and delaying early sexual debut.",
  },
  {
    name: "Skits Expos",
    icon: "fa-theater-masks",
    text: "Cultural extravaganzas of poetry, song, dance and drama that celebrate positive traditions and open up dialogue between generations.",
  },
  {
    name: "Value Based Education",
    icon: "fa-seedling",
    text: "A two-day participatory training for 30 youth leaders per site, building self-awareness, empathy, respect for diversity and critical thinking.",
  },
  {
    name: "Drop a Mic Sessions",
    icon: "fa-microphone",
    text: "Safe-space circles where mothers, coaches, teachers and child-protection advocates share the challenges they face and find solutions together.",
  },
  {
    name: "Community Transect Walks",
    icon: "fa-map-marked-alt",
    text: "Communities map their village on the ground, mark the places that put young people at risk, and form child-protection committees with action plans.",
  },
];

// Table of contents for the reader, with the document page each part starts on.
export const PLAN_CONTENTS = [
  { title: "Cover", page: 1 },
  { title: "Vision, Mission & Values", page: 3 },
  { title: "Our Organogram", page: 4 },
  { title: "Theory of Change", page: 5 },
  { title: "SWOT Analysis", page: 8 },
  { title: "Strategic Priorities", page: 11 },
  { title: "Building on a Solid Foundation", page: 12 },
  { title: "Our Program Model", page: 16 },
  { title: "Strategic Objectives Explained", page: 21 },
  { title: "Partnerships & Stakeholders", page: 31 },
  { title: "Monitoring & Evaluation Plan", page: 32 },
];

// Pages that don't belong to a contents entry, described individually.
const PAGE_DESCRIPTIONS = {
  1: "cover, SambaSports Youth Agenda logo and the tagline “Coloring The World Of Young People”",
  2: "the 2024-2028 strategic goal statement",
  41: "closing photo of young people at a Kujenga Amani peace event holding a sign reading “Amani ni Mbegu ya Maendeleo”",
};

// Alt text for a page image: what the page is, and where it sits in the plan.
export const planPageAlt = (n) => {
  let section = PLAN_CONTENTS[0].title;
  for (const part of PLAN_CONTENTS) {
    if (part.page <= n) section = part.title;
  }
  const what = PAGE_DESCRIPTIONS[n] || section;
  return `Strategic Plan 2024-2028, page ${n} of ${PLAN_PAGE_COUNT}: ${what}`;
};
