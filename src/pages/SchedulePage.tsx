import { Header } from "@/components/landing/Header";
import { Schedule } from "@/components/landing/Schedule";
import { Footer } from "@/components/landing/Footer";
import { BookingProvider } from "@/contexts/BookingContext";
import { BookingModal } from "@/components/BookingModal";
import { Helmet } from "react-helmet-async";

const SchedulePage = () => {
  return (
    <BookingProvider>
      <Helmet>
        <title>Расписание занятий — Клуб настольного тенниса «Топ-Спин»</title>
        <meta name="description" content="Расписание тренировок и турниров клуба «Топ-Спин». Детские секции, взрослые группы, одиночные и парные турниры с рейтингом TTWR." />
        <link rel="canonical" href="https://xn--h1akbeale.xn--p1ai/schedule" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24">
          <Schedule />
        </main>
        <Footer />
        <BookingModal />
      </div>
    </BookingProvider>
  );
};

export default SchedulePage;
