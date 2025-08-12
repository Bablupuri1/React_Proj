// HomePage.jsx

import React from "react";
import Navbar from "../Components/Navbar";
import HeroSection from "../Components/HeroSection";
import FeatureSlider from "../Components/FeatureSlider";
import Footer from "../Components/Footer";

export default function HomePage() {
  return (
    <div className="bg-white dark:bg-gray-900 text-gray-800 dark:text-white">
      <Navbar />
      <HeroSection />
      <FeatureSlider />
      <Footer />
    </div>
  );
}
