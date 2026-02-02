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
        <title>Расписание тренировок и турниров — «Топ-Спин», Екатеринбург</title>
        <meta name="description" content="Актуальное расписание занятий для взрослых и детей, турниры и свободная игра. Уточнение и запись через Telegram." />
        <link rel="canonical" href="https://xn--h1akbeale.xn--p1ai/schedule" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24">
          <Schedule headingLevel={1} />
        </main>
        <Footer />
        <BookingModal />
      </div>
    </BookingProvider>
  );
};

export default SchedulePage;
