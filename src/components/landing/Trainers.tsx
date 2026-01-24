import { User, Award, Star } from "lucide-react";

const trainers = [
  {
    name: "Александр Петров",
    role: "Главный тренер",
    specialization: "Взрослые, профессионалы",
    experience: "15 лет опыта",
    achievements: ["Мастер спорта", "Тренер высшей категории"],
  },
  {
    name: "Елена Соколова",
    role: "Детский тренер",
    specialization: "Дети 6-14 лет",
    experience: "10 лет опыта",
    achievements: ["КМС", "Педагогическое образование"],
  },
  {
    name: "Михаил Иванов",
    role: "Тренер",
    specialization: "Начинающие, любители",
    experience: "8 лет опыта",
    achievements: ["КМС", "Сертифицированный тренер ФНТР"],
  },
  {
    name: "Анна Кузнецова",
    role: "Тренер",
    specialization: "Женские группы, дети",
    experience: "7 лет опыта",
    achievements: ["МС", "Призёр чемпионата УрФО"],
  },
];

export function Trainers() {
  return (
    <section id="trainers" className="py-20 md:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Наша команда
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">
            Профессиональные{" "}
            <span className="text-gradient-gold">тренеры</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Наши тренеры — опытные спортсмены и педагоги, которые помогут вам
            достичь ваших целей в настольном теннисе.
          </p>
        </div>

        {/* Trainers grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer) => (
            <div
              key={trainer.name}
              className="group glass-card rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 text-center"
            >
              {/* Avatar placeholder */}
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <User className="w-12 h-12 text-primary/60" />
              </div>

              {/* Name & Role */}
              <h3 className="text-xl font-semibold font-display mb-1">
                {trainer.name}
              </h3>
              <p className="text-primary font-medium text-sm mb-3">
                {trainer.role}
              </p>

              {/* Specialization */}
              <p className="text-muted-foreground text-sm mb-4">
                {trainer.specialization}
              </p>

              {/* Experience */}
              <div className="flex items-center justify-center gap-2 text-sm mb-4">
                <Star className="w-4 h-4 text-primary" />
                <span>{trainer.experience}</span>
              </div>

              {/* Achievements */}
              <div className="space-y-2">
                {trainer.achievements.map((achievement) => (
                  <div
                    key={achievement}
                    className="flex items-center justify-center gap-2 text-xs bg-secondary/30 rounded-full px-3 py-1"
                  >
                    <Award className="w-3 h-3 text-primary" />
                    {achievement}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
