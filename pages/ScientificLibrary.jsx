import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

export default function ScientificLibrary() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const Section = ({ title, children }) => (
    <div className="mb-20">
      <h2 className="text-2xl font-serif font-light mb-10 text-[#2E3A44]">
        {title}
      </h2>
      <div className="space-y-10">{children}</div>
    </div>
  );

  const Study = ({ title, authors, journal, year, description }) => (
    <div className="border-b border-[#E6DFD3] pb-8">
      <h3 className="text-lg font-medium text-[#2E3A44]">{title}</h3>
      <p className="text-sm text-[#8B7E6B] mt-1">
        {authors}, <span className="italic">{journal}</span>, {year}
      </p>
      <p className="mt-4 text-[#5F6B75] leading-relaxed text-sm">
        "{description}"
      </p>
      <button className="mt-4 text-[#C7A873] hover:underline text-sm font-medium">
        View study →
      </button>
    </div>
  );

  return (
    <div className="bg-[#FAFAF8] min-h-screen text-[#2E3A44]">

      <Navbar
        scrolled={scrolled}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* HERO */}
      <section className="pt-36 pb-24 bg-gradient-to-b from-[#ECEFF3] to-[#D9CBB3] text-center px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-serif font-light tracking-wide">
            Scientific Library
          </h1>
          <p className="mt-6 text-lg text-[#5A6772] leading-relaxed">
            A curated selection of peer-reviewed studies on transcending,
            coherence, and human development.
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-20 px-6">
  <div className="max-w-4xl mx-auto text-center text-[#5F6B75] leading-relaxed">
    This scientific library highlights key peer-reviewed research studying
    the effects of transcending on the brain, physiology, emotional wellbeing,
    and overall human potential. These summaries offer a concise, accessible
    overview of the most influential and well-designed studies in the field.
  </div>

  {/* CATEGORY GRID */}
  <div className="max-w-6xl mx-auto mt-16 grid md:grid-cols-3 gap-8">

    {[
      "Brain Coherence",
      "Stress Physiology",
      "Emotional Wellbeing",
      "Cognitive Development",
      "Cardiovascular & Health",
      "Hormonal Regulation",
      "Sleep & Fatigue",
      "Youth & Education",
      "Long-Term Outcomes"
    ].map((item, index) => (
      <div
        key={index}
        className="bg-white border border-[#E6DFD3] rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer text-left"
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-[#F4EFE6] flex items-center justify-center text-[#C7A873] font-semibold">
            {index + 1}
          </div>
          <span className="text-[#2E3A44] font-medium">
            {item}
          </span>
        </div>
      </div>
    ))}

  </div>
</section>

      {/* RESEARCH CONTENT */}
      <section className="px-6 pb-24">
        <div className="max-w-4xl mx-auto">

          {/* Brain Coherence */}
          <Section title="Brain Coherence">
            <Study
              title="Brain Coherence in Transcendental Meditation"
              authors="Travis F. et al."
              journal="Biological Psychology"
              year="2010"
              description="EEG measurements showed increased alpha coherence across frontal regions during transcending. Higher coherence correlates with improved emotional stability and clearer decision-making."
            />
            <Study
              title="Frontal EEG Coherence and Executive Function"
              authors="Travis F. & Shear J."
              journal="International Journal of Psychophysiology"
              year="2010"
              description="Regular practice led to sustained increases in prefrontal coherence outside meditation, supporting executive function and cognitive flexibility."
            />
            <Study
              title="Alpha Wave Synchronization During Transcending"
              authors="Orme-Johnson D.W. et al."
              journal="Psychosomatic Medicine"
              year="2006"
              description="Documented heightened alpha wave synchronization indicating a state of restful alertness and inner calm."
            />
          </Section>

          {/* Stress Physiology */}
          <Section title="Stress Physiology">
            <Study
              title="Cortisol Reduction Through Transcendental Meditation"
              authors="MacLean C.R. et al."
              journal="Hormones and Behavior"
              year="1997"
              description="Significant reductions in cortisol levels sustained long-term among practitioners."
            />
            <Study
              title="Metabolic and Respiratory Changes During TM"
              authors="Wallace R.K. et al."
              journal="American Journal of Physiology"
              year="1971"
              description="Transcending produces a unique state of deep rest with decreased oxygen consumption."
            />
            <Study
              title="Autonomic Nervous System Response to Meditation"
              authors="Dillbeck M.C. & Orme-Johnson D.W."
              journal="Psychophysiology"
              year="1987"
              description="Increased parasympathetic activity and reduced sympathetic arousal during practice."
            />
          </Section>

          {/* Emotional Wellbeing */}
          <Section title="Emotional Wellbeing">
            <Study
              title="Effects of TM on Trait Anxiety: A Meta-Analysis"
              authors="Orme-Johnson D.W. & Barnes V.A."
              journal="Journal of Alternative and Complementary Medicine"
              year="2014"
              description="Statistically significant reductions in trait anxiety across 16 randomized trials."
            />
            <Study
              title="Transcendental Meditation for PTSD in Veterans"
              authors="Nidich S. et al."
              journal="Military Medicine"
              year="2016"
              description="Significant reductions in PTSD symptoms and depression compared to controls."
            />
            <Study
              title="Mental Health in Healthcare Workers During COVID-19"
              authors="Wentz A.E. et al."
              journal="PLoS ONE"
              year="2022"
              description="Healthcare workers practicing TM showed improved stress resilience."
            />
          </Section>

          {/* Cardiovascular */}
          <Section title="Cardiovascular & Health">
            <Study
              title="Stress Reduction in Secondary Prevention of CVD"
              authors="Schneider R.H. et al."
              journal="Circulation"
              year="2012"
              description="48% reduction in mortality, heart attack, and stroke among practitioners."
            />
            <Study
              title="Blood Pressure Reduction in Hypertension"
              authors="Barnes V.A. et al."
              journal="American Journal of Hypertension"
              year="2004"
              description="Significant reductions in systolic and diastolic blood pressure."
            />
          </Section>

          {/* Long-Term */}
          <Section title="Long-Term Outcomes">
            <Study
              title="Life Satisfaction and Self-Actualization"
              authors="Alexander C.N. et al."
              journal="Journal of Personality and Social Psychology"
              year="1993"
              description="Long-term practitioners showed higher life satisfaction and purpose."
            />
            <Study
              title="Biological Age and Longevity Markers"
              authors="Wallace R.K. et al."
              journal="International Journal of Neuroscience"
              year="1982"
              description="Practitioners showed biological age markers 5–12 years younger."
            />
          </Section>

          <div className="mt-20 text-sm text-center text-[#7A8691]">
            All studies listed here are peer-reviewed research focusing on the
            Transcendental Meditation® technique. This page is curated for
            clarity and educational purposes.
          </div>

        </div>
      </section>

    </div>
  );
}