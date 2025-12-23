
import React, { useState } from 'react';
import { Star, ShoppingCart, ArrowLeft, ShieldCheck, RefreshCw, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const ProductDetail: React.FC<{ productId: string, onNavigate: (page: string) => void }> = ({ productId, onNavigate }) => {
  const { products, addToCart } = useStore();
  const product = products.find(p => p.id === productId);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Product not found.</h2>
        <button onClick={() => onNavigate('shop')} className="mt-4 text-indigo-600 font-bold hover:underline">Back to Shop</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button 
        onClick={() => onNavigate('shop')}
        className="flex items-center text-sm font-semibold text-gray-500 hover:text-indigo-600 mb-8 transition-colors"
      >
        <ArrowLeft className="h-4 w-4 mr-2" /> Back to Collection
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left: Images */}
        <div className="space-y-6">
          <div className="aspect-square rounded-[2rem] overflow-hidden bg-gray-100 shadow-lg">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden bg-gray-200 cursor-pointer hover:ring-2 hover:ring-indigo-500 transition-all">
                <img src={`https://picsum.photos/seed/product${i}/400/400`} alt="Thumb" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div className="flex flex-col">
          <div className="mb-6">
            <span className="text-sm font-bold text-indigo-600 uppercase tracking-widest">{product.category}</span>
            <h1 className="text-4xl lg:text-5xl font-black text-gray-900 mt-2">{product.name}</h1>
            <div className="flex items-center mt-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                ))}
              </div>
              <span className="ml-3 text-sm font-semibold text-gray-700 underline underline-offset-4 decoration-gray-200">
                {product.rating} ({product.reviews.length} reviews)
              </span>
            </div>
          </div>

          <div className="mb-8">
            <span className="text-3xl font-black text-gray-900">${product.price.toFixed(2)}</span>
            <p className="text-gray-500 mt-4 leading-relaxed text-lg">{product.description}</p>
          </div>

          <div className="space-y-6 mb-10 pb-10 border-b border-gray-100">
            <div className="flex items-center space-x-4">
              <div className="flex items-center bg-gray-100 rounded-xl px-2">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 text-gray-500 hover:text-indigo-600 font-bold"
                >
                  -
                </button>
                <span className="w-12 text-center font-bold text-gray-900">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 text-gray-500 hover:text-indigo-600 font-bold"
                >
                  +
                </button>
              </div>
              <button 
                onClick={() => {
                  for(let i=0; i<quantity; i++) addToCart(product);
                }}
                className="flex-1 bg-indigo-600 text-white py-4 px-8 rounded-xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center space-x-3"
              >
                <ShoppingCart className="h-5 w-5" />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-3">
              <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">Free Shipping</h4>
                <p className="text-xs text-gray-500">Orders over $100</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-green-50 p-2 rounded-lg text-green-600">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">2 Year Warranty</h4>
                <p className="text-xs text-gray-500">Original manufacturers warranty</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-amber-50 p-2 rounded-lg text-amber-600">
                <RefreshCw className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">30 Day Returns</h4>
                <p className="text-xs text-gray-500">No questions asked return</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mt-24">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Customer Reviews</h2>
        <div className="space-y-8 max-w-3xl">
          {product.reviews.length === 0 ? (
            <p className="text-gray-500 italic">No reviews yet for this product.</p>
          ) : (
            product.reviews.map(review => (
              <div key={review.id} className="bg-white p-6 rounded-2xl border border-gray-100">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h4 className="font-bold text-gray-900">{review.user}</h4>
                    <p className="text-xs text-gray-400">{review.date}</p>
                  </div>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
