import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BrandMarqueeSection from './components/BrandMarqueeSection';
import FreezeShowcaseSection from './components/FreezeShowcaseSection';
import ProductCatalogSection from './components/ProductCatalogSection';
import WhyReliableSection from './components/WhyReliableSection';
import ContactAndFooter from './components/ContactAndFooter';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-900 overflow-x-clip">
        <Navbar />

        <main>
          <HeroSection onSelectBrand={(brandName) => setSelectedBrand(brandName)} />

          <BrandMarqueeSection
            selectedBrand={selectedBrand}
            onSelectBrand={(brandName) => setSelectedBrand(brandName)}
          />

          <FreezeShowcaseSection
            onSelectCategory={(categoryId) => setSelectedCategory(categoryId)}
          />

          <ProductCatalogSection
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            selectedBrand={selectedBrand}
            onSelectBrand={setSelectedBrand}
          />

          <WhyReliableSection />
        </main>

        <ContactAndFooter />
      </div>
    </MotionConfig>
  );
}
