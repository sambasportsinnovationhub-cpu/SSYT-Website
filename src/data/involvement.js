// Ways to get involved, for /get-involved and /get-involved/:slug.
// Each way has its own questions (`fields`); the common contact fields and
// the consent checkbox are added by src/pages/GetInvolvedForm.jsx.
//
// Field types: text, email, tel, month, select, radio, checkboxes, textarea.
// `required` on a checkboxes field means "pick at least one".

export const INVOLVE_EMAIL = "info@sambasportsyouth.org";

export const WAYS = [
  {
    slug: "volunteer",
    icon: "fa-hands-helping",
    title: "Volunteer",
    summary: "Give your time and skills at our events, sports sessions and community activities.",
    intro:
      "Volunteers help us run tournaments and festivals, coach and referee, document our work and support young people in our programs. Tell us where you'd like to help and when you're free.",
    fields: [
      {
        name: "areas", label: "Where would you like to help?", type: "checkboxes", required: true,
        options: [
          "Sports coaching and refereeing",
          "Event planning and logistics",
          "Photography, video and media",
          "Mentorship and life skills sessions",
          "Digital skills and ICT training",
          "Environmental clean-ups",
          "Arts, music and drama",
        ],
      },
      {
        name: "availability", label: "When are you usually available?", type: "select", required: true,
        options: ["Weekdays", "Weekends", "School holidays", "Only for specific events", "Flexible"],
      },
      { name: "experience", label: "Relevant skills or experience", type: "textarea", placeholder: "For example: FKF referee badge, event management, photography…" },
    ],
  },
  {
    slug: "mentor",
    icon: "fa-chalkboard-teacher",
    title: "Become a Mentor",
    summary: "Guide young people through our mentorship, life skills and value-based education programs.",
    intro:
      "Mentors share their experience with adolescents and young people through our mentorship and life skills sessions. Let us know what you'd like to mentor on and how often you can commit.",
    fields: [
      { name: "profession", label: "Your profession or field", type: "text", required: true },
      {
        name: "focus", label: "What would you like to mentor on?", type: "checkboxes", required: true,
        options: [
          "Career guidance",
          "Life skills and values",
          "Leadership",
          "Mental health and wellbeing",
          "Sexual and reproductive health education",
          "Entrepreneurship and business",
          "Academic support and tutoring",
        ],
      },
      {
        name: "frequency", label: "How often could you mentor?", type: "select", required: true,
        options: ["Weekly", "Twice a month", "Once a month", "During school holidays", "Not sure yet"],
      },
    ],
  },
  {
    slug: "partner",
    icon: "fa-handshake",
    title: "Partner With Us",
    summary: "Organisations, schools, government and businesses working with us towards shared goals.",
    intro:
      "We work with schools, community organisations, government, businesses and international partners. Tell us about your organisation and the kind of partnership you have in mind.",
    fields: [
      { name: "organisation", label: "Organisation name", type: "text", required: true },
      { name: "position", label: "Your role or title", type: "text" },
      {
        name: "orgType", label: "Type of organisation", type: "select", required: true,
        options: [
          "NGO or community-based organisation",
          "School, college or university",
          "Government agency",
          "Business or corporate",
          "Faith-based organisation",
          "International organisation or donor",
          "Other",
        ],
      },
      {
        name: "themes", label: "Which areas interest you?", type: "checkboxes", required: true,
        options: [
          "Sports for development",
          "Education and mentorship",
          "Climate action and the environment",
          "Gender and child protection",
          "Peace and social cohesion",
          "Mental health and wellbeing",
          "Youth economic empowerment",
        ],
      },
      { name: "website", label: "Website (optional)", type: "text", placeholder: "https://" },
      { name: "idea", label: "What kind of partnership do you have in mind?", type: "textarea", required: true },
    ],
  },
  {
    slug: "sponsor",
    icon: "fa-trophy",
    title: "Sponsor an Event",
    summary: "Put your support behind one of our flagship community events or tournaments.",
    intro:
      "Our events bring young people, families and communities together. Sponsors can support with funding, prizes, kits, refreshments, logistics or media. Choose an event and how you'd like to help.",
    fields: [
      { name: "organisation", label: "Organisation or company (if any)", type: "text" },
      {
        name: "event", label: "Which event would you like to sponsor?", type: "select", required: true,
        options: [
          "Kwale SDGs Mini-Olympics",
          "Diani Beach Zero Plastic Pollution Festival",
          "Mr & Ms Samba Youth Empowerment Contest",
          "A community sports tournament",
          "Not sure yet, tell me more",
        ],
      },
      {
        name: "support", label: "How would you like to support it?", type: "checkboxes", required: true,
        options: [
          "Financial sponsorship",
          "Prizes and awards",
          "Kits, T-shirts or branded items",
          "Food and drinking water",
          "Venue, transport or logistics",
          "Media coverage or publicity",
        ],
      },
    ],
  },
  {
    slug: "join-a-program",
    icon: "fa-running",
    title: "Join a Program",
    summary: "For young people, parents and schools who want to take part in our programs.",
    intro:
      "Our programs combine sport, arts, mentorship and life skills. Tell us who is joining, where you are and which programs interest you. If the young person is under 18, a parent or guardian should fill in this form or give permission.",
    minorConsent: true,
    fields: [
      {
        name: "applicant", label: "I am…", type: "radio", required: true,
        options: ["A young person", "A parent or guardian", "A teacher or school"],
      },
      {
        name: "ageGroup", label: "Age of the young person (or people) joining", type: "select", required: true,
        options: ["Under 13", "13 to 17", "18 to 24", "25 to 35", "A group or class"],
      },
      { name: "area", label: "Area or ward where you live", type: "text", required: true, placeholder: "For example: Kombani, Ukunda, Msambweni…" },
      {
        name: "programs", label: "Which programs interest you?", type: "checkboxes", required: true,
        options: [
          "Sports (football, athletics, basketball and more)",
          "Mentorship and life skills",
          "Mr & Ms Samba Youth Leadership Academy",
          "Digital skills and ICT",
          "Arts, music and drama",
          "Environment and climate action",
        ],
      },
    ],
  },
  {
    slug: "internship",
    icon: "fa-user-graduate",
    title: "Internship & Attachment",
    summary: "For students looking for an industrial attachment or internship placement.",
    intro:
      "We host students for attachment and internships across our departments. Tell us about your course and when you need a placement.",
    fields: [
      { name: "institution", label: "College or university", type: "text", required: true },
      { name: "course", label: "Course of study", type: "text", required: true },
      {
        name: "level", label: "Level", type: "select", required: true,
        options: ["Certificate", "Diploma", "Degree", "Postgraduate"],
      },
      {
        name: "department", label: "Preferred department", type: "select", required: true,
        options: ["Sports", "Media", "Digital Innovation & IT", "Climate Action", "Gender & Special Programs", "Administration & Finance", "Not sure"],
      },
      { name: "start", label: "Preferred start month", type: "month", required: true },
      {
        name: "duration", label: "Placement length", type: "select", required: true,
        options: ["Up to 3 months", "3 to 6 months", "More than 6 months"],
      },
    ],
  },
  {
    slug: "donate-equipment",
    icon: "fa-gift",
    title: "Donate Equipment",
    summary: "Give sports kits, books, computers and other items our programs need.",
    intro:
      "Equipment and in-kind gifts go straight into our programs. Tell us what you'd like to give and we'll arrange the details with you.",
    fields: [
      {
        name: "items", label: "What would you like to donate?", type: "checkboxes", required: true,
        options: [
          "Football kits and boots",
          "Balls and training equipment",
          "Books and stationery",
          "Computers and ICT equipment",
          "Sanitary towels",
          "Clothing",
          "Something else",
        ],
      },
      { name: "details", label: "Describe the items (quantity and condition)", type: "textarea", required: true },
      {
        name: "delivery", label: "Delivery", type: "select", required: true,
        options: ["I can deliver to our office in Kombani, Kwale", "Please arrange collection", "Let's discuss"],
      },
    ],
  },
];

const BY_SLUG = new Map(WAYS.map((w) => [w.slug, w]));
export const getWay = (slug) => BY_SLUG.get(slug);
