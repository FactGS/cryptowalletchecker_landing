import React from "react";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import FeaturesSection from "../components/FeaturesSection";
import ReportExample from "../components/ReportExample";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

const LandingPage = () => {
  return (
    <div className="dark-container">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ReportExample />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;