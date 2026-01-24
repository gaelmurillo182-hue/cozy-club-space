import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const subscriptions = [
  {
    name: "Старт",
    visits: "4",
    duration: "1 месяц",
    price: "2 800",
    pricePerVisit: "700",
    features: [
      "4 посещения",
      "Любые занятия",
      "Инвентарь включён",
    ],
    popular: false,
  },
  {
    name: "Оптимальный",
    visits: "8",
    duration: "1 месяц",
    price: "4 800",
    pricePerVisit: "600",
    features: [
      "8 посещений",
      "Любые занятия",
      "Инвентарь включён",
      "Скидка 5% на турниры",
    ],
    popular: true,
  },
  {
    name: "Продвинутый",
    visits: "12",
    duration: "1 месяц",
    price: "6 000",
    pricePerVisit: "500",
    features: [
      "12 посещений",
      "Любые занятия",
      "Инвентарь включён",
      "Скидка 10% на турниры",
      "Приоритетная запись",
    ],
    popular: false,
  },
  {
    name: "Безлимит",
    visits: "∞",
    duration: "1 месяц",
    price: "9 000",
    pricePerVisit: "—",
    features: [
      "Безлимитные посещения",
      "Все занятия и турниры",
      "Персональный инвентарь",
      "Скидка 15% на доп. услуги",
      "VIP поддержка",
    ],
    popular: false,
  },
];

export function Subscriptions() {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="subscriptions" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Абонементы
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">
            Выгодные{" "}
            <span className="text-gradient-gold">абонементы</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Выберите абонемент, который подходит именно вам. Чем больше
            посещений — тем выгоднее цена за занятие.
          </p>
        </div>

        {/* Subscriptions grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {subscriptions.map((sub) => (
            <div
              key={sub.name}
              className={`relative glass-card rounded-2xl p-6 transition-all duration-300 flex flex-col ${
                sub.popular
                  ? "border-primary glow-gold"
                  : "hover:border-primary/50"
              }`}
            >
              {/* Popular badge */}
              {sub.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full gradient-gold text-primary-foreground text-xs font-semibold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Популярный
                </div>
              )}

              {/* Header */}
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold font-display mb-2">
                  {sub.name}
                </h3>
                <div className="text-4xl font-bold text-gradient-gold mb-1">
                  {sub.price} ₽
                </div>
                <p className="text-muted-foreground text-sm">
                  {sub.duration}
                </p>
              </div>

              {/* Visits info */}
              <div className="text-center py-4 mb-4 rounded-xl bg-secondary/30">
                <div className="text-3xl font-bold text-primary mb-1">
                  {sub.visits}
                </div>
                <p className="text-sm text-muted-foreground">
                  {sub.visits === "∞" ? "посещений" : "посещения"}
                </p>
                {sub.pricePerVisit !== "—" && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {sub.pricePerVisit} ₽ / занятие
                  </p>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-6 flex-grow">
                {sub.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                onClick={scrollToContact}
                className={
                  sub.popular
                    ? "w-full gradient-gold text-primary-foreground font-semibold hover:opacity-90"
                    : "w-full border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground"
                }
                variant={sub.popular ? "default" : "outline"}
              >
                Выбрать
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
