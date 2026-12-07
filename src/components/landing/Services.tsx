import { Button } from "@/components/ui/button";
import { Users, User, Baby, GraduationCap, Trophy, Dumbbell } from "lucide-react";
import { useBooking } from "@/contexts/BookingContext";
import trainingKids from "@/assets/training-kids.jpg";
import tournament from "@/assets/tournament.jpg";
import equipment from "@/assets/equipment.jpg";
import doublesTournament from "@/assets/doubles-tournament.jpg";
import adultTraining from "@/assets/adult-training.jpg";
import beginnersTournament from "@/assets/beginners-tournament.jpg";

const serviceData = [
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

const services = [serviceData[2], serviceData[3], serviceData[5], serviceData[0], serviceData[1], serviceData[4]];

interface ServicesProps {
  headingLevel?: 1 | 2;
}

export function Services({ headingLevel = 2 }: ServicesProps) {
  const { openBooking } = useBooking();
  const Heading = headingLevel === 1 ? "h1" : "h2";

  return (
    <section id="services" className="py-16 md:py-24 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="game-section-head">
          <div><p className="game-section-kicker">01 / ФОРМАТЫ ИГРЫ</p><Heading>Найди свою <span className="text-primary">игру.</span></Heading></div>
          <p>Тренируйтесь, участвуйте в турнирах или просто приходите играть с друзьями. Выбирайте формат под свой уровень и цели.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service,index) => (
            <article key={service.title} className="game-service-card">
              <div className="game-service-photo">
                <img src={service.image} alt={service.title} loading="lazy" decoding="async" />
                <span className="game-service-index">{String(index+1).padStart(2,"0")} /</span>
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-grow">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="text-xl md:text-2xl font-bold font-display">{service.title}</h3>
                  <div className="text-right shrink-0"><span className="text-2xl font-bold text-primary tabular-nums">{service.price} ₽</span>{service.priceNote && <span className="text-xs text-muted-foreground block">{service.priceNote}</span>}</div>
                </div>
                <p className="text-muted-foreground mb-4 flex-grow">{service.description}</p>
                <ul className="flex flex-wrap gap-2 mb-6">{service.features.map(feature=><li className="border border-border rounded-sm px-2 py-1 text-xs text-muted-foreground" key={feature}>{feature}</li>)}</ul>
                <Button onClick={openBooking} variant="outline" className="min-h-12 w-full border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground">Записаться <span aria-hidden="true" className="ml-auto">↗</span></Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
