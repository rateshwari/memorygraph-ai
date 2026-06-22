import Navbar from "@/components/Navbar";
import FadeIn from "@/components/FadeIn";
import UploadZone from "@/components/UploadZone";
import Link from "next/link";
export default function UploadPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen px-24 pt-40">
        <FadeIn>
          <p className="uppercase tracking-[0.4em] text-slate-400 text-sm mb-6">
            Upload
          </p>

          <h1 className="font-serif text-[5.5rem] leading-none mb-8">
            Add to your{" "}
            <span className="italic text-[#89956D]">
              archive
            </span>
          </h1>

          <UploadZone />
        </FadeIn>
      </main>
    </>
  );
}