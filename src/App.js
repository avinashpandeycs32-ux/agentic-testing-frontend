import React from "react";
import Navbar from "./components/Navbar.js" ;
import Hero from "./components/Hero.js" ;
import ValueP from "./components/ValuePropositionSection.js";
import TestingServices from "./components/TestingServices.js";
import HowWeTest from "./components/HowWeTest.js";
import EngagementModels from "./components/EngagementModels.js";
import ToolsStack from "./components/ToolsStack.js";
import SocialProof from "./components/SocialProof.js";
import FAQSection from "./components/FAQSection.js";
import FinalCTA from "./components/FinalCTA.js";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <ValueP />
        <TestingServices />
        <HowWeTest />
        <EngagementModels />
        <ToolsStack />
        <SocialProof />
        <FAQSection />
        <FinalCTA />
      </main>
      <footer className="mx-auto mt-20 max-w-6xl border-t border-slate-200 px-6 py-10 text-sm text-slate-500 md:px-10">
        <div className="flex flex-col gap-3 text-center md:flex-row md:items-center md:justify-between md:text-left">
          <p>UserPass QA Studio</p>
          <p>Release quality that earns trust.</p>
        </div>
      </footer>
    </div>
  );
}