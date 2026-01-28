import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useBooking } from "@/contexts/BookingContext";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const serviceTypes = [
  "Одиночный турнир",
  "Парный турнир",
  "Детская секция",
  "Тренировка для взрослых",
  "Турнир для начинающих",
  "Свободная игра",
  "Индивидуальная тренировка",
];

const contactMethods = [
  { id: "email", label: "E-mail" },
  { id: "phone", label: "По телефону" },
];

export function BookingModal() {
  const { isBookingOpen, closeBooking } = useBooking();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    contactMethods: [] as string[],
    agreement: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.agreement) {
      toast({
        title: "Ошибка",
        description: "Необходимо согласие с политикой конфиденциальности",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke("send-booking", {
        body: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          serviceType: formData.serviceType,
          contactMethods: formData.contactMethods,
          formType: "booking",
        },
      });

      if (error) throw error;

      toast({
        title: "Заявка отправлена!",
        description: "Мы свяжемся с вами в ближайшее время.",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        serviceType: "",
        contactMethods: [],
        agreement: false,
      });
      closeBooking();
    } catch (error) {
      console.error("Error submitting booking:", error);
      toast({
        title: "Ошибка",
        description: "Не удалось отправить заявку. Попробуйте позже.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContactMethodChange = (methodId: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      contactMethods: checked
        ? [...prev.contactMethods, methodId]
        : prev.contactMethods.filter((id) => id !== methodId),
    }));
  };

  return (
    <Dialog open={isBookingOpen} onOpenChange={(open) => !open && closeBooking()}>
      <DialogContent className="sm:max-w-[500px] bg-card border-border p-0 overflow-hidden">
        <div className="p-6 md:p-8">
          <DialogHeader className="mb-6">
            <DialogTitle className="text-2xl md:text-3xl font-bold text-center text-foreground font-display">
              Хотите записаться к нам на занятие?
            </DialogTitle>
            <p className="text-center text-muted-foreground mt-2">
              заполните форму
            </p>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="booking-name" className="text-foreground font-medium">
                Ваше имя
              </Label>
              <Input
                id="booking-name"
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="Как к вам обращаться?"
                required
                className="bg-secondary/50 border-border focus:border-primary text-foreground placeholder:text-muted-foreground rounded-xl h-12"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="booking-email" className="text-foreground font-medium">
                Email
              </Label>
              <Input
                id="booking-email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, email: e.target.value }))
                }
                placeholder="Email"
                className="bg-secondary/50 border-border focus:border-primary text-foreground placeholder:text-muted-foreground rounded-xl h-12"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="booking-phone" className="text-foreground font-medium">
                Телефон
              </Label>
              <Input
                id="booking-phone"
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, phone: e.target.value }))
                }
                placeholder="+7 (000) 000-00-00"
                required
                className="bg-secondary/50 border-border focus:border-primary text-foreground placeholder:text-muted-foreground rounded-xl h-12"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-foreground font-medium">Вид занятий</Label>
              <Select
                value={formData.serviceType}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, serviceType: value }))
                }
              >
                <SelectTrigger className="bg-secondary/50 border-border focus:border-primary text-foreground rounded-xl h-12">
                  <SelectValue placeholder="Выберите вид занятий" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border z-50">
                  {serviceTypes.map((service) => (
                    <SelectItem 
                      key={service} 
                      value={service}
                      className="text-foreground hover:bg-secondary/50 focus:bg-secondary/50 cursor-pointer"
                    >
                      {service}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label className="text-foreground font-medium">
                Предпочтительный вид связи
              </Label>
              <div className="space-y-2">
                {contactMethods.map((method) => (
                  <div key={method.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`contact-${method.id}`}
                      checked={formData.contactMethods.includes(method.id)}
                      onCheckedChange={(checked) =>
                        handleContactMethodChange(method.id, checked as boolean)
                      }
                      className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                    />
                    <label
                      htmlFor={`contact-${method.id}`}
                      className="text-sm text-foreground cursor-pointer"
                    >
                      {method.label}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-start space-x-2">
              <Checkbox
                id="agreement"
                checked={formData.agreement}
                onCheckedChange={(checked) =>
                  setFormData((prev) => ({ ...prev, agreement: checked as boolean }))
                }
                className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground mt-0.5"
              />
              <label
                htmlFor="agreement"
                className="text-sm text-foreground cursor-pointer"
              >
                согласен с договором-офертой и с политикой конфиденциальности
              </label>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full gradient-gold text-primary-foreground font-semibold py-6 rounded-xl text-lg hover:opacity-90"
            >
              {isSubmitting ? "Отправка..." : "Отправить"}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              <a href="#" className="text-primary hover:underline">
                договор-оферта
              </a>{" "}
              и{" "}
              <a href="#" className="text-primary hover:underline">
                политика конфиденциальности
              </a>
            </p>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
