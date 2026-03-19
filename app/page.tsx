"use client";

import { useState } from "react";
import HeroSection from "@/components/sections/HeroSection";
import EventDetails from "@/components/sections/EventDetails";
import StorySection from "@/components/sections/StorySection";
import TimelineSection from "@/components/sections/TimelineSection";
import RSVPSection from "@/components/sections/RSVPSection";
import Footer from "@/components/sections/Footer";
import Envelope from "@/components/sections/Envelope";
import { AnimatePresence, motion } from "framer-motion";

export default function Home() {
  const [isOpened, setIsOpened] = useState(false);

  // Only one page needed
  return (
    <main className="min-h-screen">
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="envelope"
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="fixed inset-0 z-50 overflow-hidden"
          >
            <Envelope onOpen={() => setIsOpened(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <HeroSection />
            <EventDetails />
            <StorySection />
            <TimelineSection />
            <RSVPSection />
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
