import { useState } from "react";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke("send-booking", {
        body: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          formType: "contact",
        },
      });

      if (error) throw error;

      toast({
        title: "Заявка отправлена!",
        description: "Мы свяжемся с вами в ближайшее время.",
      });

      setFormData({ name: "", phone: "", email: "", message: "" });
    } catch (error) {
      console.error("Error submitting contact form:", error);
      toast({
        title: "Ошибка",
        description: "Не удалось отправить заявку. Попробуйте позже.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="py-20 md:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Контакты
          </span>
          <h1 className="text-3xl md:text-5xl font-bold font-display mb-6">
            Контакты
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-8">
            Клуб настольного тенниса «Топ-Спин» расположен в ТЦ «Максидом» на третьем этаже. 
            Добраться можно на общественном транспорте до остановки «Тверитина» или на личном 
            автомобиле — рядом есть бесплатная парковка.
          </p>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Мы работаем ежедневно с 09:00 до 22:00 без выходных. Позвоните нам, напишите 
            в мессенджер или оставьте заявку — ответим в течение часа.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className="space-y-8">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-xl font-semibold font-display mb-6">
                Информация
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-medium mb-1">Адрес</p>
                    <p className="text-muted-foreground">
                      г. Екатеринбург, ул. Тверитина 45,
                      <br />3 этаж (ТЦ «Максидом»)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary-foreground" />
                  </div>
                <div>
                    <p className="font-medium mb-1">Телефон</p>
                    <a
                      href="tel:+79014542035"
                      className="text-primary hover:underline"
                    >
                      +7 (901) 454-20-35
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-medium mb-1">Режим работы</p>
                    <p className="text-muted-foreground">
                      Ежедневно с 09:00 до 22:00
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-medium mb-1">Telegram-канал</p>
                    <a
                      href="https://t.me/knttopspin"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      @knttopspin
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary-foreground" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.864-.525-2.05-1.727-1.033-1-1.49-1.135-1.744-1.135-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4 8.78 4 8.356c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.678.847 2.454 2.27 4.606 2.862 4.606.22 0 .322-.102.322-.66V9.74c-.068-1.186-.695-1.287-.695-1.71 0-.203.17-.407.44-.407h2.744c.373 0 .508.203.508.643v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.254-1.406 2.15-3.574 2.15-3.574.119-.254.322-.491.763-.491h1.744c.525 0 .644.27.525.643-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.779 1.203 1.253.745.847 1.32 1.558 1.473 2.05.17.492-.085.745-.576.745z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium mb-1">ВКонтакте</p>
                    <a
                      href="https://vk.ru/knttopspin"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      vk.ru/knttopspin
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="glass-card rounded-2xl overflow-hidden h-64">
              <iframe
                src="https://yandex.ru/map-widget/v1/?ll=60.616474%2C56.834917&z=17&l=map&pt=60.616474%2C56.834917%2Cpm2rdm"
                width="100%"
                height="100%"
                frameBorder="0"
                className="w-full h-full"
                title="Карта"
                allowFullScreen
              />
            </div>

            {/* Yandex Maps Badge */}
            <a
              href="https://yandex.ru/maps/-/CLtpVK2a"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 glass-card rounded-xl p-4 hover:border-primary/50 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-[#FC3F1D] flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <div>
                <p className="font-medium text-sm">Мы на Яндекс.Картах</p>
                <p className="text-muted-foreground text-xs">Посмотреть на карте</p>
              </div>
            </a>
          </div>

          {/* Contact form */}
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-2xl font-bold font-display mb-2 text-center">
              Хотите записаться к нам на занятие?
            </h3>
            <p className="text-center text-muted-foreground mb-6">
              заполните форму
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground font-medium">
                  Ваше имя *
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Как к вам обращаться?"
                  required
                  className="bg-secondary/50 border-border focus:border-primary text-foreground placeholder:text-muted-foreground rounded-xl h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-foreground font-medium">
                  Телефон *
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+7 (000) 000-00-00"
                  required
                  className="bg-secondary/50 border-border focus:border-primary text-foreground placeholder:text-muted-foreground rounded-xl h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-foreground font-medium">
                  Сообщение
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Хочу записаться на тренировку..."
                  rows={4}
                  className="bg-secondary/50 border-border focus:border-primary text-foreground placeholder:text-muted-foreground rounded-xl resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full gradient-gold text-primary-foreground font-semibold py-6 rounded-xl text-lg hover:opacity-90"
              >
                {isSubmitting ? "Отправка..." : "Отправить"}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
              </p>
            </form>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-20">
          <h2 className="text-2xl md:text-3xl font-bold font-display text-center mb-10">
            Как <span className="text-gradient-gold">добраться</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                q: "Как добраться на общественном транспорте?",
                a: "Остановка «Тверитина» — автобусы 18, 50, 54. От остановки 3 минуты пешком до ТЦ «Максидом»."
              },
              {
                q: "Есть ли парковка?",
                a: "Да, бесплатная парковка ТЦ «Максидом». Вход в клуб с торца здания, 3 этаж."
              },
              {
                q: "Как найти вход в клуб?",
                a: "Вход со стороны улицы Тверитина. Поднимитесь на 3 этаж — клуб находится рядом с лифтом."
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
