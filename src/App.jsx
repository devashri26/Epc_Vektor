import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DemoModal from './components/DemoModal';

// 6 Complete Pages as requested in Master Redesign
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import SolutionsPage from './pages/SolutionsPage';
import IndustriesPage from './pages/IndustriesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname || '/');
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
    }
  };

  const openDemoModal = () => setIsDemoModalOpen(true);
  const closeDemoModal = () => setIsDemoModalOpen(false);

  // Render the exact requested 6 pages
  const renderPage = () => {
    switch (currentPath) {
      case '/product':
        return <ProductPage onOpenDemoModal={openDemoModal} />;
      case '/solutions':
      case '/deliverables':
        return <SolutionsPage onOpenDemoModal={openDemoModal} />;
      case '/industries':
        return <IndustriesPage onOpenDemoModal={openDemoModal} />;
      case '/about':
        return <AboutPage onOpenDemoModal={openDemoModal} />;
      case '/contact':
      case '/demo':
        return <ContactPage onOpenDemoModal={openDemoModal} />;
      case '/':
      default:
        return <HomePage navigate={navigate} onOpenDemoModal={openDemoModal} />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#101B28] flex flex-col selection:bg-[#D98A32] selection:text-white">
      {/* Sticky Corporate Navigation Bar */}
      <Navbar 
        currentPath={currentPath} 
        navigate={navigate} 
        onOpenDemoModal={openDemoModal} 
      />

      {/* Main Viewport Content */}
      <main className="flex-1">
        {renderPage()}
      </main>

      {/* Corporate Professional Footer */}
      <Footer 
        navigate={navigate} 
        onOpenDemoModal={openDemoModal} 
      />

      {/* Global Interactive Technical Demo Modal */}
      <DemoModal 
        isOpen={isDemoModalOpen} 
        onClose={closeDemoModal} 
      />
    </div>
  );
}
