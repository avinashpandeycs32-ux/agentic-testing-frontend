import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ValueP from "./components/ValuePropositionSection";
import TestingServices from "./components/TestingServices";
import HowWeTest from "./components/HowWeTest";
import EngagementModels from "./components/EngagementModels";
import ToolsStack from "./components/ToolsStack";
import SocialProof from "./components/SocialProof";
import FAQSection from "./components/FAQSection";
import FinalCTA from "./components/FinalCTA";
import Login from "./components/Login";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Homepage */}
        <Route
          path="/"
          element={
            <div className="app-shell">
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
          }
        />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}