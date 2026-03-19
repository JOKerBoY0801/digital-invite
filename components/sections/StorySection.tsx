"use client";

import { motion } from "framer-motion";
import { eventData } from "@/data/event";

export default function StorySection() {
  const { couple } = eventData;

  return (
    <section className="py-24 px-4 bg-white overflow-hidden relative">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 1 }}
        className="max-w-3xl mx-auto text-center relative z-10"
      >
        <div className="mb-12">
          <span className="text-primary uppercase tracking-[0.4em] text-xs font-light mb-4 block">
            Our Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-serif mb-6 text-[#333]">
            Our Story
          </h2>
          <div className="h-0.5 w-12 bg-primary mx-auto" />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative px-8 py-16 bg-secondary/30 luxury-shadow rounded-3xl"
        >
          <p className="text-lg md:text-xl font-light leading-relaxed italic text-gray-700 font-serif">
            &ldquo;{couple.story}&rdquo;
          </p>
          
          <div className="mt-12 flex items-center justify-center gap-4">
            <div className="h-px w-8 bg-primary/30" />
            <span className="font-serif text-2xl text-primary lowercase tracking-wider">
              {couple.name1} & {couple.name2}
            </span>
            <div className="h-px w-8 bg-primary/30" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
