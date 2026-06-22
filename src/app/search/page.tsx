"use client";

import Navbar from "@/components/Navbar";
import { Search } from "lucide-react";


import { motion } from "framer-motion";
import MemoryModal from "@/components/MemoryModal";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { getMemories } from "@/lib/memories";

const suggestions = [
  {
    label: "Show my AI projects",
    value: "AI",
  },
  {
    label: "Find my certificates",
    value: "certificate",
  },
  {
    label: "What did I build in 2025?",
    value: "2025",
  },
];


export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [selectedMemory, setSelectedMemory] = useState<any>(null);
const [results, setResults] = useState<any[]>([]);
  const filteredResults = results.filter((item) =>
  (
    (item.title || "") +
    " " +
    (item.subtitle || "") +
    " " +
    (item.type || "") +
    " " +
    (item.year || "")
  )
    .toLowerCase()
    .includes(query.toLowerCase())
);
useEffect(() => {
  const loadMemories = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const data = await getMemories(user.id);

    setResults(data);
  };

  loadMemories();
}, []);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#FCFCFA] px-24 pt-20">
        <div className="text-center mb-20">
          <p className="uppercase tracking-[0.35em] text-sm text-slate-400 mb-6">
            Semantic Search
          </p>

          <h1 className="font-serif text-7xl text-[#111] mb-8">
            Ask your memories.
          </h1>

          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Search your entire academic and professional journey using natural
            language.
          </p>
        </div>

        <motion.div

  initial={false}
  whileHover={{
    y: -4,
    boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
  }}


          className="max-w-4xl mx-auto bg-white border border-[#ECEAE4] px-8 py-8 shadow-[0_20px_60px_rgba(0,0,0,0.05)]"
        >
          <div className="flex items-center gap-5">
            <Search
              size={28}
              className="text-[#89956D]"
            />

            <input
  type="text"
  value={query}
  onChange={(e) => setQuery(e.target.value)}
  placeholder="Show my AI projects..."
  className="w-full bg-transparent outline-none text-3xl font-serif text-[#111] placeholder:text-slate-300"
/>
          </div>
        </motion.div>

        <div className="mt-16 flex justify-center gap-4 flex-wrap">
          {suggestions.map((item) => (
            <button
              key={item.label}
onClick={() => setQuery(item.value)}
              className="px-5 py-3 border border-[#E6E5E0] text-slate-500 hover:border-[#89956D] hover:text-[#89956D] transition"
            >
              {item.label}
            </button>
          ))}
        </div>

        {query.trim() !== "" && (
          <>
            <p className="text-center uppercase tracking-[0.3em] text-sm text-slate-400 mt-16 mb-8">
              AI Retrieved Memories
            </p>

            <div className="max-w-4xl mx-auto space-y-5">
              {filteredResults.map((result, index) => (
                
                
                <motion.div
  key={result.id}
  onClick={() => setSelectedMemory(result)}
  initial={false}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  whileHover={{
                    y: -4,
                    boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
                  }}
                  className="bg-white border border-[#ECEAE4] p-7 flex justify-between items-center cursor-pointer"
                >
                  <div>
                    <p className="text-sm text-slate-400 mb-1">
                      {result.year}
                    </p>

                    <h3 className="font-serif text-3xl text-[#111]">
                      {result.title}
                    </h3>

                    <p className="text-slate-400 mt-2">
                      {result.subtitle}
                    </p>
                  </div>
                 
                  <span className="uppercase tracking-[0.25em] text-sm text-[#89956D]">
                    {result.type}
                  </span>
                </motion.div>
              ))}
              {filteredResults.length === 0 && (
  <div className="text-center py-16">
    <p className="font-serif text-3xl text-[#111]">
      No memories found.
    </p>

    <p className="text-slate-400 mt-4">
      Try searching for projects, certificates, skills, or years.
    </p>
  </div>
)}
            </div>
          </>
        )}

        <p className="text-center mt-24 text-sm tracking-[0.3em] text-slate-300">
          PRESS ⌘ K TO SEARCH
        </p>
        <MemoryModal
  memory={selectedMemory}
  onClose={() => setSelectedMemory(null)}
/>
      </main>
    </>
  );
}