import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Order } from '../types';
import { ArrowLeft, Download, Printer } from 'lucide-react';

export const BillScreen: React.FC = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) return;
      const docRef = doc(db, 'orders', orderId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setOrder({ id: docSnap.id, ...docSnap.data() } as Order);
      }
      setLoading(false);
    };
    fetchOrder();
  }, [orderId]);

  if (loading) return <div className="flex-1 flex items-center justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#2bee6c]"></div></div>;
  if (!order) return <div className="flex-1 flex items-center justify-center">Order not found</div>;

  return (
    <div className="flex-1 bg-white dark:bg-slate-950 flex flex-col">
      <div className="p-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-900">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="font-bold">Purchase Bill</h1>
        <div className="flex gap-2">
          <button onClick={() => window.print()}><Printer className="w-5 h-5 text-slate-400" /></button>
        </div>
      </div>

      <div className="p-8 flex-1 overflow-y-auto print:p-0">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">RadhaKrisha Kirana Pasal</h2>
          <p className="text-sm text-slate-500">Kathmandu, Nepal | +977 9800000000</p>
          <div className="mt-4 h-px bg-slate-200 dark:bg-slate-800 w-full"></div>
        </div>

        <div className="flex justify-between mb-8 text-sm">
          <div>
            <p className="text-slate-500">Bill To:</p>
            <p className="font-bold">{order.userName || 'Customer'}</p>
            <p className="text-slate-400">Order ID: #{order.id?.slice(-8)}</p>
          </div>
          <div className="text-right">
            <p className="text-slate-500">Date:</p>
            <p className="font-bold">{new Date(order.createdAt).toLocaleDateString()}</p>
            <p className={`font-bold uppercase text-[10px] ${order.status === 'delivered' ? 'text-green-500' : 'text-orange-500'}`}>{order.status}</p>
          </div>
        </div>

        <table className="w-full text-sm mb-8">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
              <th className="text-left py-2">Item</th>
              <th className="text-center py-2">Qty</th>
              <th className="text-right py-2">Price</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item, idx) => (
              <tr key={idx} className="border-b border-slate-100 dark:border-slate-900">
                <td className="py-3 font-medium">{item.name}</td>
                <td className="py-3 text-center">1</td>
                <td className="py-3 text-right">Rs. {item.price}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="ml-auto w-full max-w-[200px] space-y-2 text-sm">
          <div className="flex justify-between text-slate-500">
            <span>Subtotal</span>
            <span>Rs. {order.subtotal}</span>
          </div>
          <div className="flex justify-between text-slate-500">
            <span>Delivery Fee</span>
            <span>Rs. {order.deliveryFee}</span>
          </div>
          <div className="flex justify-between font-bold text-lg pt-2 border-t border-slate-200 dark:border-slate-800">
            <span>Total</span>
            <span className="text-[#2bee6c]">Rs. {order.totalAmount}</span>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-xs text-slate-400 italic">Thank you for shopping with us!</p>
          <div className="mt-4 flex justify-center">
             <div className="w-24 h-24 bg-slate-100 dark:bg-slate-900 rounded-lg flex items-center justify-center border border-dashed border-slate-300">
                <span className="text-[10px] text-slate-400">Seal/Sign</span>
             </div>
          </div>
        </div>
      </div>
      
      <div className="p-4 print:hidden">
        <button 
          onClick={() => window.print()}
          className="w-full bg-[#2bee6c] text-slate-900 font-bold py-4 rounded-xl flex items-center justify-center gap-2"
        >
          <Download className="w-5 h-5" />
          Download Bill
        </button>
      </div>
    </div>
  );
};
