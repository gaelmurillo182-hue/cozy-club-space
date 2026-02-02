import { Header } from "@/components/landing/Header";
import { About } from "@/components/landing/About";
import { Footer } from "@/components/landing/Footer";
import { BookingProvider } from "@/contexts/BookingContext";
import { BookingModal } from "@/components/BookingModal";
import { Helmet } from "react-helmet-async";

const AboutPage = () => {
  return (
    <BookingProvider>
      <Helmet>
        <title>О клубе — Клуб настольного тенниса «Топ-Спин» в Екатеринбурге</title>
        <meta name="description" content="Клуб настольного тенниса «Топ-Спин» — 5+ лет опыта, 500+ учеников, 140+ турниров в год. Профессиональное оборудование и тренеры в Екатеринбурге." />
        <link rel="canonical" href="https://xn--h1akbeale.xn--p1ai/about" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24">
          <About />
        </main>
        <Footer />
        <BookingModal />
      </div>
    </BookingProvider>
  );
};

export default AboutPage;
