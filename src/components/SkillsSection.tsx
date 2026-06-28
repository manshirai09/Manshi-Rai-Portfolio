import React from "react";
import { Sparkles, Figma, Award, Paintbrush } from "lucide-react";

interface SkillsSectionProps {
  darkMode: boolean;
}

export default function SkillsSection({ darkMode }: SkillsSectionProps) {
  const categories = [
    {
      title: "Development Expertise",
      items: [
        "React.js Development",
        "Node.js & Express.js",
        "MongoDB Database",
        "REST API Development",
        "JWT Authentication",
        "Responsive Web Development"
      ]
    },
    {
      title: "Design Expertise",
      items: [
        "UI/UX Design",
        "Brand Identity Design",
        "Social Media Design",
        "Logo Design",
        "Motion Graphics",
        "Typography & Layout"
      ]
    },
    {
      title: "Other Core Skills",
      items: [
        "Problem Solving",
        "API Integration",
        "Git Version Control",
        "Responsive Design",
        "Client Communication",
        "Team Collaboration"
      ]
    }
  ];

  const progressBars = [
    { label: "Frontend Development (React.js)", value: 90, color: "from-purple-400 to-pink-400" },
    { label: "Backend Development (Node.js & Express.js)", value: 90, color: "from-pink-400 to-rose-400" },
    { label: "REST API Development", value: 92, color: "from-rose-400 to-peach-300" },
    { label: "MongoDB Database Design", value: 88, color: "from-violet-400 to-purple-400" },
    { label: "Git & Deployment", value: 95, color: "from-indigo-400 to-pink-400" },
    { label: "UI/UX Design", value: 90, color: "from-purple-400 to-pink-400" },
    { label: "Brand Identity & Graphic Design", value: 94, color: "from-pink-400 to-rose-400" },
    { label: "Responsive Web Design", value: 96, color: "from-rose-400 to-peach-300" },
    { label: "Video Editing & Typography", value: 96, color: "from-violet-400 to-purple-400" }
  ];

  const toolsList = [
    { name: "React.js", level: "Advance", color: "#61DAFB" },
    { name: "JavaScript (ES6+)", level: "Advanced", color: "#F7DF1E" },
    { name: "Node.js", level: "Advanced", color: "#339933" },
    { name: "Express.js", level: "Advanced", color: "#000000" },
    { name: "MongoDB", level: "Advanced", color: "#47A248" },
    { name: "Git & GitHub", level: "Advanced", color: "#F05032" },
    { name: "MS Office", level: "Advanced", color: "#D83B01" },
    { name: "Canva", level: "Expert", color: "#00C4CC" },
    { name: "Figma", level: "Advance", color: "#F24E1E" },
    { name: "Photoshop", level: "Intermediate", color: "#31A8FF" },
    { name: "CorelDraw", level: "Intermediate", color: "#009B72" },
    { name: "Capcut", level: "Intermediate", color: "#000000" },
    { name: "Wondershare Filmora", level: "Intermediate", color: "#00B0FF" },
    { name: "Adobe Photoshop", level: "Intermediate", color: "#31A8FF" },
    { name: "Adobe Illustrator", level: "Intermediate", color: "#FF9A00" }
  ];

  return (
    <section
      id="skills"
      className="py-24 relative overflow-hidden"
    >
      {/* Background shape */}
      <div className="absolute top-[20%] right-[-10%] w-80 h-80 rounded-full bg-[#FFE8D6]/10 dark:bg-pink-900/5 blur-3xl animate-float pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-5%] w-72 h-72 rounded-full bg-[#E0D7FF]/15 dark:bg-purple-900/5 blur-3xl animate-float-reverse pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest block mb-3 text-[#FF9B71]">
            My Creative Arsenal
          </span>
          <h2 className={`font-sans text-4xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Skills &amp; Software Ecosystem
          </h2>
        </div>

        {/* 2-Column Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Glassmorphic Cards of Competencies */}
          <div className="lg:col-span-12 xl:col-span-6 flex flex-col gap-6">
            <h3 className={`font-sans text-xl sm:text-2xl font-bold mb-2 ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
              Professional Competencies
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {categories.map((cat, i) => (
                <div
                  key={i}
                  className={`p-6 rounded-[1.5rem] border ${
                    darkMode
                      ? "bg-slate-900/50 border-purple-950/80 glass-panel-dark shadow-md"
                      : "bg-white/40 border-white/50 glass-panel-light shadow-xs"
                  } hover:scale-[1.02] transition-transform duration-300`}
                >
                  <span className={`block font-sans font-bold text-xs tracking-wider uppercase mb-4 ${
                    darkMode ? "text-pink-300" : "text-[#7C5D99]"
                  }`}>
                    {cat.title}
                  </span>
                  <ul className="flex flex-col gap-2">
                    {cat.items.map((item, id) => (
                      <li key={id} className="flex items-start gap-2">
                        <span className="text-[#FF9B71] mt-1.5 leading-none text-[10px]">✦</span>
                        <span className={`text-xs font-medium ${darkMode ? "text-purple-200/80" : "text-[#6B5A78]"}`}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Micro badges for tools */}
            <div className={`mt-4 p-6 rounded-[1.5rem] border ${
              darkMode ? "bg-purple-950/25 border-purple-900/30" : "bg-white/40 border-white/50"
            }`}>
              <div className="flex items-center gap-2 mb-4">
                <Paintbrush className="w-4 h-4 text-[#7C5D99]" />
                <span className={`font-sans text-sm font-bold ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                  Tools &amp; Hardware Core:
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {toolsList.map((tool, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold ${
                      darkMode
                        ? "bg-slate-900/80 border-purple-950 text-purple-200"
                        : "bg-white border-white text-slate-700 shadow-xs"
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: tool.color }} />
                    <span>{tool.name}</span>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-sm capitalize font-medium ${
                      darkMode ? "bg-slate-950 text-purple-300/60" : "bg-[#FFE8D6] text-[#7C5D99]"
                    }`}>
                      {tool.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Animated Progress Bars */}
          <div className="lg:col-span-12 xl:col-span-6 flex flex-col gap-8">
            <div>
              <h3 className={`font-sans text-xl sm:text-2xl font-bold mb-2 ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                Performance &amp; Execution Levels
              </h3>
              <p className={`text-xs ${darkMode ? "text-purple-300/55" : "text-slate-500"}`}>
                Visualizing internal creative expertise and industry benchmark standards.
              </p>
            </div>

            <div className="flex flex-col gap-5.5">
              {progressBars.map((bar, index) => (
                <div key={index} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs font-bold font-sans tracking-wide">
                    <span className={darkMode ? "text-purple-200" : "text-[#6B5A78]"}>
                      {bar.label}
                    </span>
                    <span className={darkMode ? "text-pink-300" : "text-[#7C5D99]"}>
                      {bar.value}%
                    </span>
                  </div>
                  {/* Outer container */}
                  <div className={`w-full h-3 rounded-full overflow-hidden p-[1px] ${
                    darkMode ? "bg-slate-950 border border-purple-950" : "bg-white border border-white"
                  }`}>
                    {/* Inner progress */}
                    <div
                      className={`h-full rounded-full bg-linear-to-r ${bar.color} transition-all duration-1000 ease-out`}
                      style={{ width: `${bar.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Design reference quote badge */}
            <div className={`mt-2 p-5 rounded-[1.5rem] border text-center ${
              darkMode ? "bg-linear-to-r from-purple-900/15 to-pink-900/10 border-purple-950" : "bg-white/40 border-white/50"
            }`}>
              <span className="text-[#FF9B71] font-serif text-2xl">“</span>
              <p className={`text-xs italic leading-relaxed mt-1 font-serif ${darkMode ? "text-purple-200/70" : "text-[#6B5A78]"}`}>
                Manshi Rai's design flow demonstrates complete authority over spatial layouts, color hierarchy, digital typography balances, and modern kinetic animations. Truly award levels.
              </p>
              <span className={`text-[10px] block mt-2 font-mono tracking-wider font-semibold ${
                darkMode ? "text-purple-300/40" : "text-[#7C5D99]/50"
              }`}>
                — CREATIVE FLUIDITY WEEKLY
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
