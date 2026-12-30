// Projects shown on /departments/gender-special-programs, in display order.
// Each one gets its own section on that page (anchor `#<slug>`).
//
// The text is the organisation's own write-up, supplied 2026-12-30. Keep it
// word for word (only obvious typos fixed, noted inline); only the layout (stat cards, lists) is ours. Don't add
// figures or claims it doesn't contain.
//
// Photos live in public/img/programs/<slug>/: "NN.jpg" (max 1600px, for the
// lightbox), "NN-sm.jpg" (640px, for the grid), plus "hero.jpg" and
// "hero-800.jpg". Videos are self-hosted in public/video/ at their original
// quality (not re-encoded). They were picked from public/img1/<folder>/ with blurry
// shots and near-duplicates left out. Each photo appears once.

export const programPhotoSrc = (slug, n, small = false) =>
  `/img/programs/${slug}/${n}${small ? "-sm" : ""}.jpg`;

export const GENDER_PROJECTS = [
  {
    slug: "emprotect",
    name: "EmProtect+",
    title: "EmProtect+ Project",
    focus: "Child Protection",
    focusIcon: "fa-shield-alt",
    tagline: "Strengthening Child Protection Systems and Promoting Safe Communities for Children",
    intro:
      "The EmProtect+ Project, implemented by SambaSports Youth Trust in partnership with Terre des Hommes Netherlands (TDH Netherlands), seeks to strengthen child protection systems and promote safer, more supportive environments for children in Mombasa County, particularly within Changamwe and the Miritini–Jomvu corridor.",
    facts: [
      { icon: "fa-handshake", label: "In partnership with", text: "Terre des Hommes Netherlands (TDH Netherlands)" },
      { icon: "fa-map-marker-alt", label: "Where", text: "Changamwe and the Miritini–Jomvu corridor, Mombasa County" },
    ],
    heroStat: { value: 187, label: "children reached" },
    where: {
      text: "Mombasa County, particularly within Changamwe and the Miritini–Jomvu corridor. Child protection awareness and life skills sessions target children in:",
      places: [{ name: "Port Reitz" }, { name: "Changamwe" }, { name: "Jomvu" }, { name: "Miritini" }],
      note: "Implemented by SambaSports Youth Trust in partnership with Terre des Hommes Netherlands (TDH Netherlands).",
    },
    hero: {
      w: 1600,
      h: 794,
      alt: "Stakeholders holding child protection placards and the signed EmProtect+ commitment board in front of the project banner",
    },
    objectives: [
      { icon: "fa-shield-alt", text: "Strengthen community and institutional child protection mechanisms." },
      { icon: "fa-hand-paper", text: "Prevent child abuse, exploitation, neglect and other forms of violence against children." },
      { icon: "fa-child", text: "Empower children with knowledge, life skills and confidence to identify, prevent and report abuse." },
      { icon: "fa-home", text: "Strengthen parenting capacities and promote positive parenting practices." },
      { icon: "fa-handshake", text: "Enhance collaboration among government agencies, communities and civil society organizations in protecting children." },
    ],
    activities: [
      { icon: "fa-chalkboard-teacher", text: "Child protection awareness and life skills sessions targeting children in Port Reitz, Changamwe, Jomvu and Miritini." },
      { icon: "fa-hands-helping", text: "Weekly mentorship and psychosocial support for children." },
      { icon: "fa-theater-masks", text: "Participatory Educational Theatre (P.E. Theatre) to address child protection concerns." },
      { icon: "fa-comments", text: "Positive parenting dialogues engaging parents, caregivers and community leaders." },
      { icon: "fa-map-marked-alt", text: "Community child protection hotspot mapping and awareness campaigns." },
      { icon: "fa-users", text: "Stakeholder engagement, capacity strengthening and coordination forums." },
    ],
    // `value` + `suffix` drive the counter; `label` is a short heading; `text`
    // is the milestone exactly as written.
    milestones: [
      { value: 187, label: "Children reached", text: "Reached 187 children through structured life skills and child protection interventions." },
      { value: 6, label: "Child Rights Clubs", text: "Established 6 Child Rights Clubs, which are targeted mentorship groups." },
      { value: 50, suffix: "+", label: "Stakeholders convened", text: "Convened multi-stakeholder quarterly child protection forums in Changamwe, bringing together over 50 stakeholders." },
      { value: 4, label: "Positive Parenting Dialogues", text: "Organized 4 Positive Parenting Dialogues, bringing the Judiciary, probation and aftercare officers, and psychologists, to guide at least 300 parents on how to better nurture and safeguard children from vulnerable neighborhoods." },
      { icon: "fa-landmark", label: "Children Advisory Council", text: "Supported the initial establishment process of the Changamwe Sub-County Children Advisory Council." },
      { icon: "fa-project-diagram", label: "Stronger collaboration", text: "Strengthened collaboration with government departments, law enforcement agencies, community leaders and local CSOs." },
    ],
    outcome:
      "The project is contributing to increased child protection awareness, improved children's confidence and reporting capacities, stronger parenting engagement and enhanced coordination among child protection actors.",
    outcomeHighlights: [
      { icon: "fa-bullhorn", text: "Increased child protection awareness" },
      { icon: "fa-microphone-alt", text: "Improved children's confidence and reporting capacities" },
      { icon: "fa-heart", text: "Stronger parenting engagement" },
      { icon: "fa-link", text: "Enhanced coordination among child protection actors" },
    ],
    nextIntro:
      "The next phase will prioritize operationalization of the Changamwe Sub-County Children Advisory Council, continued mentorship and psychosocial support, expanded positive parenting dialogues, community theatre engagements, stakeholder capacity building and quarterly coordination forums.",
    next: [
      { icon: "fa-landmark", text: "Operationalization of the Changamwe Sub-County Children Advisory Council" },
      { icon: "fa-hands-helping", text: "Continued mentorship and psychosocial support" },
      { icon: "fa-comments", text: "Expanded positive parenting dialogues" },
      { icon: "fa-theater-masks", text: "Community theatre engagements" },
      { icon: "fa-chalkboard-teacher", text: "Stakeholder capacity building" },
      { icon: "fa-users", text: "Quarterly coordination forums" },
    ],
    vision:
      "Ultimately, EmProtect+ envisions communities where every child is protected, heard, empowered and given the opportunity to thrive.",
    photos: [
      { n: "01", w: 1600, h: 1067, tw: 640, th: 427, alt: "Large crowd of children, parents and community members gathered outdoors for an EmProtect+ community event" },
      { n: "02", w: 1600, h: 900, tw: 640, th: 360, alt: "Child holding a \"Stop! Sexual Exploitation of Children\" placard high above the crowd" },
      { n: "03", w: 1360, h: 1600, tw: 544, th: 640, alt: "Girl speaking into a microphone while holding an \"Every Child Matters!!\" placard" },
      { n: "04", w: 1600, h: 1067, tw: 640, th: 427, alt: "Young girl in a red dress answering into a microphone held out to her, with children seated behind" },
      { n: "05", w: 1124, h: 633, tw: 640, th: 360, alt: "Boys presenting a hand-drawn sketch labelled \"Malandi Group\" in front of an EmProtect+ banner" },
      { n: "06", w: 1600, h: 1000, tw: 640, th: 400, alt: "Girls presenting their hand-drawn sketch to the audience, one of them speaking into a microphone" },
      { n: "07", w: 1461, h: 1600, tw: 584, th: 640, alt: "Woman speaking into a microphone while holding a \"Stop! Sexual Exploitation of Children\" placard" },
      { n: "08", w: 1235, h: 1600, tw: 494, th: 640, alt: "Young woman in a blue headscarf speaking with a \"Learn, Lead, Lift Others\" placard" },
      { n: "09", w: 1600, h: 1199, tw: 640, th: 480, alt: "Girl speaking into a microphone with an \"Elimu ni Mtaji, Wekeza\" placard" },
      { n: "10", w: 1600, h: 1000, tw: 640, th: 400, alt: "Girl holding a \"Vuta Taswira, Usivute Bangi\" placard while speaking into a microphone" },
      { n: "11", w: 1600, h: 1067, tw: 640, th: 427, alt: "Boy in a red T-shirt speaking with a \"Komesha!! Mimba za Utotoni\" placard" },
      { n: "12", w: 1600, h: 1067, tw: 640, th: 427, alt: "Boys in kofia caps seated with a \"Don't Give Up, Get Yourself Up!!\" placard" },
      { n: "13", w: 1600, h: 965, tw: 640, th: 386, alt: "Boys in white kanzus cheering beside a \"Children Are Not for Sale!!\" placard" },
      { n: "14", w: 1600, h: 1067, tw: 640, th: 427, alt: "Girl holding a \"Stop! Sexual Exploitation of Children\" placard in a line of children" },
      { n: "15", w: 1600, h: 1404, tw: 640, th: 562, alt: "Woman and young man in Samba T-shirts dancing with the crowd" },
      { n: "16", w: 1600, h: 1067, tw: 640, th: 427, alt: "Young man handing a package to a girl in a red dress in front of a Terre des Hommes Netherlands banner" },
      { n: "17", w: 1600, h: 1067, tw: 640, th: 427, alt: "Young man in a green T-shirt speaking into a microphone with a \"Stop!\" placard" },
      { n: "18", w: 1600, h: 1067, tw: 640, th: 427, alt: "Woman in a white T-shirt addressing the crowd with a microphone" },
      { n: "19", w: 1600, h: 1236, tw: 640, th: 495, alt: "\"Safe Spaces, for Safe Children\" placard propped up on the sand" },
      { n: "20", w: 1124, h: 750, tw: 640, th: 427, alt: "EmProtect+ \"End Child Sexual Exploitation\" flag banner flying in a village" },
      { n: "21", w: 1280, h: 788, tw: 640, th: 394, alt: "Women seated outdoors behind a \"Children Are Not for Sale!!\" placard" },
      { n: "22", w: 1280, h: 1147, tw: 640, th: 574, alt: "Women seated outdoors behind a \"Speak Up! Save a Child\" placard" },
      { n: "23", w: 1600, h: 1596, tw: 640, th: 639, alt: "EmProtect+ Project commitment board, \"I commit to ending child sexual exploitation along the transport corridor\", signed by participants" },
      { n: "24", w: 1600, h: 1000, tw: 640, th: 400, alt: "Stakeholders seated around a meeting table beside an EmProtect+ banner" },
      { n: "25", w: 1600, h: 1000, tw: 640, th: 400, alt: "Uniformed officer speaking during a stakeholder meeting" },
      { n: "26", w: 1600, h: 1000, tw: 640, th: 400, alt: "Woman addressing a stakeholder meeting beside an EmProtect+ \"End Sexual Exploitation of Children\" banner" },
      { n: "27", w: 1600, h: 1000, tw: 640, th: 400, alt: "Woman speaking in front of an EmProtect+ banner" },
      { n: "28", w: 1600, h: 1000, tw: 640, th: 400, alt: "Woman standing to speak from her notes during a meeting" },
      { n: "29", w: 1600, h: 1067, tw: 640, th: 427, alt: "Participants in discussion around a meeting table, with an EmProtect+ banner behind them" },
      { n: "30", w: 1600, h: 1000, tw: 640, th: 400, alt: "Woman in a headscarf speaking at a meeting table" },
      { n: "31", w: 1600, h: 900, tw: 640, th: 360, alt: "Participants seated in a hall facing the speaker, with EmProtect+ banners at the front" },
      { n: "32", w: 1500, h: 1502, tw: 639, th: 640, alt: "Smiling woman holding up a \"Speak Up! Save a Child\" placard" },
      { n: "33", w: 1500, h: 1576, tw: 609, th: 640, alt: "Woman holding a \"Stop! Sexual Exploitation of Children\" placard" },
      { n: "34", w: 1444, h: 1599, tw: 578, th: 640, alt: "Man in a striped T-shirt holding an \"Every Child Matters!!\" placard" },
      { n: "35", w: 1500, h: 1500, tw: 640, th: 640, alt: "Man holding an \"Every Child Matters!!\" placard in front of an EmProtect+ banner" },
      { n: "36", w: 1600, h: 1036, tw: 640, th: 414, alt: "Two participants holding a \"Stop! Sexual Exploitation of Children\" placard in front of an EmProtect+ banner" },
      { n: "37", w: 1280, h: 1599, tw: 512, th: 640, alt: "Man in an English Access T-shirt speaking to participants in front of an EmProtect+ banner" },
      { n: "38", w: 1549, h: 1263, tw: 640, th: 522, alt: "Woman in a Terre des Hommes vest speaking into a microphone" },
      { n: "39", w: 1600, h: 1534, tw: 640, th: 614, alt: "Woman reading from a card into a microphone beside a \"Stop Child Exploitation\" sign" },
      { n: "40", w: 1600, h: 1066, tw: 640, th: 426, alt: "Woman speaking into a microphone beside a \"Stop Child Exploitation\" sign" },
      { n: "41", w: 1600, h: 1066, tw: 640, th: 426, alt: "Participant speaking into a microphone during a stakeholder session" },
      { n: "42", w: 1600, h: 1066, tw: 640, th: 426, alt: "Man speaking into a microphone during a discussion" },
      { n: "43", w: 1600, h: 1062, tw: 640, th: 425, alt: "Participants following a discussion as one of them speaks into a microphone" },
      { n: "44", w: 1600, h: 996, tw: 640, th: 398, alt: "Participants seated at a table, listening during a session" },
    ],
  },
  {
    slug: "sport-coach-plus",
    name: "Sport Coach+",
    title: "Sport Coach+ Project",
    focus: "Mental Health & Wellbeing",
    focusIcon: "fa-running",
    tagline: "Using Sport to Strengthen Mental Health, Wellbeing and Resilience Among Young People",
    // Typos in the supplied text corrected: "Centre Fro" -> "Centre for",
    // "MHPPS" -> "MHPSS".
    intro:
      "Sport Coach+ is an initiative by Olympic Refuge Foundation, implemented by SambaSports Youth Trust in partnership with Kenya Red Cross Society, Centre for Healing and Justice through Sport, MHPSS and National Olympic Committee, to strengthen the capacity of grassroots sports coaches to promote mental health, psychosocial wellbeing and resilience among young people, particularly refugees and vulnerable communities.",
    intro2:
      "The project uses sport as a vehicle for creating safe, inclusive and supportive environments where young people can develop confidence, belonging, resilience and positive life skills.",
    facts: [
      { icon: "fa-medal", label: "Funder", text: "Olympic Refuge Foundation (ORF)" },
      { icon: "fa-map-marker-alt", label: "Where", text: "Kakuma Refugee Settlement, and Kibera and Mathare in Nairobi" },
      { icon: "fa-calendar-alt", label: "When", text: "May 2026 – 2029 · Operational" },
    ],
    heroStat: { value: 105, label: "refugee coaches trained in Kakuma" },
    hero: {
      w: 1600,
      h: 1077,
      alt: "Coaches and partners holding the Sport Coach+ banner on the lawn",
    },
    context: {
      title: "Problem or Context",
      text: [
        "Young people in refugee settlements and vulnerable urban communities experience significant psychosocial challenges, including stress, social exclusion, uncertainty and limited access to mental health support. While grassroots coaches interact with these young people regularly, many lack the specialized skills to recognize psychosocial needs and create psychologically safe sporting environments.",
      ],
      answer: "Sport Coach+ addresses this gap by positioning sports coaches as important contributors to youth mental health and community resilience.",
    },
    objectives: [
      { icon: "fa-toolbox", text: "Equip grassroots sports coaches with practical mental health and psychosocial support skills." },
      { icon: "fa-shield-alt", text: "Promote safe, inclusive and supportive sporting environments." },
      { icon: "fa-heartbeat", text: "Strengthen young people's resilience, emotional wellbeing and coping mechanisms." },
      { icon: "fa-user-friends", text: "Promote autonomy, belonging and safety through structured sports participation." },
      { icon: "fa-project-diagram", text: "Develop a network of empowered coaches who can cascade knowledge and skills to other grassroots coaches." },
    ],
    activities: [
      { icon: "fa-calendar-check", text: "Four-day preparation and capacity-building training for selected grassroots coaches." },
      { icon: "fa-book-open", text: "Training on the Sport Coach+ methodology and practical application of its coaching manual." },
      { icon: "fa-running", text: "Practical coaching simulations and experiential learning." },
      { icon: "fa-sitemap", text: "Training and mentorship of grassroots refugee coaches through a cascading model." },
      { icon: "fa-brain", text: "Integration of mental health and psychosocial wellbeing approaches into regular sports activities." },
      { icon: "fa-hands-helping", text: "Promotion of safe, inclusive and supportive sports spaces." },
    ],
    milestones: [
      { value: 17, label: "TOT coaches", text: "Initially engaged: 10 from Kakuma and 7 from Nairobi." },
      { value: 105, label: "Grassroots refugee coaches", text: "Trained in Kakuma through the cascading model." },
      { value: 41, label: "Grassroots coaches", text: "Trained in Nairobi's Mathare and Kibera Slums." },
    ],
    // The milestone exactly as written; the cards above break it down.
    milestoneSummary:
      "17 TOT coaches were initially engaged (10 from Kakuma and 7 from Nairobi), followed by the cascading training of 105 grassroots refugee coaches in Kakuma, and 41 grassroots coaches in Nairobi's Mathare and Kibera Slums.",
    milestoneNote:
      "The initial training was facilitated by Megan Bartlett of CHJS and Guleed Duale of the Red Cross Red Crescent MHPSS Hub.",
    where: {
      places: [
        { name: "Kakuma Refugee Settlement", sub: "Turkana County" },
        { name: "Kibera and Mathare Slums", sub: "Nairobi County" },
      ],
    },
    timeline: [
      { label: "Start date", text: "May 2026" },
      { label: "End date", text: "2029" },
      { label: "Current status", text: "The project is operational", live: true },
    ],
    funder: "Olympic Refuge Foundation (ORF)",
    partners: [
      { name: "SambaSports Youth Trust", role: "Local implementing partner" },
      { name: "Kenya Red Cross Society", role: "Implementation and technical support partner" },
      { name: "National Olympic Committee of Kenya (NOCK)", role: "Project partner" },
      { name: "CHJS", role: "Training expertise" },
      { name: "Red Cross Red Crescent MHPSS Hub", role: "Technical expertise in mental health and psychosocial support" },
    ],
    // Supplied as "Mohamed Meachausa, ED"; corrected to match src/data/team.js.
    contact: { name: "Mohamed Mwachausa", role: "Executive Director", email: "info@sambasportsyouth.org", img: "team-mohamed-mwachausa.jpg" },
    video: {
      src: "/video/sport-coach-plus-training.mp4",
      poster: "/video/sport-coach-plus-training-poster.jpg",
      w: 848,
      h: 478,
      title: "Sport Coach+ training: coaches learning through play",
    },
    photos: [
      { n: "01", w: 1430, h: 730, tw: 640, th: 327, alt: "Sport Coach+ banner" },
      { n: "02", w: 1385, h: 836, tw: 640, th: 386, alt: "Participants holding the Sport Coach+ banner on the lawn" },
      { n: "03", w: 1600, h: 741, tw: 640, th: 296, alt: "Coaches standing in a circle on an artificial pitch during a practical session" },
      { n: "04", w: 1280, h: 672, tw: 640, th: 336, alt: "Coaches gathered for a session outside a community centre painted with murals" },
      { n: "05", w: 1600, h: 748, tw: 640, th: 299, alt: "Coaches taking part in a ball activity on an artificial pitch" },
      { n: "06", w: 1600, h: 1480, tw: 640, th: 592, alt: "Coaches in a circle on the lawn during a practical activity, one wearing a \"Why Not Us?\" T-shirt" },
      { n: "07", w: 1599, h: 707, tw: 640, th: 283, alt: "Coaches standing in a circle on the lawn with balls at their feet" },
      { n: "08", w: 1599, h: 699, tw: 640, th: 280, alt: "Coaches gathered in a circle on the lawn for a game" },
      { n: "09", w: 1468, h: 886, tw: 640, th: 386, alt: "Participants laughing during a movement game on the lawn" },
      { n: "10", w: 1600, h: 744, tw: 640, th: 298, alt: "Facilitator demonstrating an activity to coaches on the lawn" },
      { n: "11", w: 1536, h: 890, tw: 640, th: 371, alt: "Facilitator talking with participants on the lawn" },
      { n: "12", w: 1600, h: 830, tw: 640, th: 332, alt: "Smiling participants standing on the lawn" },
      { n: "13", w: 1600, h: 729, tw: 640, th: 292, alt: "Participants standing in a circle on the lawn" },
      { n: "14", w: 1567, h: 889, tw: 640, th: 363, alt: "Two participants sitting on the grass with beach balls and notebooks" },
      { n: "15", w: 882, h: 1600, tw: 353, th: 640, alt: "Three coaches talking through their notes on the lawn" },
      { n: "16", w: 1600, h: 1502, tw: 640, th: 601, alt: "Two participants smiling together, holding their notes" },
      { n: "17", w: 1599, h: 1212, tw: 640, th: 485, alt: "Participants presenting a flip chart titled \"Coach Regulation + Support\"" },
      { n: "18", w: 1600, h: 1499, tw: 640, th: 600, alt: "Two participants presenting their group's flip chart" },
      { n: "19", w: 1600, h: 1133, tw: 640, th: 453, alt: "Coaches writing on chart paper during group work" },
      { n: "20", w: 1600, h: 839, tw: 640, th: 336, alt: "Participants working around a table covered with chart paper" },
      { n: "21", w: 1564, h: 708, tw: 640, th: 290, alt: "Participants leaning over a table to write up their group's ideas" },
      { n: "22", w: 1600, h: 705, tw: 640, th: 282, alt: "Participants in discussion in the training room" },
      { n: "23", w: 1600, h: 731, tw: 640, th: 292, alt: "Participants standing in a circle in the training room, with the Sport Coach+ banner on the wall" },
      { n: "24", w: 1417, h: 717, tw: 640, th: 324, alt: "Participants talking and laughing during an indoor activity" },
      { n: "25", w: 1600, h: 838, tw: 640, th: 335, alt: "Small group discussing notes during a session" },
      { n: "26", w: 1600, h: 1212, tw: 640, th: 485, alt: "Coaches seated with their notes, one of them sharing his view" },
      { n: "27", w: 1600, h: 702, tw: 640, th: 281, alt: "Participants seated around a table during a training session" },
      { n: "28", w: 1382, h: 811, tw: 640, th: 376, alt: "Two participants talking over a table" },
      { n: "29", w: 1491, h: 830, tw: 640, th: 356, alt: "Participants sharing a meal at a round table outdoors" },
      { n: "30", w: 1270, h: 1600, tw: 508, th: 640, alt: "Three men in Sport Coach+ and SambaSports T-shirts" },
      { n: "31", w: 794, h: 1599, tw: 318, th: 640, alt: "Close-up of a Sport Coach+ T-shirt with partner logos" },
      { n: "32", w: 881, h: 1600, tw: 352, th: 640, alt: "Four participants smiling at a standing table on the lawn" },
      { n: "33", w: 892, h: 1600, tw: 357, th: 640, alt: "Participants talking at a standing table on the lawn" },
      { n: "34", w: 1215, h: 1600, tw: 486, th: 640, alt: "Three men posing together on the lawn" },
    ],
  },
];
