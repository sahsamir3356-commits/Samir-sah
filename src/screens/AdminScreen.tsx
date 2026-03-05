import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, query, addDoc, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Plus, Trash2, Edit2, Image as ImageIcon, Tag, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Product, Order } from '../types';

export const AdminScreen: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'billboards' | 'products' | 'orders'>('billboards');
  const [billboards, setBillboards] = useState<any[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  const isAdmin = user?.email === 'sahsamir3356@gmail.com';

  useEffect(() => {
    if (!isAdmin) return;

    const unsubBillboards = onSnapshot(collection(db, 'billboards'), (snap) => {
      setBillboards(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    const unsubProducts = onSnapshot(collection(db, 'products'), (snap) => {
      setProducts(snap.docs.map(d => ({ id: d.id, ...d.data() } as Product)));
    });

    const unsubOrders = onSnapshot(collection(db, 'orders'), (snap) => {
      setOrders(snap.docs.map(d => ({ id: d.id, ...d.data() } as Order)));
    });

    return () => {
      unsubBillboards();
      unsubProducts();
      unsubOrders();
    };
  }, [isAdmin]);

  if (!isAdmin) {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="text-center">
          <h2 className="text-xl font-bold text-red-500">Access Denied</h2>
          <p className="text-slate-500">Only administrators can access this screen.</p>
          <button onClick={() => navigate('/')} className="mt-4 text-[#2bee6c] font-bold underline">Go Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-[#f6f8f6] dark:bg-slate-950 overflow-hidden">
      <div className="p-4 flex items-center gap-4 border-b border-slate-200 dark:border-slate-800">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Admin Dashboard</h1>
      </div>

      <div className="flex border-b border-slate-200 dark:border-slate-800">
        {(['billboards', 'products', 'orders'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 text-sm font-bold capitalize ${activeTab === tab ? 'text-[#2bee6c] border-b-2 border-[#2bee6c]' : 'text-slate-500'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-24">
        {activeTab === 'billboards' && (
          <div className="space-y-4">
            <button className="w-full py-3 bg-[#2bee6c] text-slate-900 rounded-xl font-bold flex items-center justify-center gap-2">
              <Plus className="w-5 h-5" /> Add Billboard
            </button>
            {billboards.map(b => (
              <div key={b.id} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
                <img src={b.imageUrl} className="w-16 h-16 rounded-lg object-cover" alt="" />
                <div className="flex-1">
                  <h3 className="font-bold">{b.title}</h3>
                  <p className="text-xs text-slate-500">{b.subtitle}</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-slate-400"><Edit2 className="w-4 h-4" /></button>
                  <button className="p-2 text-red-400"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'products' && (
          <div className="space-y-4">
            <button className="w-full py-3 bg-[#2bee6c] text-slate-900 rounded-xl font-bold flex items-center justify-center gap-2">
              <Plus className="w-5 h-5" /> Add Product
            </button>
            {products.map(p => (
              <div key={p.id} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
                <img src={p.image} className="w-12 h-12 rounded-lg object-cover" alt="" />
                <div className="flex-1">
                  <h3 className="font-bold">{p.name}</h3>
                  <p className="text-xs text-[#2bee6c]">Rs. {p.price} / {p.unit}</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-slate-400"><Edit2 className="w-4 h-4" /></button>
                  <button className="p-2 text-red-400"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-4">
            {orders.sort((a,b) => b.createdAt.localeCompare(a.createdAt)).map(o => (
              <div key={o.id} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold text-sm">Order #{o.id?.slice(-6)}</h3>
                    <p className="text-xs text-slate-500">{new Date(o.createdAt).toLocaleString()}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                    o.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    o.status === 'verified' ? 'bg-blue-100 text-blue-700' :
                    o.status === 'delivered' ? 'bg-green-100 text-green-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {o.status}
                  </span>
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mb-2">
                  {o.items.map(i => i.name).join(', ')}
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-bold">Rs. {o.totalAmount}</span>
                  <button onClick={() => navigate(`/bill/${o.id}`)} className="text-xs text-[#2bee6c] font-bold underline">View Bill</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
