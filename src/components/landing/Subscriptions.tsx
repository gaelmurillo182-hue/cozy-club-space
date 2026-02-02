import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/contexts/BookingContext";

const subscriptions = [
  {
    name: "Старт",
    visits: "4",
    duration: "1 месяц",
    price: "3 200",
    pricePerVisit: "800",
    features: [
      "4 посещения",
      "Любые занятия",
      "Инвентарь включён",
    ],
    popular: false,
    category: "adult",
  },
  {
    name: "Оптимальный",
    visits: "8",
    duration: "1 месяц",
    price: "5 600",
    pricePerVisit: "700",
    features: [
      "8 посещений",
      "Групповые занятия для взрослых",
      "Инвентарь включён",
      "Скидка 5% на турниры",
    ],
    popular: true,
    category: "adult",
  },
  {
    name: "Детский",
    visits: "10",
    duration: "1 месяц",
    price: "5 000",
    pricePerVisit: "500",
    features: [
      "10 тренировок",
      "Групповые занятия",
      "Инвентарь включён",
      "Опытные тренеры",
    ],
    popular: false,
    category: "kids",
  },
  {
    name: "Разовое",
    visits: "1",
    duration: "Групповая",
    price: "900",
    pricePerVisit: "900",
    features: [
      "1 групповое занятие",
      "Для взрослых и детей",
      "Инвентарь включён",
    ],
    popular: false,
    category: "single",
  },
];

export function Subscriptions() {
  const { openBooking } = useBooking();

  return (
    <section id="subscriptions" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Абонементы
          </span>
          <h1 className="text-3xl md:text-5xl font-bold font-display mb-6">
            Абонементы
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-8">
            Абонементы в клубе «Топ-Спин» позволяют экономить на занятиях. Чем больше 
            тренировок в месяц — тем ниже стоимость каждого посещения. Все абонементы 
            включают доступ к профессиональному инвентарю.
          </p>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Выберите подходящий тариф: для регулярных тренировок рекомендуем «Оптимальный» 
            со скидкой на турниры, для детей — специальный детский абонемент с фиксированной 
            ценой за занятие 500₽.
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
                onClick={openBooking}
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

        {/* What's included */}
        <div className="mt-20 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold font-display mb-4">Что входит в абонемент</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Групповые тренировки с профессиональным тренером
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Использование клубного инвентаря (ракетки, мячи)
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Доступ в зону отдыха с кулером и раздевалкой
              </li>
            </ul>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold font-display mb-4">Как оплатить</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Наличными или картой в клубе
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Переводом на карту (реквизиты у администратора)
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Абонемент активируется с первого посещения
              </li>
            </ul>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-20">
          <h2 className="text-2xl md:text-3xl font-bold font-display text-center mb-10">
            Вопросы об <span className="text-gradient-gold">абонементах</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                q: "Можно ли заморозить абонемент?",
                a: "Да, заморозка возможна на срок до 14 дней при наличии уважительной причины. Обратитесь к администратору."
              },
              {
                q: "Переносятся ли неиспользованные занятия?",
                a: "Нет, абонемент действует в течение оплаченного месяца. Планируйте посещения заранее."
              },
              {
                q: "Можно ли вернуть деньги за абонемент?",
                a: "Возврат возможен только за неиспользованные занятия с удержанием комиссии. Подробности у администратора."
              },
            ].map((faq) => (
              <div key={faq.q} className="glass-card rounded-xl p-5">
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-muted-foreground text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
