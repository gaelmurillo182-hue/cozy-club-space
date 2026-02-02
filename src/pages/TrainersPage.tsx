import { Header } from "@/components/landing/Header";
import { Trainers } from "@/components/landing/Trainers";
import { Footer } from "@/components/landing/Footer";
import { BookingProvider } from "@/contexts/BookingContext";
import { BookingModal } from "@/components/BookingModal";
import { Helmet } from "react-helmet-async";

const TrainersPage = () => {
  return (
    <BookingProvider>
      <Helmet>
        <title>Тренеры по настольному теннису — опыт, специализация, запись</title>
        <meta name="description" content="Профили тренеров клуба «Топ-Спин»: мастера спорта, КМС, призёры чемпионатов России. Кому подходит, как записаться на занятие." />
        <link rel="canonical" href="https://xn--h1akbeale.xn--p1ai/trainers" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24">
          <Trainers />
        </main>
        <Footer />
        <BookingModal />
      </div>
    </BookingProvider>
  );
};

export default TrainersPage;
