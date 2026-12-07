import { MapPin, Clock, Users, Trophy, Target, Zap } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const features = [
  {
    icon: MapPin,
    title: "Удобное расположение",
    description: "г. Екатеринбург, ул. Тверитина 45, 3 этаж (ТЦ «Максидом»)",
  },
  {
    icon: Clock,
    title: "Удобный график",
    description: "Работаем ежедневно с 09:00 до 22:00 без выходных",
  },
  {
    icon: Users,
    title: "Профессиональные тренеры",
    description: "Опытные наставники для детей и взрослых любого уровня",
  },
  {
    icon: Trophy,
    title: "Турниры и соревнования",
    description: "Регулярные турниры с рейтингом TTWR для всех уровней",
  },
  {
    icon: Target,
    title: "Современное оборудование",
    description: "Профессиональные столы и инвентарь для комфортной игры",
  },
  {
    icon: Zap,
    title: "Индивидуальный подход",
    description: "Программы тренировок под ваши цели и уровень подготовки",
  },
];

interface AboutProps {
  headingLevel?: 1 | 2;
}

export function About({ headingLevel = 2 }: AboutProps) {
  const Heading = headingLevel === 1 ? "h1" : "h2";

  return (
    <section id="about" className="py-20 md:py-32 relative">
      {/* Background with image */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
        <img 
          src={heroBg} 
          alt="" 
          className="absolute inset-0 w-full h-full object-cover opacity-10"
        />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="mb-12 max-w-3xl">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            О нашем клубе
          </span>
          <Heading className="text-3xl md:text-5xl font-bold font-display mb-6">
            Почему выбирают{" "}
            <span className="text-gradient-gold">«Топ-Спин»</span>
          </Heading>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Мы создали пространство, где каждый может раскрыть свой потенциал
            в настольном теннисе — от первого знакомства с ракеткой до
            профессиональных турниров.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group glass-card rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl gradient-gold flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2 font-display">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "5+", label: "Лет опыта" },
            { value: "500+", label: "Учеников" },
            { value: "140+", label: "Турниров в год" },
            { value: "4", label: "Стола" },
          ].map((stat) => (
            <div key={stat.label} className="border-t border-border pt-5 text-left">
              <div className="text-4xl md:text-5xl font-bold text-gradient-gold mb-2 font-display">
                {stat.value}
              </div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
