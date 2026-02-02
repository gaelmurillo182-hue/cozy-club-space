import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/contexts/BookingContext";

const corporateFeatures = [
  "Аренда спортивных залов",
  "Аренда залов под корпоративные мероприятия: праздники, турниры, соревнования, состязания",
  "Организация спортивных туров",
  "Подготовка команд к участию в турнирах",
];

export function Corporate() {
  const { openBooking } = useBooking();

  return (
    <section id="corporate" className="py-20 md:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Для компаний
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">
            Корпоративный{" "}
            <span className="text-gradient-gold">спорт</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Корпоративный спорт помогает вашим сотрудникам достичь баланса между работой и здоровым отдыхом, 
            укрепляет командный дух и повышает общий уровень энергии.
          </p>
        </div>

        {/* Features list */}
        <div className="max-w-2xl mx-auto">
          <div className="glass-card rounded-2xl p-8">
            <ul className="space-y-4">
              {corporateFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
                >
                  <div className="w-6 h-6 rounded-full gradient-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <Button
              onClick={openBooking}
              className="w-full mt-8 gradient-gold text-primary-foreground font-semibold hover:opacity-90"
              size="lg"
            >
              Оставить заявку
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
