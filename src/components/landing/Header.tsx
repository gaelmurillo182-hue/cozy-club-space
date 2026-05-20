import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/contexts/BookingContext";
import { trackGoal } from "@/lib/metrika";
import logo from "@/assets/logo.png";

const navLinks = [
  { href: "#about", label: "О клубе" },
  { href: "#services", label: "Услуги" },
  { href: "#schedule", label: "Расписание" },
  { href: "#trainers", label: "Тренеры" },
  { href: "#subscriptions", label: "Абонементы" },
  { href: "#contact", label: "Контакты" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openBooking } = useBooking();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass-card py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <img src={logo} alt="Топ-Спин" className="h-14 md:h-16 w-auto" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-foreground/80 hover:text-primary transition-colors font-medium"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Phone & CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+79193926281"
              onClick={() => trackGoal("click_phone")}
              className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span className="font-medium">+7 (919) 392-62-81</span>
            </a>
            <Button
              onClick={openBooking}
              className="gradient-gold text-primary-foreground font-semibold hover:opacity-90"
            >
              Записаться
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-border/30">
            <nav className="flex flex-col gap-4 pt-4">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="text-foreground/80 hover:text-primary transition-colors font-medium text-left"
                >
                  {link.label}
                </button>
              ))}
              <a
                href="tel:+79193926281"
                onClick={() => trackGoal("click_phone")}
                className="flex items-center gap-2 text-primary font-medium"
              >
                <Phone className="h-4 w-4" />
                +7 (919) 392-62-81
              </a>
              <Button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  openBooking();
                }}
                className="gradient-gold text-primary-foreground font-semibold w-full"
              >
                Записаться
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
