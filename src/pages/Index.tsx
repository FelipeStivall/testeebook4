import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import HowToUse from "@/components/landing/HowToUse";
import BookFlip from "@/components/landing/BookFlip";
import BonusColoring from "@/components/landing/BonusColoring";
import BiblicalInspiration from "@/components/landing/BiblicalInspiration";
import Benefits from "@/components/landing/Benefits";
import ValueComparison from "@/components/landing/ValueComparison";
import StoriesList from "@/components/landing/StoriesList";
import AuthorLetter from "@/components/landing/AuthorLetter";
import Testimonials from "@/components/landing/Testimonials";
import Offer from "@/components/landing/Offer";
import FAQ from "@/components/landing/FAQ";
import MobileCTA from "@/components/landing/MobileCTA";
import SocialProofPopup from "@/components/landing/SocialProofPopup";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <Navbar />
      <main className="container">
        <Hero />
        <HowToUse />
        <BookFlip />
        <BonusColoring />
        <BiblicalInspiration />
        <Benefits />
        <ValueComparison />
        <StoriesList />
        <AuthorLetter />
        <Testimonials />
        <Offer />
        <FAQ />
      </main>
      <Footer />
      <MobileCTA />
      <SocialProofPopup />
    </div>
  );
};

export default Index;
