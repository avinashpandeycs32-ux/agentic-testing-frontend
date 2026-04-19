import React from "react";
import Navbar from "./components/Navbar.js" ;
import Hero from "./components/Hero.js" ;
import ValueP from "./components/ValuePropositionSection.js";
import TestingServices from "./components/TestingServices.js";
import HowWeTest from "./components/HowWeTest.js";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <Hero />
      <ValueP />
      <TestingServices />
      <HowWeTest />
    </div>
  );
}