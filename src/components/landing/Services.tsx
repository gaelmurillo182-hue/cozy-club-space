import { Button } from "@/components/ui/button";
import { Users, User, Baby, GraduationCap, Trophy, Dumbbell } from "lucide-react";
import { useBooking } from "@/contexts/BookingContext";
import trainingKids from "@/assets/training-kids.jpg";
import tournament from "@/assets/tournament.jpg";
import equipment from "@/assets/equipment.jpg";
import doublesTournament from "@/assets/doubles-tournament.jpg";
import adultTraining from "@/assets/adult-training.jpg";
import beginnersTournament from "@/assets/beginners-tournament.jpg";

const services = [
  {
    icon: Trophy,
    title: "Одиночный турнир",
    price: "500",
    description: "Участие в турнире с рейтингом TTWR. Призовые места и рейтинговые очки.",
    features: ["Рейтинг TTWR", "Призы победителям", "Все уровни"],
    image: tournament,
  },
  {
    icon: Users,
    title: "Парный турнир",
    price: "500",
    description: "Командные соревнования в парном разряде. Найдите партнёра или приходите со своим.",
    features: ["Командная игра", "Поиск партнёра", "Рейтинг TTWR"],
    image: doublesTournament,
  },
  {
    icon: Baby,
    title: "Детская секция",
    price: "500",
    description: "Групповые занятия для детей от 6 лет. Развитие координации и спортивных навыков.",
    features: ["От 6 лет", "Группы по уровню", "Опытные тренеры"],
    image: trainingKids,
  },
  {
    icon: User,
    title: "Тренировка для взрослых",
    price: "900",
    description: "Индивидуальные и групповые занятия для взрослых любого уровня подготовки.",
    features: ["Любой уровень", "Гибкий график", "Персональный подход"],
    image: adultTraining,
  },
  {
    icon: GraduationCap,
    title: "Турнир для начинающих",
    price: "500",
    description: "Специальный формат для тех, кто только начинает свой путь в настольном теннисе.",
    features: ["Без опыта", "Дружеская атмосфера", "Обучение правилам"],
    image: beginnersTournament,
  },
  {
    icon: Dumbbell,
    title: "Свободная игра",
    price: "600",
    priceNote: "с ракетками 800 ₽",
    description: "Аренда стола для самостоятельной игры. Ракетки — +200 ₽ к стоимости.",
    features: ["Аренда стола", "Ракетки +200 ₽", "Почасовая оплата"],
    image: equipment,
  },
];

export function Services() {
  const { openBooking } = useBooking();

  return (
    <section id="services" className="py-20 md:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Наши услуги
          </span>
          <h1 className="text-3xl md:text-5xl font-bold font-display mb-6">
            Услуги
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-8">
            В клубе «Топ-Спин» представлен полный спектр услуг для любителей и профессионалов 
            настольного тенниса. Мы проводим регулярные турниры с международным рейтингом TTWR, 
            индивидуальные и групповые тренировки для детей и взрослых.
          </p>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Каждый найдёт формат по душе: участие в соревнованиях, занятия с тренером 
            или свободная игра с друзьями. Всё оборудование включено в стоимость, 
            дополнительно оплачивается только прокат ракеток.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group glass-card rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 flex flex-col"
            >
              {/* Image */}
              {service.image && (
                <div className="aspect-[16/10] overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
              
              <div className="p-6 flex flex-col flex-grow">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>

                {/* Title & Price */}
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold font-display">
                    {service.title}
                  </h3>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-gradient-gold">
                      {service.price}
                    </span>
                    <span className="text-muted-foreground text-sm block">руб.</span>
                    {service.priceNote && (
                      <span className="text-xs text-primary">{service.priceNote}</span>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground mb-4 flex-grow">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  onClick={openBooking}
                  variant="outline"
                  className="w-full border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                >
                  Записаться
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Who it's for */}
        <div className="mt-20 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold font-display mb-4">Кому подходит</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Детям от 6 лет — развитие координации и спортивных навыков
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Взрослым любого уровня — от новичков до профессионалов
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Компаниям — корпоративные турниры и тимбилдинг
              </li>
            </ul>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold font-display mb-4">Что входит в стоимость</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Использование профессионального стола
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Мячи для игры и тренировок
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Доступ в комфортную зону отдыха
              </li>
            </ul>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-20">
          <h2 className="text-2xl md:text-3xl font-bold font-display text-center mb-10">
            Вопросы об <span className="text-gradient-gold">услугах</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                q: "Можно ли прийти без записи?",
                a: "Да, но лучше забронировать время заранее — особенно в вечерние часы и выходные, когда столы быстро разбирают."
              },
              {
                q: "Как проходят турниры?",
                a: "Турниры проводятся по системе плей-офф или круговой. Все результаты учитываются в международном рейтинге TTWR."
              },
              {
                q: "Можно ли прийти со своим партнёром?",
                a: "Да, на свободную игру и парные турниры можно приходить со своим партнёром или найти его на месте."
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
