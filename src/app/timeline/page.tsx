"use client";

import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import MemoryModal from "@/components/MemoryModal";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { getMemories } from "@/lib/memories";


export default function TimelinePage() {
  const [selectedMemory, setSelectedMemory] = useState<any>(null);
  const [memories, setMemories] = useState<any[]>([]);
  useEffect(() => {
  const loadMemories = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const data = await getMemories(user.id);

    const positionedMemories = data.map((item, index) => ({
      ...item,
      top: index % 2 === 0 ? "120px" : "330px",
      left: `${150 + index * 400}px`,
      rotate: index % 2 === 0 ? "-2deg" : "2deg",
      color: [
        "#89956D",
        "#D59A78",
        "#8A8F6F",
        "#7C95B4",
      ][index % 4],
    }));

    setMemories(positionedMemories);
  };

  loadMemories();
}, []);
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#FCFCFA]">

        <div className="pt-10 text-center">
          <p className="uppercase tracking-[0.3em] text-sm text-slate-400">
            Timeline
          </p>

          <p className="text-[#89956D] text-lg italic mt-2">
            Rateshwari Shakthivel
          </p>

          <p className="text-[#89956D] italic mt-2">
            2022 to 2026
          </p>
        </div>

       <section className="relative h-[650px] overflow-hidden border-y border-[#E9E4DE]">

  <motion.div

  drag="x"
  dragConstraints={{
  left: -(memories.length * 400),
  right: 0,
}}
  dragElastic={0.1}
  dragMomentum={true}
  className="
  relative
  h-full
  cursor-grab
  active:cursor-grabbing
"
style={{
  width: `${memories.length * 400 + 400}px`,
}}
>


  
            

          {/* background years */}

          <div className="absolute left-[50px] top-[35%] text-[240px] font-serif text-black/[0.015] pointer-events-none select-none">
  2022
</div>

<div className="absolute left-[850px] top-[45%] text-[240px] font-serif text-black/[0.015] pointer-events-none select-none">
  2024
</div>

<div className="absolute left-[1250px] top-[60%] text-[240px] font-serif text-black/[0.015] pointer-events-none select-none">
  2025
</div>
          {/* vertical lines */}

        <div className="absolute left-[270px] top-10 h-[760px] w-px bg-black/5" />

<div className="absolute left-[1070px] top-10 h-[760px] w-px bg-black/5" />
          {memories.map((memory, index) => (
            <motion.div
            onClick={() => setSelectedMemory(memory)}
            key={memory.id}
  whileTap={{ scale: 0.98 }}
  
              initial={{
  opacity: 0,
  y: 80,
}}

whileInView={{
  opacity: 1,
  y: 0,
}}

viewport={{
  once: true,
  amount: 0.3,
}}
style={{
  opacity: 1,
  top: memory.top,
                left: memory.left,
                rotate: memory.rotate,
}}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
              }}
             whileHover={{
  y: -12,
  rotate: 0,
  scale: 1.03,
}}
              className="absolute w-[235px] bg-white p-5 border border-[#F3F3EE] backdrop-blur-sm shadow-[0_20px_40px_rgba(0,0,0,0.04)]"


          
            >
             <div className="h-20 bg-[#F7F7F4] border border-[#F1F1EE] mb-5" />

              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-5xl leading-none">
                  {memory.year}
                </h3>
              </div>

              <h2 className="font-serif text-[26px] leading-tight mb-2">
                {memory.title}
              </h2>

              <p className="text-gray-400 text-sm mb-5">
                {memory.subtitle}
              </p>

              <span
  className="px-3 py-1 text-[11px] uppercase tracking-[0.25em] border"
  style={{
    color: memory.color,
    borderColor: memory.color,
  }}
>
  {memory.type}
</span>
            </motion.div>
          ))}
          </motion.div>
        </section>

        <div className="flex justify-center gap-4 py-6">
          <div className="w-2 h-2 rounded-full bg-[#89956D]" />
<div className="w-2 h-2 rounded-full bg-[#D59A78]" />
<div className="w-2 h-2 rounded-full bg-[#7C95B4]" />
<div className="w-2 h-2 rounded-full bg-[#8A8F6F]" />
        </div>

       <p className="text-center text-[#D1D1CB] italic text-sm pb-6">
  Your digital identity, perfectly remembered.
</p>

<MemoryModal
  memory={selectedMemory}
  onClose={() => setSelectedMemory(null)}
/>

      </main>
    </>
  );
}