import { Header } from "@/components/landing/Header";
import { Subscriptions } from "@/components/landing/Subscriptions";
import { Footer } from "@/components/landing/Footer";
import { BookingProvider } from "@/contexts/BookingContext";
import { BookingModal } from "@/components/BookingModal";
import { Helmet } from "react-helmet-async";

const SubscriptionsPage = () => {
  return (
    <BookingProvider>
      <Helmet>
        <title>Абонементы и цены — Клуб настольного тенниса «Топ-Спин»</title>
        <meta name="description" content="Абонементы на тренировки по настольному теннису от 3200₽. Детские и взрослые программы, разовые занятия. Выгодные цены в клубе «Топ-Спин»." />
        <link rel="canonical" href="https://xn--h1akbeale.xn--p1ai/subscriptions" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24">
          <Subscriptions />
        </main>
        <Footer />
        <BookingModal />
      </div>
    </BookingProvider>
  );
};

export default SubscriptionsPage;
