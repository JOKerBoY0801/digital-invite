"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { eventData } from "@/data/event";

interface EnvelopeProps {
  onOpen: () => void;
}

export default function Envelope({ onOpen }: EnvelopeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { couple } = eventData;

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    // Delay the callback to allow all animations to finish
    setTimeout(() => {
      onOpen();
    }, 2800);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-secondary cursor-pointer overflow-hidden"
      onClick={handleOpen}
    >
      {/* BACKGROUND TEXTURE OVERLAY */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/felt.png')" }} />

      <motion.div 
        animate={isOpen ? { scale: 1.2, y: -50, opacity: 0 } : { scale: 1, y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="relative w-full max-w-[420px] aspect-4/3 perspective-[2500px]"
      >
        
        {/* ENVELOPE BACK BODY */}
        <div className="absolute inset-0 bg-linear-to-br from-[#E8E1D1] to-[#D9CDB8] rounded-lg shadow-2xl border border-[#D9CDB8]">
          {/* Subtle Inner Glow */}
          <div className="absolute inset-0 rounded-lg shadow-inner bg-white/10" />
        </div>

        {/* THE CARD (Revealed when flaps open) */}
        <motion.div
          initial={{ y: 0, opacity: 0.2, scale: 0.95 }}
          animate={isOpen ? { y: -30, opacity: 1, scale: 1 } : {}}
          transition={{ type: "spring", stiffness: 40, damping: 20, delay: 1.4 }}
          className="absolute inset-4 bg-white rounded-md shadow-xl flex flex-col items-center justify-center text-center p-8 z-10 border border-black/5"
        >
          {/* Subtle Card Texture */}
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
               style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/paper.png')" }} />
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={isOpen ? { opacity: 0.6 } : {}}
            transition={{ delay: 1.8 }}
            className="font-serif text-primary text-[10px] uppercase tracking-[0.4em] mb-4"
          >
            Our Wedding Invitation
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={isOpen ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 2 }}
            className="font-serif text-4xl text-[#333] mb-4 text-balance"
          >
            {couple.name1} <span className="text-xl">&</span> {couple.name2}
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={isOpen ? { scaleX: 1 } : {}}
            transition={{ delay: 2.2, duration: 1 }}
            className="h-px w-20 bg-primary/40" 
          />
        </motion.div>

        {/* LEFT FLAP */}
        <motion.div
          initial={{ rotateY: 0 }}
          animate={isOpen ? { rotateY: -110 } : { rotateY: 0 }}
          transition={{ type: "spring", stiffness: 40, damping: 20, delay: 0.8 }}
          style={{ originX: "left", clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
          className="absolute inset-y-0 left-0 w-1/2 bg-linear-to-r from-[#EFEDE3] to-[#E5E2D5] z-30 border-r border-black/5 shadow-2xl"
        />

        {/* RIGHT FLAP */}
        <motion.div
          initial={{ rotateY: 0 }}
          animate={isOpen ? { rotateY: 110 } : { rotateY: 0 }}
          transition={{ type: "spring", stiffness: 40, damping: 20, delay: 0.8 }}
          style={{ originX: "right", clipPath: "polygon(100% 0, 0 50%, 100% 100%)" }}
          className="absolute inset-y-0 right-0 w-1/2 bg-linear-to-l from-[#EFEDE3] to-[#E5E2D5] z-30 border-l border-black/5 shadow-2xl"
        />

        {/* BOTTOM FLAP */}
        <div 
          className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-[#F5F3EF] to-[#EBE9E4] z-30 border-t border-black/5 shadow-inner"
          style={{ clipPath: "polygon(0 100%, 50% 0, 100% 100%)" }}
        />

        {/* TOP FLAP (HINGE AT TOP) */}
        <motion.div
          initial={{ rotateX: 0 }}
          animate={isOpen ? { rotateX: 170 } : { rotateX: 0 }}
          transition={{ type: "spring", stiffness: 40, damping: 20, delay: 0.1 }}
          style={{ originY: "top", clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
          className="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-[#E0D7C1] to-[#CFC4AA] z-40 border-b border-black/10 shadow-lg"
        >
          {/* Back side of the top flap (visible when opened) */}
          <div className="absolute inset-0 bg-linear-to-t from-[#E8E1D1] to-[#D9CDB8] opacity-60" />
        </motion.div>

        {/* WAX SEAL */}
        <motion.div
          initial={{ scale: 1, rotate: 0 }}
          animate={isOpen ? { scale: 0, opacity: 0, y: -100, rotate: 45 } : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "backIn" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 flex items-center justify-center p-4 border-2 border-dashed border-primary/20 rounded-full"
        >
          <div className="w-16 h-16 rounded-full bg-[#B32D2D] shadow-[0_5px_15px_rgba(179,45,45,0.4)] border-4 border-[#9C2525] flex items-center justify-center relative group">
            <span className="text-white font-serif text-lg font-bold select-none drop-shadow-md">
              {couple.name1[0]}{couple.name2[0]}
            </span>
            {/* Wax texture */}
            <div className="absolute inset-0 rounded-full bg-linear-to-br from-white/20 via-transparent to-black/20 pointer-events-none" />
          </div>
        </motion.div>

        {/* TEXT PROMPTS */}
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              exit={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              transition={{ duration: 0.5 }}
              className="absolute bottom-[-120px] left-1/2 -translate-x-1/2 w-full text-center space-y-4"
            >
              <div className="flex flex-col items-center gap-2">
                <p className="text-primary font-sans text-[10px] uppercase tracking-[0.5em] font-medium">
                  Tap to unveil
                </p>
                <div className="h-px w-12 bg-primary/30 animate-pulse" />
              </div>
              <p className="text-[#333] font-serif italic text-xl opacity-90 tracking-wide">
                This invitation is exclusive for you
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>
    </div>
  );
}
