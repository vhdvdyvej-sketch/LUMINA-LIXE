
import React, { useState, useMemo } from 'react';
import { Filter, ShoppingBag, Star, LayoutGrid, List } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../constants';

const ProductListing: React.FC<{ onNavigate: (page: string, data?: any) => void, initialFilters?: any }> = ({ onNavigate, initialFilters }) => {
  const { products, addToCart } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>(initialFilters?.category || 'All');
  const [priceRange, setPriceRange] = useState<number>(500);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('featured');

  const filteredProducts = useMemo(() => {
    let result = products;

    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    result = result.filter(p => p.price <= priceRange);
    result = result.filter(p => p.rating >= minRating);

    if (sortBy === 'price-low') result = [...result].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') result = [...result].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') result = [...result].sort((a, b) => b.rating - a.rating);

    return result;
  }, [products, selectedCategory, priceRange, minRating, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-100 pb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Our Collection</h1>
          <p className="text-gray-500 mt-2">Showing {filteredProducts.length} results</p>
        </div>
        <div className="flex items-center space-x-4 mt-6 md:mt-0">
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          >
            <option value="featured">Featured First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
          <div className="flex bg-gray-100 p-1 rounded-lg">
            <button className="p-1.5 bg-white text-indigo-600 rounded shadow-sm"><LayoutGrid className="h-4 w-4" /></button>
            <button className="p-1.5 text-gray-500 hover:text-indigo-600"><List className="h-4 w-4" /></button>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 space-y-8 flex-shrink-0">
          <div>
            <h3 className="font-bold text-gray-900 mb-4 flex items-center">
              <Filter className="h-4 w-4 mr-2" /> Categories
            </h3>
            <div className="space-y-2">
              <button 
                onClick={() => setSelectedCategory('All')}
                className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedCategory === 'All' ? 'bg-indigo-50 text-indigo-700 font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                All Categories
              </button>
              {CATEGORIES.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedCategory === cat ? 'bg-indigo-50 text-indigo-700 font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-4">Price Range</h3>
            <input 
              type="range" 
              min="0" 
              max="1000" 
              step="10"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <div className="flex justify-between mt-2 text-xs font-medium text-gray-500">
              <span>$0</span>
              <span>Up to ${priceRange}</span>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-4">Minimum Rating</h3>
            <div className="space-y-2">
              {[4, 3, 2, 1].map(r => (
                <label key={r} className="flex items-center group cursor-pointer">
                  <input 
                    type="radio" 
                    name="rating" 
                    checked={minRating === r}
                    onChange={() => setMinRating(r)}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300" 
                  />
                  <span className="ml-2 text-sm text-gray-600 group-hover:text-indigo-600 flex items-center">
                    {r}+ Stars
                    <div className="flex ml-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-3 w-3 ${i < r ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                      ))}
                    </div>
                  </span>
                </label>
              ))}
              <button onClick={() => setMinRating(0)} className="text-xs text-indigo-600 font-medium hover:underline">Clear Rating Filter</button>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
              <ShoppingBag className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900">No products found</h3>
              <p className="text-gray-500 mt-2">Try adjusting your filters to find what you are looking for.</p>
              <button 
                onClick={() => { setSelectedCategory('All'); setPriceRange(1000); setMinRating(0); }}
                className="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-lg font-bold"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <div key={product.id} className="group relative">
                  <div 
                    onClick={() => onNavigate('detail', { id: product.id })}
                    className="aspect-square w-full overflow-hidden rounded-2xl bg-gray-100 group-hover:opacity-90 transition-opacity cursor-pointer shadow-sm border border-gray-50"
                  >
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-700" />
                    {product.featured && (
                      <span className="absolute top-4 left-4 bg-indigo-600 text-white text-[10px] uppercase font-bold px-2 py-1 rounded-full shadow-lg">Featured</span>
                    )}
                  </div>
                  <div className="mt-4 flex justify-between items-start">
                    <div>
                      <h3 className="text-base font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                        <button onClick={() => onNavigate('detail', { id: product.id })}>{product.name}</button>
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">{product.category}</p>
                      <div className="flex items-center mt-1">
                        <Star className="h-3 w-3 text-amber-500 fill-current" />
                        <span className="text-xs text-gray-600 ml-1 font-medium">{product.rating}</span>
                      </div>
                    </div>
                    <p className="text-lg font-extrabold text-gray-900">${product.price.toFixed(2)}</p>
                  </div>
                  <button 
                    onClick={() => addToCart(product)}
                    className="mt-4 w-full bg-indigo-600 text-white py-2 px-4 rounded-xl font-bold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-lg hover:bg-indigo-700"
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductListing;
