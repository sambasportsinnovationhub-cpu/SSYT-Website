import { lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
// Home is the one route imported directly rather than lazily: it is the
// landing page, and a lazy chunk would make its hero photo (the LCP element)
// wait for a second round trip after main.js. It is small (~9 KB gzipped);
// its Owl Carousel dependency still loads on demand (src/hooks/useOwlCarousel.js).
import Home from "./pages/Home";

const About = lazy(() => import("./pages/About"));
const StrategicPlan = lazy(() => import("./pages/StrategicPlan"));
const Programs = lazy(() => import("./pages/Programs"));
const Service = lazy(() => import("./pages/Service"));
const Booking = lazy(() => import("./pages/Booking"));
const BookingComingSoon = lazy(() => import("./pages/BookingComingSoon"));
const Donate = lazy(() => import("./pages/Donate"));
const Team = lazy(() => import("./pages/Team"));
const Testimonial = lazy(() => import("./pages/Testimonial"));
const Events = lazy(() => import("./pages/Events"));
const EventGallery = lazy(() => import("./pages/EventGallery"));
const Publication = lazy(() => import("./pages/Publication"));
const Partners = lazy(() => import("./pages/Partners"));
const Blog = lazy(() => import("./pages/Blog"));
const GetInvolved = lazy(() => import("./pages/GetInvolved"));
const GetInvolvedForm = lazy(() => import("./pages/GetInvolvedForm"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Story = lazy(() => import("./pages/Story"));
const Contact = lazy(() => import("./pages/Contact"));
const Terms = lazy(() => import("./pages/Terms"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const NotFound = lazy(() => import("./pages/NotFound"));
// Temporary New Year message; expires on its own (src/lib/transition.js).
const Transition = lazy(() => import("./pages/Transition"));

const Admin = lazy(() => import("./pages/departments/Admin"));
const Sports = lazy(() => import("./pages/departments/Sports"));
const Media = lazy(() => import("./pages/departments/Media"));
const DigitalInnovation = lazy(() => import("./pages/departments/DigitalInnovation"));
const ClimateAction = lazy(() => import("./pages/departments/ClimateAction"));
const GenderSpecialPrograms = lazy(() => import("./pages/departments/GenderSpecialPrograms"));

const Amka = lazy(() => import("./pages/projects/Amka"));
const EnglishAccess = lazy(() => import("./pages/projects/EnglishAccess"));
const SharedFutures = lazy(() => import("./pages/projects/SharedFutures"));
const GreenmindsYouthInitiative = lazy(() => import("./pages/projects/GreenmindsYouthInitiative"));
const WahapaHapaWasteManagement = lazy(() => import("./pages/projects/WahapaHapaWasteManagement"));

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/strategic-plan" element={<StrategicPlan />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/service" element={<Service />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/booking/coming-soon" element={<BookingComingSoon />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/team" element={<Team />} />
          <Route path="/testimonial" element={<Testimonial />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:slug" element={<EventGallery />} />
          <Route path="/publications/:slug" element={<Publication />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="/get-involved/:slug" element={<GetInvolvedForm />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/stories/:slug" element={<Story />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/transition-2026-2027" element={<Transition />} />

          <Route path="/departments/admin" element={<Admin />} />
          <Route path="/departments/sports" element={<Sports />} />
          <Route path="/departments/media" element={<Media />} />
          <Route path="/departments/digital-innovation" element={<DigitalInnovation />} />
          <Route path="/departments/climate-action" element={<ClimateAction />} />
          <Route path="/departments/gender-special-programs" element={<GenderSpecialPrograms />} />

          <Route path="/projects/amka" element={<Amka />} />
          <Route path="/projects/english-access" element={<EnglishAccess />} />
          <Route path="/projects/shared-futures" element={<SharedFutures />} />
          <Route path="/projects/greenminds-youth-initiative" element={<GreenmindsYouthInitiative />} />
          <Route path="/projects/wahapa-hapa-waste-management" element={<WahapaHapaWasteManagement />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
