import React, { Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AOSProvider from "@/components/AOSProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import Snowfall from "@/components/christmas/Snowfall"; // Import Snowfall
import ErrorBoundary from "@/components/ErrorBoundary";

// Lazy load pages for performance optimization
const Index = React.lazy(() => import("./pages/Index"));
const NotFound = React.lazy(() => import("./pages/NotFound"));
const PrivateLimited = React.lazy(() => import("./pages/startup/PrivateLimited"));
const Proprietorship = React.lazy(() => import("./pages/startup/Proprietorship"));
const Partnership = React.lazy(() => import("./pages/startup/Partnership"));
const OnePersonCompany = React.lazy(() => import("./pages/startup/OnePersonCompany"));
const LimitedLiabilityPartnership = React.lazy(() => import("./pages/startup/LimitedLiabilityPartnership"));
const Section8Company = React.lazy(() => import("./pages/startup/Section8Company"));
const TrustRegistration = React.lazy(() => import("./pages/startup/TrustRegistration"));
const PublicLimitedCompany = React.lazy(() => import("./pages/startup/PublicLimitedCompany"));
const GSTRegistration = React.lazy(() => import("./pages/gst/GSTRegistration"));
const About = React.lazy(() => import("./pages/About"));
const Contact = React.lazy(() => import("./pages/Contact"));
const Registration12A = React.lazy(() => import("./pages/registrations/12aregistration"));
const Registration80G = React.lazy(() => import("./pages/registrations/80gregistration"));
const UdyamRegistration = React.lazy(() => import("./pages/registrations/udyamregistration"));
const DSCRegistration = React.lazy(() => import("./pages/registrations/dscregistration"));
const FSSAIRegistration = React.lazy(() => import("./pages/registrations/fssairegistration"));
const IECCode = React.lazy(() => import("./pages/registrations/IECcode"));
const TradeLicense = React.lazy(() => import("./pages/registrations/tradelicense"));
const ProfessionalTax = React.lazy(() => import("./pages/registrations/professionaltax"));
const LabourLicense = React.lazy(() => import("./pages/registrations/labourlicense"));
const ESIRegistration = React.lazy(() => import("./pages/registrations/ESIRegistration"));
const PFRegistration = React.lazy(() => import("./pages/registrations/pfregistration"));
const DarpanRegistration = React.lazy(() => import("./pages/registrations/darpanregistration"));
const DesignOpposition = React.lazy(() => import("./pages/trademark/designopposition"));
const DesignRegistration = React.lazy(() => import("./pages/trademark/designregistration"));
const TrademarkCertificate = React.lazy(() => import("./pages/trademark/trademarkcertificate"));
const TrademarkHearing = React.lazy(() => import("./pages/trademark/trademarkhearing"));
const TrademarkObjection = React.lazy(() => import("./pages/trademark/trademarkobjection"));
const TrademarkRenewal = React.lazy(() => import("./pages/trademark/trademarkrenewal"));
const TrademarkRegistration = React.lazy(() => import("./pages/trademark/trademarkregistration"));
const LogoDesign = React.lazy(() => import("./pages/trademark/logodesigning"));
const GSTLUTRegistration = React.lazy(() => import("./pages/gst/gstlutform"));
const GSTAmendment = React.lazy(() => import("./pages/gst/gstamendment"));
const GSTRevocation = React.lazy(() => import("./pages/gst/gstrevocation"));
const GSTReturnFiling = React.lazy(() => import("./pages/gst/gstreturnfiling"));
const GSTAnnualReturn = React.lazy(() => import("./pages/gst/gstannualreturn"));
const GSTNoticeRegistration = React.lazy(() => import("./pages/gst/gstnotice"));
const GSTAppeal = React.lazy(() => import("./pages/gst/gstappeal"));
const ITR1 = React.lazy(() => import("./pages/it/ITR1"));
const ITR2 = React.lazy(() => import("./pages/it/ITR2"));
const IncomeTaxNotice = React.lazy(() => import("./pages/it/IncometaxNotice"));
const BusinessTaxFiling = React.lazy(() => import("./pages/it/incometaxefiling"));
const ITR3 = React.lazy(() => import("./pages/it/ITR3"));
const ITR4 = React.lazy(() => import("./pages/it/ITR4"));
const ITR5 = React.lazy(() => import("./pages/it/ITR5"));
const ITR6 = React.lazy(() => import("./pages/it/ITR6"));
const ITR7 = React.lazy(() => import("./pages/it/ITR7"));
const TANRegistration = React.lazy(() => import("./pages/it/TANregistration"));
const CACBfiling = React.lazy(() => import("./pages/it/15ca15cbfiling"));
const TDSReturnFiling = React.lazy(() => import("./pages/it/TDSreturnfiling"));
const PrivateLimitedCompliance = React.lazy(() => import("./pages/mcacompliances/privateLimitedCompliances"));
const LLPCompliances = React.lazy(() => import("./pages/mcacompliances/LLPCompliances"));
const AddressChange = React.lazy(() => import("./pages/mcacompliances/AddressChange"));
const AOAamendment = React.lazy(() => import("./pages/mcacompliances/AOAamendment"));
const AuditorAppointment = React.lazy(() => import("./pages/mcacompliances/AuditorAppointment"));
const CommencementBusiness = React.lazy(() => import("./pages/mcacompliances/CommencementBusiness"));
const CompanyClosure = React.lazy(() => import("./pages/mcacompliances/CompanyClosure"));
const DineKYC = React.lazy(() => import("./pages/mcacompliances/DineKYC"));
const DINReactivation = React.lazy(() => import("./pages/mcacompliances/DINReactivation"));
const Directorchange = React.lazy(() => import("./pages/mcacompliances/Directorchange"));
const LLPClosure = React.lazy(() => import("./pages/mcacompliances/LLPClosure"));
const MOAAmendment = React.lazy(() => import("./pages/mcacompliances/MOAAmendment"));
const NameChange = React.lazy(() => import("./pages/mcacompliances/NameChange"));
const OPCCompliances = React.lazy(() => import("./pages/mcacompliances/OPCCompliances"));
const RemoveDirector = React.lazy(() => import("./pages/mcacompliances/RemoveDirector"));
const ShareCapitalIncrease = React.lazy(() => import("./pages/mcacompliances/ShareCapitalIncrease"));
const ShareTransfers = React.lazy(() => import("./pages/mcacompliances/ShareTransfers"));

// Admin Modules
const AdminLayout = React.lazy(() => import("./layouts/AdminLayout"));
const AdminDashboard = React.lazy(() => import("./pages/admin/AdminDashboard"));
const AdminLogin = React.lazy(() => import("./pages/admin/AdminLogin"));
const AdminRegister = React.lazy(() => import("./pages/admin/AdminRegister"));
const Leads = React.lazy(() => import("./pages/admin/Leads"));
const Applications = React.lazy(() => import("./pages/admin/Applications"));
const Services = React.lazy(() => import("./pages/admin/Services"));
const BlogsAdmin = React.lazy(() => import("./pages/admin/BlogsAdmin"));
const TestimonialsAdmin = React.lazy(() => import("./pages/admin/TestimonialsAdmin"));
const Settings = React.lazy(() => import("./pages/admin/Settings"));
const Notifications = React.lazy(() => import("./pages/admin/Notifications"));
const LeadDetails = React.lazy(() => import("./pages/admin/LeadDetails"));


const queryClient = new QueryClient();

// ScrollToTop component - scrolls window to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth"
    });
  }, [pathname]);
  return null;
};

const App = () => {
  // Simple check for Christmas season (Dec 15 - Dec 31) or manual override
  const isChristmasSeason = () => {
    const d = new Date();
    return (d.getMonth() === 11 && d.getDate() >= 15) || true; // Force true for demo
  };

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider defaultTheme="light" storageKey="24efiling-theme">
          <TooltipProvider>
            <AOSProvider>
              {isChristmasSeason() && <Snowfall density={150} />}
              <Toaster />
              <Sonner />
              <BrowserRouter>
                <ScrollToTop />
                <Routes>
                  {/* Wrap routes in Suspense for lazy loading */}
                  <Route path="/" element={<Suspense fallback={<div className="h-screen flex items-center justify-center">Loading...</div>}><Index /></Suspense>} />

                  <Route path="/startup/proprietorship" element={<Suspense fallback={<div>Loading...</div>}><Proprietorship /></Suspense>} />
                  <Route path="/startup/partnership" element={<Suspense fallback={<div>Loading...</div>}><Partnership /></Suspense>} />
                  <Route path="/startup/opc" element={<Suspense fallback={<div>Loading...</div>}><OnePersonCompany /></Suspense>} />
                  <Route path="/startup/llc" element={<Suspense fallback={<div>Loading...</div>}><LimitedLiabilityPartnership /></Suspense>} />
                  <Route path="/startup/private-limited" element={<Suspense fallback={<div>Loading...</div>}><PrivateLimited /></Suspense>} />
                  <Route path="/startup/section-8" element={<Suspense fallback={<div>Loading...</div>}><Section8Company /></Suspense>} />
                  <Route path="/startup/trust-registration" element={<Suspense fallback={<div>Loading...</div>}><TrustRegistration /></Suspense>} />
                  <Route path="/startup/public-limited" element={<Suspense fallback={<div>Loading...</div>}><PublicLimitedCompany /></Suspense>} />
                  <Route path="/gst/gst-registration" element={<Suspense fallback={<div>Loading...</div>}><GSTRegistration /></Suspense>} />
                  <Route path="/it/itr-1" element={<Suspense fallback={<div>Loading...</div>}><ITR1 /></Suspense>} />
                  <Route path="/about" element={<Suspense fallback={<div>Loading...</div>}><About /></Suspense>} />
                  <Route path="/registrations/12a-registration" element={<Suspense fallback={<div>Loading...</div>}><Registration12A /></Suspense>} />
                  <Route path="/registrations/80g-registration" element={<Suspense fallback={<div>Loading...</div>}><Registration80G /></Suspense>} />
                  <Route path="/registrations/udyam-registration" element={<Suspense fallback={<div>Loading...</div>}><UdyamRegistration /></Suspense>} />
                  <Route path="/registrations/dsc-registration" element={<Suspense fallback={<div>Loading...</div>}><DSCRegistration /></Suspense>} />
                  <Route path="/registrations/fssai-registration" element={<Suspense fallback={<div>Loading...</div>}><FSSAIRegistration /></Suspense>} />
                  <Route path="/registrations/iec-code" element={<Suspense fallback={<div>Loading...</div>}><IECCode /></Suspense>} />
                  <Route path="/registrations/trade-license" element={<Suspense fallback={<div>Loading...</div>}><TradeLicense /></Suspense>} />
                  <Route path="/registrations/professional-tax" element={<Suspense fallback={<div>Loading...</div>}><ProfessionalTax /></Suspense>} />
                  <Route path="/registrations/labour-license" element={<Suspense fallback={<div>Loading...</div>}><LabourLicense /></Suspense>} />
                  <Route path="/registrations/esi" element={<Suspense fallback={<div>Loading...</div>}><ESIRegistration /></Suspense>} />
                  <Route path="/registrations/pf" element={<Suspense fallback={<div>Loading...</div>}><PFRegistration /></Suspense>} />
                  <Route path="/registrations/darpan" element={<Suspense fallback={<div>Loading...</div>}><DarpanRegistration /></Suspense>} />
                  <Route path="/trademark/design-opposition" element={<Suspense fallback={<div>Loading...</div>}><DesignOpposition /></Suspense>} />
                  <Route path="/trademark/design-registration" element={<Suspense fallback={<div>Loading...</div>}><DesignRegistration /></Suspense>} />
                  <Route path="/trademark/trademark-certificate" element={<Suspense fallback={<div>Loading...</div>}><TrademarkCertificate /></Suspense>} />
                  <Route path="/trademark/trademark-hearing" element={<Suspense fallback={<div>Loading...</div>}><TrademarkHearing /></Suspense>} />
                  <Route path="/trademark/trademark-objection" element={<Suspense fallback={<div>Loading...</div>}><TrademarkObjection /></Suspense>} />
                  <Route path="/trademark/trademark-renewal" element={<Suspense fallback={<div>Loading...</div>}><TrademarkRenewal /></Suspense>} />
                  <Route path="/trademark/trademark-registration" element={<Suspense fallback={<div>Loading...</div>}><TrademarkRegistration /></Suspense>} />
                  <Route path="/trademark/logo-design" element={<Suspense fallback={<div>Loading...</div>}><LogoDesign /></Suspense>} />
                  <Route path="/gst/gst-lut-registration" element={<Suspense fallback={<div>Loading...</div>}><GSTLUTRegistration /></Suspense>} />

                  <Route path="/mca/address-change" element={<Suspense fallback={<div>Loading...</div>}><AddressChange /></Suspense>} />
                  <Route path="/mca/aoa-amendment" element={<Suspense fallback={<div>Loading...</div>}><AOAamendment /></Suspense>} />
                  <Route path="/mca/auditor-appointment" element={<Suspense fallback={<div>Loading...</div>}><AuditorAppointment /></Suspense>} />
                  <Route path="/mca/commencement" element={<Suspense fallback={<div>Loading...</div>}><CommencementBusiness /></Suspense>} />
                  <Route path="/mca/company-closure" element={<Suspense fallback={<div>Loading...</div>}><CompanyClosure /></Suspense>} />
                  <Route path="/mca/din-ekyc" element={<Suspense fallback={<div>Loading...</div>}><DineKYC /></Suspense>} />
                  <Route path="/mca/din-reactivation" element={<Suspense fallback={<div>Loading...</div>}><DINReactivation /></Suspense>} />
                  <Route path="/mca/director-change" element={<Suspense fallback={<div>Loading...</div>}><Directorchange /></Suspense>} />
                  <Route path="/mca/llp-closure" element={<Suspense fallback={<div>Loading...</div>}><LLPClosure /></Suspense>} />
                  <Route path="/mca/moa-amendment" element={<Suspense fallback={<div>Loading...</div>}><MOAAmendment /></Suspense>} />
                  <Route path="/mca/name-change" element={<Suspense fallback={<div>Loading...</div>}><NameChange /></Suspense>} />
                  <Route path="/mca/opc" element={<Suspense fallback={<div>Loading...</div>}><OPCCompliances /></Suspense>} />
                  <Route path="/mca/remove-director" element={<Suspense fallback={<div>Loading...</div>}><RemoveDirector /></Suspense>} />
                  <Route path="/mca/authorized-share-capital" element={<Suspense fallback={<div>Loading...</div>}><ShareCapitalIncrease /></Suspense>} />
                  <Route path="/mca/share-transfers" element={<Suspense fallback={<div>Loading...</div>}><ShareTransfers /></Suspense>} />

                  <Route path="/gst/gst-amendment" element={<Suspense fallback={<div>Loading...</div>}><GSTAmendment /></Suspense>} />
                  <Route path="/gst/gst-revocation" element={<Suspense fallback={<div>Loading...</div>}><GSTRevocation /></Suspense>} />
                  <Route path="/gst/gst-return-filing" element={<Suspense fallback={<div>Loading...</div>}><GSTReturnFiling /></Suspense>} />
                  <Route path="/gst/gst-annual-return" element={<Suspense fallback={<div>Loading...</div>}><GSTAnnualReturn /></Suspense>} />
                  <Route path="/gst/gst-notice" element={<Suspense fallback={<div>Loading...</div>}><GSTNoticeRegistration /></Suspense>} />
                  <Route path="/gst/gst-appeal" element={<Suspense fallback={<div>Loading...</div>}><GSTAppeal /></Suspense>} />
                  
                  {/* Admin Routes */}
                  <Route path="/admin/login" element={<Suspense fallback={<div>Loading...</div>}><AdminLogin /></Suspense>} />
                  <Route path="/admin/register" element={<Suspense fallback={<div>Loading...</div>}><AdminRegister /></Suspense>} />
                  <Route path="/admin" element={<Suspense fallback={<div>Loading...</div>}><AdminLayout /></Suspense>}>
                    <Route index element={<Navigate to="/admin/dashboard" replace />} />
                    <Route path="dashboard" element={<Suspense fallback={<div>Loading...</div>}><AdminDashboard /></Suspense>} />
                    <Route path="leads" element={<Suspense fallback={<div>Loading...</div>}><Leads /></Suspense>} />
                    <Route path="leads/:id" element={<Suspense fallback={<div>Loading...</div>}><LeadDetails /></Suspense>} />
                    <Route path="applications" element={<Suspense fallback={<div>Loading...</div>}><Applications /></Suspense>} />
                    <Route path="services" element={<Suspense fallback={<div>Loading...</div>}><Services /></Suspense>} />
                    <Route path="blogs" element={<Suspense fallback={<div>Loading...</div>}><BlogsAdmin /></Suspense>} />
                    <Route path="testimonials" element={<Suspense fallback={<div>Loading...</div>}><TestimonialsAdmin /></Suspense>} />
                    <Route path="settings" element={<Suspense fallback={<div>Loading...</div>}><Settings /></Suspense>} />
                    <Route path="notifications" element={<Suspense fallback={<div>Loading...</div>}><Notifications /></Suspense>} />
                    <Route path="*" element={<div>Page Not Found</div>} />
                  </Route>

                  <Route path="/it/itr-1" element={<Suspense fallback={<div>Loading...</div>}><ITR1 /></Suspense>} />
                  <Route path="/it/itr-2" element={<Suspense fallback={<div>Loading...</div>}><ITR2 /></Suspense>} />
                  <Route path="/it/income-tax-notice" element={<Suspense fallback={<div>Loading...</div>}><IncomeTaxNotice /></Suspense>} />
                  <Route path="/it/income-tax-filing" element={<Suspense fallback={<div>Loading...</div>}><BusinessTaxFiling /></Suspense>} />
                  <Route path="/it/itr-3" element={<Suspense fallback={<div>Loading...</div>}><ITR3 /></Suspense>} />
                  <Route path="/it/itr-4" element={<Suspense fallback={<div>Loading...</div>}><ITR4 /></Suspense>} />
                  <Route path="/it/itr-5" element={<Suspense fallback={<div>Loading...</div>}><ITR5 /></Suspense>} />
                  <Route path="/it/itr-6" element={<Suspense fallback={<div>Loading...</div>}><ITR6 /></Suspense>} />
                  <Route path="/it/itr-7" element={<Suspense fallback={<div>Loading...</div>}><ITR7 /></Suspense>} />
                  <Route path="/it/tan-registration" element={<Suspense fallback={<div>Loading...</div>}><TANRegistration /></Suspense>} />
                  <Route path="/it/e-filing" element={<Suspense fallback={<div>Loading...</div>}><BusinessTaxFiling /></Suspense>} />
                  <Route path="/it/income-tax-filing" element={<Suspense fallback={<div>Loading...</div>}><BusinessTaxFiling /></Suspense>} />
                  <Route path="/it/15ca-15cb-filing" element={<Suspense fallback={<div>Loading...</div>}><CACBfiling /></Suspense>} />
                  <Route path="/it/tds-return-filing" element={<Suspense fallback={<div>Loading...</div>}><TDSReturnFiling /></Suspense>} />
                  <Route path="/mca/private-ltd" element={<Suspense fallback={<div>Loading...</div>}><PrivateLimitedCompliance /></Suspense>} />
                  <Route path="/mca/llp" element={<Suspense fallback={<div>Loading...</div>}><LLPCompliances /></Suspense>} />
                  <Route path="/contact" element={<Suspense fallback={<div>Loading...</div>}><Contact /></Suspense>} />
                  <Route path="*" element={<Suspense fallback={<div>Loading...</div>}><NotFound /></Suspense>} />
                </Routes>
              </BrowserRouter>
            </AOSProvider>
          </TooltipProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
};

export default App;