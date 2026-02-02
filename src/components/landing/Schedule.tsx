import { Calendar, Clock, Info } from "lucide-react";

const scheduleData = [
  {
    day: "Понедельник",
    events: [
      { time: "16:00-17:30", title: "Детская секция", note: "" },
      { time: "19:30-21:00", title: "Тренировка для взрослых", note: "" },
    ],
  },
  {
    day: "Вторник",
    events: [
      { time: "19:00", title: "Парный турнир", note: "" },
    ],
  },
  {
    day: "Среда",
    events: [
      { time: "16:00-17:30", title: "Детская секция", note: "" },
      { time: "19:30-21:00", title: "Тренировка для взрослых", note: "" },
    ],
  },
  {
    day: "Четверг",
    events: [],
  },
  {
    day: "Пятница",
    events: [
      { time: "16:00-17:30", title: "Детская секция", note: "" },
    ],
  },
  {
    day: "Суббота",
    events: [
      { time: "13:00", title: "Одиночный турнир", note: "рейтинг 0-250, РФ TTWR" },
      { time: "16:00", title: "Одиночный турнир", note: "рейтинг 250+, РФ TTWR" },
    ],
  },
  {
    day: "Воскресенье",
    events: [
      { time: "16:00", title: "Одиночный турнир", note: "рейтинг 400+, РФ TTWR" },
    ],
  },
];

export function Schedule() {
  return (
    <section id="schedule" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Calendar className="inline-block w-4 h-4 mr-2" />
            Расписание
          </span>
          <h1 className="text-3xl md:text-5xl font-bold font-display mb-6">
            Расписание
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-8">
            Мы проводим тренировки и турниры каждый день недели. Детские секции работают 
            в понедельник, среду и пятницу, групповые занятия для взрослых — по понедельникам 
            и средам. Турниры с рейтингом TTWR проходят по выходным.
          </p>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Свободная игра доступна в любой день с 09:00 до 22:00 — просто забронируйте 
            стол через нашу систему бесконтактного доступа или позвоните нам.
          </p>
        </div>

        {/* Schedule grid */}
        <div className="grid lg:grid-cols-7 gap-4">
          {scheduleData.map((day) => (
            <div
              key={day.day}
              className="glass-card rounded-2xl p-4 hover:border-primary/30 transition-all"
            >
              <h3 className="font-semibold text-primary text-center mb-4 pb-3 border-b border-border/50">
                {day.day}
              </h3>
              <div className="space-y-3">
                {day.events.map((event, idx) => (
                  <div
                    key={idx}
                    className="bg-secondary/30 rounded-lg p-3 hover:bg-secondary/50 transition-colors"
                  >
                    <div className="flex items-center gap-2 text-primary text-sm font-medium mb-1">
                      <Clock className="w-3 h-3" />
                      {event.time}
                    </div>
                    <div className="font-medium text-sm">{event.title}</div>
                    {event.note && (
                      <div className="text-muted-foreground text-xs mt-1">
                        {event.note}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Notes */}
        <div className="mt-8 space-y-4 max-w-2xl mx-auto">
          <div className="glass-card rounded-xl p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Важно:</strong> Расписание может меняться.
              Для записи на турниры и уточнения актуального расписания подписывайтесь
              на наш{" "}
              <a
                href="https://t.me/knttopspin"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Telegram-канал
              </a>
              .
            </p>
          </div>
          
          <div className="glass-card rounded-xl p-4 flex items-start gap-3 border-primary/30">
            <div className="w-8 h-8 rounded-lg gradient-gold flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-primary-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Бесконтактный доступ:</strong> У нас работает система 
              бесконтактного доступа для удобного бронирования столов — приходите и играйте в любое время!
            </p>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16">
          <h2 className="text-2xl md:text-3xl font-bold font-display text-center mb-10">
            Вопросы о <span className="text-gradient-gold">расписании</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                q: "Как записаться на турнир?",
                a: "Запись на турниры осуществляется через наш Telegram-канал @knttopspin. Публикуем анонсы за 2-3 дня до мероприятия."
              },
              {
                q: "Можно ли перенести тренировку?",
                a: "Да, предупредите нас минимум за 3 часа до занятия, и мы подберём другое время."
              },
              {
                q: "Что такое рейтинг TTWR?",
                a: "TTWR — международная система рейтинга настольного тенниса. Результаты всех наших турниров учитываются в этой системе."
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
