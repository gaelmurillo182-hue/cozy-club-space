import hall1 from "@/assets/hall-1.jpg";
import hall2 from "@/assets/hall-2.jpg";

interface HallProps {
  headingLevel?: 2 | 3;
}

export function Hall({ headingLevel = 2 }: HallProps) {
  const Heading = `h${headingLevel}` as const;

  return (
    <section id="hall" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <Heading className="text-3xl md:text-4xl font-bold font-display mb-4">
            Наш <span className="text-gradient-gold">зал</span>
          </Heading>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Современный зал с профессиональными столами JOOLA и покрытием для комфортной игры
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="rounded-2xl overflow-hidden border border-border/50 shadow-lg">
            <img
              src={hall1}
              alt="Зал клуба настольного тенниса Топ-Спин — столы JOOLA"
              className="w-full h-64 md:h-80 object-cover"
              loading="lazy"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border border-border/50 shadow-lg">
            <img
              src={hall2}
              alt="Профессиональные столы для настольного тенниса в клубе Топ-Спин"
              className="w-full h-64 md:h-80 object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
