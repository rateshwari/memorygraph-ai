"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import { supabase } from "@/lib/supabase";
import { saveMemory } from "@/lib/memories";

export default function UploadZone() {
  const [files, setFiles] = useState<File[]>([]);
  const [year, setYear] = useState("");
const [title, setTitle] = useState("");
const [subtitle, setSubtitle] = useState("");
const [type, setType] = useState("");

const handleSave = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    alert("Please login first.");
    return;
  }

  await saveMemory(
    {
      year,
      title,
      subtitle,
      type,
    },
    user.id
  );

  alert("Memory saved successfully!");
};

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles((prev) => [...prev, ...acceptedFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } =
    useDropzone({
      onDrop,
      multiple: true,
      accept: {
        "application/pdf": [".pdf"],
        "image/*": [],
      },
    });

  return (
    <div
      {...getRootProps()}
     className={`
        group
  h-[500px]
  border
border-2 border-dashed
  rounded-sm
  flex
  flex-col
  justify-center
  items-center
  cursor-pointer
  transition-all
  duration-500
  transform
  hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)]
hover:-translate-y-1
  ${
    isDragActive
      ? "border-[#89956D] bg-[#f8f9f4]"
      : "border-gray-200"
  }
`}
    >
      <input {...getInputProps()} />
      <Upload
  className="text-[#89956D] mb-8 transition-transform duration-500"
/>

      <h2 className="font-serif text-6xl text-[#111] mb-4">
        Drop your journey here.
      </h2>
      

      <p className="text-slate-400 text-2xl mb-8">
        <div className="w-full max-w-xl space-y-4 mb-8">
  <input
    placeholder="Year"
    value={year}
    onChange={(e) => setYear(e.target.value)}
    className="w-full border p-3"
  />

  <input
    placeholder="Title"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    className="w-full border p-3"
  />

  <input
    placeholder="Subtitle"
    value={subtitle}
    onChange={(e) => setSubtitle(e.target.value)}
    className="w-full border p-3"
  />

  <input
    placeholder="Type"
    value={type}
    onChange={(e) => setType(e.target.value)}
    className="w-full border p-3"
  />
</div>
        Resumes, Certificates, Project PDFs.
      </p>
      <motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
  <Link
    href="/archive"
    className="border border-[#89956D] px-8 py-3 uppercase tracking-[0.3em] text-[#89956D] transition-all duration-300 hover:bg-[#89956D] hover:text-white inline-block"
  >
    Browse Files
  </Link>
  <button
  onClick={handleSave}
  className="mt-6 bg-[#89956D] text-white px-8 py-3 uppercase tracking-[0.25em]"
>
  Save Memory
</button>
</motion.div>

      {files.length > 0 && (
        <div className="mt-8 text-center">
          <p className="text-sm text-slate-500 mb-3">
            Uploaded Files
          </p>

          {files.map((file) => (
            <div
  key={file.name}
  className="mt-2 px-4 py-2 bg-[#F7F8F4] rounded border"
>
  {file.name}
</div>


          ))}
        </div>
      )}
    </div>
  );
}