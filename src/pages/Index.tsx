import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { About } from "@/components/landing/About";
import { Services } from "@/components/landing/Services";
import { Schedule } from "@/components/landing/Schedule";
import { Hall } from "@/components/landing/Hall";
import { Trainers } from "@/components/landing/Trainers";
import { Subscriptions } from "@/components/landing/Subscriptions";
import { Corporate } from "@/components/landing/Corporate";

import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import { BookingProvider } from "@/contexts/BookingContext";
import { BookingModal } from "@/components/BookingModal";
import { Helmet } from "react-helmet-async";

const getSiteUrl = () =>
  typeof window !== "undefined" ? window.location.origin : "https://xn--h1akbeale.xn--p1ai";

const Index = () => {
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    "name": "Топ-Спин",
    "description": "Клуб настольного тенниса «Топ-Спин» в Екатеринбурге: тренировки для детей и взрослых, турниры TTWR, свободная игра, абонементы.",
    "url": `${siteUrl}/`,
    "telephone": "+7-901-454-20-35",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "RU",
      "addressRegion": "Свердловская область",
      "addressLocality": "Екатеринбург",
      "streetAddress": "ул. Тверитина, 45, 3 этаж (ТЦ «Максидом»)"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "09:00",
        "closes": "22:00"
      }
    ],
    "sameAs": [
      "https://t.me/knttopspin",
      "https://vk.ru/knttopspin"
    ],
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 56.834917,
      "longitude": 60.616474
    }
  };

  return (
    <BookingProvider>
      <Helmet>
        <title>Топ-Спин — Клуб настольного тенниса в Екатеринбурге</title>
        <meta name="description" content="Клуб настольного тенниса «Топ-Спин» в Екатеринбурге. Тренировки для детей и взрослых, турниры с рейтингом TTWR, профессиональные тренеры. Запишитесь на занятие!" />
        <meta name="yandex-verification" content="57d235d3cd8f7a11" />
        <link rel="canonical" href="https://xn--h1akbeale.xn--p1ai/" />
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <About headingLevel={2} />
          <Services headingLevel={2} />
          <Schedule headingLevel={2} />
          <Hall headingLevel={2} />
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
