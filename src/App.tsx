import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { useServiceWorker } from "@/hooks/use-service-worker.ts";
import { DefaultProviders } from "./components/providers/default.tsx";
import AppLayout from "./components/layout/AppLayout.tsx";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import AboutPage from "./pages/about.tsx";
import FounderStoryPage from "./pages/founder-story.tsx";
import AdoptionPage from "./pages/adoption.tsx";
import HorsesPage from "./pages/horses/index.tsx";
import HorseDetailPage from "./pages/horses/detail.tsx";
import SponsorshipPage from "./pages/sponsorship.tsx";
import FosterPage from "./pages/foster.tsx";
import VolunteerPage from "./pages/volunteer.tsx";
import ExperiencesPage from "./pages/experiences-with-gift.tsx";
import SupportPage from "./pages/support.tsx";
import GiftCardPage from "./pages/gift-card.tsx";
import ContactPage from "./pages/contact.tsx";
import HubPage from "./pages/hub.tsx";
import HorseAdoptionNzPage from "./pages/horse-adoption-nz.tsx";
import HorseRescueRealityPage from "./pages/horse-rescue-reality.tsx";
import UnwantedHorsesNzPage from "./pages/unwanted-horses-nz.tsx";
import HorseRescueNewZealandPage from "./pages/horse-rescue-new-zealand.tsx";
import BehindTheFencePage from "./pages/behind-the-fence.tsx";
import PrivacyPage from "./pages/privacy.tsx";
import TermsPage from "./pages/terms.tsx";
import EnquiryPage from "./pages/enquire/EnquiryPage.tsx";
import FAQPage from "./pages/faq.tsx";
import HallOfRespectPage from "./pages/hall-of-respect.tsx";
const AdoptLeasePage = lazy(() => import("./pages/adopt-lease.tsx"));
const AdoptionCareLeaseApplicationsPage = lazy(() => import("./pages/adoption-care-lease-applications.tsx"));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}

export default function App() {
  useServiceWorker();
  return (
    <DefaultProviders>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/founder-story" element={<FounderStoryPage />} />
            <Route path="/hall-of-respect" element={<HallOfRespectPage />} />
            <Route path="/horses" element={<HorsesPage />} />
            <Route path="/horses/:id" element={<HorseDetailPage />} />
            <Route path="/adoption" element={<AdoptionPage />} />
            <Route path="/adopt-lease" element={<Suspense fallback={null}><AdoptLeasePage /></Suspense>} />
            <Route path="/adoption-care-lease-applications" element={<Suspense fallback={null}><AdoptionCareLeaseApplicationsPage /></Suspense>} />
            <Route path="/sponsorship" element={<SponsorshipPage />} />
            <Route path="/foster" element={<FosterPage />} />
            <Route path="/volunteer" element={<VolunteerPage />} />
            <Route path="/education" element={<ExperiencesPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/gift-card" element={<GiftCardPage />} />
            <Route path="/shop" element={<SupportPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/hub" element={<HubPage />} />
            <Route path="/hub/horse-adoption-nz" element={<HorseAdoptionNzPage />} />
            <Route path="/hub/behind-the-gates-horse-rescue" element={<HorseRescueRealityPage />} />
            <Route path="/hub/unwanted-horses-nz" element={<UnwantedHorsesNzPage />} />
            <Route path="/hub/behind-the-fence" element={<BehindTheFencePage />} />
            <Route path="/horse-rescue-new-zealand" element={<HorseRescueNewZealandPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/enquire/general" element={<EnquiryPage type="general" />} />
            <Route path="/enquire/adoption" element={<EnquiryPage type="adoption" />} />
            <Route path="/enquire/sponsorship" element={<EnquiryPage type="sponsorship" />} />
            <Route path="/enquire/volunteer" element={<EnquiryPage type="volunteer" />} />
            <Route path="/enquire/foster" element={<EnquiryPage type="foster" />} />
            <Route path="/enquire/experiences" element={<EnquiryPage type="experiences" />} />
            <Route path="/enquire/lessons" element={<EnquiryPage type="experiences" />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </DefaultProviders>
  );
}