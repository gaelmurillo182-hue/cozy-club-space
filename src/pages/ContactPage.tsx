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
        <title>Контакты клуба «Топ-Спин» — Екатеринбург, Тверитина 45</title>
        <meta name="description" content="Адрес, телефон, часы работы, карта и как добраться до клуба настольного тенниса «Топ-Спин»." />
        <link rel="canonical" href="https://xn--h1akbeale.xn--p1ai/contact" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24">
          <Contact headingLevel={1} />
        </main>
        <Footer />
        <BookingModal />
      </div>
    </BookingProvider>
  );
};

export default ContactPage;
