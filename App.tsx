
import React, { useState } from 'react';
import { StoreProvider } from './context/StoreContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import AIAssistant from './components/AIAssistant';
import Home from './pages/Home';
import ProductListing from './pages/ProductListing';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Account from './pages/Account';
import AdminDashboard from './pages/AdminDashboard';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [pageData, setPageData] = useState<any>(null);

  const navigate = (page: string, data?: any) => {
    setCurrentPage(page);
    setPageData(data);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={navigate} />;
      case 'shop':
        return <ProductListing onNavigate={navigate} initialFilters={pageData} />;
      case 'detail':
        return <ProductDetail productId={pageData?.id} onNavigate={navigate} />;
      case 'checkout':
        return <Checkout onNavigate={navigate} />;
      case 'account':
        return <Account onNavigate={navigate} />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <Home onNavigate={navigate} />;
    }
  };

  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar onNavigate={navigate} />
        
        <main className="flex-grow">
          {renderPage()}
        </main>
        
        <Footer />
        <CartDrawer onCheckout={() => navigate('checkout')} />
        <AIAssistant />
      </div>
    </StoreProvider>
  );
};

export default App;
