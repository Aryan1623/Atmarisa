import React, { useState } from "react";
import { Menu, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ scrolled, mobileMenuOpen, setMobileMenuOpen }) => {
  const [learnOpen, setLearnOpen] = useState(false);
  const navigate = useNavigate();

  const learnItems = [
    { label: "Learn – Overview", path: "/learn" },
    { label: "Public Voices on Maharishi Technologies", path: "/learn/public-voices" },
    { label: "Research & Evidence", path: "/learn/research" },
    { label: "Scientific Library", path: "/learn/library" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 
      ${scrolled ? "bg-white/80 backdrop-blur-lg shadow-sm py-3" : "py-4"}`}
      style={{
        background: scrolled
          ? undefined
          : "linear-gradient(90deg, #ebe7df, #fdf7e8, #fffcea, #f7e8e3, #e0e0e0)",
        borderBottom: "1px solid rgba(0,0,0,0.18)",
      }}
    >
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
        
        {/* Logo */}
        <div
          onClick={() => navigate("/")}
          className="text-[1.8rem] tracking-[0.45em] font-light bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-500 bg-clip-text text-transparent drop-shadow-sm hover:brightness-110 cursor-pointer"
        >
          ATMARISA
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-12 items-center">

          {["Home", "About", "Technologies", "Sessions", "Contact"].map(
            (item) => (
              <li key={item} className="relative group">
                <button
                  onClick={() =>
                    navigate(item === "Home" ? "/" : `/${item.toLowerCase()}`)
                  }
                  className="text-[1.06rem] font-medium text-gray-800 group-hover:text-purple-600 transition-colors"
                >
                  {item}
                </button>

                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-300 group-hover:w-full"></span>
              </li>
            )
          )}

          {/* Learn with Dropdown */}
          <li className="relative">
            <button
              onClick={() => {
                setLearnOpen(!learnOpen);
                navigate("/learn"); // ✅ Redirect to Learn page
              }}
              className="flex items-center gap-1 text-[1.06rem] font-medium text-gray-800 hover:text-purple-600 transition-colors leading-none"
            >
              <span>Learn</span>
              <ChevronDown
                size={18}
                className={`relative top-[2px] transition-transform duration-300 ${
                  learnOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown */}
            <div
              className={`absolute left-0 mt-4 w-64 bg-white rounded-xl shadow-xl border border-gray-200 transition-all duration-300 origin-top
                ${
                  learnOpen
                    ? "opacity-100 scale-100 visible"
                    : "opacity-0 scale-95 invisible"
                }`}
            >
              <ul className="py-3">
                {learnItems.map((item, i) => (
                  <li key={i}>
                    <button
                      onClick={() => {
                        navigate(item.path);
                        setLearnOpen(false);
                      }}
                      className="block w-full text-left px-6 py-3 text-gray-700 hover:bg-gray-100 transition-colors"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-gray-700"
        >
          <Menu size={28} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;