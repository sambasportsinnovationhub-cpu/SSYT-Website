// "Stories of Change": the organization's reviewed website stories, typed in
// from public/img1/Stories/reviewed website stories.docx (the document itself
// is not served or linked). Eleven other stories in that document were
// already published on the old blog and live under /blog/<slug>, so only the
// twelve below are here. The story text is the document's own; the section
// subheadings, pull quotes (each a sentence from the story) and "at a glance"
// facts (each a figure the story states) were added for the page layout.
// The document gives no dates, so none are shown.
//
// Shape: slug, title, theme (key into THEMES), icon (Font Awesome),
// standfirst, sections [{ heading, paragraphs }], quote, quoteAfter (index of
// the section the pull quote follows), facts [{ value, label }], place,
// partners.

export const THEMES = {
  education: { label: "Education & Exposure", icon: "fa-graduation-cap" },
  leadership: { label: "Youth Leadership", icon: "fa-microphone-alt" },
  wellbeing: { label: "Mental Wellbeing", icon: "fa-hand-holding-heart" },
  girls: { label: "Girls' Empowerment", icon: "fa-venus" },
  peace: { label: "Arts, Peace & Diversity", icon: "fa-theater-masks" },
  team: { label: "Team Samba", icon: "fa-users" },
};

export const STORIES = [
  {
    slug: "english-access-summer-camp-success",
    title: "The Success of the English Access Microscholarship Program Summer Camp",
    theme: "education",
    icon: "fa-campground",
    standfirst:
      "As an organization dedicated to empowering young people, SambaSports is grateful for the opportunities provided to our students. Recently, we sent 50 students from Mrima Secondary School and Shikaadabu Secondary School to attend the English Access Microscholarship Program summer camp in Nairobi, and we are thrilled to announce that they have returned safely and sound.",
    sections: [
      {
        heading: "Five Days in Gigiri",
        paragraphs: [
          "We cannot express our gratitude enough to the Almighty for His Magnanimity towards us and our students during this enriching experience. The five-day camp was full of fun and learning, offering our students the chance to develop vital life skills and leadership qualities. The camp was held in the affluent neighborhood of Gigiri, neighboring the Village Market, which provided our students with a glimpse into a world of opportunity that awaits them if they remain committed to their studies.",
        ],
      },
      {
        heading: "Meeting Inspiring Leaders",
        paragraphs: [
          "Our students had the honor of meeting with the RELO East Africa, the U.S. Embassy Nairobi deputy head of mission, and other astute inspirational speakers. These engagements motivated and inspired our students to aspire to greater heights in life. In addition, they had the opportunity to explore Nairobi and visit exciting places such as Sarakasi and Karura Forest, creating unforgettable memories that they will cherish for years to come.",
        ],
      },
      {
        heading: "A Partnership That Made It Possible",
        paragraphs: [
          "We would like to express our heartfelt gratitude to the Mombasa Community Based Organisation for facilitating this life-changing experience on behalf of the Embassy. Their unwavering support made it possible for our students to attend this camp, and we are incredibly grateful for their partnership.",
        ],
      },
      {
        heading: "Home Safe, and Proud",
        paragraphs: [
          "As we engage with the parents of our students to ensure their continued welfare, we are overjoyed to receive excellent feedback on their experiences. We are proud of our students and the progress they have made, and we look forward to continuing to empower the youth of Kwale.",
          "Thank you, Lord, for the success of the English Access Microscholarship Program summer camp and for continuing to bless our organization's efforts to empower young people.",
        ],
      },
    ],
    quote: "A glimpse into a world of opportunity that awaits them if they remain committed to their studies.",
    quoteAfter: 0,
    facts: [
      { value: "50", label: "students from Mrima and Shikaadabu Secondary Schools" },
      { value: "5", label: "days of fun and learning at camp" },
    ],
    place: "Gigiri, Nairobi",
    partners: ["U.S. Embassy Nairobi", "RELO East Africa", "Mombasa Community Based Organisation"],
  },
  {
    slug: "the-power-of-summer-camp-for-dream-building",
    title: "Accessing Invaluable Exposure: The Power of Summer Camp for Dream Building",
    theme: "education",
    icon: "fa-lightbulb",
    standfirst:
      "Exposure is a powerful catalyst for dream building. It's difficult to envision a future beyond what we've seen, heard, or experienced. That's why at SambaSports, we believe in providing our learners with invaluable exposure opportunities, such as our Summer Camp program.",
    sections: [
      {
        heading: "Possibilities That Spark Dreams",
        paragraphs: [
          "Our Summer Camp sets our learners apart from their peers by exposing them to mind-boggling possibilities that can inspire critical thinking about their desires and dreams. From outdoor adventures to creative workshops, our Summer Camp provides a diverse range of experiences that challenge our learners to think outside the box and broaden their perspectives.",
        ],
      },
      {
        heading: "Welcomed by the U.S. Embassy",
        paragraphs: [
          "Recently, we had the pleasure of hosting students from Mrima Secondary School and Shikaadabu Secondary School as part of the English Access Microscholarship Program. These students were met by a U.S. Embassy Nairobi delegation that gave them motivational talks and awarded them with their entry certificates, beautiful pieces with the US Government emblem.",
        ],
      },
      {
        heading: "Grooming World Beaters",
        paragraphs: [
          "Experiences like these are invaluable to our learners, as they provide exposure to new cultures, ideas, and opportunities. By exposing our learners to different perspectives and experiences, we are grooming world beaters out of this cohort. With this and more exposure experiences, we are confident that our learners will go on to achieve great things and make a positive impact in their communities.",
        ],
      },
    ],
    quote: "By exposing our learners to different perspectives and experiences, we are grooming world beaters out of this cohort.",
    quoteAfter: 1,
    facts: [],
    place: "English Access Microscholarship Program",
    partners: ["U.S. Embassy Nairobi"],
  },
  {
    slug: "english-access-microscholarship-program-launch-mombasa",
    title: "The Journey to Empowerment Begins: SambaSports Launches English Access Microscholarship Program in Mombasa",
    theme: "leadership",
    icon: "fa-microphone-alt",
    standfirst:
      "At SambaSports, we are dedicated to empowering young people to become leaders and change-makers in their communities. We believe that every young person deserves a voice and the opportunity to express their dreams and visions for their future. That's why we are excited to announce the launch of the English Access Microscholarship Program for Mrima Secondary School and Shikaadabu Secondary School in Mombasa.",
    sections: [
      {
        heading: "A Program Built on Experience",
        paragraphs: [
          "The program, which is fully experiential and participatory, is designed to groom expressive and responsible leaders who are humane and ethical in their approach to leadership. The program's focus is to provide young people with the necessary skills and tools to become effective communicators, critical thinkers, and problem solvers. The curriculum is tailored to enhance their language proficiency, broaden their worldview, and expose them to diverse cultures.",
        ],
      },
      {
        heading: "First Steps at the Podium",
        paragraphs: [
          "To kick off the program, we hosted a launch event at the American Corner Mombasa (MEWA), where the students were given the opportunity to introduce themselves through the podium and experience public speaking. This was a chance for them to have a feel of what it means to be a leader and inspire their peers.",
        ],
      },
      {
        heading: "Made Possible Together",
        paragraphs: [
          "We are grateful to the U.S. Embassy Nairobi, FHI 360, and the office of the Mombasa County Director of Education for their support that made the launch a huge success. With their support, we can continue to empower young people in Mombasa and beyond to take charge of their future and become the leaders they were meant to be.",
        ],
      },
    ],
    quote: "Every young person deserves a voice and the opportunity to express their dreams and visions for their future.",
    quoteAfter: 0,
    facts: [
      { value: "2", label: "partner schools: Mrima and Shikaadabu Secondary" },
    ],
    place: "American Corner Mombasa (MEWA)",
    partners: ["U.S. Embassy Nairobi", "FHI 360", "Mombasa County Director of Education"],
  },
  {
    slug: "the-cost-of-a-smile-kwale-gok-prisons",
    title: "The Cost of a Smile: Building Trust with Inmates in Kwale GOK Prisons",
    theme: "wellbeing",
    icon: "fa-smile",
    standfirst:
      "How much does a smile cost? It may seem like a simple gesture, but for prison inmates, a smile can mean the world. At SambaSports Youth Agenda, we know that trust is earned, not coerced, and we've paid the cost of smiles in our work with inmates at the Kwale GOK Prisons.",
    sections: [
      {
        heading: "From Strangers to Family",
        paragraphs: [
          "As a team, we've built a foundation of trust through our weekly mental health awareness sessions. We started as strangers, but now we're a reliable constellation of “angels”, siblings, friends, and family, out to touch the hearts and souls of inmates in a way never before imagined.",
        ],
      },
      {
        heading: "Hope Beyond the Walls",
        paragraphs: [
          "Our work brings hope, delight, and faith that there can be a beautiful life after prison. We see the smiles, the cuddles, the gestures, all signaling a connection that melts our hearts. Our team understands that trust is fundamental for therapy progress, and we've worked hard to build a relationship with these inmates based on trust and understanding.",
          "Through our work, we've seen the transformative power of mental health practices in the lives of inmates. By building trust and offering a safe space for them to share their thoughts and emotions, we've seen firsthand how this can positively impact their mental wellbeing and overall outlook on life.",
        ],
      },
      {
        heading: "Everyone Deserves a Second Chance",
        paragraphs: [
          "At SambaSports Youth Agenda, we believe that everyone deserves a second chance, and we're committed to making a difference in the lives of those who need it most. Join us in our mission to build trust, offer hope, and create a brighter future for all.",
        ],
      },
    ],
    quote: "Trust is earned, not coerced.",
    quoteAfter: 0,
    facts: [
      { value: "Weekly", label: "mental health awareness sessions" },
    ],
    place: "Kwale GOK Prisons",
    partners: [],
  },
  {
    slug: "your-dream-is-valid-abbas-mwayanga",
    title: "Your Dream Is Valid: The Story of Abbas Mwayanga",
    theme: "leadership",
    icon: "fa-star",
    standfirst:
      "The power of dreams is often underestimated and overlooked, reduced to a passing phrase without much thought or conviction. But at SambaSports Youth Agenda, we believe that every dream is valid and every young person should have the opportunity to pursue their aspirations.",
    sections: [
      {
        heading: "Behind the Humour",
        paragraphs: [
          "Abbas Mwayanga is a prime example of the importance of believing in your dreams. He was once seen as an outspoken and aggressive young man who concealed his pain through humor and sarcasm. However, after going through our 12 sessions of #KumekuchaQuest mental wellness community care and relational well-being program, we realized that Abbas was just hiding his pain behind a façade.",
        ],
      },
      {
        heading: "A Natural Leader Emerges",
        paragraphs: [
          "Through mentorship and community engagement, Abbas has emerged as a natural leader, eager to learn, and always looking for solutions. As one of 65 youth mentors, Abbas engages with 360 children in primary schools each week, helping to promote mental wellness and provide guidance and support to young boys and girls. His coordination and facilitation skills are beyond reproach, and he is always willing to go the extra mile to ensure that his mentees get the best possible support.",
        ],
      },
      {
        heading: "A Voice on Mental Health",
        paragraphs: [
          "Abbas's zeal for mental health concepts and his dedication to community development have not gone unnoticed. He was recently approached by the Chiromo Hospital Group to be a session panelist on Twitter space, discussing Mental Health issues on Monday 14th November 2022. This is a great opportunity for him to share his knowledge and experience with a wider audience, and we encourage everyone to log in and cheer him on.",
        ],
      },
      {
        heading: "Back to College",
        paragraphs: [
          "But that's not all - fate has smiled on Abbas once again. During a reconnaissance meeting with Dr. Mukhtar Abdi Ogle at the SambaSports Youth Agenda office, Abbas broke down as he testified to his desire to pursue a community development course. And graciously, Dr. Mukhtar offered to sponsor him back to college, which he reported last week.",
        ],
      },
      {
        heading: "Keep Soaring",
        paragraphs: [
          "Abbas's story is a testament to the power of dreams and the importance of believing in oneself. His journey is a reminder that no matter how tough things get, your dream is still valid. So keep soaring higher, Abbas, and continue to inspire us all.",
        ],
      },
    ],
    quote: "No matter how tough things get, your dream is still valid.",
    quoteAfter: 1,
    facts: [
      { value: "12", label: "#KumekuchaQuest mental wellness sessions" },
      { value: "65", label: "youth mentors, Abbas among them" },
      { value: "360", label: "children he engages in primary schools each week" },
    ],
    place: "Kwale County",
    partners: ["Chiromo Hospital Group", "Dr. Mukhtar Abdi Ogle"],
  },
  {
    slug: "beyond-community-care-mental-health-in-kenya",
    title: "Beyond Community Care: SambaSports Youth Agenda's Impact on Mental Health in Kenya",
    theme: "wellbeing",
    icon: "fa-heartbeat",
    standfirst:
      "SambaSports Youth Agenda is not just about sports and community development, but it's also about addressing mental health issues in the communities we serve. This was highlighted recently when a participant in our mental health circles program from Kwale shared his transformation story during a National Debate Contest preparation session in Nairobi.",
    sections: [
      {
        heading: "Finding His Footing",
        paragraphs: [
          "The participant, Antonio Mucheru, shared how he was in deep stress and nearing depression when he discovered our mental health sessions. He attended at least 10 of the 12 weekly sessions and found them to be a transformative experience. He credited SambaSports Youth Agenda for helping him find his footing and cope with his emotional struggles.",
        ],
      },
      {
        heading: "The Tools He Carries Everywhere",
        paragraphs: [
          "During his introduction, Antonio also pulled out an emotional thermometer and other emotional regulation materials from his bag that he received from the sessions. He shared that he carries them around to regulate his emotions in case he experiences triggers of his loss. This demonstrated the long-lasting impact of our mental health sessions on our participants.",
        ],
      },
      {
        heading: "Healing Beyond Kwale",
        paragraphs: [
          "It's not just about healing our community in Kwale and Mombasa, but we're also making a positive impact on society in Kenya as a whole. We want to recognize Kadzo Jally, who facilitated Antonio's sessions in Ng'ombeni, and the entire team of Mental Wellness Circle Keepers for their invaluable work in promoting mental health and well-being in our communities.",
        ],
      },
      {
        heading: "Mental Health Matters",
        paragraphs: [
          "At SambaSports Youth Agenda, we believe that mental health is just as important as physical health, and we're committed to addressing mental health issues in the communities we serve. We're proud to be making a difference in the lives of our participants and the wider society in Kenya. Thank you for your support in helping us create positive change.",
        ],
      },
    ],
    quote: "We believe that mental health is just as important as physical health.",
    quoteAfter: 1,
    facts: [
      { value: "10 of 12", label: "weekly sessions Antonio attended" },
    ],
    place: "Ng'ombeni, Kwale",
    partners: [],
  },
  {
    slug: "cross-pollinating-therapies-in-zimbabwe",
    title: "SambaSports Empowers Communities through Cross-Pollinating Therapies in Zimbabwe",
    theme: "wellbeing",
    icon: "fa-globe-africa",
    standfirst:
      "SambaSports Youth Agenda continues to make waves in 2022, with yet another exciting update. Our Head of Mental Health Project, Kumekucha Quest, Ms. Mwanaisha Kuwania, is currently in Harare, Zimbabwe, for a 15-day workshop on mental health for African countries. This workshop brings together mental health practitioners and experts from various African countries, including Zimbabwe, Uganda, South Africa, Cameroon, Senegal, Chad, Rwanda, Somalia, and Kenya.",
    sections: [
      {
        heading: "Sharing and Learning",
        paragraphs: [
          "SambaSports is proud to be represented at this workshop, where we will share our robust approaches in addressing mental health and relationship-building while learning from other mental health experts. Our consistent contribution to mental health therapy, supported by our trusted and reliable mental health mentors, The Green String Network, has allowed us to transcend boundaries and be part of innovative frameworks that offer holistic models for mental health.",
        ],
      },
      {
        heading: "The Africa Regional Workshop",
        paragraphs: [
          "The Africa Regional Workshop for Trauma Healing and Empowerment, hosted by The Tree of Life Organization, takes place at Cresta Hotels in Zimbabwe. This workshop provides an opportunity for cross-pollination of ideas, with keen ears and eyes on sensitive and global issues affecting mental health.",
        ],
      },
      {
        heading: "Growing Our Expertise",
        paragraphs: [
          "At SambaSports, we understand the importance of mental health and its impact on communities. Through our participation in this workshop, we hope to continue expanding our knowledge and expertise in mental health therapy and empower more communities in Africa.",
        ],
      },
    ],
    quote: "An opportunity for cross-pollination of ideas, with keen ears and eyes on sensitive and global issues affecting mental health.",
    quoteAfter: 0,
    facts: [
      { value: "15", label: "day workshop on mental health" },
      { value: "9", label: "African countries taking part" },
    ],
    place: "Harare, Zimbabwe",
    partners: ["The Green String Network", "The Tree of Life Organization"],
  },
  {
    slug: "casting-the-net-wider-kumekucha-quest",
    title: "Casting the Net Wider: Conquering Stress with KumekuchaQuest",
    theme: "wellbeing",
    icon: "fa-hands-helping",
    standfirst:
      "Have you ever wondered how your life would have turned out if you had a personal mentor during your childhood years?",
    sections: [
      {
        heading: "Facing It Alone",
        paragraphs: [
          "Think back to the endless stress, anxiety, and loneliness you may have experienced during primary school. The fear of unmet desires and burdens in your chest with no one around to listen or guide you through those difficult times. Perhaps the teachers and your parents were too far away from your painful realities to offer any meaningful support. You were left to navigate the stress and turmoil on your own, at just 10, 11, 12, 13, or 14 years old. It's no wonder that bottling up your emotions impacted your grades, relationships, and your world.",
        ],
      },
      {
        heading: "75 Mentors, 15 Schools",
        paragraphs: [
          "At SambaSports Youth Agenda, we believe that no child should have to face these struggles alone. That's why we're excited to announce our new mental health and mentorship program. Through the KumekuchaQuest project, we're sending 75 volunteer youth mentors to up to 15 primary schools in Kwale to offer mental health support and weekly general mentorship to young learners aged 10-15 years old. Each youth mentor will be linked to just six learners over an initial period of six weeks of intensive mental health orientation, empathy building, and inspiring relationship building.",
        ],
      },
      {
        heading: "A Listening Ear",
        paragraphs: [
          "Our youth mentors will offer guidance, support, and most importantly, a listening ear for the young souls to express themselves. We aim to reach at least 450 pupils initially, who will later become peer-to-peer mentors to circles of their peers both in school and in their villages. By extension, we hope to reach up to 3000 pupils in cascade fashion by December 2022.",
        ],
      },
      {
        heading: "Mentors Who Were Once Mentees",
        paragraphs: [
          "To make this great work happen, we've been training the 75 youth mentors aged 18-24, who were themselves selected from a pool of 167 beneficiaries of 12 weeks of mental health support sessions. Our young mentors are intelligent, mentally inspired, and excited to serve their community. Primary schools in Kombani, Yeje, Mbweka, Matuga, Tiwi, Waa, Denyenye, and Ng'ombeni will be the first beneficiaries of this mental health and relationship-building journey.",
        ],
      },
      {
        heading: "One Child at a Time",
        paragraphs: [
          "Thanks to the generous funding from Grand Challenges Canada / Grands Défis Canada, through our ardent mental health mentors, The Green String Network, we're able to make this program a reality.",
          "We envision a constellation of 75 smiling mentors walking into the hearts of young angels each week. Join us as we cast the net wider and conquer stress in our community, one child at a time.",
        ],
      },
    ],
    quote: "No child should have to face these struggles alone.",
    quoteAfter: 0,
    facts: [
      { value: "75", label: "volunteer youth mentors, aged 18-24" },
      { value: "15", label: "primary schools in Kwale" },
      { value: "450", label: "pupils reached at first" },
      { value: "3,000", label: "pupils the cascade aimed to reach by December 2022" },
    ],
    place: "Kwale County",
    partners: ["Grand Challenges Canada / Grands Défis Canada", "The Green String Network"],
  },
  {
    slug: "makongeni-galpower-fun-day",
    title: "Binding Rich Diversity: Celebrating Differences at Makongeni GalPowerFunDay",
    theme: "girls",
    icon: "fa-hands",
    standfirst:
      "At SambaSports, we believe in celebrating diversity and bringing together people from different backgrounds to create a shared future. Our SharedFutures project has brought together Muslims and Christians, people from different ethnic backgrounds, and more. But none of these experiences can compare to the Makongeni GalPowerFunDay, which brought together girls from a multitude of backgrounds, all playing, laughing, bonding, and learning life skills together without fear or suspicion.",
    sections: [
      {
        heading: "One Image of Love and Hope",
        paragraphs: [
          "Girls from Digos, Durumas, Kambas, Luos, Makondes, Merus, Wapemba, Rwandese, and Ugandans all painted one image of love and hope, showing that we can all come together as one beautiful soul. In a world where there is often selfishness, exclusion, hate, and judgment, it's heartwarming to see people from different backgrounds come together with only love in their hearts.",
        ],
      },
      {
        heading: "A Day With Radio Kaya",
        paragraphs: [
          "We organized the event in partnership with Radio Kaya, our number one radio partner, to bring together girls from diverse backgrounds. We played games, sang songs, laughed, and enjoyed the excitement together. It was a day full of rich emotions, and we were honored to be a part of it.",
        ],
      },
      {
        heading: "Dignity Packs for Every Girl",
        paragraphs: [
          "To further empower the girls, we gave each of them a packet of dignity packs that included 160 packs of AFRIpads reusable sanitary towels, courtesy of Plan International Kenya. The packs will last them for up to 24 months, providing them with safety and comfort during menstruation.",
        ],
      },
      {
        heading: "Stronger Together",
        paragraphs: [
          "The Makongeni GalPowerFunDay was a true celebration of diversity and the power of coming together as one. It's a reminder that despite our differences, we can all bond together in love, hope, and unity. The invaluable Shared Futures project that made this possible is funded by Kerk in Actie, through Cordaid.",
          "Join us in celebrating diversity and building a shared future where everyone is valued, respected, and empowered. Together, we can make a difference in our communities and beyond.",
        ],
      },
    ],
    quote: "Despite our differences, we can all bond together in love, hope, and unity.",
    quoteAfter: 0,
    facts: [
      { value: "160", label: "packs of AFRIpads reusable sanitary towels" },
      { value: "24", label: "months of protection from each pack" },
    ],
    place: "Makongeni, Kwale",
    partners: ["Radio Kaya", "Plan International Kenya", "Kerk in Actie, through Cordaid"],
  },
  {
    slug: "empowering-school-going-girls-in-kwale",
    title: "Empowering School-Going Girls in Kwale with SambaSports Youth Agenda",
    theme: "girls",
    icon: "fa-female",
    standfirst:
      "Monthly periods are a natural and healthy part of a woman's life, yet they are often shrouded in shame, stigma, and isolation. For school-going girls, periods can be a significant barrier to education, causing them to miss school and lose out on academic opportunities.",
    sections: [
      {
        heading: "From Shame to Empowerment",
        paragraphs: [
          "At SambaSports Youth Agenda, we believe that menstrual hygiene should not be a source of shame, but rather an opportunity for empowerment. That's why we recently partnered with Madam Zuhura from Kiruku Secondary School to provide menstrual hygiene awareness and sensitization to over 160 excited students.",
        ],
      },
      {
        heading: "Led by the GalPower Divas",
        paragraphs: [
          "Our GalPower mentorship Divas led a participatory session that covered a range of topics, from adolescent sexual and reproductive health and rights (ASRHR) to sexual and gender-based violence. The session culminated in an in-depth discussion of menstrual hygiene, where we shared practical tips and advice on how to manage periods in a healthy and hygienic way.",
        ],
      },
      {
        heading: "Reusable Pads, Lasting Change",
        paragraphs: [
          "Thanks to the support of Plan International Kenya, we were also able to donate 160 pieces of AFRIpads reusable sanitary towels to the students. These eco-friendly and cost-effective pads can last for up to two years with proper care, providing a sustainable solution to period poverty and empowering girls to stay in school and achieve their academic goals.",
        ],
      },
      {
        heading: "Our Commitment",
        paragraphs: [
          "As a non-profit organization focused on community development, SambaSports Youth Agenda is committed to promoting gender equality and empowering young people to reach their full potential. Through our menstrual hygiene support program, we aim to break down the barriers to education and help girls in Kwale and beyond lead healthy, confident, and empowered lives.",
        ],
      },
    ],
    quote: "Menstrual hygiene should not be a source of shame, but rather an opportunity for empowerment.",
    quoteAfter: 1,
    facts: [
      { value: "160+", label: "students reached at Kiruku Secondary School" },
      { value: "160", label: "AFRIpads reusable sanitary towels donated" },
      { value: "2 yrs", label: "each pad can last with proper care" },
    ],
    place: "Kiruku Secondary School, Kwale",
    partners: ["Kiruku Secondary School", "Plan International Kenya"],
  },
  {
    slug: "inspiring-positive-vibes-through-art",
    title: "Inspiring Positive Vibes Through Art",
    theme: "peace",
    icon: "fa-theater-masks",
    standfirst:
      "Negativity and conflict can stem from the behavior and actions of those around us, including our parents, peers, and community. Discrimination and tribalism have been allowed to grow and fester over time, with young people copying the negative behavior of their elders. At SambaSports Youth Agenda CBO, we believe that inspiring a new culture of positivity, empathy, inclusion, and diversity can help sweep these conflicts from our lives.",
    sections: [
      {
        heading: "Shared Futures, Through Art",
        paragraphs: [
          "That's why we're proud to introduce our Shared Futures project, which seeks to promote positive change in communities through the power of art. As part of this initiative, we hold Skits Expos that bring teenagers and parents from Madrasas and Churches together to showcase their talents and celebrate diversity.",
        ],
      },
      {
        heading: "The Shikaadabu Skits Expo",
        paragraphs: [
          "Recently, we organized a Skits Expo at Shikaadabu, Likoni, where we brought together over 60 teenagers from diverse cultural and religious backgrounds. The event was a resounding success, with the teenagers performing songs, poems, dances, and plays that celebrated their differences. It was heartening to see how young people can come together and create such a positive environment through their shared love for the arts.",
        ],
      },
      {
        heading: "Dignity for Girls",
        paragraphs: [
          "We also took the opportunity to address the issue of menstrual hygiene in adolescent girls. We gifted at least 30 girls with AFRIpads reusable sanitary towels, courtesy of Plan International Kenya. This gesture was not only aimed at helping girls manage their periods with dignity, but also to emphasize the importance of girls' education and empowerment.",
        ],
      },
      {
        heading: "Beyond Every Boundary",
        paragraphs: [
          "At SambaSports Youth Agenda, we believe that positive vibes and collaboration can transcend all boundaries, be it cultural, religious, or tribal. Our Shared Futures project aims to create a safe and inclusive space for young people to express themselves, celebrate their diversity, and inspire positive change in their communities.",
        ],
      },
    ],
    quote: "Positive vibes and collaboration can transcend all boundaries, be it cultural, religious, or tribal.",
    quoteAfter: 1,
    facts: [
      { value: "60+", label: "teenagers from diverse backgrounds" },
      { value: "30+", label: "girls gifted AFRIpads reusable sanitary towels" },
    ],
    place: "Shikaadabu, Likoni",
    partners: ["Plan International Kenya"],
  },
  {
    slug: "closure-to-the-anxiety-of-elections",
    title: "Closure to the Anxiety of Elections",
    theme: "team",
    icon: "fa-water",
    standfirst:
      "Elections are a crucial part of societal development, but they can also be disruptive and emotionally draining. At SambaSports Youth Agenda, we understand this all too well, especially when it involves a team of 50+ youngsters with multiple political lineages. That's why, with the blessings of our Board of Directors, we decided to put a lid on that workplace-toxic anxiety by creating a fun-filled day out for our team.",
    sections: [
      {
        heading: "A Day at Kisite-Mpunguti",
        paragraphs: [
          "Our Kisite-Mpunguti trip was a befitting reward for the tireless efforts of our amazing team. We laughed, hugged, cuddled, sang, danced, played, swam, and snorkelled all together, regardless of our political differences. It was an opportunity for us to bond and strengthen our unity, a much-needed break from the anxiety of the election season.",
        ],
      },
      {
        heading: "A Team Worth Celebrating",
        paragraphs: [
          "At SambaSports Youth Agenda, we believe that every young person should have the opportunity to reach their full potential, and that's why we're dedicated to empowering communities in Kwale. Our team is passionate about creating a positive shift in the lives of our people, and we're grateful for their dedication and hard work.",
          "In conclusion, we want to thank our team for their passion and dedication, and for making our Kisite-Mpunguti trip a memorable one. We're proud of what we've accomplished together, and we're excited about what the future holds for SambaSports Youth Agenda and the communities we serve.",
        ],
      },
    ],
    quote: "We laughed, hugged, cuddled, sang, danced, played, swam, and snorkelled all together, regardless of our political differences.",
    quoteAfter: 0,
    facts: [
      { value: "50+", label: "young team members, one united day out" },
    ],
    place: "Kisite-Mpunguti, Kwale",
    partners: [],
  },
];

export function getStory(slug) {
  return STORIES.find((s) => s.slug === slug) || null;
}

export function storyMinutes(story) {
  const words = [story.standfirst, ...story.sections.flatMap((s) => s.paragraphs)]
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}
