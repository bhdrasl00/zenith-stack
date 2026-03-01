import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Infrastructure from './components/Infrastructure';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import SLA from './components/SLA';
import FAQ from './components/FAQ';
import LookingGlass from './components/LookingGlass';
import TrustBand from './components/TrustBand';
import PanelShowcase from './components/PanelShowcase';
import Blog from './components/Blog';
import Configurator from './components/Configurator';
import Testimonials from './components/Testimonials';
import Careers from './components/Careers';
import StatsTicker from './components/StatsTicker';
import AIChat from './components/AIChat';
import NetworkMap from './components/NetworkMap';
import ClientPortal from './components/ClientPortal';
import TrustCenter from './components/TrustCenter';
import UptimeStats from './components/UptimeStats';
import Marketplace from './components/Marketplace';
import Sustainability from './components/Sustainability';
import Affiliate from './components/Affiliate';
import FloatingActions from './components/FloatingActions';
import Footer from './components/Footer';
import Shield from './components/Shield';
import APIDocs from './components/APIDocs';
import RackView from './components/RackView';
import LatencyHeatmap from './components/LatencyHeatmap';
import CaseStudies from './components/CaseStudies';
import Terminal from './components/Terminal';
import TrafficForecast from './components/TrafficForecast';
import DashboardPreview from './components/DashboardPreview';
import References from './components/References';
import GhostCursor from './components/GhostCursor';
import PUEDashboard from './components/PUEDashboard';

const App: React.FC = () => {
  return (
    <div className="app-container mesh-gradient min-h-screen">
      <GhostCursor />
      <StatsTicker />
      <Navbar />
      <Terminal />
      <main>
        <Hero />
        <Services />
        <TrustBand />
        <Infrastructure />
        <PUEDashboard />
        <TrustCenter />
        <RackView />
        <LatencyHeatmap />
        <TrafficForecast />
        <Configurator />
        <Marketplace />
        <UptimeStats />
        <Shield />
        <SLA />
        <NetworkMap />
        <Sustainability />
        <Pricing />
        <DashboardPreview />
        <LookingGlass />
        <PanelShowcase />
        <CaseStudies />
        <ClientPortal />
        <Affiliate />
        <APIDocs />
        <References />
        <Testimonials />
        <Blog />
        <Careers />
        <Contact />
        <FAQ />
      </main>
      <Footer />
      <FloatingActions />
      <AIChat />
    </div>
  );
};

export default App;

