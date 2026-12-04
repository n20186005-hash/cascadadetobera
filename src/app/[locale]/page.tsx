import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import NearbyHighlights from '@/components/NearbyHighlights';
import CulturalTimeline from '@/components/CulturalTimeline';
import BasicInfo from '@/components/BasicInfo';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import InfoSection from '@/components/InfoSection';
import RouteSection from '@/components/RouteSection';
import PhotoSpotsSection from '@/components/PhotoSpotsSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import FacilitiesSection from '@/components/FacilitiesSection';
import RestorationStatusSection from '@/components/RestorationStatusSection';
import FAQSection from '@/components/FAQSection';
import CitationsSection from '@/components/CitationsSection';
import MapEmbed from '@/components/MapEmbed';
import Footer from '@/components/Footer';
import { generateHomeMetadata, TouristAttractionJsonLd, FAQJsonLd } from '@/components/HomeMetadata';

export const generateMetadata = generateHomeMetadata;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <TouristAttractionJsonLd locale={locale} />
      <FAQJsonLd locale={locale} />
      <Header />
      <main>
        <Hero />
        <Intro />
        <NearbyHighlights locale={locale} />
        <CulturalTimeline />
        <BasicInfo />
        <HoursSection />
        <TicketsSection />
        <TransportSection />
        <InfoSection />
        <RouteSection />
        <PhotoSpotsSection />
        <Gallery />
        <Reviews />
        <FacilitiesSection />
        <RestorationStatusSection />
        <FAQSection />
        <CitationsSection />
        <MapEmbed />
      </main>
      <Footer />
    </>
  );
}
