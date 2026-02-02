import { Award, Star, Phone } from "lucide-react";

import veraSmirnova from "@/assets/trainers/vera-smirnova.png";
import polinaDegtyareva from "@/assets/trainers/polina-degtyareva.png";
import evgenyPopov from "@/assets/trainers/evgeny-popov.png";
import alexeyKarmanov from "@/assets/trainers/alexey-karmanov.png";
import arinaAssapova from "@/assets/trainers/arina-assapova.png";
import alexanderTyutryumov from "@/assets/trainers/alexander-tyutryumov.png";

const trainers = [
  {
    name: "Вера Смирнова",
    role: "Тренер",
    photo: veraSmirnova,
    achievements: [
      "Мастер спорта",
      "Победитель Клубного Чемпионата ФНТР (супер-лига)",
      "Призёр Первенства России",
      "Призёр Чемпионата УрФО",
    ],
    description: "Опыт и профессионализм Веры позволяет ей эффективно передавать знания и навыки ученикам.",
    phone: "+7 992 335-26-47",
    telegram: "@verochkkaa",
  },
  {
    name: "Полина Дегтярева",
    role: "Тренер",
    photo: polinaDegtyareva,
    achievements: [
      "Мастер спорта",
      "Призёр Командного чемпионата России",
      "Многократный победитель первенств УрФО",
    ],
    description: "Владеет глубокими знаниями техники и тактики игры, а также принципами эффективного тренировочного процесса.",
    phone: "+7 912 617-80-61",
    telegram: "@Polinaaa21deg",
  },
  {
    name: "Евгений Попов",
    role: "Тренер",
    photo: evgenyPopov,
    achievements: [
      "КМС",
      "Призёр областных и российских соревнований",
      "Опыт выступлений на уровне страны",
    ],
    description: "Находит общий язык с каждым спортсменом — от младших возрастов до взрослых игроков.",
    phone: "+7 912 634-74-35",
  },
  {
    name: "Алексей Карманов",
    role: "Тренер",
    photo: alexeyKarmanov,
    achievements: [
      "Индивидуальные тренировки",
      "Работа с начинающими",
      "Персональный подход",
    ],
    description: "Помогает пройти путь от первых робких ударов до уверенной и техничной игры. Индивидуально 1600₽/час, сплит 2200₽/час.",
    phone: "+7 912 220-55-76",
  },
  {
    name: "Арина Ассапова",
    role: "Тренер",
    photo: arinaAssapova,
    achievements: [
      "КМС",
      "Призёр первенства России (парный разряд)",
      "Победитель первенств УрФО",
    ],
    description: "Работает и со взрослыми, и с детьми. Призёр Всероссийских соревнований.",
    phone: "+7 912 642-81-40",
    telegram: "@arinkisfg",
  },
  {
    name: "Александр Тютрюмов",
    role: "Спарринг-партнёр",
    photo: alexanderTyutryumov,
    achievements: [
      "Чемпион России (до 22 лет)",
      "Серебряный призёр «Топ-16 России»",
      "Призёр чемпионата России",
      "Рейтинг: 1889",
    ],
    description: "Действующий спортсмен клуба УГМК, лучший игрок Свердловской области. 1ч — 2500₽, 1.5ч — 3500₽ + аренда.",
    phone: "+7 912 239-28-40",
    telegram: "@tiutriumov",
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
          <h1 className="text-3xl md:text-5xl font-bold font-display mb-6">
            Тренеры
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-8">
            В клубе «Топ-Спин» работают профессиональные тренеры — мастера спорта, 
            кандидаты в мастера спорта, призёры чемпионатов России и УрФО. Каждый из них 
            имеет опыт работы с учениками разного возраста и уровня подготовки.
          </p>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Наши тренеры помогут вам освоить технику игры, улучшить физическую форму 
            и подготовиться к соревнованиям. Выберите тренера и запишитесь на индивидуальное 
            или групповое занятие.
          </p>
        </div>

        {/* Trainers grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer) => (
            <div
              key={trainer.name}
              className="group glass-card rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300"
            >
              {/* Photo */}
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={trainer.photo}
                  alt={trainer.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6">
                {/* Name & Role */}
                <h3 className="text-xl font-semibold font-display mb-1">
                  {trainer.name}
                </h3>
                <p className="text-primary font-medium text-sm mb-3">
                  {trainer.role}
                </p>

                {/* Description */}
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {trainer.description}
                </p>

                {/* Achievements */}
                <div className="space-y-2 mb-4">
                  {trainer.achievements.slice(0, 3).map((achievement) => (
                    <div
                      key={achievement}
                      className="flex items-center gap-2 text-xs"
                    >
                      <Award className="w-3 h-3 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{achievement}</span>
                    </div>
                  ))}
                </div>

                {/* Contact */}
                <div className="pt-4 border-t border-border/30">
                  <a
                    href={`tel:${trainer.phone.replace(/[\s\-\(\)]/g, "")}`}
                    className="flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    <Phone className="w-4 h-4" />
                    {trainer.phone}
                  </a>
                  {trainer.telegram && (
                    <a
                      href={`https://t.me/${trainer.telegram.replace("@", "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-primary hover:underline mt-2"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.692-1.653-1.123-2.678-1.799-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.015-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.009-1.252-.242-1.865-.442-.751-.244-1.349-.374-1.297-.789.027-.216.324-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.015 3.333-1.386 4.025-1.627 4.477-1.635.099-.002.321.023.465.141.121.099.155.232.17.325.015.093.034.306.019.472z"/>
                      </svg>
                      {trainer.telegram}
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* How to choose */}
        <div className="mt-20 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold font-display mb-4">Как выбрать тренера</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Для детей — выбирайте тренеров с опытом работы с младшими возрастами
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Для подготовки к турнирам — тренеры с рейтингом и соревновательным опытом
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Для спарринга — Александр Тютрюмов, действующий спортсмен с высоким рейтингом
              </li>
            </ul>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold font-display mb-4">Как записаться</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Позвоните тренеру напрямую по номеру из карточки
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Напишите в Telegram — контакт указан в профиле
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                Оставьте заявку на сайте — мы подберём подходящего тренера
              </li>
            </ul>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-20">
          <h2 className="text-2xl md:text-3xl font-bold font-display text-center mb-10">
            Вопросы о <span className="text-gradient-gold">тренерах</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                q: "Можно ли поменять тренера?",
                a: "Да, вы можете попробовать занятия с разными тренерами и выбрать того, с кем комфортнее работать."
              },
              {
                q: "Сколько стоит индивидуальная тренировка?",
                a: "Стоимость зависит от тренера — от 1600₽ до 2500₽ за час. Точные цены указаны в карточках тренеров."
              },
              {
                q: "Можно ли заниматься вдвоём с одним тренером?",
                a: "Да, доступен формат сплит-тренировки для двух человек. Уточняйте стоимость у выбранного тренера."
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
