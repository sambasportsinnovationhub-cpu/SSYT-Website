// The 2026 → 2027 New Year message (see src/lib/transition.js for expiry).
//
// Sources: two write-ups by the Executive Director, both supplied 2 January 2027:
//   1. "DIANI MEGA FEST: PLAYING FOR HOPE, LOVE AND SOCIAL COHESION!"
//   2. "FROM PLAY TO PURPOSE: Celebrating a Year Of Impact, Hope and
//      Transformation", a longer version covering the whole of 2026.
// The page merges them without repeating anything: where the two say the same
// thing (the Fun Day opening, "Beyond the fun...", the "At SambaSports, we
// believe..." paragraph and "When young people play together, communities grow
// together"), write-up 1's wording is used once. Everything else from
// write-up 2 is added word for word. Obvious typos fixed in write-up 2:
// "KWale" → "Kwale"; "designed, Mobilized and Coordinated" and "Organised under
// the Umbrella ... With SambaSports ... organization,Mobilization and
// Coordination" → lower case and spacing; "32 Day" → "32-day". Headings in
// capitals are set in title case.
// - The PAGE (/transition-2026-2027) carries the whole write-up WORD FOR WORD
//   (user's instruction, 2027-01-02). Every paragraph below is verbatim, in the
//   original order; only the all-caps title was set in title case. Card titles,
//   the "spaces" chips and the fact row are layout labels taken from the text.
// - The POPUP is a short paraphrased round-up (`popup`), built only from facts
//   in the write-up. Don't add figures or claims it doesn't contain.
//
// Photos: public/img/transition-2027/, picked from public/img1/2026 - 2027
// Transition (speeches by officials who can't be named, and near-duplicates,
// were left out). NN.jpg is max 1600px (q 0.8), NN-sm.jpg 640px (q 0.74).

export const transitionPhotoSrc = (n, small) => `/img/transition-2027/${n}${small ? "-sm" : ""}.jpg`;

export const TRANSITION = {
  headline: "From Play to Purpose: Celebrating a Year of Impact, Hope and Transformation",
  electionIntro:
    "As Kenya prepares to usher in 2027, a General Election year, the need to deliberately invest in initiatives that promote peace, tolerance, social cohesion and positive youth engagement has never been greater.",
  title: "Diani Mega Fest: Playing for Hope, Love and Social Cohesion!",
  kicker: "2026 → 2027 Transition",
  openingTag: "#ColouringTheWorldOfYoungPeople",
  hashtags: ["#SportsForDevelopment", "#SambaSportsCares", "#ColouringTheWorldOfYoungPeople"],

  hero: {
    src: "/img/transition-2027/hero.jpg",
    small: "/img/transition-2027/hero-800.jpg",
    w: 1600,
    h: 1067,
    alt: "Laughing children run across the field with placards reading “Peace starts when youth take lead” and “When we unite, we are great!”",
  },

  // The popup: a paraphrased summary, not the full text.
  popup: {
    greeting: "Happy New Year!",
    sub: "Welcome to 2027",
    lead: "How we closed 2026, and our hope for 2027:",
    highlights: [
      { icon: "fa-futbol", text: "About 300 young people came together at our Family Fun Day on 30 December." },
      { icon: "fa-music", text: "The community welcomed the New Year at the Mega Concert on 31 December." },
      { icon: "fa-hands-helping", text: "Organised by the Diani Zone Churches, with Kwale County Government and local businesses." },
      { icon: "fa-star", text: "Across 2026: a 3,500-strong beach festival, 200 Mental Health Tuesdays and much more." },
      { icon: "fa-heart", text: "In 2027: more safe spaces where every young person belongs." },
    ],
  },

  facts: [
    { icon: "fa-calendar-alt", label: "Family Fun Day", value: "30 December 2026" },
    { icon: "fa-map-marker-alt", label: "Where", value: "Ukunda Show Grounds, Kwale County" },
    { icon: "fa-users", label: "Young people", value: "Approximately 300" },
    { icon: "fa-music", label: "Mega Concert", value: "31 December 2026" },
  ],

  intro: [
    "On 30th December 2026, SambaSports Youth Trust joined the Diani Mega Fest celebrations at Ukunda Show Grounds in Kwale County, facilitating an exciting and impactful Family Fun Day that brought together approximately 300 young people through sports, games, recreation and interactive activities.",
    "Beyond the fun, laughter and excitement, the activities were deliberately designed to inspire hope, nurture love, strengthen friendships, promote teamwork, celebrate diversity and foster social cohesion among children and young people from different backgrounds.",
  ],

  // From write-up 2, after its Fun Day opening (which write-up 1 already covers).
  funDayMore: [
    "Through playful competition, shared experiences and positive interactions, young people had an opportunity to connect, appreciate one another, celebrate diversity and experience the power of togetherness.",
    "The exciting event was graced by the Kwale County Government Deputy Governor, H.E. Chirema Kombo, among other distinguished guests.",
  ],

  whyPlay: {
    title: "Why does it matter that children play?",
    lead: "Play is not merely a pastime or a way of keeping children occupied. It is an essential part of childhood, healthy development and wellbeing.",
    points: [
      {
        icon: "fa-child",
        title: "Children discover themselves",
        text: "Through play, children discover themselves, express their thoughts and emotions, build confidence, develop creativity, learn to communicate and acquire important social skills.",
      },
      {
        icon: "fa-hands-helping",
        title: "Everyone gets to belong",
        text: "Sports and recreational activities also create opportunities for inclusion, bringing together children regardless of their backgrounds, abilities, gender or social circumstances. On the playing field, everyone deserves an opportunity to participate, contribute, learn and belong.",
      },
      {
        icon: "fa-handshake",
        title: "Differences become friendships",
        text: "When children play together, they learn to appreciate differences, respect one another, resolve disagreements, share responsibilities and build friendships beyond the boundaries that sometimes divide their communities.",
      },
    ],
    belief:
      "At SambaSports, we believe that sports and recreation are powerful instruments for social transformation. Sometimes, building a peaceful and cohesive society begins with something as simple as playing together, laughing together and learning to work together.",
  },

  call: {
    title: "Safer Spaces for Children and Young People",
    lead: "As we begin 2027, investment in safer spaces for children and young people must become an even greater priority.",
    spaces: ["Playgrounds", "Sports grounds", "Youth centres", "Creative platforms", "Recreational spaces"],
    spacesText:
      "Our communities need more inclusive playgrounds, sports grounds, youth centres, creative platforms and recreational spaces where young people can freely express themselves, discover their talents, engage in meaningful conversations and participate positively in community life.",
    urgency: [
      "This investment is particularly urgent at a time when negative political rhetoric, divisive narratives and polarising public conversations are increasingly finding their way into our communities and influencing how young people perceive one another.",
      "We must deliberately disrupt these narratives by offering young people alternative spaces for positive expression, constructive engagement, critical thinking, friendship and peaceful coexistence. We cannot afford to leave young people to become instruments of division when they have the potential to become champions of unity and transformation.",
    ],
  },

  year: {
    title: "2026: We Coloured the World of Young People!",
    intro: [
      "For SambaSports Youth Trust, the Diani Mega Fest was not an isolated event. It was a continuation of a deliberate and sustained investment in young people, communities and social transformation throughout 2026.",
      "Through our Targeted, Integrated Sports, Arts, Lifeskills and Mentorship (TISA) approach, we have continued to demonstrate that sports and creative expression can go beyond entertainment to address some of the most pressing social, economic and environmental challenges facing our communities.",
    ],
    milestonesIntro: "Some of our key milestones this year include:",
    // `stats` are layout only: each figure is quoted from that milestone's text.
    milestones: [
      {
        icon: "fa-globe-africa",
        title: "Kwale SDGs Miniolympics: Localising the Global Goals Through Sports!",
        stats: [{ value: "April", label: "2026" }],
        text: [
          "Through the Kwale SDGs Miniolympics held in April, we brought together sports, community participation and development conversations to advance the localisation of the Sustainable Development Goals (SDGs).",
          "The initiative provided a platform to promote gender equality, good health and wellbeing, social inclusion, environmental sustainability and partnerships for development. By combining sporting activities with awareness creation and community engagement, we demonstrated that the SDGs are not merely global commitments but practical development aspirations that communities can collectively pursue.",
        ],
        links: [{ to: "/events/sdgs-mini-olympics", label: "SDGs Mini Olympics photo gallery" }],
      },
      {
        icon: "fa-water",
        title: "Diani Beach Zero Plastic Pollution Festival: Playing for a Cleaner Ocean!",
        stats: [
          { value: "3,500+", label: "participants" },
          { value: "4.5+ tonnes", label: "plastic waste collected" },
          { value: "12", label: "interactive workshops" },
        ],
        text: [
          "Our third consecutive Diani Beach Zero Plastic Pollution Festival, held from 6th to 8th June 2026, brought together more than 3,500 participants under the theme \"From Awareness to Action: Youth, Innovation and Partnerships for a Plastic-Free Ocean.\"",
          "Working alongside government agencies, schools, environmental organisations, tourism stakeholders, private sector players and community groups, we transformed Diani Beach into a vibrant platform for environmental education and climate action.",
          "Through beach clean-ups, sports, exhibitions, eco-modelling competitions, music, poetry, drama and educational workshops, we collected and sorted over 4.5 tonnes of plastic waste. The festival also featured 12 interactive workshops covering marine conservation, climate change, circular economy, sustainable tourism and blue economy opportunities.",
          "It was a powerful demonstration that environmental conservation can be exciting, participatory and youth-led.",
        ],
        links: [{ to: "/events/diani-zero-plastic", label: "Festival photo gallery" }],
      },
      {
        icon: "fa-ribbon",
        title: "Mjanaheri–Ngomeni Sports for HIV/AIDS Awareness: Breaking Stigma, Saving Lives!",
        stats: [
          { value: "1,217+", label: "community members reached" },
          { value: "128+", label: "people tested voluntarily" },
        ],
        text: [
          "In Mjanaheri and Ngomeni, Magarini Sub-County, we leveraged football, music, dance, games and community dialogue to address HIV/AIDS stigma and promote responsible health-seeking behaviour.",
          "Working with Ministry of Health experts and community stakeholders, the initiative brought critical health information closer to the people, challenging harmful misconceptions and encouraging voluntary testing.",
          "The campaign reached at least 1217 community members through integrated sports, arts and dialogues on HIV/AIDS awareness, sensitization and support, with at least 128 people voluntarily accessing HIV counselling and testing services.",
        ],
        slogan: {
          intro: "Our message was clear and unapologetic:",
          lines: ["\u201CHIV/AIDS IS NOT WITCHCRAFT!\u201D", "KNOW. PREVENT. TEST. TREAT. SUPPORT."],
        },
        after: [
          "Through sports, we are making difficult conversations easier, encouraging healthier choices and connecting communities to essential health services.",
        ],
      },
      {
        icon: "fa-hand-holding-heart",
        title: "Waves of Change: COIKE and the 16 Days of Activism Against SGBV!",
        stats: [
          { value: "10 Dec", label: "2026" },
          { value: "Mvureni Beach", label: "Diani" },
        ],
        text: [
          "On 10th December 2026, SambaSports Youth Trust designed, mobilized and coordinated the Waves of Change Event: A Community in Action for Human Rights celebrations at Mvureni Beach, Diani, marking the culmination of the 16 Days of Activism Against Sexual and Gender-Based Violence.",
          "This event was sponsored by Italian NGOs in Kenya, organised under the umbrella \u201CItalian NGOs in Kenya\u201D (COIKE), with SambaSports taking leadership in the organization, mobilization and coordination, in close partnership and guidance by Action Against Hunger.",
          "The day was a beautiful fusion of sports, arts, cultural effervescence and environmental action.",
          "Beach football tournaments featuring girls' and boys' teams provided an opportunity to challenge gender stereotypes, promote equal opportunities and communicate messages on healthy relationships and prevention of violence.",
          "The traditional Ngalawa Regatta brought the rich coastal maritime heritage into the campaign, with decorated boats carrying powerful messages calling for the protection, dignity and rights of women and girls.",
          "Community beach clean-ups, cultural performances, exhibitions and the COIKE Talks further enriched the programme, creating platforms for conversations around gender-based violence, mental health, land justice and women's participation in decision-making.",
          "It was a powerful reminder that ending violence against women and girls requires the participation of everyone, including men, boys, community leaders and institutions.",
        ],
      },
      {
        icon: "fa-brain",
        title: "Mental Health and Psychosocial Support: 200 Consecutive Tuesdays of Hope!",
        stats: [
          { value: "200", label: "consecutive weekly sessions" },
          { value: "200+", label: "referrals to professionals" },
        ],
        text: [
          "We also celebrated a remarkable milestone in our Mental Health Tuesday initiative, reaching 200 consecutive weekly virtual sessions in July 2026.",
          "Through conversations with mental health professionals, psychosocial support, wellness activities and referrals, we have continued creating safe spaces for young people to discuss mental health challenges, seek support and develop healthier coping mechanisms.",
          "With more than 200 referrals to health professionals and therapists over the course of our work, we remain committed to making mental health support more accessible and reducing stigma.",
        ],
      },
      {
        icon: "fa-seedling",
        title: "Nurturing Leadership, Protecting Children and Building Peace!",
        stats: [
          { value: "17", label: "young leaders trained" },
          { value: "32-day", label: "residential boot camp" },
          { value: "145", label: "Maskani youth engaged" },
        ],
        text: [
          "Our other interventions have included the Mr. and Ms. Samba Youth Leadership Academy, investing in 17 young women and men through leadership development, entrepreneurship, public speaking, SRHR, mental health and community service.",
          "These young wellness ambassadors created 17 important projects from the 32-day intensive residential training boot camp that shaped their leadership skills, and commitment to serve their communities across Mombasa county.",
          "Through the EmProtect+ initiative in Changamwe and Jomvu, Mombasa, we have strengthened child protection structures, promoted positive parenting, engaged children through life skills and mentorship, and mobilised stakeholders to address violence and sexual exploitation.",
          "Through our Shared Futures initiative, we have also engaged 145 Maskani youth across Kwale communities, combining interfaith dialogue, social inclusion, mentorship and economic empowerment. Apprenticeship opportunities and enterprise support have helped create positive alternatives for young people.",
          "Meanwhile, our English Access Programme has continued nurturing communication skills, leadership, cultural appreciation and community service among young learners.",
        ],
        links: [
          { to: "/events/mr-and-ms-samba", label: "Mr & Ms Samba photo gallery" },
          { to: "/departments/gender-special-programs#emprotect", label: "About EmProtect+" },
          { to: "/projects/shared-futures", label: "About Shared Futures" },
        ],
      },
    ],
    closing:
      "These initiatives reinforce our conviction that young people should not merely be recipients of development programmes. They must be active participants and ambassadors of positive social change.",
  },

  peace: {
    title: "2027: Let Us Play for Peace, Not Political Division!",
    text: [
      "As we approach the 2027 General Elections, we must acknowledge the potential risks of political polarisation, heightened campaign tensions, misinformation, hate speech and the manipulation of young people.",
      "Our communities cannot afford another season of division, hostility and mistrust.",
      "Young people must never become instruments of political hostility or community division. Instead, they should be empowered to become champions of peaceful coexistence, responsible citizenship, democratic participation and national cohesion.",
      "We believe that investing in sports, arts, mentorship, interfaith dialogue and meaningful youth engagement is one practical way of building resilience against political manipulation and keeping communities connected, even when political opinions differ.",
    ],
  },

  action: {
    title: "A Call to Action: Let Us Invest in Peace Before Tensions Escalate!",
    text: [
      "SambaSports Youth Trust is calling upon political leaders, county governments, development partners, corporate institutions, foundations, faith-based organisations and well-wishers to join us in expanding our 2027 peacebuilding and youth engagement agenda.",
      "We want to take community sports tournaments, interfaith peace dialogues, arts-based peace campaigns, youth mentorship forums, family fun days and community wellness activities to more communities across Kwale, Mombasa and Kilifi counties.",
      "We need resources, facilities, technical expertise, sports equipment, mentorship opportunities and strategic partnerships to create safe and inclusive spaces where young people can interact, learn, earn and contribute positively to their communities.",
      "Let us not wait for tensions to escalate before investing in peace. Let us be proactive, deliberate and united in safeguarding our communities.",
    ],
  },

  festival: {
    title: "A Festival for the Whole Community",
    text: [
      "The Diani Mega Fest culminated in a vibrant Mega Concert on 31st December 2026 at Ukunda Show Grounds, providing an opportunity for the wider community to celebrate, connect and usher in the New Year through music, entertainment and togetherness.",
      "The festival was organised by the Network of Diani Zone Churches, with support from various local partners, including the Kwale County Government, SambaSports Youth Trust and business people from across Kwale County.",
      "As adults prepare to usher in 2027 through the Diani Mega Concert at Ukunda Show Grounds tonight, we celebrate the Network of Diani Zone Churches, the Kwale County Government, local business people and all partners who made this gathering possible.",
    ],
  },

  message: {
    title: "Our Message for 2027",
    intro: "Our message for 2027 is simple:",
    lines: ["Let children play.", "Let young people express themselves.", "Let communities create spaces where everyone belongs."],
    closing:
      "Because when young people play together, communities grow together, friendships flourish and peaceful societies become possible!",
    closingMore: [
      "Because peace is not built through speeches alone. It is built through relationships, shared experiences, opportunities and deliberate investments in the next generation.",
      "Together, let us make 2027 a year of hope, love, peace and exponential possibilities!",
    ],
    signoff: "Happy New Year 2027",
  },

  photos: [
    { n: "01", w: 1408, h: 1600, tw: 563, th: 640, alt: "Two players in pink and blue-and-white kits race each other for the ball in a girls’ football match" },
    { n: "02", w: 1600, h: 1067, tw: 640, th: 427, alt: "Children stretch out their arms mid-game in front of the event tents" },
    { n: "03", w: 1600, h: 1067, tw: 640, th: 427, alt: "A line of children waits for the next game, the first child holding a placard with the words “Build” and “Not barriers”" },
    { n: "04", w: 1600, h: 1253, tw: 640, th: 501, alt: "A girls’ football match in front of spectators seated under white tents" },
    { n: "05", w: 1600, h: 1118, tw: 640, th: 447, alt: "Children crowd round a facilitator holding yellow balloons under a tent" },
    { n: "06", w: 1600, h: 1000, tw: 640, th: 400, alt: "A child holds up a placard reading “Peace starts when youth take lead” in front of the stage" },
    { n: "07", w: 1600, h: 1000, tw: 640, th: 400, alt: "Children and adults bend low to the grass during a team game" },
    { n: "08", w: 1600, h: 1000, tw: 640, th: 400, alt: "A girl raises a placard reading “Nilinde leo, nami nikulinde kesho” (Protect me today, and I will protect you tomorrow)" },
    { n: "09", w: 1600, h: 1000, tw: 640, th: 400, alt: "A girl runs with a pink ball as spectators watch from the shade of the tents" },
    { n: "10", w: 1600, h: 900, tw: 640, th: 360, alt: "A young woman holds a placard reading “Rada yetu ni peace” above the crowd" },
    { n: "11", w: 1600, h: 1067, tw: 640, th: 427, alt: "A facilitator in a blue jersey raises his fist to cheer beside children and a Diani Mega Fest marshal" },
    { n: "12", w: 1600, h: 938, tw: 640, th: 375, alt: "A participant holds up a placard reading “One generation, inspired by peace”" },
    { n: "13", w: 1600, h: 1000, tw: 640, th: 400, alt: "A smiling young woman in a blue T-shirt holds a balloon during the fun day games" },
    { n: "14", w: 1600, h: 1067, tw: 640, th: 427, alt: "A player in a number 5 shirt runs onto the ball as the referee follows the play" },
  ],

  // More photos from the year (the second write-up). Picked from the same folder:
  // exact and near-duplicates dropped (checked by image fingerprint), and
  // photos already in the EmProtect+ gallery left out. Years aren't dated on the
  // page, because not every photo's year is certain.
  yearPhotos: [
    { n: "y01", w: 1600, h: 1597, tw: 640, th: 639, alt: "A young man holds a placard reading “‘No’ means no! It is non-negotiable #StopSGBV”" },
    { n: "y02", w: 1354, h: 1600, tw: 542, th: 640, alt: "A man in a football jersey holds a placard reading “Break the silence! Always report sexual abuse”" },
    { n: "y03", w: 1236, h: 1600, tw: 494, th: 640, alt: "A girl raises a placard reading “There is no excuse for sexual violence”" },
    { n: "y04", w: 1600, h: 1236, tw: 640, th: 495, alt: "A young man holds a “Go green, keep it clean” placard for the Kwale SDGs Mini-Olympics" },
    { n: "y05", w: 1143, h: 1600, tw: 457, th: 640, alt: "A participant holds a Kwale SDGs Mini-Olympics card" },
    { n: "y06", w: 1600, h: 1067, tw: 640, th: 427, alt: "Pupils gather behind a Diani Beach Zero Plastics Pollution banner, holding placards about waste and plastics" },
    { n: "y07", w: 861, h: 1260, tw: 437, th: 640, alt: "A smiling man holds a placard reading “Beach ni sherehe, takataka usituletee” (The beach is for celebrating, don’t bring us rubbish)" },
    { n: "y08", w: 1600, h: 1067, tw: 640, th: 427, alt: "A police officer and a young man hold a placard reading “Zero plastic waste today, endless beauty tomorrow”" },
    { n: "y09", w: 1600, h: 1067, tw: 640, th: 427, alt: "A young woman holds a “Zero plastic waste today, endless beauty tomorrow” placard among volunteers in red caps" },
    { n: "y10", w: 1600, h: 1127, tw: 640, th: 451, alt: "Volunteers in red caps and a high-visibility vest smile beside an anti-plastic placard" },
    { n: "y11", w: 1600, h: 1242, tw: 640, th: 497, alt: "Two schoolchildren and a volunteer hold a placard reading “Leave footprints, not plastic!!”" },
    { n: "y12", w: 1548, h: 1398, tw: 640, th: 578, alt: "Scouts fill a sack with litter collected on the beach" },
    { n: "y13", w: 1600, h: 1049, tw: 640, th: 420, alt: "Boys play barefoot football on the sand" },
    { n: "y14", w: 1600, h: 1583, tw: 640, th: 633, alt: "Beach football players chase the ball across the sand" },
    { n: "y15", w: 1600, h: 1473, tw: 640, th: 589, alt: "A player dives for the ball during a beach football match" },
    { n: "y16", w: 1477, h: 1398, tw: 640, th: 606, alt: "Beach football players hug in celebration" },
    { n: "y17", w: 1600, h: 1182, tw: 640, th: 473, alt: "A schoolgirl thinks over her next move in a game of draughts" },
    { n: "y18", w: 1482, h: 1398, tw: 640, th: 604, alt: "A coach in a SambaSports Shared Futures shirt directs play with both arms" },
    { n: "y19", w: 1600, h: 1066, tw: 640, th: 426, alt: "A man in a red shuka dances with a walking stick in front of a Tourism Fund banner" },
    { n: "y20", w: 1600, h: 1067, tw: 640, th: 427, alt: "Dancers in traditional coastal dress perform with sticks" },
    { n: "y21", w: 1600, h: 1022, tw: 640, th: 409, alt: "A woman in a crown and blue dress performs beside a SambaSports banner" },
    { n: "y22", w: 1600, h: 1067, tw: 640, th: 427, alt: "A woman receives a certificate of appreciation in front of Mental Health Tuesdays posters" },
    { n: "y23", w: 1600, h: 1173, tw: 640, th: 469, alt: "A young woman speaks into a microphone in front of Mental Health Tuesdays posters" },
    { n: "y24", w: 1600, h: 1067, tw: 640, th: 427, alt: "A woman in a teal headscarf speaks during a discussion" },
    { n: "y25", w: 1600, h: 1067, tw: 640, th: 427, alt: "A young woman speaks in front of a wall of Mental Health Tuesdays posters" },
    { n: "y26", w: 1600, h: 900, tw: 640, th: 360, alt: "Participants sit in a circle at the Mr & Mrs SambaSports Leadership Academy" },
    { n: "y27", w: 1600, h: 1000, tw: 640, th: 400, alt: "A young man presents a leadership drawing of a tree at the Leadership Academy" },
    { n: "y28", w: 1600, h: 1067, tw: 640, th: 427, alt: "Two women present a group chart at the Leadership Academy" },
    { n: "y29", w: 1280, h: 1600, tw: 512, th: 640, alt: "A woman leads a session beside notes on critical thinking and problem solving" },
    { n: "y30", w: 1600, h: 1067, tw: 640, th: 427, alt: "A participant listens closely during a Leadership Academy session" },
    { n: "y31", w: 1280, h: 853, tw: 640, th: 427, alt: "A participant shows off a patterned cape on stage at a youth empowerment pageant" },
    { n: "y32", w: 1280, h: 853, tw: 640, th: 427, alt: "Two speakers address the audience at the Mr & Ms Samba youth empowerment pageant" },
    { n: "y33", w: 1600, h: 1143, tw: 640, th: 457, alt: "A SambaSports team member hands a sewing machine to a young woman" },
    { n: "y34", w: 1600, h: 1200, tw: 640, th: 480, alt: "A woman receives a microwave and other items from a SambaSports Shared Futures team member" },
    { n: "y35", w: 1600, h: 1000, tw: 640, th: 400, alt: "Women sort new equipment and supplies laid out on the ground" },
    { n: "y36", w: 1600, h: 1018, tw: 640, th: 407, alt: "Young people gather around equipment and supplies displayed under a SambaSports banner" },
    { n: "y37", w: 853, h: 1280, tw: 427, th: 640, alt: "A young man in a SambaSports “Wellness is Wealth” jersey poses in front of a graffiti wall" },
    { n: "y38", w: 1600, h: 1067, tw: 640, th: 427, alt: "Young people in SambaSports T-shirts dance together" },
    { n: "y39", w: 1600, h: 1200, tw: 640, th: 480, alt: "Young footballers huddle with coaches and officials before a match" },
    { n: "y40", w: 1600, h: 1200, tw: 640, th: 480, alt: "Two teams line up as officials greet the referee before kick-off" },
    { n: "y41", w: 1280, h: 853, tw: 640, th: 427, alt: "Volunteers and a police officer plant mangrove seedlings in the mud" },
    { n: "y42", w: 1600, h: 1067, tw: 640, th: 427, alt: "Volunteers plant mangroves together at low tide" },
    { n: "y43", w: 1600, h: 1067, tw: 640, th: 427, alt: "Students smile with a placard reading “Chunga mazingira, nayo yakuchunge” (Care for the environment and it will care for you)" },
    { n: "y44", w: 1067, h: 1600, tw: 427, th: 640, alt: "A young woman by the water holds a placard reading “For a greener tomorrow, act today!”" },
  ],
};
