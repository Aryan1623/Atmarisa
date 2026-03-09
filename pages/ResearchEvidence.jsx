import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { HeartPulse, Brain, Activity } from "lucide-react";

export default function ResearchEvidence() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-[#FAFAF8] min-h-screen text-[#2E3A44]">

      {/* Navbar */}
      <Navbar
        scrolled={scrolled}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* ================= HERO ================= */}
      <section className="pt-36 pb-24 bg-gradient-to-b from-[#EDEFF2] to-[#D9CBB3] text-center px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-serif font-light tracking-wide">
            Research & Evidence
          </h1>
          <p className="mt-6 text-lg text-[#5A6772] leading-relaxed">
            Scientific foundations of transcending, brain coherence,
            and human development.
          </p>
        </div>
      </section>

      {/* ================= Brain Coherence ================= */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          <div>
            <h2 className="text-2xl font-serif font-light mb-6">
              Brain Coherence
            </h2>

            <p className="text-[#5F6B75] leading-relaxed">
              Dozens of peer-reviewed studies show that during transcending,
              the brain enters a state of highly synchronized alpha coherence —
              meaning that different regions of the brain begin to operate in
              harmony. This leads to clearer thinking, improved cognitive
              performance, and greater emotional stability.
            </p>
          </div>

          {/* Visual Placeholder */}
          <div className="flex justify-center">
            <div className="w-64 h-64 rounded-full bg-[#F5EBD7] flex items-center justify-center shadow-inner">
              <Brain className="text-[#DCC8A2]" size={90} />
            </div>
          </div>
        </div>
      </section>

      {/* ================= Physiological Benefits ================= */}
      <section className="py-20 px-6 bg-[#F8F6F2]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl font-serif font-light mb-14">
            Physiological Benefits
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            <div className="bg-white p-8 rounded-xl shadow-sm border border-[#E6DFD3] hover:shadow-md transition">
              <HeartPulse className="mx-auto text-[#DCC8A2]" size={40} />
              <h3 className="mt-6 font-medium">Cortisol Reduction</h3>
              <p className="mt-4 text-sm text-[#5F6B75]">
                Research demonstrates significant decreases in cortisol,
                the primary stress hormone.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-[#E6DFD3] hover:shadow-md transition">
              <Activity className="mx-auto text-[#DCC8A2]" size={40} />
              <h3 className="mt-6 font-medium">Deep Rest Response</h3>
              <p className="mt-4 text-sm text-[#5F6B75]">
                Metabolic studies show that transcending produces a
                unique state of deep physiological rest.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-[#E6DFD3] hover:shadow-md transition">
              <Brain className="mx-auto text-[#DCC8A2]" size={40} />
              <h3 className="mt-6 font-medium">Nervous System Balance</h3>
              <p className="mt-4 text-sm text-[#5F6B75]">
                Transcending increases parasympathetic activity,
                supporting calmness and resilience.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= Emotional & Psychological ================= */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-serif font-light mb-6">
            Emotional & Psychological Wellbeing
          </h2>

          <p className="text-[#5F6B75] leading-relaxed mb-6">
            Regular transcending is associated with reductions in anxiety,
            improved emotional resilience, lower burnout symptoms,
            and faster recovery from stress.
          </p>

          <ul className="list-disc list-inside space-y-3 text-[#5F6B75] text-sm">
            <li>
              Meta-analyses show significant reductions in trait anxiety.
            </li>
            <li>
              Studies with healthcare workers and veterans show improved coping.
            </li>
            <li>
              Enhanced emotional regulation correlates with increased frontal
              brain coherence during practice.
            </li>
          </ul>
        </div>
      </section>

      {/* ================= Cognitive Development ================= */}
      <section className="py-20 px-6 bg-[#F8F6F2]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-serif font-light mb-6">
            Cognitive Development
          </h2>

          <p className="text-[#5F6B75] leading-relaxed">
            Research on students, professionals, and adults shows
            improvements in creativity, comprehension, reaction time,
            memory, and problem-solving skills — reflecting improved
            brain integration.
          </p>
        </div>
      </section>

      {/* ================= Long-Term Health ================= */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-serif font-light mb-6">
            Long-Term Health & Wellbeing Outcomes
          </h2>

          <p className="text-[#5F6B75] leading-relaxed mb-8">
            Long-term practitioners show improvements in cardiovascular
            markers, emotional stability, sleep quality, and overall life
            satisfaction — reflecting the lasting integration of coherence
            in daily life.
          </p>

          <button
            onClick={() => (window.location.href = "/learn/library")}
            className="px-8 py-4 rounded-full bg-[#DCC8A2] text-[#3C3B37] font-medium transition-all duration-300 hover:bg-[#CBB690] hover:shadow-md"
          >
            Explore the Scientific Library →
          </button>
        </div>
      </section>

    </div>
  );
}