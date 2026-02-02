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
        <title>Абонементы и цены — клуб «Топ-Спин» (Екатеринбург)</title>
        <meta name="description" content="Абонементы для взрослых и детей, разовые посещения, что входит и условия. Выберите формат и запишитесь онлайн." />
        <link rel="canonical" href="https://xn--h1akbeale.xn--p1ai/subscriptions" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24">
          <Subscriptions headingLevel={1} />
        </main>
        <Footer />
        <BookingModal />
      </div>
    </BookingProvider>
  );
};

export default SubscriptionsPage;
