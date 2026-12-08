import { useState } from "react";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { useBooking } from "@/contexts/BookingContext";
import { trackGoal } from "@/lib/metrika";
import { BrandLogo } from "@/components/landing/BrandLogo";
const navLinks = [
  { href: "/about", label: "Клуб" },
  { href: "/services", label: "Услуги" },
  { href: "/schedule", label: "Расписание" },
  { href: "/trainers", label: "Тренеры" },
  { href: "/subscriptions", label: "Абонементы" },
  { href: "/contact", label: "Контакты" },
];
export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openBooking } = useBooking();
  const closeMenu = () => {setIsMobileMenuOpen(false); window.scrollTo(0,0);};
  return (
    <header className="game-header">
      <div className="container game-nav" onKeyDown={e=>{if(e.key==="Escape")setIsMobileMenuOpen(false);}}>
        <Link to="/" onClick={closeMenu} className="game-wordmark" aria-label="Топ-Спин — главная"><BrandLogo className="signature-logo" decorative/></Link>
        <nav className="game-desktop-nav" aria-label="Основное меню">
          {navLinks.map(link=><Link key={link.href} to={link.href} onClick={closeMenu}>{link.label}</Link>)}
        </nav>
        <div className="game-nav-actions">
          <a className="game-nav-phone" href="tel:+79193926281" aria-label="Позвонить в клуб" onClick={()=>trackGoal("click_phone")}><Phone size={18}/></a>
          <button type="button" className="game-button game-button-small" onClick={()=>{setIsMobileMenuOpen(false);openBooking();}}>Записаться <ArrowUpRight size={16} aria-hidden="true"/></button>
          <button type="button" className="game-menu-toggle" aria-label={isMobileMenuOpen?"Закрыть меню":"Открыть меню"} aria-expanded={isMobileMenuOpen} aria-controls={isMobileMenuOpen ? "game-mobile-nav" : undefined} onClick={()=>setIsMobileMenuOpen(open=>!open)}>{isMobileMenuOpen?<X/>:<Menu/>}</button>
        </div>
        {isMobileMenuOpen && <nav id="game-mobile-nav" className="game-mobile-nav" aria-label="Мобильное меню">
          {navLinks.map(link=><Link key={link.href} to={link.href} onClick={closeMenu}>{link.label}<ArrowUpRight size={18} aria-hidden="true"/></Link>)}
          <a href="tel:+79193926281" onClick={()=>trackGoal("click_phone")}>+7 (919) 392-62-81 <Phone size={18}/></a>
        </nav>}
      </div>
    </header>
  );
}
