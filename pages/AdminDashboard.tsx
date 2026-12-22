
import React, { useState } from 'react';
import { LayoutDashboard, ShoppingBag, Users, Settings, Plus, Sparkles, Wand2, ImagePlus, Loader2, Save, Trash2, Edit3 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { generateProductDescription, editProductImage } from '../services/geminiService';
import { CATEGORIES } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const data = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 2000 },
  { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 1890 },
  { name: 'Sat', sales: 2390 },
  { name: 'Sun', sales: 3490 },
];

const AdminDashboard: React.FC = () => {
  const { products, saveProduct } = useStore();
  const [tab, setTab] = useState<'overview' | 'products' | 'orders'>('overview');
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<any>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');

  const handleEdit = (product: any) => {
    setIsEditing(product.id);
    setEditForm({ ...product });
  };

  const [saving, setSaving] = useState(false);
  const handleSave = async () => {
    setSaving(true);
    try {
      await saveProduct(editForm);
      setIsEditing(null);
    } catch {
      alert('Save failed. Check your admin access and product details.');
    } finally {
      setSaving(false);
    }
  };

  const handleAiDescribe = async () => {
    if (!editForm.name) return;
    setIsAiLoading(true);
    try {
      const desc = await generateProductDescription(editForm.name, editForm.category);
      setEditForm(prev => ({ ...prev, description: desc }));
    } catch (e) {
      alert("AI Description Generation failed.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleAiEditImage = async () => {
    if (!aiPrompt) return;
    setIsAiLoading(true);
    try {
      const response = await fetch(editForm.image);
      if (!response.ok) throw new Error('Image unavailable');
      const blob = await response.blob();
      const image = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(blob);
      });
      const newImage = await editProductImage(image, aiPrompt);
      setEditForm(prev => ({ ...prev, image: newImage }));
      setAiPrompt('');
    } catch (e) {
      alert("AI Image Editing failed.");
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Nav */}
        <aside className="w-full lg:w-64 space-y-4">
          <div className="bg-white rounded-3xl p-2 shadow-sm border border-gray-100">
            <button 
              onClick={() => setTab('overview')} 
              className={`flex items-center w-full px-5 py-4 text-sm font-bold rounded-2xl transition-all ${tab === 'overview' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <LayoutDashboard className="h-5 w-5 mr-3" /> Overview
            </button>
            <button 
              onClick={() => setTab('products')} 
              className={`flex items-center w-full px-5 py-4 text-sm font-bold rounded-2xl transition-all ${tab === 'products' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <ShoppingBag className="h-5 w-5 mr-3" /> Inventory
            </button>
            <button 
              className={`flex items-center w-full px-5 py-4 text-sm font-bold rounded-2xl transition-all text-gray-500 hover:bg-gray-50 cursor-not-allowed`}
            >
              <Users className="h-5 w-5 mr-3" /> Customers
            </button>
            <button 
              className={`flex items-center w-full px-5 py-4 text-sm font-bold rounded-2xl transition-all text-gray-500 hover:bg-gray-50 cursor-not-allowed`}
            >
              <Settings className="h-5 w-5 mr-3" /> Store Settings
            </button>
          </div>
        </aside>

        {/* Dashboard Content */}
        <main className="flex-1 space-y-8">
          {tab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                  <p className="text-gray-400 text-xs font-black uppercase tracking-widest mb-2">Total Revenue</p>
                  <h3 className="text-3xl font-black text-gray-900">$24,592.00</h3>
                  <p className="text-green-500 text-xs font-bold mt-2">+12.5% from last week</p>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                  <p className="text-gray-400 text-xs font-black uppercase tracking-widest mb-2">Total Orders</p>
                  <h3 className="text-3xl font-black text-gray-900">421</h3>
                  <p className="text-indigo-500 text-xs font-bold mt-2">+8.2% from last week</p>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                  <p className="text-gray-400 text-xs font-black uppercase tracking-widest mb-2">Conversion Rate</p>
                  <h3 className="text-3xl font-black text-gray-900">3.4%</h3>
                  <p className="text-amber-500 text-xs font-bold mt-2">-0.5% from last week</p>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
                <h3 className="text-xl font-black text-gray-900 mb-8">Sales Velocity</h3>
                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="sales" fill="#4f46e5" radius={[10, 10, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {tab === 'products' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-black text-gray-900">Inventory</h2>
                <button className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center shadow-lg hover:bg-indigo-700">
                  <Plus className="h-5 w-5 mr-2" /> Add Product
                </button>
              </div>

              {isEditing ? (
                <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-indigo-100 animate-in fade-in slide-in-from-bottom-4">
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-xl font-bold text-gray-900">Edit Product</h3>
                    <button onClick={() => setIsEditing(null)} className="text-gray-400 hover:text-gray-600">Cancel</button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Product Name</label>
                        <input 
                          value={editForm.name} 
                          onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                          className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500" 
                        />
                      </div>
                      <div className="relative">
                        <label className="block text-sm font-bold text-gray-700 mb-1 flex justify-between">
                          Description 
                          <button 
                            onClick={handleAiDescribe}
                            disabled={isAiLoading}
                            className="text-indigo-600 text-xs font-black uppercase flex items-center hover:scale-105 transition-all disabled:opacity-50"
                          >
                            {isAiLoading ? <Loader2 className="h-3 w-3 mr-1 animate-spin" /> : <Sparkles className="h-3 w-3 mr-1" />} AI Generate
                          </button>
                        </label>
                        <textarea 
                          rows={4}
                          value={editForm.description} 
                          onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                          className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 text-sm" 
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-1">Price ($)</label>
                          <input 
                            type="number"
                            value={editForm.price} 
                            onChange={(e) => setEditForm({...editForm, price: Number(e.target.value)})}
                            className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500" 
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
                          <select 
                            value={editForm.category} 
                            onChange={(e) => setEditForm({...editForm, category: e.target.value})}
                            className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500"
                          >
                            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden relative border-2 border-dashed border-gray-200">
                        <img src={editForm.image} alt="Preview" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-40 transition-all flex items-center justify-center group">
                          <button className="opacity-0 group-hover:opacity-100 bg-white text-gray-900 p-3 rounded-full shadow-lg">
                            <ImagePlus className="h-6 w-6" />
                          </button>
                        </div>
                      </div>
                      <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                        <label className="block text-xs font-black text-indigo-700 uppercase mb-2">AI Image Editor (Gemini 2.5)</label>
                        <div className="flex gap-2">
                          <input 
                            type="text" 
                            placeholder="Add a retro filter..." 
                            value={aiPrompt}
                            onChange={(e) => setAiPrompt(e.target.value)}
                            className="flex-1 bg-white px-3 py-2 text-xs rounded-lg border-none focus:ring-1 focus:ring-indigo-500"
                          />
                          <button 
                            onClick={handleAiEditImage}
                            disabled={isAiLoading || !aiPrompt}
                            className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
                          >
                            {isAiLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 flex justify-end space-x-4">
                    <button onClick={() => setIsEditing(null)} className="px-6 py-3 text-gray-500 font-bold">Discard</button>
                    <button disabled={saving || isAiLoading} onClick={handleSave} className="bg-indigo-600 text-white px-10 py-3 rounded-2xl font-bold flex items-center shadow-lg hover:bg-indigo-700">
                      <Save className="h-5 w-5 mr-2" /> Save Changes
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                  <table className="w-full text-left">
                    <thead className="bg-gray-50 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
                      <tr>
                        <th className="px-6 py-5">Product</th>
                        <th className="px-6 py-5">Category</th>
                        <th className="px-6 py-5">Price</th>
                        <th className="px-6 py-5">Status</th>
                        <th className="px-6 py-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {products.map(p => (
                        <tr key={p.id} className="hover:bg-gray-50 transition-colors group">
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-3">
                              <img src={p.image} alt={p.name} className="w-12 h-12 rounded-xl object-cover border border-gray-100" />
                              <span className="font-bold text-gray-900">{p.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-sm text-gray-500">{p.category}</span>
                          </td>
                          <td className="px-6 py-4 font-black text-gray-900">${p.price.toFixed(2)}</td>
                          <td className="px-6 py-4">
                            <span className="bg-green-100 text-green-700 text-[10px] font-black px-2 py-0.5 rounded uppercase">Active</span>
                          </td>
                          <td className="px-6 py-4 text-right space-x-2">
                            <button onClick={() => handleEdit(p)} className="p-2 text-gray-400 hover:text-indigo-600 bg-transparent group-hover:bg-white rounded-lg transition-all shadow-none group-hover:shadow-sm">
                              <Edit3 className="h-4 w-4" />
                            </button>
                            <button className="p-2 text-gray-400 hover:text-red-600 bg-transparent group-hover:bg-white rounded-lg transition-all shadow-none group-hover:shadow-sm">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
