"use client";
import Navbar from "@/components/Navbar";


import { motion } from "framer-motion";
import { useState } from "react";
import MemoryModal from "@/components/MemoryModal";

const nodes = [
  {
    title: "Memory AI",
    top: "50%",
    left: "50%",
    center: true,
    subtitle: "",
    delay: 0,
  },
  {
    title: "Resume",
    top: "38%",
    left: "20%",
    subtitle: "Document",
    delay: 0.4,
  },
  {
    title: "Google UX",
    top: "22%",
    left: "65%",
    subtitle: "Certificate",
    delay: 0.8,
  },
  {
    title: "AI Project",
    top: "78%",
    left: "30%",
    subtitle: "Project",
    delay: 1.2,
  },
  {
    title: "UI Skills",
    top: "72%",
    left: "78%",
    subtitle: "Skill",
    delay: 1.6,
  },
];
export default function GraphPage() {
  const [selectedMemory, setSelectedMemory] = useState(null);
  return (
    <>
      <Navbar />

      <main className="min-h-screen px-24 py-20">
        

<h1 className="font-serif text-7xl text-[#111] mb-16">
  Connected memories.
</h1>
        <p className="text-slate-400 text-lg mb-8">
  AI discovered relationships between your experiences.
</p>

        <div className="relative h-[500px] border border-gray-200 bg-[#FCFCFA] overflow-hidden">

         <svg
  className="absolute inset-0 w-full h-full pointer-events-none"
>
  <defs>
    <filter id="glow">
      <feGaussianBlur stdDeviation="4" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  {/* Resume → Memory AI */}
  <line
    x1="22%"
    y1="44%"
    x2="46%"
    y2="54%"
    stroke="#97A47A"
    strokeWidth="3"
    strokeLinecap="round"
    filter="url(#glow)"
  />

  {/* Google UX → Memory AI */}
  <line
    x1="61%"
    y1="31%"
    x2="54%"
    y2="44%"
    stroke="#97A47A"
    strokeWidth="3"
    strokeLinecap="round"
    filter="url(#glow)"
  />

  {/* AI Project → Memory AI */}
  <line
    x1="37%"
    y1="71%"
    x2="46%"
    y2="57%"
    stroke="#97A47A"
    strokeWidth="3"
    strokeLinecap="round"
    filter="url(#glow)"
  />

  {/* UI Skills → Memory AI */}
  <line
    x1="73%"
    y1="71%"
    x2="55%"
    y2="58%"
    stroke="#97A47A"
    strokeWidth="3"
    strokeLinecap="round"
    filter="url(#glow)"
  />
</svg>

          {nodes.map((node) => (
  <motion.div
    key={node.title}
    onClick={() => setSelectedMemory(node)}
    whileTap={{ scale: 0.96 }}
    whileHover={{
  scale: 1.1,
  boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
}}
    animate={
  node.center
    ? {
        y: [0, -8, 0],
        boxShadow: [
          "0 0 0 rgba(137,149,109,0.2)",
          "0 0 30px rgba(137,149,109,0.5)",
          "0 0 0 rgba(137,149,109,0.2)",
        ],
      }
    : {
        y: [0, -5, 0],
      }
}
   transition={{
  duration: node.center ? 3 : 5,
  repeat: Infinity,
  ease: "easeInOut",
  delay: node.delay,
}}
    
    className={`
  absolute
  -translate-x-1/2
  -translate-y-1/2
  ${node.center ? "w-44 h-44" : "w-40 h-40"}
      rounded-full
      border
      flex
      items-center
      justify-center
      transition-all
      duration-500
      cursor-pointer
      ${
        node.center
          ? "bg-[#89956D] text-white border-[#89956D] shadow-xl scale-110"
          : "bg-white border-[#D8DDCF] text-[#111]"
      }
    `}

    style={{
      top: node.top,
      left: node.left,
    }}
  >

  
             <div className="text-center">
  <h2 className="font-serif text-2xl">
    {node.title}
  </h2>

  {!node.center && (
    <p className="text-xs uppercase tracking-[0.2em] text-slate-400 mt-2">
      {node.subtitle}
    </p>
  )}
</div>
            </motion.div>
          ))}
        </div>
        <MemoryModal
  memory={selectedMemory}
  onClose={() => setSelectedMemory(null)}
/>
      </main>
    </>
  );
}