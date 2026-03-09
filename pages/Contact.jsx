import React from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import image from "../assets/contact.jpg";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram, faYoutube , faLinkedin } from '@fortawesome/free-brands-svg-icons';

export default function Connect() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }
    }
  };

  return (
    <>
    <div className="bg-[#FAF9F6] text-slate-800 selection:bg-teal-100">

      {/* ================= HERO ================= */}
      <section
        className="relative min-h-[70vh] flex items-center justify-center bg-fixed bg-center bg-cover px-6"
        style={{ backgroundImage: `url(${image})` }}
      >
        <Navbar />

        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-transparent" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center max-w-3xl"
        >
          <h1 className="text-4xl md:text-6xl font-serif font-light text-white drop-shadow-xl">
            Connect with <span className="italic">Atmarisa</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-white/90 font-light leading-relaxed">
            Begin your conversation with a Consciousness Advisor® and explore
            what greater clarity and alignment can open in your life.
          </p>
        </motion.div>
      </section>

      {/* ================= INTRO ================= */}
      <section className="py-24 px-6 bg-[#F1F6F9]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-3xl mx-auto text-center space-y-8"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-light text-slate-700">
            Sometimes One Conversation Is Enough
          </h2>

          <div className="w-12 h-[1px] bg-teal-400 mx-auto opacity-50"></div>

          <p className="text-lg text-slate-500 font-light leading-relaxed">
            Whether you're seeking clarity, support, or simply a starting point,
            I'm here to help you reconnect with your deepest intelligence.
          </p>
        </motion.div>
      </section>

      {/* ================= OPTIONS ================= */}
      <section className="py-24 px-6 bg-gradient-to-b from-[#F9F6F2] to-[#F1EDE7]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

          {[
            {
              title: "Book a Session",
              desc: "Schedule a complimentary 30-minute introductory session.",
              btn: "View Sessions"
            },
            {
              title: "Send a Message",
              desc: "Use the form below to share your question or intention.",
              btn: "Go to Form"
            },
            {
              title: "Email Directly",
              desc: "Prefer email? Contact me at:",
              btn: "contact@atmarisa.com"
            }
          ].map((card, i) => (
            <motion.div
  key={i}
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  whileHover={{ y: -6 }}
  viewport={{ once: true }}
  className="bg-white/90 backdrop-blur-md border border-[#E8D8C3] rounded-2xl p-10 shadow-sm text-center transition-all duration-300 hover:shadow-md"
>
  <h3 className="text-xl font-medium text-slate-800 mb-4 tracking-tight">
    {card.title}
  </h3>

  <p className="text-slate-600 font-light mb-6 leading-relaxed">
    {card.desc}
  </p>

  {i !== 2 ? (
    <button className="px-6 py-3 border border-[#CBB792] text-[#CBB792] rounded-lg hover:bg-[#CBB792] hover:text-white transition-all duration-300">
      {card.btn}
    </button>
  ) : (
    <a
      href="mailto:contact@atmarisa.com"
      className="text-[#CBB792] font-medium hover:text-[#B8A27A] transition-colors"
    >
      {card.btn}
    </a>
  )}
</motion.div>
          ))}
        </div>
      </section>

      {/* ================= CONTACT FORM ================= */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-3xl mx-auto">

          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl font-serif font-light text-center mb-16"
          >
            Send a Message
          </motion.h2>

          <form className="space-y-8">

            <div>
              <label className="block mb-2 text-sm font-medium text-slate-600">
                Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-slate-600">
                Email
              </label>
              <input
                type="email"
                placeholder="Your email"
                className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-slate-600">
                What would you like to explore?
              </label>
              <select className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 transition">
                <option>Select an option</option>
                <option>Clarity & Direction</option>
                <option>Personal Growth</option>
                <option>Spiritual Alignment</option>
              </select>
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-slate-600">
                How can I support you?
              </label>
              <textarea
                rows="5"
                placeholder="Share your question or intention..."
                className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
              />
            </div>

            <motion.button
  whileHover={{ scale: 1.03 }}
  whileTap={{ scale: 0.97 }}
  type="submit"
  className="w-full py-4 bg-[#CBB792] text-white text-lg tracking-wider rounded-xl hover:bg-[#BFA980] transition-all duration-300 shadow-md"
>
  SEND MESSAGE
</motion.button>
          </form>

          <div className="text-center mt-16 text-slate-500 font-light italic">
            <p>
              Every journey begins with awareness. I look forward to meeting you.
            </p>
            <p className="text-sm mt-4">
              Your message is confidential. I reply personally within 24–48 hours.
            </p>
          </div>
        </div>
      </section>

    </div>
     <footer className="bg-gray-900 text-white py-16 px-6">
  <div className="max-w-7xl mx-auto">

    {/* --- TOP 4 COLUMNS --- */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-left">

      {/* About */}
      <div>
        <h3 className="text-xl font-serif mb-5">About</h3>
        <ul className="space-y-3 text-gray-300">
          <li><a href="#" className="hover:text-white">Our Mission</a></li>
          <li><a href="#" className="hover:text-white">Our Services</a></li>
          <li><a href="#" className="hover:text-white">Client Stories</a></li>
          <li><a href="#" className="hover:text-white">Common Questions</a></li>
        </ul>
      </div>

      {/* Consciousness Journey */}
      <div>
        <h3 className="text-xl font-serif mb-5">Consciousness Journey</h3>
        <ul className="space-y-3 text-gray-300">
          <li><a href="#" className="hover:text-white">What We Offer</a></li>
          <li><a href="#" className="hover:text-white">Technologies</a></li>
          <li><a href="#" className="hover:text-white">Practices</a></li>
          <li><a href="#" className="hover:text-white">OneConsciousness.org</a></li>
        </ul>
      </div>

      {/* Get Started */}
      <div>
        <h3 className="text-xl font-serif mb-5">Get Started</h3>
        <ul className="space-y-3 text-gray-300">
          <li><a href="#" className="hover:text-white">Book Free Session</a></li>
          <li><a href="#" className="hover:text-white">Contact Us</a></li>
          <li><a href="#" className="hover:text-white">Session Types</a></li>
          <li><a href="#" className="hover:text-white">How It Works</a></li>
        </ul>
      </div>

      {/* Legal */}
      <div>
        <h3 className="text-xl font-serif mb-5">Legal</h3>
        <ul className="space-y-3 text-gray-300">
          <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
          <li><a href="#" className="hover:text-white">Terms of Use</a></li>
          <li><a href="#" className="hover:text-white">Cookie Policy</a></li>
          <li><a href="#" className="hover:text-white">Disclaimer</a></li>
        </ul>
      </div>

    </div>

    {/* Divider */}
    <hr className="border-gray-700 my-10" />

    {/* --- BOTTOM SECTION --- */}
    <div className="flex flex-col md:flex-row items-center justify-between">

      {/* Copyright Text */}
      <p className="text-sm text-gray-400 text-center md:text-left">
        © 2025 Atmarisa Consciousness Advisory. Affiliated with OneConsciousness.org 
        and the Maharishi Technologies of Consciousness Organization.
      </p>

      {/* Social Icons */}
      <div className="flex gap-6 mt-6 md:mt-0">
        {[
          { icon: "facebook", emoji: <FontAwesomeIcon icon={faFacebook} size="1x" /> },
          { icon: "instagram", emoji: <FontAwesomeIcon icon={faInstagram} size="1x" /> },
          { icon: "youtube", emoji:  <FontAwesomeIcon icon={faYoutube} size="1x" />},
          { icon: "linkedin", emoji: <FontAwesomeIcon icon={faLinkedin} size="1x" /> }
        ].map((item, i) => (
          <a
            key={i}
            href="#"
            className="text-2xl text-gray-300 hover:text-white transition-colors"
          >
            {item.emoji}
          </a>
        ))}
      </div>

    </div>
  </div>
</footer>
    </>
  );
}