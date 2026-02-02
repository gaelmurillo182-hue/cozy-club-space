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
        <title>Тренеры — Клуб настольного тенниса «Топ-Спин» в Екатеринбурге</title>
        <meta name="description" content="Профессиональные тренеры клуба «Топ-Спин»: мастера спорта, призёры чемпионатов России и УрФО. Индивидуальные и групповые занятия." />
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
