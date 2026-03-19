"use client";

import { motion } from "framer-motion";
import { eventData } from "@/data/event";
import { Sun, Music, Heart, Utensils } from "lucide-react";

const getIcon = (iconName: string) => {
  switch (iconName) {
    case "sun":
      return <Sun className="w-6 h-6" />;
    case "music":
      return <Music className="w-6 h-6" />;
    case "heart":
      return <Heart className="w-6 h-6" />;
    case "utensils":
      return <Utensils className="w-6 h-6" />;
    default:
      return <Heart className="w-6 h-6" />;
  }
};

export default function TimelineSection() {
  const { timeline } = eventData;

  return (
    <section className="py-24 px-4 bg-secondary">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4 text-[#333]">The Schedule</h2>
          <div className="h-0.5 w-16 bg-primary mx-auto" />
        </div>

        <div className="relative">
                {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-primary/30 -translate-x-1/2 hidden md:block" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center justify-between md:justify-center w-full ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Desktop Content */}
                <div className="w-full md:w-5/12 hidden md:block text-center px-4">
                  {/* Empty space for alignment */}
                </div>

                {/* Dot / Icon */}
                <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full bg-white luxury-shadow text-primary shrink-0 md:mx-8">
                  {getIcon(item.icon)}
                </div>

                {/* Content */}
                <div className="w-full md:w-5/12 bg-white p-8 rounded-2xl luxury-shadow ml-6 md:ml-0">
                  <span className="text-primary text-sm font-bold tracking-widest uppercase mb-2 block">
                    {item.time}
                  </span>
                  <h3 className="text-xl font-serif mb-2">{item.title}</h3>
                  <p className="text-gray-600 font-light text-sm italic">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
