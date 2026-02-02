import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { About } from "@/components/landing/About";
import { Services } from "@/components/landing/Services";
import { Schedule } from "@/components/landing/Schedule";
import { Trainers } from "@/components/landing/Trainers";
import { Subscriptions } from "@/components/landing/Subscriptions";
import { Corporate } from "@/components/landing/Corporate";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import { BookingProvider } from "@/contexts/BookingContext";
import { BookingModal } from "@/components/BookingModal";

const Index = () => {
  return (
    <BookingProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <About headingLevel={2} />
          <Services headingLevel={2} />
          <Schedule headingLevel={2} />
          <Trainers headingLevel={2} />
          <Subscriptions headingLevel={2} />
          <Corporate />
          <Contact headingLevel={2} />
        </main>
        <Footer />
        <BookingModal />
      </div>
    </BookingProvider>
  );
};

export default Index;
