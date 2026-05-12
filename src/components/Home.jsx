import React from "react";

import Navbar from "./Navbar";
import { Top } from "./Top";
import { Hero } from "./Hero";
import { FlashSales } from "./FlashSales";
import { Category } from "./Category";
import { HeroSection } from "./HeroSection";
import { Footer } from "./Footer";
export function Home() {
  return (
    <div className="max-w-full">
  
     <Top />
      <Navbar />
      <Hero />
      <FlashSales />
      <Category />
      <HeroSection /> 
      <Footer />
    </div>
  );
}
  