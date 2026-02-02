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
        <title>Тренеры по настольному теннису — «Топ-Спин», Екатеринбург</title>
        <meta name="description" content="Профили тренеров клуба: опыт, достижения, специализация и контакты. Поможем подобрать тренера под ваш уровень." />
        <link rel="canonical" href="https://xn--h1akbeale.xn--p1ai/trainers" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24">
          <Trainers headingLevel={1} />
        </main>
        <Footer />
        <BookingModal />
      </div>
    </BookingProvider>
  );
};

export default TrainersPage;
