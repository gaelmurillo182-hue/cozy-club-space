import { Header } from "@/components/landing/Header";
import { Services } from "@/components/landing/Services";
import { Footer } from "@/components/landing/Footer";
import { BookingProvider } from "@/contexts/BookingContext";
import { BookingModal } from "@/components/BookingModal";
import { Helmet } from "react-helmet-async";

const ServicesPage = () => {
  return (
    <BookingProvider>
      <Helmet>
        <title>Услуги клуба настольного тенниса в Екатеринбурге — «Топ-Спин»</title>
        <meta name="description" content="Тренировки для взрослых и детей, турниры TTWR, свободная игра и аренда столов. Запись онлайн." />
        <link rel="canonical" href="https://xn--h1akbeale.xn--p1ai/services" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24">
          <Services headingLevel={1} />
        </main>
        <Footer />
        <BookingModal />
      </div>
    </BookingProvider>
  );
};

export default ServicesPage;
