"use client"; // Must be the first line
import Hero from '../components/cinematic/Hero';
import IdentityTracker from '../components/IdentityTracker';
import GlassCard from '../components/ui/GlassCard';
import CoachChat from '../components/CoachChat'; // Import the new component

export default function Home() {
  const userVision = "Building a legacy of creativity and focus.";

  return (
    <main className="min-h-screen bg-background text-white selection:bg-accent-sky/30">
      <Hero vision={userVision} />

      <div className="max-w-5xl mx-auto px-6 -mt-24 relative z-30 space-y-10 pb-32">
        <div className="max-w-5xl mx-auto px-6 -mt-16 relative z-30 space-y-10 pb-32">
          <GlassCard>
            <span className="text-accent-sky text-[10px] uppercase tracking-[0.3em] font-bold opacity-70">Daily Pulse</span>
            <p className="text-3xl font-light mt-4 leading-relaxed italic text-white/90">
              "Listen more than you speak today."
            </p>
          </GlassCard>

          <GlassCard>
            <span className="text-gray-500 text-[10px] uppercase tracking-[0.3em] font-bold">Momentum</span>
            <div className="flex items-end gap-3 mt-4">
              <span className="text-7xl font-extralight tracking-tighter">12</span>
              <span className="text-sm text-gray-400 mb-3 uppercase tracking-widest">Days Aligned</span>
            </div>
          </GlassCard>
        </div>

        <div className="pt-10">
          <IdentityTracker />
        </div>
        
        {/* NEW INTERACTIVE COACH */}
        <CoachChat />
      </div>
    </main>
  );
}