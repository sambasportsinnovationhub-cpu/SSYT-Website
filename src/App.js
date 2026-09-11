import { lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Programs = lazy(() => import("./pages/Programs"));
const Service = lazy(() => import("./pages/Service"));
const Donate = lazy(() => import("./pages/Donate"));
const Team = lazy(() => import("./pages/Team"));
const Testimonial = lazy(() => import("./pages/Testimonial"));
const Events = lazy(() => import("./pages/Events"));
const Partners = lazy(() => import("./pages/Partners"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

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
          <Route path="/programs" element={<Programs />} />
          <Route path="/service" element={<Service />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/team" element={<Team />} />
          <Route path="/testimonial" element={<Testimonial />} />
          <Route path="/events" element={<Events />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/contact" element={<Contact />} />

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
