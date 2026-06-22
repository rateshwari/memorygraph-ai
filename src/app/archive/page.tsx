import Navbar from "@/components/Navbar";
import { FileText, Award, Folder } from "lucide-react";
import FadeIn from "@/components/FadeIn";

const documents = [
  {
    title: "Resume.pdf",
    type: "Resume",
    date: "June 2026",
    icon: "resume",
  },
  {
    title: "Google UX Certificate.pdf",
    type: "Certificate",
    date: "May 2026",
    icon: "certificate",
  },
  {
    title: "AI Project Report.pdf",
    type: "Project",
    date: "April 2026",
    icon: "project",
  },
];

export default function ArchivePage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen px-24 py-20">
        <p className="uppercase tracking-[0.3em] text-slate-400 text-sm mb-6">
          Archive
        </p>

        <h1 className="font-serif text-7xl text-[#111] mb-16">
          Your memory graph.
        </h1>
        <div className="flex items-end gap-24 mb-24">
  <div>
    <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
      Documents
    </p>
    <h3 className="font-serif text-5xl text-[#111] mt-2">3</h3>
  </div>

  <div>
    <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
      Skills
    </p>
    <h3 className="font-serif text-5xl text-[#111] mt-2">12</h3>
  </div>

  <div>
    <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
      Certificates
    </p>
    <h3 className="font-serif text-5xl text-[#111] mt-2">1</h3>
  </div>
</div>

        <div className="grid grid-cols-3 gap-8">
          {documents.map((doc) => (
            <FadeIn key={doc.title}>

            
            <div
              key={doc.title}
              className="
bg-white
border
border-gray-200
border-t-2
border-t-[#89956D]/20
p-10
min-h-[340px]
transition-all
duration-500
hover:-translate-y-3
hover:shadow-[0_30px_70px_rgba(0,0,0,0.08)]
cursor-pointer
"
            >
              <div className="mb-6">
  {doc.icon === "resume" && (
    <FileText
      size={42}
      className="text-[#89956D]"
    />
  )}

  {doc.icon === "certificate" && (
    <Award
      size={42}
      className="text-[#89956D]"
    />
  )}

  {doc.icon === "project" && (
    <Folder
      size={42}
      className="text-[#89956D]"
    />
  )}
</div>

              <h2 className="font-serif text-3xl mb-2">
                {doc.title}
              </h2>

              <p className="text-slate-500">
                {doc.type}
              </p>
              <div className="flex gap-2 mt-5">
  <span className="
px-3
py-1
text-xs
bg-[#F7F8F4]
rounded-full
text-[#89956D]
border
border-[#E8ECDD]
">
    Extracted
  </span>

  <span className="
px-3
py-1
text-xs
bg-[#F7F8F4]
rounded-full
text-[#89956D]
border
border-[#E8ECDD]
">
    Indexed
  </span>
</div>

              <p className="text-sm text-slate-400 mt-8">
                
                Uploaded {doc.date}
              </p>
            </div>
            </FadeIn>
          ))}
        </div>
      </main>
    </>
  );
}