import { motion } from 'motion/react';
import Hero from '../components/sections/Hero';
import ServicesSection from '../components/sections/ServicesSection';
import HowItWorks from '../components/sections/HowItWorks';
import FeaturedProjects from '../components/sections/FeaturedProjects';
import GallerySection from '../components/sections/GallerySection';
import ImpactSection from '../components/sections/ImpactSection';
import CTASection from '../components/sections/CTASection';
import { ShieldCheck, Zap, Users } from 'lucide-react';

export default function Home() {
  return (
    <main className="pb-12">
      <Hero />
      <ServicesSection />
      <HowItWorks />
      <FeaturedProjects />
      <GallerySection />
      <ImpactSection />
      <CTASection />
    </main>
  );
}
