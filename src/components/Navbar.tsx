import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { COMPANY_SHORT } from "@/lib/brand";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ["hero", "about", "products", "why-us", "stats", "contact"];
      let current = "hero";
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth"
      });
    }
  };

  const navLinks = [
    { name: "About", id: "about" },
    { name: "Products", id: "products" },
    { name: "Why Us", id: "why-us" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md border-b border-border py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer z-50"
          onClick={() => scrollToSection("hero")}
        >
          <div className="w-8 h-8 bg-primary rotate-45 flex items-center justify-center">
            <div className="w-3 h-3 bg-background" />
          </div>
          <span className="text-lg sm:text-xl font-bold tracking-widest uppercase">
            {COMPANY_SHORT}<span className="text-primary"> LTD</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`text-sm font-semibold uppercase tracking-wider transition-colors hover:text-primary ${
                activeSection === link.id ? "text-primary" : "text-foreground/80"
              }`}
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={() => scrollToSection("contact")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 text-sm font-bold uppercase tracking-wider transition-all flex items-center gap-2 group"
          >
            Get Quote
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-foreground z-50 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 bg-background/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 transition-all duration-300 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => scrollToSection(link.id)}
            className={`text-2xl font-bold uppercase tracking-widest ${
              activeSection === link.id ? "text-primary" : "text-foreground"
            }`}
          >
            {link.name}
          </button>
        ))}
        <button 
          onClick={() => scrollToSection("contact")}
          className="mt-4 bg-primary text-primary-foreground px-8 py-4 text-lg font-bold uppercase tracking-widest"
        >
          Get a Quote
        </button>
      </div>
    </nav>
  );
}
