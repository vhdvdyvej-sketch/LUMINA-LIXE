
import React from 'react';
import { ArrowRight, Star, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../constants';

const Home: React.FC<{ onNavigate: (page: string, data?: any) => void }> = ({ onNavigate }) => {
  const { products, addToCart } = useStore();
  const featured = products.filter(p => p.featured).slice(0, 3);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="flex-1 space-y-8 z-10 text-center md:text-left">
            <div className="inline-flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              <span>New Season Arrival</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1]">
              Elevate Your <br/> 
              <span className="text-indigo-600">Daily Rituals.</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-lg mx-auto md:mx-0">
              Discover a curated collection of premium essentials designed for modern living. Quality and elegance in every detail.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center md:justify-start">
              <button onClick={() => onNavigate('shop')} className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all flex items-center justify-center">
                Shop Collection <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button className="px-8 py-4 bg-white text-gray-900 border border-gray-200 rounded-xl font-bold hover:bg-gray-50 transition-all">
                Explore Lookbook
              </button>
            </div>
          </div>
          <div className="flex-1 mt-12 md:mt-0 relative">
            <div className="w-full aspect-square bg-indigo-100 rounded-[3rem] overflow-hidden rotate-3 shadow-2xl">
              <img src="https://picsum.photos/seed/luxe/800/800" alt="Hero" className="w-full h-full object-cover -rotate-3 scale-110" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Popular Categories</h2>
            <p className="text-gray-500 mt-2">Find exactly what you are looking for.</p>
          </div>
          <button onClick={() => onNavigate('shop')} className="text-indigo-600 font-semibold hover:underline flex items-center">
            View All <ArrowRight className="ml-1 h-4 w-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <button key={cat} onClick={() => onNavigate('shop', { category: cat })} className="group">
              <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden mb-3 relative">
                <img src={`https://picsum.photos/seed/cat${idx}/400/400`} alt={cat} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black bg-opacity-10 group-hover:bg-opacity-20 transition-all"></div>
              </div>
              <p className="font-bold text-gray-900">{cat}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Handpicked for You</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">Our editors favorite picks from this seasons latest collection of high-end essentials.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featured.map(product => (
              <div key={product.id} className="bg-white rounded-[2rem] p-6 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div onClick={() => onNavigate('detail', { id: product.id })} className="cursor-pointer">
                  <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden mb-6">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
                    <div className="flex items-center text-amber-500">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="ml-1 text-sm font-semibold text-gray-700">{product.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm line-clamp-2 mb-4">{product.description}</p>
                </div>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                  <span className="text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                  <button 
                    onClick={() => addToCart(product)}
                    className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-md"
                  >
                    <ShoppingBag className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        <div className="space-y-4">
          <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-bold">Secure Shopping</h3>
          <p className="text-gray-500 text-sm">Your data is always encrypted and protected by enterprise-grade security.</p>
        </div>
        <div className="space-y-4">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto">
            <Truck className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-bold">Free Express Delivery</h3>
          <p className="text-gray-500 text-sm">Get your orders within 2-3 business days anywhere in the country.</p>
        </div>
        <div className="space-y-4">
          <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto">
            <Star className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-bold">Premium Quality</h3>
          <p className="text-gray-500 text-sm">Every item is checked for quality assurance before it leaves our warehouse.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
