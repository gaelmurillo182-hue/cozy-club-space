import { Header } from "@/components/landing/Header";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import { BookingProvider } from "@/contexts/BookingContext";
import { BookingModal } from "@/components/BookingModal";
import { Helmet } from "react-helmet-async";

const getSiteUrl = () =>
  typeof window !== "undefined" ? window.location.origin : "https://xn--h1akbeale.xn--p1ai";

const ContactPage = () => {
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    "name": "Топ-Спин",
    "description": "Клуб настольного тенниса «Топ-Спин» в Екатеринбурге: тренировки для детей и взрослых, турниры TTWR, свободная игра, абонементы.",
    "url": `${siteUrl}/`,
    "telephone": "+7-919-392-62-81",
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
        <title>Контакты клуба «Топ-Спин» — Екатеринбург, Тверитина 45</title>
        <meta name="description" content="Адрес, телефон, часы работы, карта и как добраться до клуба настольного тенниса «Топ-Спин»." />
        <link rel="canonical" href="https://xn--h1akbeale.xn--p1ai/contact" />
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24">
          <Contact headingLevel={1} />
        </main>
        <Footer />
        <BookingModal />
      </div>
    </BookingProvider>
  );
};

export default ContactPage;
