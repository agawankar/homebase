import { Box } from "@mui/material";

import LandingNavbar from "../components/landing/LandingNavbar";
import Hero from "../components/landing/Hero";
import ServiceSection from "../components/landing/ServiceSection";
import AboutSection from "../components/landing/AboutSection";
import TrustSection from "../components/landing/TrustSection";
import FaqSection from "../components/landing/FaqSection";
import CtaFooter from "../components/landing/CtaFooter";

const Landing = () => (
  <Box sx={{ bgcolor: "#0d0d0d" }}>
    <LandingNavbar />
    <Hero />
    <ServiceSection />
    <AboutSection />
    <TrustSection />
    <FaqSection />
    <CtaFooter />
  </Box>
);

export default Landing;
