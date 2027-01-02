// Shared Futures Project, shown on /projects/shared-futures through the shared
// ProjectSection layout (same shape as an entry in genderPrograms.js).
//
// The text is the organisation's own write-up, supplied 2027-01-02. It is used
// word for word; only the layout (stat cards, group headings, short labels) is
// ours. Don't add figures or claims it doesn't contain. Obvious fixes:
// - "at least 195 Maskani youth…" starts with a capital letter; a closing full
//   stop was added to "…for Peace tournaments conducted".
// - The closing milestone paragraph repeats "475 young people trained on mental
//   health and psychosocial support foundations". That figure is shown once,
//   on the 475 card (first wording). Its other items (120, 53, 13, 10) each
//   have their own card.
//
// Photos: public/img/programs/shared-futures/ ("NN.jpg" 1600px max,
// "NN-sm.jpg" 640px, "hero.jpg" and "hero-800.jpg"). Picked from the photos
// added to public/img1/Shared Futures/ on 2027-01-02, with near-duplicates
// left out. Two handover shots (a microwave and a sewing machine) were left
// out because they already appear on the 2026–2027 transition page (y33, y34).

export const SHARED_FUTURES = {
  slug: "shared-futures",
  name: "Shared Futures",
  title: "Shared Futures Project",
  focus: "Wellness, Cohesion & Livelihoods",
  focusIcon: "fa-dove",
  tagline: "Building Resilient Communities Through Mental Wellness, Interfaith Cohesion and Economic Empowerment",
  intro:
    "Shared Futures is a community transformation initiative implemented by SambaSports Youth Trust, with support from Kerk in Actie through Cordaid. The project empowers vulnerable and socially excluded young people through mental health and psychosocial support, interfaith peacebuilding, social inclusion and sustainable livelihood opportunities, fostering peaceful, inclusive and economically resilient communities.",
  facts: [
    { icon: "fa-hand-holding-heart", label: "Funder / Donor", text: "Kerk in Actie, through Cordaid" },
    { icon: "fa-map-marker-alt", label: "Where", text: "Kwale, Mombasa and Tana River counties" },
    { icon: "fa-calendar-alt", label: "When", text: "October 2019 – June 2028" },
  ],
  heroStat: { value: 475, label: "Maskani youth reached with mental health training and support" },
  hero: {
    w: 1600,
    h: 1066,
    alt: "Shared Futures players in orange and green Soccer 4 Peace kits with community members, holding placards reading \"Faiths are not walls but bridges of love\" and \"Our diversity is a blessing not a curse!\"",
  },
  context: {
    title: "Problem or Context",
    text: [
      "Young people in targeted communities face unemployment, mental health challenges, drug and substance abuse, social exclusion and interfaith tensions. Limited livelihood opportunities, discrimination and strained relationships between communities further undermine their wellbeing, security and prospects for the future.",
    ],
  },
  objectives: [
    { icon: "fa-brain", text: "Strengthen young people's mental health, psychosocial wellbeing and resilience." },
    { icon: "fa-dove", text: "Promote interfaith dialogue, peaceful coexistence and community reconciliation." },
    { icon: "fa-user-friends", text: "Advance social inclusion and meaningful participation of marginalised youth." },
    { icon: "fa-briefcase", text: "Enhance employability, entrepreneurship and sustainable livelihood opportunities." },
    { icon: "fa-handshake", text: "Strengthen community collaboration and intergenerational relationships." },
  ],
  activities: [
    { icon: "fa-brain", title: "Mental Health and Wellbeing", text: "Psychosocial support, mental health awareness, mentorship and community wellness dialogues." },
    { icon: "fa-dove", title: "Interfaith Peace and Cohesion", text: "Sports-for-peace tournaments, interfaith dialogues, community wellness cafés, cultural exchanges and engagement of religious leaders, elders and youth to address tensions and promote coexistence." },
    { icon: "fa-user-friends", title: "Social Inclusion", text: "Community engagement platforms bringing together young people across religious, cultural and social backgrounds, including marginalised Maskani youth." },
    { icon: "fa-tools", title: "Economic Empowerment", text: "Practical apprenticeships lasting 3–10 months, entrepreneurship training and distribution of start-up kits to support youth-owned enterprises." },
  ],
  where: {
    places: [{ name: "Kwale County" }, { name: "Mombasa County" }, { name: "Tana River County" }],
  },
  timeline: [
    { label: "Started", text: "October 2019" },
    { label: "Ends", text: "June 2028" },
    { label: "Status", text: "Ongoing follow-up and sustainability activities", live: true },
  ],
  // Cards are grouped under `milestoneGroups`, in that order. `value` drives
  // the counter; `label` is a short heading; `text` is the milestone as written.
  milestoneGroups: [
    { id: "wellbeing", icon: "fa-brain", title: "Mental Health & Wellbeing" },
    { id: "livelihoods", icon: "fa-briefcase", title: "Skills & Livelihoods" },
    { id: "cohesion", icon: "fa-dove", title: "Peace & Cohesion" },
    { id: "community", icon: "fa-users", title: "Parents, Leaders & Values" },
  ],
  milestones: [
    { group: "wellbeing", value: 475, label: "Maskani youth reached", text: "475 maskani youth reached with mental health training and support." },
    { group: "wellbeing", value: 10, label: "Mental health facilitators / mentors", text: "10 maskani youth trained as facilitators/mentors for mental health." },
    { group: "livelihoods", value: 195, suffix: "+", label: "Youth trained on business skills", text: "At least 195 Maskani youth from 13 Maskanis were trained on business skills across Likoni, Shikaadabu, Mtongwe, Ng'ombeni, Denyenye, Vuga, Waa, Tiwi, Diani, Kinondo, Msambweni, Kanana and Shimoni townships." },
    { group: "livelihoods", value: 120, label: "Youth in apprenticeships", text: "120 youth supported through apprenticeship on different technical skills." },
    { group: "livelihoods", value: 53, label: "Business start-up kits", text: "53 business start-up kits distributed so far, with seven additional kits planned for early 2027." },
    { group: "livelihoods", value: 13, label: "Youth group businesses", text: "13 youth group businesses established." },
    { group: "cohesion", value: 33, label: "Sports for Peace tournaments", text: "33 integrated Sports, dialogues and mentorships for Peace tournaments conducted." },
    { group: "cohesion", value: 10, label: "Family Fun Days", text: "10 integrated Family Fun Days conducted across 13 townships." },
    { group: "cohesion", value: 3, label: "Wellness Cafés", text: "3 wellness Cafes conducted to inspire intergenerational intercultural cohesion dialogues." },
    { group: "community", prefix: "~", value: 2600, label: "Parents reached", text: "Approximately 2600 parents reached with positive parenting dialogues and skills." },
    { group: "community", value: 15, label: "Positive parenting dialogues", text: "15 positive parenting Dialogues conducted." },
    { group: "community", value: 60, label: "Local administrators trained", text: "60 local administrators trained on Value Based Education, to inspire emotional intelligence while serving young people." },
    { group: "community", value: 60, label: "Religious leaders, plus 75 Maskani youth", text: "60 Religious leaders and 75 maskani youth were also trained on Value Based Education to instill key personal competencies, including Self awareness, self acceptance, Self Esteem, critical thinking, problem Solving skills, embracing diversity and reconciling tensions." },
  ],
  funder: "Kerk in Actie, through Cordaid",
  partners: [
    { name: "SambaSports Youth Trust", role: "Implementing partner" },
    { name: "Cordaid" },
    { name: "Local businesses" },
    { name: "Religious institutions" },
    { name: "Community leadership structures" },
  ],
  contact: { name: "Ali Mabavu", role: "Project Lead, SambaSports Youth Trust", email: "info@sambasportsyouth.org", img: "team-ali-mabavu-2.jpg" },
  // Earlier blog posts about the project (titles and covers from
  // src/data/blog/index.js), newest first.
  related: [
    { slug: "from-the-brink-of-despair-to-madam-boss-the-transformational-journey-of-nsema-hoka", title: "From the Brink of Despair to “Madam Boss”: The Transformational Journey of Nsema Hoka", year: 2025, w: 640, h: 620, alt: "Nsema Hoka - Founder Wahapahapa CBO" },
    { slug: "lifting-up-makongeni-fortunes-how-sambasports-youth-agenda-is-unlocking-youth-potentials-in-kwale", title: "Lifting Up Makongeni Fortunes: How SambaSports Youth Agenda is Unlocking Youth Potentials in Kwale", year: 2023, w: 640, h: 427, alt: "Photo from the story “Lifting Up Makongeni Fortunes”" },
    { slug: "diversity-is-a-blessing-not-a-curse", title: "Diversity is a Blessing, Not a Curse.", year: 2021, w: 640, h: 426, alt: "Photo from the story “Diversity is a Blessing, Not a Curse.”" },
    { slug: "apprenticeship-for-youths-in-social-hangouts", title: "Apprenticeship for Youths in Social Hangouts", year: 2021, w: 640, h: 426, alt: "Photo from the story “Apprenticeship for Youths in Social Hangouts”" },
    { slug: "transforming-youth-at-their-maskanis", title: "Transforming Youth at Their ‘Maskanis’", year: 2021, w: 640, h: 480, alt: "Photo from the story “Transforming Youth at Their ‘Maskanis’”" },
    { slug: "maskani-transformation", title: "Maskani Transformation", year: 2021, w: 640, h: 442, alt: "Photo from the story “Maskani Transformation”" },
  ],
  photos: [
    { n: "01", w: 1600, h: 1067, tw: 640, th: 427, alt: "SambaSports staff hand a football to two young players in front of a SambaSports banner" },
    { n: "02", w: 1600, h: 1142, tw: 640, th: 457, alt: "Young players and coaches, some holding new footballs, gathered in front of a SambaSports banner" },
    { n: "03", w: 1500, h: 1328, tw: 640, th: 567, alt: "Player in an orange and green Soccer 4 Peace kit dribbling the ball" },
    { n: "04", w: 1500, h: 1566, tw: 613, th: 640, alt: "Players in red and orange kits leaping for a header" },
    { n: "05", w: 1600, h: 975, tw: 640, th: 390, alt: "Team in red and blue kits holding placards reading \"Our diversity is a blessing not a curse!\" and \"Youth skills bridge power & independence\"" },
    { n: "06", w: 1600, h: 1000, tw: 640, th: 400, alt: "Speaker addressing young players seated on the ground beside the pitch" },
    { n: "07", w: 1600, h: 979, tw: 640, th: 392, alt: "Official and referee standing with two lined-up teams in orange and yellow before kick-off" },
    { n: "08", w: 1600, h: 1478, tw: 640, th: 631, alt: "Players in red and blue battling for the ball as the referee watches" },
    { n: "09", w: 1500, h: 1274, tw: 640, th: 544, alt: "Players in red and navy chasing the ball" },
    { n: "10", w: 1306, h: 1599, tw: 523, th: 640, alt: "Player in red leaping for a high ball over a player in navy" },
    { n: "11", w: 1600, h: 1000, tw: 640, th: 400, alt: "Young men in yellow jerseys chatting with a coach at the edge of the pitch" },
    { n: "12", w: 1600, h: 1200, tw: 640, th: 480, alt: "Young woman in a headscarf holding a \"Our diversity is a blessing not a curse!\" placard among cheering players in yellow" },
    { n: "13", w: 1600, h: 1067, tw: 640, th: 427, alt: "Team in yellow kneeling in a row before a match" },
    { n: "14", w: 1501, h: 1600, tw: 601, th: 640, alt: "Player in yellow shielding the ball from a player in maroon" },
    { n: "15", w: 1280, h: 1600, tw: 512, th: 640, alt: "Two elders in white kanzus watching from the side of the pitch" },
    { n: "16", w: 1380, h: 1600, tw: 552, th: 640, alt: "Player in yellow number 14 and players in maroon contesting the ball" },
    { n: "17", w: 1600, h: 1005, tw: 640, th: 402, alt: "Match action between teams in maroon and yellow" },
    { n: "18", w: 1600, h: 1067, tw: 640, th: 427, alt: "Young people holding placards reading \"United beyond our differences\" and \"Peace starts when youth take lead\"" },
    { n: "19", w: 1600, h: 1537, tw: 640, th: 615, alt: "Player in yellow number 2 dribbling past a defender" },
    { n: "20", w: 1600, h: 1067, tw: 640, th: 427, alt: "Young women cheering with a \"Youth skills bridge power & independence\" placard" },
    { n: "21", w: 1600, h: 1067, tw: 640, th: 427, alt: "Young man raising a placard reading \"Faiths are not walls but bridges of love\"" },
    { n: "22", w: 1600, h: 1108, tw: 640, th: 443, alt: "Community members seated in a circle under a \"Shared Futures: Transformed youth, transformed community\" banner" },
    { n: "23", w: 1280, h: 942, tw: 640, th: 471, alt: "Women in discussion while seated in front of a SambaSports banner" },
    { n: "24", w: 1600, h: 995, tw: 640, th: 398, alt: "Elders and community members listening, seated in the shade" },
    { n: "25", w: 1600, h: 1067, tw: 640, th: 427, alt: "Two women presenting their group notes on a flip chart" },
    { n: "26", w: 1124, h: 750, tw: 640, th: 427, alt: "Two young men presenting a flip chart" },
    { n: "27", w: 1124, h: 750, tw: 640, th: 427, alt: "Man speaking into a microphone during a community dialogue" },
    { n: "28", w: 1600, h: 1067, tw: 640, th: 427, alt: "Elder in a kofia speaking into a microphone" },
    { n: "29", w: 1124, h: 750, tw: 640, th: 427, alt: "Women seated in a discussion circle under the trees" },
    { n: "30", w: 1600, h: 1067, tw: 640, th: 427, alt: "Two men presenting a flip chart of group notes" },
    { n: "31", w: 1600, h: 1143, tw: 640, th: 457, alt: "Shared Futures team member handing a sewing machine to a young woman" },
    { n: "32", w: 1236, h: 1600, tw: 495, th: 640, alt: "Young man beside a dressing table and mirror labelled \"Shared Futures Project\"" },
    { n: "33", w: 1600, h: 1152, tw: 640, th: 461, alt: "Two women standing beside a dressing table start-up kit" },
    { n: "34", w: 1600, h: 1000, tw: 640, th: 400, alt: "Team members handing over cooking equipment as a start-up kit" },
    { n: "35", w: 1600, h: 1067, tw: 640, th: 427, alt: "Two young men holding their start-up kit equipment in front of a banner" },
    { n: "36", w: 1236, h: 1600, tw: 495, th: 640, alt: "Elder in a blue kanzu speaking to press microphones" },
    { n: "37", w: 1600, h: 1000, tw: 640, th: 400, alt: "Start-up kits on display, including sewing machines, a dressing table and appliances, under Shared Futures banners" },
    { n: "38", w: 1600, h: 1000, tw: 640, th: 400, alt: "Young man in a blue T-shirt being interviewed on camera" },
  ],
};
