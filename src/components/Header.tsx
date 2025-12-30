import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Detect active section
      const sections = ["about", "skills", "projects", "experience", "education", "contact"];
      
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Check if section is in viewport (roughly in the top half)
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  const navItems = [
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Experience", id: "experience" },
    { label: "Education", id: "education" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "glass-effect shadow-xl"
          : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        {/* Logo with gradient */}
        <div className="flex-shrink-0">
          <a
            href="#"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-2xl font-bold text-slate-dark dark:text-white transition-all duration-300 hover:scale-110 cursor-pointer group"
          >
            <span className="gradient-text font-bold text-3xl group-hover:animate-pulse">S</span>
            <span className="text-slate-dark dark:text-white">IR</span>
          </a>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`transition-all duration-300 font-medium text-sm relative group ${
                activeSection === item.id
                  ? "text-green-primary dark:text-green-primary font-bold"
                  : "text-gray-text dark:text-gray-300 hover:text-slate-dark dark:hover:text-green-primary"
              }`}
            >
              {item.label}
              <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-green-primary to-orange-accent transition-all duration-300 ${
                activeSection === item.id ? "w-full" : "w-0 group-hover:w-full"
              }`}></span>
            </button>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden md:flex gap-3 items-center">
          <a
            href="https://github.com/sajibul-islam-robin"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-slate-dark dark:text-white border-2 border-green-primary rounded-xl hover:bg-green-primary hover:text-white transition-all duration-300 text-sm font-medium hover:-translate-y-1"
          >
            GitHub
          </a>
          <button
            onClick={() => scrollToSection("contact")}
            className="btn-primary text-sm"
          >
            Hire Me
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-slate-dark dark:text-white hover:bg-slate-light dark:hover:bg-slate-800 rounded-lg transition-all duration-300"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden glass-effect border-t border-border animate-in fade-in slide-in-from-top-2">
          <nav className="container py-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-left transition-all duration-300 font-medium py-2 px-2 rounded-lg ${
                  activeSection === item.id
                    ? "text-green-primary dark:text-green-primary bg-green-primary/10 dark:bg-green-primary/20 font-bold border-l-4 border-green-primary"
                    : "text-gray-text dark:text-gray-300 hover:text-green-primary dark:hover:text-green-primary hover:bg-slate-light dark:hover:bg-slate-800"
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="flex flex-col gap-3 pt-4 border-t border-border">
              <a
                href="https://github.com/sajibul-islam-robin"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-center text-sm"
              >
                GitHub
              </a>
              <button
                onClick={() => scrollToSection("contact")}
                className="btn-primary text-sm"
              >
                Hire Me
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
