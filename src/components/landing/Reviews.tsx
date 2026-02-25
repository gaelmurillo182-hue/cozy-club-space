import { Star, ExternalLink, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const YANDEX_MAPS_URL = "https://yandex.ru/maps/-/CPezNH0R";

export function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
            Отзывы наших <span className="text-gradient-gold">гостей</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Нам важно ваше мнение! Посмотрите, что говорят о нас на Яндекс Картах
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Yandex Map embed */}
          <div className="rounded-2xl overflow-hidden border border-border/50 shadow-lg mb-8">
            <iframe
              src="https://yandex.ru/map-widget/v1/?um=constructor%3A1&source=constructor&ll=60.616474%2C56.834917&z=16&pt=60.616474%2C56.834917%2Cpm2rdm"
              className="w-full border-0"
              style={{ height: 350 }}
              loading="lazy"
              title="Клуб настольного тенниса Топ-Спин на карте"
              allowFullScreen
            />
          </div>

          {/* Review highlights card */}
          <div className="glass-card rounded-2xl p-8 mb-8 text-center">
            <div className="flex items-center justify-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-7 w-7 fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>
            <p className="text-xl font-semibold mb-2">
              Отличные отзывы на Яндекс Картах
            </p>
            <p className="text-muted-foreground">
              Наши гости ценят профессиональный подход тренеров и дружескую атмосферу клуба
            </p>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="gradient-gold text-primary-foreground font-semibold hover:opacity-90"
            >
              <a href={YANDEX_MAPS_URL} target="_blank" rel="noopener noreferrer">
                <Star className="mr-2 h-5 w-5" />
                Оставить отзыв
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary/50 text-primary hover:bg-primary/10"
            >
              <a href={YANDEX_MAPS_URL} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-5 w-5" />
                Читать все отзывы
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
