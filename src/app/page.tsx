"use client";

import Navbar from "@/components/layout/Navbar";
import { ScrollSmoother, ScrollTrigger } from "gsap/all";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Hero from "@/sections/Hero";
import Message from '@/sections/Message';
import Flavor from '@/sections/Flavor';
import Nutrient from '@/sections/Nutrient';
import Benefit from '@/sections/Benefit';
import Testimonial from '@/sections/Testimonial';
import Footer from '@/sections/Footer';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function Home() {
  useGSAP(() => {
    ScrollSmoother.create({
      smooth: 3,
      effects: true,
    });
  });
  return (
    <main>
      <Navbar />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Hero />
          <Message />
          <Flavor />
          <Nutrient />

          <div>
            <Benefit />
            <Testimonial />
          </div>
          <Footer />
        </div>
      </div>
    </main>
  );
}
