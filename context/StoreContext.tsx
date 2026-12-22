
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, User, Order } from '../types';
import { INITIAL_PRODUCTS } from '../constants';

import { supabase } from '../services/supabase';
import { useAuth } from './useAuth';

interface StoreContextType {
  products: Product[];
  saveProduct: (product: Product) => Promise<void>;
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, qty: number) => void;
  clearCart: () => void;
  user: User | null;
  loading: boolean;
  error: string;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  placeOrder: () => void;
  showCart: boolean;
  setShowCart: (show: boolean) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const { user, setUser, login, logout, loading, error } = useAuth();
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setShowCart(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateCartQuantity = (id: string, qty: number) => {
    if (qty < 1) return;
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: qty } : item));
  };

  const clearCart = () => setCart([]);

  useEffect(() => {
    let active = true;
    supabase?.from('store_products').select('id,name,description,image,price,category')
      .then(({ data }) => {
        if (active && data) setProducts(prev => prev.map(p => ({
          ...p, ...data.find(row => row.id === p.id)
        })));
      });
    return () => { active = false; };
  }, []);

  async function saveProduct({ id, name, description, image, price, category }: Product) {
    if (!supabase || !user?.isAdmin) throw new Error('Admin access required');
    const { data, error } = await supabase.from('store_products')
      .upsert({ id, name, description, image, price, category }).select().single();
    if (error || !data) throw new Error('Save denied');
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
  }

  const placeOrder = () => {
    if (!user || cart.length === 0) return;
    const newOrder: Order = {
      id: `ORD-${Math.floor(Math.random() * 100000)}`,
      date: new Date().toISOString().split('T')[0],
      items: [...cart],
      total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
      status: 'Processing'
    };
    setUser(prev => prev ? { ...prev, orders: [newOrder, ...prev.orders] } : null);
    clearCart();
    alert('Order placed successfully!');
  };

  return (
    <StoreContext.Provider value={{
      products, saveProduct, loading, error, cart, addToCart, removeFromCart, updateCartQuantity, clearCart,
      user, login, logout, placeOrder, showCart, setShowCart
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
};
