"use client";

import { motion } from "framer-motion";
import { eventData } from "@/data/event";

export default function Footer() {
  const { couple } = eventData;

  return (
    <footer className="py-24 px-4 bg-white text-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-2xl mx-auto"
      >
        <div className="mb-8">
          <span className="text-4xl">🕊️</span>
        </div>
        
        <h2 className="text-4xl md:text-5xl font-serif mb-6 text-[#333]">
          Thank You
        </h2>
        
        <p className="text-lg text-gray-500 font-light italic mb-12 px-8">
          We are so grateful for your love and support. We can&apos;t wait to celebrate this special day with you!
        </p>

        <div className="flex flex-col items-center gap-4">
          <div className="h-px w-12 bg-primary/40" />
          <p className="font-serif text-3xl text-primary lowercase tracking-wider">
            {couple.name1} & {couple.name2}
          </p>
          <div className="h-px w-12 bg-primary/40" />
        </div>

        <div className="mt-20 pt-8 border-t border-gray-100">
          <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-light">
            Made with ❤️ for {couple.name1} & {couple.name2}
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
