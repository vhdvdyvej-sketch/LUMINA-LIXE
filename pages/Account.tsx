
import React, { useState } from 'react';
import { User as UserIcon, LogOut, Package, Settings, LogIn, Mail, Lock, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

import { supabase } from '../services/supabase';

const Account: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const { user, login, logout, loading, error } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [register, setRegister] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState('');

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!supabase || submitting) return;
    setPassword('');
    setNotice('');
    if (!register) return login(email, password);
    setSubmitting(true);
    try {
      const { error } = await supabase.auth.signUp({ email: email.trim(), password });
      if (error) throw error;
      setRegister(false);
      setNotice('Check your inbox for a confirmation link, then sign in.');
    } catch {
      setNotice('Unable to sign up. Check your details or try again later.');
    } finally {
      setSubmitting(false);
    }
  }

  if (!supabase) return <p role="alert" className="p-12 text-center">Sign-in is unavailable until Supabase is configured.</p>;
  if (loading) return <p role="status" className="p-12 text-center">Checking your session…</p>;
  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-indigo-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">{register ? 'Create Account' : 'Welcome Back'}</h1>
            <p className="text-gray-500 text-sm mt-1">{register ? 'Use at least 12 characters for your password.' : 'Sign in to your Lumina Luxe account'}</p>
          </div>
          <form className="space-y-4" onSubmit={submit}>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input 
                  type="email" id="email" autoComplete="email" required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input 
                  type="password" id="password" autoComplete={register ? 'new-password' : 'current-password'} minLength={register ? 12 : undefined} required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                />
              </div>
            </div>
            <button 
              type="submit" disabled={submitting}
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center shadow-lg"
            >
              {submitting ? 'Creating account…' : register ? 'Create Account' : 'Sign In'} <LogIn className="ml-2 h-4 w-4" />
            </button>
            <button type="button" disabled={submitting} className="w-full font-semibold text-indigo-700"
              onClick={() => { setRegister(!register); setNotice(''); setPassword(''); }}>
              {register ? 'Already registered? Sign in' : 'Create an account'}
            </button>
            {notice && <p role="status">{notice}</p>}
            {!register && !notice && error && <p role="alert" className="text-red-700">{error}</p>}
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full lg:w-72 space-y-4">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
            <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white shadow-md">
              <UserIcon className="h-10 w-10" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
            <p className="text-sm text-gray-500">{user.email}</p>
            {user.isAdmin && (
              <span className="inline-block mt-2 bg-indigo-50 text-indigo-700 text-[10px] font-black px-2 py-0.5 rounded uppercase">Administrator</span>
            )}
          </div>

          <div className="bg-white rounded-2xl p-2 shadow-sm border border-gray-100">
            <button className="flex items-center w-full px-4 py-3 text-sm font-bold text-indigo-600 bg-indigo-50 rounded-xl">
              <Package className="h-5 w-5 mr-3" /> Order History
            </button>
            {user.isAdmin && (
              <button onClick={() => onNavigate('admin')} className="flex items-center w-full px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
                <ShieldCheck className="h-5 w-5 mr-3" /> Admin Dashboard
              </button>
            )}
            <button className="flex items-center w-full px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
              <Settings className="h-5 w-5 mr-3" /> Account Settings
            </button>
            {error && <p role="alert" className="text-red-700">{error}</p>}
            <button onClick={logout} className="flex items-center w-full px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-xl transition-colors mt-2">
              <LogOut className="h-5 w-5 mr-3" /> Sign Out
            </button>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 space-y-8">
          <div>
            <h2 className="text-3xl font-black text-gray-900 mb-6">Recent Orders</h2>
            {user.orders.length === 0 ? (
              <div className="bg-white rounded-3xl p-20 text-center border border-gray-100 shadow-sm">
                <Package className="h-12 w-12 text-gray-200 mx-auto mb-4" />
                <p className="text-gray-500 font-medium">You haven't placed any orders yet.</p>
                <button onClick={() => onNavigate('shop')} className="mt-4 text-indigo-600 font-bold hover:underline">Start Shopping</button>
              </div>
            ) : (
              <div className="space-y-4">
                {user.orders.map(order => (
                  <div key={order.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
                        <Package className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{order.id}</h4>
                        <p className="text-xs text-gray-500">Placed on {order.date}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {order.items.slice(0, 3).map((item, i) => (
                        <div key={i} className="w-10 h-10 rounded-lg border border-gray-200 overflow-hidden">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                      ))}
                      {order.items.length > 3 && (
                        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-500">
                          +{order.items.length - 3}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center justify-between md:flex-col md:items-end gap-2">
                      <span className="text-lg font-black text-gray-900">${order.total.toFixed(2)}</span>
                      <span className="bg-green-100 text-green-700 text-[10px] font-black px-2 py-0.5 rounded uppercase">{order.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Account;
