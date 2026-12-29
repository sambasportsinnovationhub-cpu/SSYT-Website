// Testimonials, carried over word for word from the organization's previous
// website (www.sambasports.org, "What They Say..."), with the photo each
// person had there. Photos are 256x256 face-centred crops in public/img/.
// Array order is display order. Used by Home and /testimonial.
//
// `quote` is a list of parts so a non-English passage can carry its own
// `lang` (screen readers then pronounce it correctly).
export const TESTIMONIALS = [
  {
    name: "Joe Smith",
    role: "Manager, SHIFT, USA",
    photo: "/img/testimonial-joe-smith.jpg",
    quote: [
      { text: "You guys are exceptional in your youth Empowerment work through Sports. You have creatively used Sports, Fun and Games to influence youth to dream positively again." },
    ],
  },
  {
    name: "Hon. Athman Mwamwiri",
    role: "Member of County Assembly, Mombasa",
    photo: "/img/testimonial-athman-mwamwiri.jpg",
    quote: [
      { text: "I travel all the way from Mombasa to come to Kwale County, just to witness what SambaSports is doing with the young generation! For us in Mombasa County, we are jealous of what Mohamed Mwachausa is doing to Kwale community, transforming the lives of vulnerable youth through SambaSports. We see SambaSports as a mentorship hub, guiding youth to possibilities of rising to their dreams." },
    ],
  },
  {
    name: "Nasiphi Nas Kafu",
    role: "Director, PeacePlayers, South Africa",
    photo: "/img/testimonial-nasiphi-nas-kafu.jpg",
    quote: [
      { text: "SambaSports feels like home! I can't imagine going back to Durban, South Africa, after all this fun and excitement with the youth in the field. Your home based approach, care and humility makes them feel like a family. You truly give them a purpose for their existence. Kudos SambaSports." },
    ],
  },
  {
    name: "Lucy Ndemo",
    role: "Deputy County Commissioner, Matuga, Kwale",
    photo: "/img/testimonial-lucy-ndemo.jpg",
    quote: [
      { lang: "sw", text: "Mbarikiwe sana SambaSports. Kazi yenu ipate kibali mbele za Mungu. Ipate kugusa na kugeuza mawazo potovu na nia mbaya za waja." },
      { text: " May God Bless You SambaSports for your exemplary work. May you be lifted high enough to transform more lives of those astray." },
    ],
  },
];
