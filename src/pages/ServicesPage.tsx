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
        <title>Услуги клуба настольного тенниса — тренировки, турниры, аренда</title>
        <meta name="description" content="Индивидуальные и групповые тренировки, детские занятия, турниры с рейтингом TTWR, аренда столов. Цены от 500₽ в Екатеринбурге." />
        <link rel="canonical" href="https://xn--h1akbeale.xn--p1ai/services" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24">
          <Services />
        </main>
        <Footer />
        <BookingModal />
      </div>
    </BookingProvider>
  );
};

export default ServicesPage;
