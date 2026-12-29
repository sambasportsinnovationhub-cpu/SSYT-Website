// Events and their photo galleries. The /events cards and each
// /events/:slug gallery page read from here.
//
// Photos live in public/img/events/<slug>/: "NN.jpg" (max 1600px, for the
// lightbox) and "NN-sm.jpg" (640px, for the grid and the event card). They
// were picked from the organization's library in public/img1/ (blurry,
// tilted and duplicate shots left out) and resized/compressed. The first
// photo in each list is the event's cover. Each photo appears once.

export const eventPhotoSrc = (slug, n, small = false) =>
  `/img/events/${slug}/${n}${small ? "-sm" : ""}.jpg`;

export const EVENTS = [
  {
    slug: "sdgs-mini-olympics",
    title: "SDGs Mini Olympics",
    summary:
      "A sports extravaganza promoting the Sustainable Development Goals through athletics, team sports and educational workshops for youth across the region.",
    coverPosition: "center 40%",
    video: { id: "N-jUSIannZA", title: "Day 1: Kwale SDGs Mini-Olympics 2026" },
    photos: [
      { n: "01", w: 1600, h: 695, tw: 640, th: 278, alt: "Young participants lined up holding SDGs Mini Olympics campaign placards" },
      { n: "02", w: 715, h: 1600, tw: 286, th: 640, alt: "Girl giving a thumbs-up beside a \"Go Green, Keep It Clean\" placard" },
      { n: "03", w: 715, h: 1600, tw: 286, th: 640, alt: "Participant in a hooded jacket behind a \"Chunga Mazingira Yakuchunge\" placard" },
      { n: "04", w: 715, h: 1600, tw: 286, th: 640, alt: "Participant holding a \"Play to Compete for a Better World\" placard above her head" },
      { n: "05", w: 715, h: 1600, tw: 286, th: 640, alt: "Smiling girl with a \"Play Together, Live Together, Thrive Together\" placard" },
      { n: "06", w: 801, h: 1600, tw: 320, th: 640, alt: "Young woman with a bicycle holding a \"GBV Survivors Need Support, Not Stigma\" placard" },
      { n: "07", w: 998, h: 1600, tw: 399, th: 640, alt: "Young man in an orange vest holding a \"Learn, Grow, and Lead a Positive Change\" placard" },
      { n: "08", w: 808, h: 1600, tw: 323, th: 640, alt: "Young man holding a \"Cheza Pamoja, Ishi Pamoja, Nawiri Pamoja\" placard" },
      { n: "09", w: 880, h: 1600, tw: 352, th: 640, alt: "Runner holding a \"Play to Connect the World\" placard" },
      { n: "10", w: 1600, h: 1346, tw: 640, th: 538, alt: "Woman speaking into a microphone in front of young spectators in the stands" },
      { n: "11", w: 1397, h: 1600, tw: 559, th: 640, alt: "Coach with his arm around a young goalkeeper wearing gloves" },
      { n: "12", w: 947, h: 1600, tw: 379, th: 640, alt: "Young goalkeeper holding a \"Kick Out Drug Abuse\" poster" },
      { n: "13", w: 1600, h: 732, tw: 640, th: 293, alt: "Football team lined up behind a \"Kick Out Drug Abuse\" poster" },
      { n: "14", w: 1600, h: 1067, tw: 640, th: 427, alt: "Athlete crossing the yellow finish-line tape" },
      { n: "15", w: 1600, h: 1067, tw: 640, th: 427, alt: "Runners embracing after finishing their race" },
      { n: "16", w: 1600, h: 1067, tw: 640, th: 427, alt: "Smiling athletes hugging and celebrating near the finish line" },
      { n: "17", w: 1600, h: 1067, tw: 640, th: 427, alt: "Kenya Red Cross volunteers attending to an athlete" },
      { n: "18", w: 1600, h: 1067, tw: 640, th: 427, alt: "Runner in a white T-shirt smiling as she approaches the finish line" },
    ],
  },
  {
    slug: "diani-zero-plastic",
    title: "Diani Beach Zero Plastic Pollution Festival",
    summary:
      "An environmental action festival featuring beach cleanups, plastic waste art exhibitions, upcycling workshops and community awareness campaigns.",
    coverPosition: "center 55%",
    video: { id: "wjz_EcZDq6k", title: "Highlights from the Diani Beach Zero Plastic Pollution Festival 2026" },
    photos: [
      { n: "03", w: 1600, h: 1047, tw: 640, th: 419, alt: "Player attempting an overhead kick on the beach beside a \"Stop Plastic Pollution\" sign, with the ocean behind" },
      { n: "01", w: 1288, h: 1600, tw: 515, th: 640, alt: "Beach soccer player striking the ball beside a \"Leave Footprints, Not Plastic\" sign" },
      { n: "02", w: 1600, h: 1200, tw: 640, th: 480, alt: "Volunteers at a refreshment table stocked with drinking water under a shady tree" },
      { n: "04", w: 1600, h: 1546, tw: 640, th: 618, alt: "Player high-kicking the ball as officials watch from beside the sea" },
      { n: "05", w: 1181, h: 1003, tw: 640, th: 544, alt: "Three players battling for the ball in a spray of sand" },
      { n: "06", w: 1600, h: 1550, tw: 640, th: 620, alt: "Players in black and yellow kits contesting the ball on the sand" },
      { n: "07", w: 1578, h: 1237, tw: 640, th: 502, alt: "Goalkeeper diving for the ball as players close in beside the corner flag" },
      { n: "08", w: 1600, h: 1365, tw: 640, th: 546, alt: "Players chasing the ball past an anti-littering message board" },
      { n: "09", w: 1600, h: 1383, tw: 640, th: 553, alt: "Two players challenging for the ball beside a \"Stop Plastic Pollution\" sign" },
      { n: "10", w: 1600, h: 1185, tw: 640, th: 474, alt: "Player in red taking a shot while a camera on a tripod films the match" },
      { n: "11", w: 1415, h: 1600, tw: 566, th: 640, alt: "Players in red and yellow tussling for possession as an official watches" },
      { n: "12", w: 1600, h: 1155, tw: 640, th: 462, alt: "Goalkeeper sprawled in the sand as players in yellow and black close in" },
      { n: "13", w: 1360, h: 1600, tw: 544, th: 640, alt: "Two players shielding the ball in front of the goal net" },
      { n: "14", w: 1419, h: 1600, tw: 568, th: 640, alt: "Player in yellow dribbling towards the opposing defence" },
      { n: "15", w: 1434, h: 861, tw: 640, th: 384, alt: "Player in black stretching for the ball between two opponents" },
      { n: "16", w: 1348, h: 952, tw: 640, th: 452, alt: "Goalkeeper leaping to punch the ball clear in a crowded goalmouth" },
      { n: "17", w: 1510, h: 1600, tw: 604, th: 640, alt: "Two players racing each other for the ball across the sand" },
    ],
  },
  {
    slug: "mr-and-ms-samba",
    title: "Mr & Ms Samba Youth Empowerment Contest",
    summary:
      "A residential bootcamp focused on leadership, talent development and life skills, culminating in a spectacular crowning gala night.",
    coverPosition: "center top",
    video: { id: "9OSBjP2UQqo", title: "Snippets of the leadership training at the Mr. & Ms. Samba Youth Leadership Academy boot camp" },
    photos: [
      { n: "01", w: 1600, h: 1066, tw: 640, th: 426, alt: "Newly crowned Mr Samba and Ms Samba seated with their winners' sashes among guests" },
      { n: "02", w: 1176, h: 1600, tw: 470, th: 640, alt: "Contestant in a maroon robe with a walking stick in front of the Mr & Ms Samba Youth Leadership Academy backdrop" },
      { n: "03", w: 1600, h: 1067, tw: 640, th: 427, alt: "Guests seated in the audience watching the pageant" },
      { n: "04", w: 1600, h: 1067, tw: 640, th: 427, alt: "Two guests in colourful outfits seated in the front row" },
      { n: "05", w: 1600, h: 1067, tw: 640, th: 427, alt: "Guest in a white headscarf cheering from the audience" },
      { n: "06", w: 1600, h: 1067, tw: 640, th: 427, alt: "Young women in the audience smiling and taking photos on their phones" },
      { n: "07", w: 1236, h: 1600, tw: 495, th: 640, alt: "Speaker in a bold patterned dress addressing the audience with a microphone" },
      { n: "08", w: 1600, h: 1237, tw: 640, th: 495, alt: "Two women in the audience following the programme" },
      { n: "09", w: 1236, h: 1600, tw: 494, th: 640, alt: "Guest in an orange patterned dress on the red carpet in front of the event backdrop" },
      { n: "10", w: 1124, h: 750, tw: 640, th: 427, alt: "Speaker in a Mr & Ms Samba T-shirt addressing contestants" },
      { n: "11", w: 1600, h: 1000, tw: 640, th: 400, alt: "Contestants and mentors chatting at the Youth Leadership Academy" },
      { n: "12", w: 1124, h: 750, tw: 640, th: 427, alt: "Contestants lined up on stage in white Mr & Ms Samba T-shirts" },
      { n: "13", w: 1600, h: 1236, tw: 640, th: 494, alt: "Smiling contestant in a white T-shirt posing during an academy session" },
      { n: "14", w: 1124, h: 703, tw: 640, th: 400, alt: "Two contestants walking the stage during a practice session" },
      { n: "15", w: 1280, h: 989, tw: 640, th: 495, alt: "Three contestants posing on stage wearing their contestant numbers" },
      { n: "16", w: 1600, h: 841, tw: 640, th: 336, alt: "Academy mentors and contestants gathered around a meeting table with flags" },
      { n: "17", w: 908, h: 1600, tw: 363, th: 640, alt: "Contestant holding a \"Choose Dignity, Not Violence\" placard" },
      { n: "18", w: 1236, h: 1600, tw: 494, th: 640, alt: "Contestant holding a \"Speak Up! Silence Protects Abusers\" placard" },
      { n: "19", w: 922, h: 1600, tw: 369, th: 640, alt: "Smiling contestant holding up a \"Speak Up! Silence Protects Abusers\" placard" },
      { n: "20", w: 1062, h: 1600, tw: 425, th: 640, alt: "Contestant with arms raised under a \"Rape Is an Abuse, Not a Family Secret!\" placard" },
      { n: "21", w: 983, h: 1600, tw: 393, th: 640, alt: "Young man beside an \"Equality Begins with Respect\" placard" },
      { n: "22", w: 912, h: 1600, tw: 365, th: 640, alt: "Girl in a green headscarf holding a \"Speak Up! Silence Protects Abusers\" placard" },
      { n: "23", w: 931, h: 1600, tw: 372, th: 640, alt: "Smiling young woman with a \"Break the Silence! Always Report Sexual Abuse\" placard" },
      { n: "24", w: 1034, h: 1600, tw: 414, th: 640, alt: "Young woman with a \"Femicide Is Barbaric & Savage. Stop It\" placard" },
      { n: "25", w: 930, h: 1600, tw: 372, th: 640, alt: "Contestant giving a thumbs-up above a \"Rape Is an Abuse, Not a Family Secret!\" placard" },
      { n: "26", w: 1017, h: 1600, tw: 407, th: 640, alt: "Contestant in sunglasses holding a \"Femicide Is Barbaric & Savage. Stop It\" placard" },
      { n: "27", w: 1600, h: 892, tw: 640, th: 357, alt: "Young man holding up an \"Equality Begins with Respect!\" placard" },
      { n: "28", w: 989, h: 1600, tw: 396, th: 640, alt: "Two young men behind a \"'No' Means No! It Is Non-negotiable\" placard" },
      { n: "29", w: 1226, h: 1600, tw: 490, th: 640, alt: "Young woman giving a thumbs-up beside a \"There Is No Excuse for Sexual Violence\" placard" },
      { n: "30", w: 956, h: 1600, tw: 382, th: 640, alt: "Young woman in a purple headscarf holding a \"Choose Dignity, Not Violence\" placard" },
      { n: "31", w: 940, h: 1600, tw: 376, th: 640, alt: "Young man holding a \"Break the Silence. Stop SGBV Now!!!\" placard" },
      { n: "32", w: 981, h: 1600, tw: 392, th: 640, alt: "Young woman in a pink headscarf holding a \"Break the Silence! Always Report Sexual Abuse\" placard" },
      { n: "33", w: 1500, h: 1000, tw: 640, th: 427, alt: "Contestant modelling a flowing printed outfit on the pageant stage" },
      { n: "34", w: 1000, h: 1500, tw: 427, th: 640, alt: "Contestant posing on the runway in a checked shirt" },
      { n: "35", w: 1500, h: 1000, tw: 640, th: 427, alt: "Contestant walking the runway in a denim jacket" },
      { n: "36", w: 1500, h: 1000, tw: 640, th: 427, alt: "Contestant in a brown suede shirt on the pageant stage" },
      { n: "37", w: 1600, h: 1066, tw: 640, th: 426, alt: "Contestant in a Mr & Ms Samba T-shirt performing with a microphone" },
      { n: "38", w: 1500, h: 1000, tw: 640, th: 427, alt: "Contestant in a grey blazer on the pageant stage" },
      { n: "39", w: 1280, h: 853, tw: 640, th: 427, alt: "Contestants taking part in a live radio show in the studio" },
      { n: "40", w: 1280, h: 853, tw: 640, th: 427, alt: "Male contestants in formal wear lined up holding gift bags" },
      { n: "41", w: 1280, h: 853, tw: 640, th: 427, alt: "Mr Samba sash holder receiving a laptop on stage" },
      { n: "42", w: 1600, h: 1066, tw: 640, th: 427, alt: "Contestant striking a pose on the runway in front of the event backdrop" },
      { n: "43", w: 1600, h: 1066, tw: 640, th: 426, alt: "Guests at the head table following the pageant" },
    ],
  },
];

export const getEvent = (slug) => EVENTS.find((e) => e.slug === slug);
