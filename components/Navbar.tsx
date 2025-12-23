
import React from 'react';
import { ShoppingCart, User, Search, Menu, X, Box } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Navbar: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const { cart, user, setShowCart } = useStore();
  const [isOpen, setIsOpen] = React.useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <button onClick={() => onNavigate('home')} className="flex items-center space-x-2">
              <div className="bg-indigo-600 p-1.5 rounded-lg">
                <Box className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">LUMINA LUXE</span>
            </button>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => onNavigate('shop')} className="text-gray-600 hover:text-indigo-600 font-medium">Shop</button>
            <button onClick={() => onNavigate('home')} className="text-gray-600 hover:text-indigo-600 font-medium">Categories</button>
            <button onClick={() => onNavigate('home')} className="text-gray-600 hover:text-indigo-600 font-medium">About</button>
          </div>

          <div className="flex items-center space-x-4">
            <button className="text-gray-600 hover:text-indigo-600 p-2">
              <Search className="h-5 w-5" />
            </button>
            <button onClick={() => onNavigate('account')} className="text-gray-600 hover:text-indigo-600 p-2 relative">
              <User className="h-5 w-5" />
              {user?.isAdmin && <span className="absolute top-1 right-1 h-2 w-2 bg-indigo-500 rounded-full"></span>}
            </button>
            <button onClick={() => setShowCart(true)} className="text-gray-600 hover:text-indigo-600 p-2 relative">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-600 p-2">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-2">
          <button onClick={() => { onNavigate('shop'); setIsOpen(false); }} className="block w-full text-left py-2 px-3 rounded-md text-gray-700 hover:bg-gray-50">Shop All</button>
          <button onClick={() => { onNavigate('home'); setIsOpen(false); }} className="block w-full text-left py-2 px-3 rounded-md text-gray-700 hover:bg-gray-50">Categories</button>
          {user?.isAdmin && (
            <button onClick={() => { onNavigate('admin'); setIsOpen(false); }} className="block w-full text-left py-2 px-3 rounded-md text-indigo-600 font-semibold hover:bg-indigo-50">Admin Dashboard</button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
