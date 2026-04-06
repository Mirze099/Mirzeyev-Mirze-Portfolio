"use client";
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Sparkles,
  Send,
  Home,
  Briefcase,
  User,
  Mail,
  Phone,
} from "lucide-react";

const sections = ["home", "work", "about", "contact"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("home");
  const [mounted, setMounted] = useState(false);

  // Mount kontrolü - hydration hatasını önləyir
  useEffect(() => {
    setMounted(true);
  }, []);

  // scroll effect + active section detect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const scrollY = window.scrollY + 100;

      sections.forEach((id) => {
        const section = document.getElementById(id);
        if (section) {
          const offsetTop = section.offsetTop;
          const height = section.offsetHeight;

          if (scrollY >= offsetTop && scrollY < offsetTop + height) {
            setActiveLink(id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when clicking on a link
  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const navLinks = [
    { name: "Home", id: "home", icon: Home },
    { name: "Work", id: "work", icon: Briefcase },
    { name: "About", id: "about", icon: User },
    { name: "Contact", id: "contact", icon: Mail },
  ];

  // Mount olmayanda null qaytar - hydration hatasının qarşısını alır
  if (!mounted) {
    return null;
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0a0a0f]/90 backdrop-blur-2xl border-b border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.3)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* LOGO */}
            <a
              href="#home"
              className="flex items-center gap-2 text-xl sm:text-2xl font-bold group cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick("home");
              }}
            >
              <div className="relative">
                <Sparkles
                  size={24}
                  className="text-blue-500 transition-all duration-500 group-hover:rotate-180 group-hover:scale-125"
                />
                <div className="absolute inset-0 bg-blue-500/30 blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
              </div>

              <span className="bg-gradient-to-r from-white via-gray-300 to-blue-500 bg-clip-text text-transparent tracking-wide">
                Mirza.dev
              </span>
            </a>

            {/* DESKTOP MENU */}
            <div className="hidden md:flex items-center gap-1 lg:gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className="relative px-4 lg:px-5 py-2.5 font-medium text-gray-300 group cursor-pointer"
                >
                  <span
                    className={`transition-all duration-300 relative z-10 ${
                      activeLink === link.id
                        ? "text-white"
                        : "group-hover:text-white"
                    }`}
                  >
                    {link.name}
                  </span>

                  {/* glowing background */}
                  <span
                    className={`absolute inset-0 rounded-xl bg-blue-500/10 blur-md transition-all duration-500
                      ${
                        activeLink === link.id
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100"
                      }`}
                  />

                  {/* underline */}
                  <span
                    className={`absolute left-1/2 -translate-x-1/2 bottom-0 h-[2px] bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300
                      ${
                        activeLink === link.id
                          ? "w-8 lg:w-10"
                          : "w-0 group-hover:w-6"
                      }`}
                  />
                </a>
              ))}

              {/* CTA Button - Desktop */}
              <a
                href="https://wa.me/994503765575"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 lg:ml-4"
              >
                <button
                  className="px-5 lg:px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-full
                  shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]
                  transition-all duration-300 hover:scale-105 active:scale-95
                  border border-blue-500/30 flex items-center gap-2 text-sm lg:text-base"
                >
                  <Phone size={16} />
                  <span>Let's Talk</span>
                </button>
              </a>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-blue-500/10 border border-white/10 backdrop-blur-lg hover:bg-blue-500/20 transition-all"
            >
              {isOpen ? (
                <X className="text-blue-400 w-5 h-5" />
              ) : (
                <Menu className="text-blue-400 w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        style={{
          background: "rgba(10, 10, 15, 0.95)",
          backdropFilter: "blur(16px)",
        }}
        onClick={() => setIsOpen(false)}
      >
        <div
          className={`absolute top-20 left-4 right-4 p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-[#0f0f1a] to-[#0a0a0f] backdrop-blur-xl transition-all duration-500
          ${isOpen ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0"}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col gap-3">
            {navLinks.map((link, i) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-300 ${
                  activeLink === link.id ? "bg-blue-500/10 text-blue-400" : ""
                }`}
                style={{
                  animation:
                    isOpen && mounted
                      ? `fadeInUp 0.4s ease forwards ${i * 0.08}s`
                      : "none",
                  opacity: 0,
                }}
              >
                <link.icon
                  size={18}
                  className={activeLink === link.id ? "text-blue-400" : ""}
                />
                <span className="text-base font-medium">{link.name}</span>
                {activeLink === link.id && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-400" />
                )}
              </a>
            ))}

            <div className="h-px bg-white/10 my-2" />

            {/* CTA Button - Mobile */}
            <a
              href="https://wa.me/994503765575"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
            >
              <button className="w-full mt-2 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-500/25 transition-all">
                <Send size={16} />
                <span>Let's Talk</span>
              </button>
            </a>
          </div>
        </div>
      </div>

      {/* Style tag for animations - Next.js 14 ilə uyğun */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;
