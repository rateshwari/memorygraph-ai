"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

interface MemoryModalProps {
  memory: any;
  onClose: () => void;
}

export default function MemoryModal({
  
  memory,
  onClose,
}: MemoryModalProps) {
  useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose();
    }
  };

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };
}, [onClose]);
  return (
    <AnimatePresence>
      {memory && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
          />

          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.3 }}
            className="
              fixed
              top-1/2
              left-1/2
              -translate-x-1/2
              -translate-y-1/2
              w-[700px]
              bg-white
              p-10
              shadow-2xl
              z-50
            "
          >
            <p className="text-sm text-slate-400">
              {memory.year}
            </p>

            <h2 className="font-serif text-5xl text-[#111] mt-3">
              {memory.title}
            </h2>

            <p className="text-slate-400 mt-4">
              {memory.subtitle}
            </p>

            <div className="mt-8">
              <span className="uppercase tracking-[0.25em] text-sm text-[#89956D]">
                {memory.type || memory.category}
              </span>
            </div>

            <div className="border-t mt-10 pt-8">
              <p className="uppercase tracking-[0.25em] text-xs text-[#89956D] mb-4">
                AI Insight
              </p>

              <p className="text-lg text-slate-600 leading-relaxed">
                This memory strongly connects with your interests in AI,
                design, user experience, and product thinking.
              </p>
            </div>

            <div className="border-t mt-8 pt-8">
              <p className="uppercase tracking-[0.25em] text-xs text-[#89956D] mb-4">
                Related Memories
              </p>

              <div className="flex gap-3 flex-wrap">
                <span className="border px-3 py-2 text-sm">
                  AI
                </span>

                <span className="border px-3 py-2 text-sm">
                  UX
                </span>

                <span className="border px-3 py-2 text-sm">
                  Product Design
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="
                mt-10
                border
                px-6
                py-3
                hover:bg-[#89956D]
                hover:text-white
                transition
              "
            >
              Close
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}