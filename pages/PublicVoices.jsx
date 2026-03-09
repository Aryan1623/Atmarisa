import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

export default function PublicVoices() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const videos = [
    {
      name: "David Lynch",
      role: "Filmmaker & Artist",
      description:
        "Explaining Transcendental Meditation and Maharishi Vidya in simple terms and how it supports creativity and clarity.",
      link: "https://www.youtube.com/embed/Em3XplqnoF4", // David Lynch on TM
    },
    {
      name: "Bob Roth",
      role: "Meditation Teacher & Author",
      description:
        "Speaking about Maharishi's teachings and the measurable impact of meditation on stress and performance.",
      link: "https://www.youtube.com/embed/0icC1k7Wl0k", // TM explanation
    },
    {
      name: "Dr. Tony Nader",
      role: "Scientist & Global Leader",
      description:
        "Explaining Maharishi Technologies of Consciousness and their scientific and Vedic foundation.",
      link: "https://www.youtube.com/embed/rJ8eKj8F8wM", // Maharishi Vidya explanation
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

      {/* ================= HERO ================= */}
      <section className="pt-36 pb-20 bg-gradient-to-b from-[#ECEFF3] to-[#D9CBB3] text-center px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-serif font-light tracking-wide">
            Public Voices on Maharishi Technologies of Consciousness
          </h1>

          <p className="mt-6 text-lg text-[#5A6772] leading-relaxed">
            Perspectives from advocates who have experienced the profound
            benefits of these practices.
          </p>
        </div>
      </section>

      {/* ================= VIDEOS SECTION ================= */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">

          {videos.map((video, index) => (
            <div key={index} className="text-center">

              {/* Video Embed */}
              <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
                <iframe
                  src={video.link}
                  title={video.name}
                  className="w-full h-full"
                  allowFullScreen
                ></iframe>
              </div>

              {/* Name */}
              <h3 className="mt-6 text-lg font-medium">
                {video.name}
              </h3>

              {/* Role */}
              <p className="text-sm text-[#B8A98A] uppercase tracking-wide mt-1">
                {video.role}
              </p>

              {/* Description */}
              <p className="mt-4 text-[#5F6B75] leading-relaxed text-sm">
                {video.description}
              </p>
            </div>
          ))}
        </div>

        {/* Disclaimer Text */}
        <div className="max-w-3xl mx-auto text-center mt-16 text-sm text-[#7A8691] leading-relaxed">
          The individuals featured are sharing publicly available reflections on
          Transcendental Meditation and Maharishi Technologies of Consciousness.
          Their statements do not constitute endorsements or affiliations.
        </div>

        {/* CTA Button */}
        <div className="text-center mt-10">
          <button
            onClick={() => (window.location.href = "/learn/research")}
            className="px-8 py-4 rounded-full bg-[#DCC8A2] text-[#3C3B37] font-medium transition-all duration-300 hover:bg-[#CBB690] hover:shadow-md"
          >
            Explore Research & Evidence →
          </button>
        </div>
      </section>

    </div>
  );
}