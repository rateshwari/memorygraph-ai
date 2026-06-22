"use client";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import { useEffect, useState } from "react";
import { saveMemory } from "@/lib/memories";
import { supabase } from "@/lib/supabase";



export default function Home() {
  const login = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: "http://localhost:3000",
      },
    });
  };
  const [user, setUser] = useState<any>(null);
  useEffect(() => {
  const getUser = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    setUser(user);
  };

  getUser();
}, []);

const saveDemoMemory = async () => {
  if (!user) return;

  await saveMemory(
    {
      year: "2025",
      title: "MemoryGraph AI",
      subtitle: "Digital Identity Platform",
      type: "Project",
    },
    user.id
  );

  alert("Memory saved!");
};

  return (
    <>
      <Navbar />

      <main className="min-h-screen flex items-center justify-center px-8">
        {user ? (
  <div className="mb-8">
    <p className="text-[#89956D] text-lg">
      Welcome, {user.user_metadata.full_name}
    </p>

    <p className="text-slate-400 text-sm mt-2">
      {user.email}
    </p>
    <button
  onClick={saveDemoMemory}
  className="mt-4 px-5 py-3 bg-[#89956D] text-white"
>
  Save Demo Memory
</button>
  </div>
  
) : (
  <button
    onClick={login}
    className="px-6 py-4 bg-[#89956D] text-white"
  >
    Sign in with Google
  </button>
)}
        <FadeIn>
  <section className="max-w-6xl text-center -mt-10">
    <p className="uppercase tracking-[0.45em] text-[#C98A72] text-sm mb-8">
      Introducing
    </p>

    <h1 className="font-serif text-[6.5rem] leading-[0.95] text-[#111111]">
      Your digital identity,
    </h1>

    <h1 className="font-serif italic text-[6.5rem] leading-[0.9] text-[#89956D] mb-10">
      perfectly remembered.
    </h1>

    <p className="text-[2rem] leading-relaxed text-slate-500 max-w-3xl mx-auto">
      A private, intelligent archive of your academic and
      professional journey.
    </p>

    <Link
  href="/upload"
  className="mt-16 inline-block px-20 py-5 border border-[#B2B89C] uppercase tracking-[0.35em] text-[#7F8C69] transition-all duration-300 hover:bg-[#7F8C69] hover:text-white hover:scale-105"
>
  Get Started
</Link>

  </section>
  </FadeIn>
</main>
    </>
  );
}