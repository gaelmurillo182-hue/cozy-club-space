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
        <title>Контакты клуба «Топ-Спин» — адрес, телефон, как добраться</title>
        <meta name="description" content="Адрес: ул. Тверитина 45, 3 этаж (ТЦ Максидом). Телефон +7 (901) 454-20-35. Часы работы, мессенджеры и схема проезда." />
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
