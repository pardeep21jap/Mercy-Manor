import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import CookieConsent from "react-cookie-consent";
import { initializeGA } from "./components/analytics.jsx"; // Import the initializeGA function

// Initialize Google Analytics (browser only; skipped during build-time pre-rendering)
if (typeof window !== 'undefined') initializeGA();
import { initializeClarity } from "./clarity";
import ScrollToTopButton from "./components/ScrollToTopButton.jsx";
import Home from "./components/pages/Home.jsx";
import AboutUs from "./components/pages/aboutus.jsx";
import Services from "./components/pages/Services.jsx";
import Booking from "./components/pages/booking.jsx";
import Contact from "./components/pages/Contact.jsx";
import Thanks from "./components/pages/Thanks.jsx";
import "./components/SharedStyles.css"; // site-wide button + dropdown styles
import Footer from "./components/Footer.jsx";
import DementiaCare from "./components/pages/dementia-care.jsx";
import CompanionCare from "./components/pages/companion-care.jsx"; // Already updated in previous step
import EscortingCare from "./components/pages/escorting-care.jsx";
import Homemaking from "./components/pages/homemaking.jsx"; // Already updated in previous step
import Mealprep from "./components/pages/Mealprep.jsx"; // Already updated in previous step
import NursingCare from "./components/pages/nursing-care.jsx";
import FootCare from "./components/pages/foot-care.jsx";
import Blogs from "./components/pages/Blogs.jsx"
import Navbar from "./components/Navbar.jsx";
import BlogFirst from "./components/pages/Blog-first.jsx";
import BlogSecond from "./components/pages/Blog-second.jsx";
import BlogThird from "./components/pages/Blog-third.jsx";
import TheBenefitsOfMealPreparationServicesForSeniors from "./components/pages/TheBenefitsOfMealPreparationServicesForSeniors.jsx";
import Areas from "./components/pages/areas.jsx";
import Homecareabbotsford from "./components/pages/home-care-abbotsford.jsx";
import Homecarechilliwack from "./components/pages/home-care-chilliwack.jsx";
import Homecareagassiz from "./components/pages/home-care-agassiz.jsx";
import HomeCareSurrey from "./components/pages/home-care-surrey.jsx";

import WhatsAppWidget from "./components/WhatsAppWidget.jsx";
import TopBar from "./components/TopBar.jsx";
import "./responsive.css";
import RecoveringAtHomeAfterSurgeryHowMercyManorHomeCareCanHelp from "./components/pages/RecoveringAtHomeAfterSurgeryHowMercyManorHomeCareCanHelp.jsx";
import SeniorSafetyTipsForLivingIndependentlyAtHome from "./components/pages/SeniorSafetyTipsForLivingIndependentlyAtHome.jsx";
import CompanionCareProgram from "./components/pages/CompanionCareProgram.jsx";
import CompassionateSeniorCareServicesInChilliwackBC from "./components/pages/CompassionateSeniorCareServicesInChilliwackBC.jsx";
import SeniorCommunityServices from "./components/pages/SeniorCommunityServices.jsx";
import HomeCareServicesChilliwack from "./components/pages/HomeCareServicesChilliwack.jsx";
import HomeCareAfterHospitalDischarge from "./components/pages/HomeCareAfterHospitalDischarge.jsx";
import Counselling from "./components/pages/Counselling.jsx";
import NotFound from "./components/pages/NotFound.jsx";

// Routes rendered as standalone landing pages: no site TopBar/Navbar/Footer,
// so campaign traffic stays focused on the page's own header/footer and form.
const STANDALONE_ROUTES = ["/companion-care-program"];



function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return null;
}

// 2-min engaged session

function EngagedSession2Min() {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.gtag?.("event", "engaged_session_2min", {
        event_category: "Engagement",
        event_label: "User stayed 2 minutes",
        value: 120,
      });
    }, 120000); // 120000ms = 2 minutes

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Your Website */}
    </>
  );
}





export function AppShell() {
  const location = useLocation();
  const isStandalone = STANDALONE_ROUTES.includes(location.pathname);
  // Cookie banner depends on the visitor's cookies, so it is left out of pre-rendered HTML
  // and shown only once the app is running in the browser.
  const [isClient, setIsClient] = useState(false);
  useEffect(() => setIsClient(true), []);

  return (
    <>
      {isClient && <CookieConsent
        enableDeclineButton
        buttonText="Accept"
        declineButtonText="Decline"
        cookieName="mercy_cookie_consent"
        onAccept={() => {
          initializeGA();
          initializeClarity();
        }}
        onDecline={() => {
          console.log("User declined cookies");
        }}
      >
        We use cookies to improve your experience and measure website traffic.
      </CookieConsent>}

      {!isStandalone && <TopBar />}
      {!isStandalone && <Navbar />}
      <ScrollToTop />
      <WhatsAppWidget />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/thanks" element={<Thanks />} />
        <Route path="/dementia-care" element={<DementiaCare />} />
        <Route path="/services" element={<Services />} />
        <Route path="/companion-care" element={<CompanionCare />} /> {/* Already updated in previous step */}
        <Route path="/escorting-care" element={<EscortingCare />} />
        <Route path="/Escorting" element={<EscortingCare />} />
        <Route path="/homemaking" element={<Homemaking />} />
        <Route path="/mealprep" element={<Mealprep />} />
        <Route path="/nursing-care" element={<NursingCare />} />
        <Route path="/senior-foot-care" element={<FootCare />} />
        <Route path="/foot-care" element={<Navigate to="/senior-foot-care" replace />} />
        <Route path="/counselling" element={<Counselling />} />
        <Route path="/areas" element={<Areas />} />
        <Route path="/home-care-surrey" element={<HomeCareSurrey />} />
        <Route path="/home-care-chilliwack" element={<Homecarechilliwack />} />
        <Route path="/home-care-agassiz" element={<Homecareagassiz />} />
        <Route path="/home-care-abbotsford" element={<Homecareabbotsford />} />
        <Route path="/Blog-first" element={<BlogFirst />} />
        <Route path="/ThingsNeverToDoAsADementiaCaregiver" element={
          <Navigate to="/things-never-to-do-as-a-dementia-caregiver" replace />
        } />
        <Route path="/things-never-to-do-as-a-dementia-caregiver" element={<BlogFirst />} />
        <Route path="/Blog-second" element={<BlogSecond />} />
        <Route path="/HowToDeEscalateDementiaAnger" element={
          <Navigate to="/how-to-de-escalate-dementia-anger" replace />
        } />
        <Route path="/how-to-de-escalate-dementia-anger" element={<BlogSecond />} />
        <Route path="/Blog-third" element={<BlogThird />} />
        <Route path="/TheBenefitsOfMealPreparationServicesForSeniors" element={
          <Navigate to="/the-benefits-of-meal-preparation-services-for-seniors" replace />
        } />
        <Route path="/the-benefits-of-meal-preparation-services-for-seniors" element={<TheBenefitsOfMealPreparationServicesForSeniors />} />
        <Route path="/SundowningInDementia" element={
          <Navigate to="/sun-downing-in-dementia" replace />
        } />
        <Route path="/sun-downing-in-dementia" element={<BlogThird />} />
        <Route path="/recovering-at-home-after-surgery-how-mercy-manor-home-care-can-help" element={<RecoveringAtHomeAfterSurgeryHowMercyManorHomeCareCanHelp />} />
        <Route path="/senior-safety-tips-for-living-independently-at-home" element={<SeniorSafetyTipsForLivingIndependentlyAtHome />} />
        <Route path="/companion-care-program" element={<CompanionCareProgram />} />
        <Route path="/how-in-home-senior-care-helps-chilliwack-families" element={<CompassionateSeniorCareServicesInChilliwackBC />} />
        <Route path="/compassionate-senior-care-services-in-chilliwack-bc" element={<Navigate to="/how-in-home-senior-care-helps-chilliwack-families" replace />} />
        <Route path="/senior-community-services" element={<SeniorCommunityServices />} />
        <Route path="/what-home-care-services-are-available-for-seniors-in-chilliwack" element={<HomeCareServicesChilliwack />} />
        <Route path="/home-care-services-chilliwack" element={<Navigate to="/what-home-care-services-are-available-for-seniors-in-chilliwack" replace />} />
        <Route path="/home-care-after-hospital-discharge" element={<HomeCareAfterHospitalDischarge />} />
        {/* Old sitemap addresses forwarded to the real pages */}
        <Route path="/AboutUs" element={<Navigate to="/about-us" replace />} />
        <Route path="/Dementia" element={<Navigate to="/dementia-care" replace />} />
        <Route path="/Companion" element={<Navigate to="/companion-care" replace />} />
        <Route path="/Nursingcare" element={<Navigate to="/nursing-care" replace />} />
        <Route path="*" element={<NotFound />} />

      </Routes>
      {!isStandalone && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
export default App;
