"use client";

import { motion } from "framer-motion";
import { eventData } from "@/data/event";
import { MapPin, Calendar, Clock } from "lucide-react";

export default function EventDetails() {
  const { details } = eventData;

  return (
    <section id="details" className="py-24 px-4 bg-secondary flex flex-col items-center justify-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl w-full mx-auto"
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4 text-[#333]">Event Details</h2>
          <div className="h-0.5 w-16 bg-primary mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {/* Date */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <div className="w-16 h-16 rounded-full bg-white luxury-shadow flex items-center justify-center mb-6 text-primary">
              <Calendar className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-serif font-bold mb-2">When</h3>
            <p className="text-lg text-gray-600 tracking-wide font-light">
              {details.date}
            </p>
          </motion.div>

          {/* Time */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col items-center"
          >
            <div className="w-16 h-16 rounded-full bg-white luxury-shadow flex items-center justify-center mb-6 text-primary">
              <Clock className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-serif font-bold mb-2">Time</h3>
            <p className="text-lg text-gray-600 tracking-wide font-light">
              {details.time}
            </p>
          </motion.div>

          {/* Venue */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col items-center"
          >
            <div className="w-16 h-16 rounded-full bg-white luxury-shadow flex items-center justify-center mb-6 text-primary">
              <MapPin className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-serif font-bold mb-2">Where</h3>
            <p className="text-lg text-gray-600 tracking-wide font-medium">
              {details.venue}
            </p>
            <p className="text-sm text-gray-500 font-light max-w-[200px] mb-6">
              {details.address}
            </p>
            <a
              href={details.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 border border-primary text-primary rounded-full text-sm uppercase tracking-widest hover:bg-primary hover:text-white transition-all duration-300 transform hover:scale-105"
            >
              Google Maps
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
