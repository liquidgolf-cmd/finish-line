"use client"; // This must be here for animations to work
import { motion } from 'framer-motion'; // This is the missing line!

export default function Hero({ vision }: { vision: string }) {
  return (
    <div className="relative h-[70vh] w-full flex flex-col justify-end pb-40 p-12 overflow-hidden bg-zinc-900"> 
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-50"
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10" />
      
      {/* The Animated Text Container */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="z-20 max-w-4xl"
      >
        <span className="text-accent-sky text-xs uppercase tracking-[0.5em] mb-4 block font-bold opacity-80">The Vision</span>
        <h1 className="text-5xl md:text-7xl font-extralight text-white leading-[1.1] tracking-tight italic">
          {vision}
        </h1>
      </motion.div>
    </div>
  );
}