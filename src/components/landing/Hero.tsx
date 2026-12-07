import { ArrowDown, ArrowUpRight, Phone } from "lucide-react";
import { useBooking } from "@/contexts/BookingContext";
import { trackGoal } from "@/lib/metrika";
import { PingPongScene } from "./PingPongScene";

const formats = [
  { title: "Детская секция", note: "С 6 лет", number: "01" },
  { title: "Тренировки для взрослых", note: "Любой уровень", number: "02" },
  { title: "Свободная игра", note: "Аренда стола", number: "03" },
];

export function Hero() {
  const { openBooking } = useBooking();
  return (
    <section className="game-hero" aria-labelledby="hero-title">
      <div className="container game-hero-inner">
        <div className="game-hero-main">
          <div className="game-hero-copy">
            <div className="game-eyebrow"><span className="game-dot" /> ЕКАТЕРИНБУРГ / TABLE TENNIS CLUB</div>
            <h1 id="hero-title" className="game-hero-title">ИГРАЙ.<br/><span>РАСТИ.</span><br/>ПОБЕЖДАЙ.</h1>
            <p className="game-hero-description"><strong>Клуб настольного тенниса «Топ-Спин».</strong> От первого удара до турнирной победы. Тренировки, турниры и свободная игра для детей и взрослых.</p>
            <div className="game-hero-actions">
              <button type="button" className="game-button" onClick={openBooking}>Начать играть <ArrowUpRight size={22} aria-hidden="true"/></button>
              <a className="game-text-link" href="#services">Выбрать формат <ArrowDown size={18} aria-hidden="true"/></a>
            </div>
            <div className="game-hero-trust">
              <iframe src="https://yandex.ru/sprav/widget/rating-badge/62850226392?type=rating" width="150" height="50" title="Рейтинг на Яндекс Картах" loading="lazy" className="border-0"/>
              <a className="game-text-link" href="tel:+79193926281" onClick={()=>trackGoal("click_phone")}><Phone size={16} aria-hidden="true"/> +7 (919) 392-62-81</a>
            </div>
          </div>
          <PingPongScene />
        </div>
        <div className="game-format-grid">
          {formats.map(format => (
            <a key={format.number} href="#services" className="game-format">
              <span className="game-format-number">{format.number} /</span>
              <span><strong>{format.title}</strong><small>{format.note}</small></span>
              <ArrowUpRight size={23} aria-hidden="true"/>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
