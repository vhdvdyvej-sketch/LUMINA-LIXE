
import React, { useState } from 'react';
import { ShieldCheck, CreditCard, Truck, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Checkout: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const { cart, placeOrder, user } = useStore();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: user?.email || '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 150 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  if (cart.length === 0 && step !== 4) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Your cart is empty.</h2>
        <button onClick={() => onNavigate('shop')} className="mt-4 text-indigo-600 font-bold hover:underline">Start Shopping</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Progress Bar */}
      {step < 4 && (
        <div className="max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 -z-10"></div>
            <div className={`absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-indigo-600 transition-all duration-500 -z-10`} style={{ width: `${(step - 1) * 50}%` }}></div>
            {[1, 2, 3].map(i => (
              <div key={i} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${step >= i ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                {step > i ? <CheckCircle2 className="h-6 w-6" /> : i}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs font-bold uppercase tracking-widest text-gray-400">
            <span className={step >= 1 ? 'text-indigo-600' : ''}>Shipping</span>
            <span className={step >= 2 ? 'text-indigo-600' : ''}>Payment</span>
            <span className={step >= 3 ? 'text-indigo-600' : ''}>Review</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-8">
          {step === 1 && (
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold mb-8">Shipping Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                  <input name="email" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">First Name</label>
                  <input name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Last Name</label>
                  <input name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Address</label>
                  <input name="address" value={formData.address} onChange={handleInputChange} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">City</label>
                  <input name="city" value={formData.city} onChange={handleInputChange} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Postal Code</label>
                  <input name="postalCode" value={formData.postalCode} onChange={handleInputChange} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500" />
                </div>
              </div>
              <button onClick={handleNext} className="mt-10 w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 flex items-center justify-center">
                Continue to Payment <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold mb-8">Payment Details</h2>
              <div className="space-y-6">
                <div className="p-4 border-2 border-indigo-100 bg-indigo-50 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <CreditCard className="text-indigo-600" />
                    <span className="font-bold text-gray-900">Credit or Debit Card</span>
                  </div>
                  <div className="flex space-x-1">
                    <div className="w-8 h-5 bg-gray-300 rounded"></div>
                    <div className="w-8 h-5 bg-gray-300 rounded"></div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Cardholder Name</label>
                    <input name="cardName" value={formData.cardName} onChange={handleInputChange} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Card Number</label>
                    <input name="cardNumber" value={formData.cardNumber} onChange={handleInputChange} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500" placeholder="0000 0000 0000 0000" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Expiry Date</label>
                    <input name="expiry" value={formData.expiry} onChange={handleInputChange} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500" placeholder="MM/YY" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">CVV</label>
                    <input name="cvv" value={formData.cvv} onChange={handleInputChange} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500" placeholder="123" />
                  </div>
                </div>
              </div>
              <div className="mt-10 flex space-x-4">
                <button onClick={handleBack} className="flex-1 bg-gray-100 text-gray-600 py-4 rounded-xl font-bold hover:bg-gray-200 flex items-center justify-center">
                  <ArrowLeft className="mr-2 h-5 w-5" /> Back
                </button>
                <button onClick={handleNext} className="flex-[2] bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 flex items-center justify-center">
                  Review Order <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold mb-8">Review Your Order</h2>
              <div className="space-y-6">
                <div className="flex justify-between items-start pb-6 border-b border-gray-100">
                  <div>
                    <h4 className="text-xs uppercase font-black text-gray-400 mb-2">Shipping to</h4>
                    <p className="text-sm font-bold text-gray-900">{formData.firstName} {formData.lastName}</p>
                    <p className="text-sm text-gray-500">{formData.address}, {formData.city}, {formData.postalCode}</p>
                  </div>
                  <button onClick={() => setStep(1)} className="text-xs font-bold text-indigo-600 hover:underline">Edit</button>
                </div>
                <div className="flex justify-between items-start pb-6 border-b border-gray-100">
                  <div>
                    <h4 className="text-xs uppercase font-black text-gray-400 mb-2">Payment Method</h4>
                    <p className="text-sm font-bold text-gray-900">Card ending in {formData.cardNumber.slice(-4)}</p>
                  </div>
                  <button onClick={() => setStep(2)} className="text-xs font-bold text-indigo-600 hover:underline">Edit</button>
                </div>
              </div>
              <div className="mt-10 flex space-x-4">
                <button onClick={handleBack} className="flex-1 bg-gray-100 text-gray-600 py-4 rounded-xl font-bold hover:bg-gray-200 flex items-center justify-center">
                  <ArrowLeft className="mr-2 h-5 w-5" /> Back
                </button>
                <button onClick={() => { placeOrder(); setStep(4); }} className="flex-[2] bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 flex items-center justify-center shadow-lg shadow-indigo-200">
                  Place Order & Pay ${total.toFixed(2)}
                </button>
              </div>
              <p className="text-center text-xs text-gray-400 mt-6 flex items-center justify-center">
                <ShieldCheck className="h-3 w-3 mr-1" /> Secure checkout powered by Lumina Pay
              </p>
            </div>
          )}

          {step === 4 && (
            <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-gray-100 text-center max-w-xl mx-auto">
              <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse">
                <CheckCircle2 className="h-12 w-12" />
              </div>
              <h2 className="text-4xl font-black text-gray-900 mb-4">Success!</h2>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                Thank you for your purchase. Your order is being processed and will be shipped soon.
              </p>
              <div className="bg-gray-50 p-6 rounded-2xl mb-8 flex flex-col items-center">
                <span className="text-xs uppercase font-black text-gray-400 mb-1">Order Number</span>
                <span className="text-xl font-bold text-gray-900 tracking-widest">ORD-839210-91</span>
              </div>
              <button onClick={() => onNavigate('home')} className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-black transition-all">
                Return to Homepage
              </button>
            </div>
          )}
        </div>

        {/* Sidebar Order Summary */}
        {step < 4 && (
          <div className="lg:col-span-4">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <h3 className="text-lg font-bold mb-6">Order Summary</h3>
              <div className="space-y-4 mb-6">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                        <span className="absolute -top-1 -right-1 bg-gray-800 text-white text-[10px] h-4 w-4 rounded-full flex items-center justify-center">{item.quantity}</span>
                      </div>
                      <span className="font-medium text-gray-700 max-w-[120px] truncate">{item.name}</span>
                    </div>
                    <span className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-6 space-y-3">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <div className="flex items-center">
                    <span>Shipping</span>
                    <Truck className="h-3 w-3 ml-1" />
                  </div>
                  <span className="font-medium text-green-600">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Estimated Tax</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl font-black text-gray-900 pt-3 border-t border-gray-100">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
