import React from 'react';
import HeroSection from '../components/home/HeroSection';
import TrustStrip from '../components/home/TrustStrip';
import FeaturedCatalog from '../components/home/FeaturedCatalog';
import ComparisonTable from '../components/home/ComparisonTable';
import ToolsPreview from '../components/home/ToolsPreview';
import GuidesPreview from '../components/home/GuidesPreview';

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <FeaturedCatalog />
      <ComparisonTable />
      <ToolsPreview />
      <GuidesPreview />
    </>
  );
}
