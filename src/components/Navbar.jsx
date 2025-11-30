import { useState, useEffect } from "react";
import { FaLinkedin, FaGithub, FaTwitterSquare } from "react-icons/fa";
import logo from "../assets/akilaLogo.png";

const Navbar = () => {
  const links = [
    { name: "Home", href: "#home" },
    { name: "Technologies", href: "#technologies" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/70 backdrop-blur-lg border-b border-slate-800 shadow-sm transition-all duration-300">
      <div className="flex items-center justify-between px-8 py-4 text-stone-300">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <a href="#home" aria-label="Home" className="flex items-center gap-2">
            <img
              src={logo}
              className="h-10 w-auto hover:scale-105 transition-transform duration-300"
              alt="Logo"
            />
            <span className="text-lg font-semibold tracking-tight text-stone-100">
              Akila
            </span>
          </a>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative transition-all duration-300 ${
                activeSection === link.href.substring(1)
                  ? "text-[#F15A29] after:w-full"
                  : "text-stone-300 hover:text-[#F15A29] after:w-0 hover:after:w-full"
              } after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:bg-[#F15A29] after:transition-all after:duration-300`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-4 text-xl">
          <a
            href="https://www.linkedin.com/in/akilaanandhan/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-[#0077b5] transition-transform hover:scale-110"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/AKILA-Code-Skills"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-white transition-transform hover:scale-110"
          >
            <FaGithub />
          </a>
          {/* <a
            href="https://x.com/Sreejak2004"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="hover:text-[#1DA1F2] transition-transform hover:scale-110"
          >
            <FaTwitterSquare />
          </a> */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
