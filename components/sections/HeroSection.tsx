"use client";

import { motion } from "framer-motion";
import { eventData } from "@/data/event";
import Image from "next/image";

export default function HeroSection() {
  const { couple, details } = eventData;

  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden flex flex-col items-center justify-center text-center px-4">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={couple.imageUrl}
          alt={`${couple.name1} & ${couple.name2}`}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-white max-w-2xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-sm uppercase tracking-[0.3em] font-light mb-6 text-primary"
        >
          Together with their families
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-6xl md:text-8xl font-serif mb-8"
        >
          {couple.name1} <span className="text-4xl md:text-6xl">&</span> {couple.name2}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="h-px w-24 bg-primary/60" />
          <p className="text-xl md:text-2xl font-light tracking-wide italic">
            Save the Date
          </p>
          <p className="text-2xl md:text-3xl font-serif tracking-widest">
            {details.date.toUpperCase()}
          </p>
          <div className="h-px w-24 bg-primary/60" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-[-150px] left-1/2 -translate-x-1/2"
        >
          <a
            href="#details"
            className="flex flex-col items-center gap-2 text-xs uppercase tracking-widest opacity-70 hover:opacity-100 transition-opacity"
          >
            <span>Scroll Down</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-px h-12 bg-white"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
