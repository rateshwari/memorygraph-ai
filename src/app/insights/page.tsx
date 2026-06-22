"use client";

import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

const insights = [
  {
    category: "Design Strength",
    text: "You repeatedly worked on UX and interface design projects.",
  },
  {
    category: "Emerging Skill",
    text: "AI and design appear together across multiple experiences.",
  },
  {
    category: "Career Signal",
    text: "Your strongest relationship is between AI, UX, and product thinking.",
  },
];

export default function InsightsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen px-24 py-16">
        

        <h1 className="font-serif text-7xl text-[#111] mb-10">
          What your memories reveal.
        </h1>

        <p className="text-slate-400 text-xl max-w-3xl mb-24">
          AI extracted patterns, skills, and relationships across your academic
          and professional journey.
        </p>

        <div className="grid grid-cols-3 gap-8">
          {insights.map((item, index) => (
            <motion.div
            whileHover={{
    y: -6,
    boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
  }}
  transition={{ duration: 0.3 }}
  key={item.category}
  initial={false}
  
  className="bg-white border border-gray-200 p-10 cursor-pointer transition-all duration-500"
>
              <p className="uppercase tracking-[0.2em] text-sm text-[#89956D] mb-6">
                {item.category}
              </p>

              <p className="font-serif text-3xl leading-relaxed text-[#111]">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </main>
    </>
  );
}