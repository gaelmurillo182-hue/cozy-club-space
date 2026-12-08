import { ArrowDown, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { useBooking } from "@/contexts/BookingContext";
import { trackGoal } from "@/lib/metrika";
import hall from "@/assets/hall-1.jpg";
import { BrandLogo } from "@/components/landing/BrandLogo";
import kids from "@/assets/training-kids.jpg";
import adults from "@/assets/adult-training.jpg";
import equipment from "@/assets/equipment.jpg";

const formats = [
  { title: "Детская секция", note: "С 6 лет", image: kids, number: "01" },
  { title: "Тренировки для взрослых", note: "Любой уровень", image: adults, number: "02" },
  { title: "Свободная игра", note: "Аренда стола", image: equipment, number: "03" },
];

export function Hero() {
  const { openBooking } = useBooking();
  return (
    <section className="signature-hero" aria-labelledby="hero-title">
      <div className="signature-stage">
        <img src={hall} alt="Зал клуба Топ-Спин с профессиональными столами для настольного тенниса" fetchPriority="high" decoding="async" className="signature-photo"/>
        <div className="signature-overlay" aria-hidden="true"/>
        <div className="signature-wall-sign" aria-hidden="true"><div className="signature-wall-halo"/><BrandLogo className="signature-wall-logo" decorative/></div>
        <div className="container signature-content">
          <div className="signature-copy">
            <div className="game-eyebrow"><span className="game-dot"/> КЛУБ НАСТОЛЬНОГО ТЕННИСА · ЕКАТЕРИНБУРГ</div>
            <div className="signature-heading-layout">
              <h1 id="hero-title" className="signature-title"><span className="signature-title-short"><span className="signature-title-first">Играй.</span><span className="signature-title-gold">Расти.</span></span><span className="signature-title-last">Побеждай.</span></h1>
              <div className="signature-mobile-wall-sign" aria-hidden="true"><BrandLogo className="signature-mobile-wall-logo" decorative/></div>
            </div>
            <p className="signature-description">От первого удара до турнирной победы. Тренировки, турниры и свободная игра для детей и взрослых в клубе «Топ-Спин».</p>
            <div className="game-hero-actions">
              <button type="button" className="game-button" onClick={openBooking}>Записаться <ArrowUpRight size={20} aria-hidden="true"/></button>
              <a className="signature-secondary" href="#services">Посмотреть услуги <ArrowDown size={17} aria-hidden="true"/></a>
            </div>
          </div>
          <div className="signature-court-note"><span aria-hidden="true" className="signature-court-symbol">✳</span><span>Профессиональные столы JOOLA<small>Твой следующий шаг — за столом.</small></span></div>
          <div className="signature-trust">
            <iframe src="https://yandex.ru/sprav/widget/rating-badge/62850226392?type=rating" width="150" height="50" title="Рейтинг клуба на Яндекс Картах" loading="lazy" className="border-0"/>
            <a href="tel:+79193926281" onClick={()=>trackGoal("click_phone")}><Phone size={17} aria-hidden="true"/> +7 (919) 392-62-81</a>
            <a href="#contact"><MapPin size={18} aria-hidden="true"/><span>Тверитина, 45 · ТЦ «Максидом»<small>Ежедневно 09:00–22:00</small></span></a>
          </div>
        </div>
      </div>
      <div className="container signature-formats">
        {formats.map(format=>(
          <a key={format.number} href="#services" className="signature-format">
            <img src={format.image} alt="" loading="lazy" decoding="async"/>
            <div className="signature-format-shade" aria-hidden="true"/>
            <span className="signature-format-index">{format.number} /</span>
            <span className="signature-format-copy"><strong>{format.title}</strong><small>{format.note}</small></span>
            <ArrowUpRight className="signature-format-arrow" size={24} aria-hidden="true"/>
          </a>
        ))}
      </div>
    </section>
  );
}
