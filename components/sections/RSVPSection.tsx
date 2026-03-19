"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function RSVPSection() {
  const [formData, setFormData] = useState({
    name: "",
    attending: "yes",
    guests: "1",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("RSVP Data:", formData);
    setSubmitted(true);
  };

  return (
    <section id="rsvp" className="py-24 px-4 bg-secondary overflow-hidden">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4 text-[#333]">Will You Join Us?</h2>
          <div className="h-0.5 w-16 bg-primary mx-auto" />
          <p className="mt-6 text-gray-500 font-light italic">
            Please respond by March 1st, 2026
          </p>
        </div>

        {!submitted ? (
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
            onSubmit={handleSubmit}
            className="space-y-6 bg-white p-8 md:p-12 rounded-3xl luxury-shadow border border-primary/10"
          >
            <div>
              <label className="block text-xs uppercase tracking-widest text-[#333] mb-2 font-bold">
                Full Name
              </label>
              <input
                required
                type="text"
                placeholder="Rahul's Friend"
                className="w-full px-4 py-3 bg-secondary/50 border border-primary/20 rounded-xl focus:outline-none focus:border-primary transition-colors text-sm font-light"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-[#333] mb-4 font-bold">
                Will you be attending?
              </label>
              <div className="flex gap-4">
                {["yes", "no"].map((option) => (
                  <label
                    key={option}
                    className={`flex-1 cursor-pointer py-3 rounded-xl border transition-all text-center text-sm uppercase tracking-widest font-light ${
                      formData.attending === option
                        ? "bg-primary text-white border-primary"
                        : "bg-white text-gray-400 border-gray-200"
                    }`}
                  >
                    <input
                      type="radio"
                      className="hidden"
                      value={option}
                      checked={formData.attending === option}
                      onChange={(e) => setFormData({ ...formData, attending: e.target.value })}
                    />
                    {option === "yes" ? "I'm coming!" : "Sadly, no"}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-[#333] mb-2 font-bold">
                Number of Guests
              </label>
              <select
                className="w-full px-4 py-3 bg-secondary/50 border border-primary/20 rounded-xl focus:outline-none focus:border-primary transition-colors text-sm font-light"
                value={formData.guests}
                onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
              >
                {[1, 2, 3, 4].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-[#333] mb-2 font-bold">
                Special Message (Optional)
              </label>
              <textarea
                placeholder="Looking forward to it!"
                className="w-full px-4 py-3 bg-secondary/50 border border-primary/20 rounded-xl focus:outline-none focus:border-primary transition-colors text-sm font-light min-h-[100px]"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#333] text-white rounded-xl uppercase tracking-[0.2em] font-medium hover:bg-primary transition-colors duration-500 transform hover:scale-[1.02]"
            >
              Send RSVP
            </button>
          </motion.form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20 bg-white rounded-3xl luxury-shadow border border-primary/10"
          >
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">❤️</span>
            </div>
            <h3 className="text-2xl font-serif mb-4">Thank You!</h3>
            <p className="text-gray-500 font-light px-8">
              Your response has been received. We can&apos;t wait to see you!
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-8 text-primary text-sm uppercase tracking-widest underline underline-offset-4 hover:text-[#333] transition-colors"
            >
              Edit Response
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
