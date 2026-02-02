import { Header } from "@/components/landing/Header";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import { BookingProvider } from "@/contexts/BookingContext";
import { BookingModal } from "@/components/BookingModal";
import { Helmet } from "react-helmet-async";

const ContactPage = () => {
  return (
    <BookingProvider>
      <Helmet>
        <title>Контакты — Клуб настольного тенниса «Топ-Спин» в Екатеринбурге</title>
        <meta name="description" content="Клуб «Топ-Спин»: ул. Тверитина 45, 3 этаж (ТЦ Максидом). Телефон +7 (901) 454-20-35. Работаем ежедневно с 09:00 до 22:00." />
        <link rel="canonical" href="https://xn--h1akbeale.xn--p1ai/contact" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24">
          <Contact />
        </main>
        <Footer />
        <BookingModal />
      </div>
    </BookingProvider>
  );
};

export default ContactPage;
