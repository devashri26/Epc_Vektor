import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DemoModal from './components/DemoModal';

// 7 Complete Pages: Home, Platform, Products, Deliverables, Industries, About, Contact
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import ProductsPage from './pages/ProductsPage';
import SolutionsPage from './pages/SolutionsPage';
import IndustriesPage from './pages/IndustriesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname || '/');
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [demoSubject, setDemoSubject] = useState('');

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

  const openDemoModal = (subject = '') => {
    setDemoSubject(subject);
    setIsDemoModalOpen(true);
  };
  const closeDemoModal = () => setIsDemoModalOpen(false);

  const renderPage = () => {
    switch (currentPath) {
      case '/platform':
      case '/product':
        return <ProductPage onOpenDemoModal={openDemoModal} />;
      case '/products':
        return <ProductsPage onOpenDemoModal={openDemoModal} />;
      case '/deliverables':
      case '/solutions':
        return <SolutionsPage onOpenDemoModal={openDemoModal} />;
      case '/industries':
        return <IndustriesPage />;
      case '/about':
        return <AboutPage onOpenDemoModal={openDemoModal} />;
      case '/contact':
      case '/demo':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage navigate={navigate} onOpenDemoModal={openDemoModal} />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#101B28] flex flex-col selection:bg-[#28639A] selection:text-white">
      <Navbar 
        currentPath={currentPath} 
        navigate={navigate} 
        onOpenDemoModal={openDemoModal} 
      />

      <main className="flex-1">
        {renderPage()}
      </main>

      <Footer 
        navigate={navigate} 
        onOpenDemoModal={openDemoModal} 
      />

      <DemoModal 
        isOpen={isDemoModalOpen} 
        onClose={closeDemoModal} 
        initialSubject={demoSubject}
      />
    </div>
  );
}
