import React, { useState, useEffect } from "react";
import { BookOpen, Users, FlaskConical, Library, ArrowRight } from "lucide-react";
import Navbar from "../components/Navbar";

export default function Learn() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const sections = [
    {
      icon: <BookOpen size={22} />,
      number: "1",
      title: "Learn – Overview",
      desc: "Understand the foundation of consciousness and the principles behind clarity, coherence, and conscious growth.",
    },
    {
      icon: <Users size={22} />,
      number: "2",
      title: "Public Voices on Maharishi Technologies of Consciousness",
      desc: "Perspectives from advocates who have experienced the profound benefits of these practices.",
    },
    {
      icon: <FlaskConical size={22} />,
      number: "3",
      title: "Research & Evidence",
      desc: "Explore the scientific research supporting the effectiveness of consciousness-based practices.",
    },
    {
      icon: <Library size={22} />,
      number: "4",
      title: "Scientific Library",
      desc: "Access peer-reviewed studies and publications on Transcendental Meditation and related technologies.",
    },
  ];

  return (
    <div className="bg-[#FAFAF8] min-h-screen text-[#2E3A44]">

      {/* Navbar */}
      <Navbar
        scrolled={scrolled}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* ================= TOP HERO SECTION ================= */}
      <section className="pt-36 pb-20 bg-gradient-to-b from-[#ECEFF3] to-[#D9CBB3] text-center px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-serif font-light tracking-wide">
            Understanding the Consciousness Journey
          </h1>
          <p className="mt-6 text-lg text-[#5A6772] leading-relaxed">
            A simple guide to the principles behind clarity, coherence, and conscious growth.
          </p>
        </div>
      </section>

      {/* ================= FIRST CARD SECTION ================= */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto space-y-12">

          {/* First Card */}
          <div className="bg-white rounded-2xl border border-[#E6DFD3] shadow-sm p-8 flex gap-6 items-start hover:shadow-md transition">

            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#F1ECE5] text-[#8C7A5B]">
              <BookOpen size={20} />
            </div>

            <div className="flex-1">
              <p className="text-sm text-[#B8A98A] mb-2">1</p>
              <h3 className="text-lg font-medium mb-3">Learn – Overview</h3>
              <p className="text-[#5F6B75] leading-relaxed">
                Understand the foundation of consciousness and the principles behind clarity,
                coherence, and conscious growth.
              </p>
            </div>

            <ArrowRight className="text-[#A89C87]" />
          </div>

          {/* Mid Text */}
          <div className="text-center max-w-2xl mx-auto mt-20">
            <p className="italic text-[#5A6772] mb-6">
              From inner experience to public understanding
            </p>

            <p className="text-[#5F6B75] leading-relaxed">
              Over time, practices rooted in Maharishi Technologies of Consciousness have not only been explored in research settings,
              but also spoken about openly by individuals across creative, scientific, and leadership domains.
            </p>

            <p className="mt-6 text-[#5F6B75] leading-relaxed">
              The following reflections are publicly available perspectives from those who have shared how these technologies
              have influenced clarity, creativity, and the way they engage with life.
            </p>
          </div>
        </div>
      </section>

      {/* ================= BOTTOM CARDS ================= */}
      <section className="pb-32 px-6">
        <div className="max-w-4xl mx-auto space-y-10">

          {sections.slice(1).map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-[#E6DFD3] shadow-sm p-8 flex gap-6 items-start hover:shadow-md transition"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#F1ECE5] text-[#8C7A5B]">
                {item.icon}
              </div>

              <div className="flex-1">
                <p className="text-sm text-[#B8A98A] mb-2">{item.number}</p>
                <h3 className="text-lg font-medium mb-3">{item.title}</h3>
                <p className="text-[#5F6B75] leading-relaxed">{item.desc}</p>
              </div>

              <ArrowRight className="text-[#A89C87]" />
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}