import React from "react";
import { Sparkles, Brain, Eye, Clock, Zap } from "lucide-react";

interface AboutSectionProps {
  darkMode: boolean;
}

export default function AboutSection({ darkMode }: AboutSectionProps) {
  const skillCards = [
    {
      icon: <Brain className="w-5 h-5 text-purple-500" />,
      title: "Creative Thinking",
      desc: "Translating messy thoughts into structured core graphic brand concepts that click instantly."
    },
    {
      icon: <Eye className="w-5 h-5 text-pink-500" />,
      title: "Attention to Detail",
      desc: "Perfect margins, kerning parameters, balanced color metrics, and surgical layouts."
    },
    {
      icon: <Clock className="w-5 h-5 text-amber-500" />,
      title: "Time Management",
      desc: "Adhering strictly to pipeline stages, rendering timelines, and quick digital handoffs."
    },
    {
      icon: <Zap className="w-5 h-5 text-emerald-500" />,
      title: "Fast Delivery",
      desc: "High velocity iterations without compromising graphic asset fidelity."
    }
  ];

  return (
    <section
      id="about"
      className="py-24 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center md:text-left mb-16">
          <span className="text-xs font-bold uppercase tracking-widest block mb-3 text-[#FF9B71]">
            My Philosophy
          </span>
          <h2 className={`font-sans text-4xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Creating Visual Stories Through Design & Code
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Block - Elegant Workspace Mockup */}
          <div className="lg:col-span-5 relative group">
            {/* Soft backdrop blur card */}
            <div className="absolute -inset-2 rounded-[2rem] bg-linear-to-tr from-[#E0D7FF] via-[#FFD6E8] to-[#FFE8D6] opacity-60 dark:from-purple-900/40 dark:via-pink-900/20 dark:to-orange-900/20 blur-xl transition duration-500 group-hover:opacity-85 pointer-events-none" />
            
            <div className={`relative rounded-[2rem] overflow-hidden shadow-xl border-4 ${
              darkMode ? "border-purple-950/40 bg-slate-900" : "border-white bg-white shadow-purple-100"
            }`}>
              <img
                src="https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=700&h=800&q=80"
                alt="Creative Workspace"
                className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 right-4 p-5 rounded-[1.5rem] bg-white/40 backdrop-blur-md border border-white/50 text-slate-800 dark:text-purple-100 dark:bg-slate-950/50 dark:border-white/10">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#7C5D99] dark:text-[#FF9B71]">Designer Mood</span>
                <p className={`text-xs italic font-serif mt-1 ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>"Simplicity is the ultimate sophistication. I design high-vibe spaces for modern digital products."</p>
              </div>
            </div>
          </div>

          {/* Right Block - Graphic text content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h3 className={`font-sans text-2xl sm:text-3xl font-bold mb-6 tracking-tight leading-tight ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
              I'm a passionate Full Stack Developer and Graphic Designer who enjoys creating responsive websites, modern user interfaces, and scalable web applications.
            </h3>
            
            <p className={`text-base sm:text-lg leading-relaxed mb-6 ${darkMode ? "text-purple-100/70" : "text-[#6B5A78]"}`}>
              I specialize in the MERN Stack and combine technical expertise with creative design to build digital experiences that are both functional and visually engaging. I'm always eager to learn, collaborate, and turn innovative ideas into impactful solutions.
            </p>

            <div className="mb-8">
              <span className="font-mono text-sm uppercase tracking-widest px-4 py-1.5 bg-[#FF9B71]/10 border border-[#FF9B71]/20 text-[#FF9B71] dark:text-orange-400 rounded-lg font-extrabold inline-block">
                Design. Code. Create.
              </span>
            </div>

            {/* Grid of four professional skill metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skillCards.map((card, idx) => (
                <div
                  key={idx}
                  className={`p-5 rounded-[1.5rem] border transition-all duration-300 ${
                    darkMode
                      ? "bg-purple-950/30 border-purple-900/30 hover:bg-purple-950/50"
                      : "bg-white/40 backdrop-blur-md border-white/50 shadow-xs hover:shadow-md hover:bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      darkMode ? "bg-slate-900 border border-purple-950/40" : "bg-[#E0D7FF]/40 border border-[#E0D7FF]/60"
                    }`}>
                      {card.icon}
                    </div>
                    <span className={`font-sans font-bold text-sm tracking-tight ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                      {card.title}
                    </span>
                  </div>
                  <p className={`text-xs ml-12 leading-relaxed ${darkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
