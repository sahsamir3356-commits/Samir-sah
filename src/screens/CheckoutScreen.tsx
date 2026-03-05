import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, ShoppingBag, MapPin, CreditCard, 
  Truck, ChevronRight, CheckCircle2, Package, 
  Clock, ShieldCheck, Info, Tag
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Product, CartItem } from '../types';
import { useAuth } from '../context/AuthContext';
import { collection, addDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { motion, AnimatePresence } from 'motion/react';

export const CheckoutScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const rawCart = (location.state as { cart: Product[] })?.cart || [];
  
  // Group products into CartItems
  const cartItems = useMemo(() => {
    const items: Record<string, CartItem> = {};
    rawCart.forEach(p => {
      if (items[p.id]) {
        items[p.id].quantity += 1;
      } else {
        items[p.id] = { ...p, quantity: 1 };
      }
    });
    return Object.values(items);
  }, [rawCart]);

  const [isPlacing, setIsPlacing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'esewa' | 'qr' | 'cod'>('esewa');
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [step, setStep] = useState(1);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shippingFee = shippingMethod === 'express' ? 150 : 50;
  const tax = Math.round(subtotal * 0.13); // 13% VAT
  const total = subtotal + shippingFee + tax;

  const handleEsewaPayment = async () => {
    try {
      setIsPlacing(true);
      const transaction_uuid = `RK-${Date.now()}`;
      
      // Create a pending order in Firestore first
      const orderData = {
        userId: user?.uid,
        userName: user?.displayName || 'Customer',
        items: cartItems,
        totalAmount: total,
        subtotal,
        shippingFee,
        tax,
        status: 'pending',
        paymentMethod: 'esewa',
        transactionId: transaction_uuid,
        createdAt: new Date().toISOString(),
      };
      
      await addDoc(collection(db, 'orders'), orderData);

      const response = await fetch('/api/payment/esewa/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: total.toString(),
          transaction_uuid: transaction_uuid,
        }),
      });

      if (!response.ok) throw new Error('Failed to initiate eSewa payment');

      const { url, params } = await response.json();

      const form = document.createElement('form');
      form.method = 'POST';
      form.action = url;

      Object.entries(params).forEach(([key, value]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value as string;
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();
    } catch (error) {
      console.error('eSewa Error:', error);
      alert('Failed to connect to eSewa. Please try again.');
    } finally {
      setIsPlacing(false);
    }
  };

  const handlePlaceOrder = async () => {
    if (!user) {
      alert('Please login to place an order');
      return;
    }

    if (paymentMethod === 'esewa') {
      await handleEsewaPayment();
      return;
    }

    setIsPlacing(true);
    try {
      const orderData = {
        userId: user.uid,
        userName: user.displayName || 'Customer',
        items: cartItems,
        totalAmount: total,
        subtotal,
        shippingFee,
        tax,
        status: 'pending',
        paymentMethod,
        createdAt: new Date().toISOString(),
      };

      await addDoc(collection(db, 'orders'), orderData);
      setStep(3); // Success step
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'orders');
    } finally {
      setIsPlacing(false);
    }
  };

  if (step === 3) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-950">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="w-24 h-24 bg-[#2bee6c]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-[#2bee6c]" />
          </div>
          <h2 className="text-2xl font-black dark:text-white">Order Placed!</h2>
          <p className="text-slate-500 mt-2">Your order has been received and is being processed.</p>
          <div className="mt-8 space-y-3">
            <button 
              onClick={() => navigate('/orders')}
              className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black rounded-2xl uppercase tracking-widest text-xs"
            >
              Track Order
            </button>
            <button 
              onClick={() => navigate('/')}
              className="w-full py-4 bg-transparent text-slate-500 font-bold rounded-2xl"
            >
              Back to Home
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-[#f6f8f6] dark:bg-slate-950 overflow-y-auto pb-40">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800 p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">
            <ArrowLeft className="w-6 h-6 dark:text-white" />
          </button>
          <h1 className="text-lg font-black dark:text-white">Checkout</h1>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full">
          <ShieldCheck className="w-4 h-4 text-[#2bee6c]" />
          <span className="text-[10px] font-black uppercase tracking-wider dark:text-white">Secure</span>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Delivery Address */}
        <section className="space-y-3">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Shipping Address</h3>
            <button className="text-[10px] font-black text-[#2bee6c] uppercase tracking-widest">Edit</button>
          </div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-[32px] border border-slate-100 dark:border-slate-800 flex items-start gap-4 shadow-sm">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl">
              <MapPin className="w-6 h-6 text-[#2bee6c]" />
            </div>
            <div className="flex-1">
              <p className="font-black text-sm dark:text-white">{user?.displayName || 'Guest User'}</p>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Kathmandu, Nepal • Ward No. 32, Koteshwor<br />
                Near RadhaKrisha Temple, House #45<br />
                Phone: +977 98XXXXXXXX
              </p>
            </div>
          </div>
        </section>

        {/* Order Items */}
        <section className="space-y-3">
          <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-2">Order Items ({cartItems.length})</h3>
          <div className="bg-white dark:bg-slate-900 rounded-[32px] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
            {cartItems.map((item, idx) => (
              <div key={item.id} className={`p-4 flex gap-4 ${idx !== cartItems.length - 1 ? 'border-b border-slate-50 dark:border-slate-800' : ''}`}>
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-800 flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-black dark:text-white truncate">{item.name}</h4>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">{item.unit}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm font-black text-[#2bee6c]">Rs. {item.price}</span>
                    <span className="text-xs font-bold text-slate-500">Qty: {item.quantity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Shipping Method */}
        <section className="space-y-3">
          <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-2">Shipping Method</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'standard', label: 'Standard', price: 50, time: '2-3 Days', icon: Truck },
              { id: 'express', label: 'Express', price: 150, time: '24 Hours', icon: Clock },
            ].map((method) => (
              <button
                key={method.id}
                onClick={() => setShippingMethod(method.id as any)}
                className={`p-4 rounded-[24px] border-2 transition-all text-left flex flex-col gap-2 ${
                  shippingMethod === method.id 
                    ? 'border-[#2bee6c] bg-[#2bee6c]/5' 
                    : 'border-white dark:border-slate-900 bg-white dark:bg-slate-900'
                }`}
              >
                <div className={`p-2 w-fit rounded-lg ${shippingMethod === method.id ? 'bg-[#2bee6c] text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
                  <method.icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-black dark:text-white">{method.label}</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Rs. {method.price} • {method.time}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Payment Method */}
        <section className="space-y-3">
          <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-2">Payment Method</h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'esewa', label: 'eSewa', icon: CreditCard, color: 'text-green-600' },
              { id: 'qr', label: 'QR Pay', icon: ShoppingBag, color: 'text-blue-600' },
              { id: 'cod', label: 'Cash', icon: Truck, color: 'text-orange-600' },
            ].map((method) => (
              <button
                key={method.id}
                onClick={() => setPaymentMethod(method.id as any)}
                className={`p-4 rounded-[24px] border-2 transition-all text-center flex flex-col items-center gap-2 ${
                  paymentMethod === method.id 
                    ? 'border-[#2bee6c] bg-[#2bee6c]/5' 
                    : 'border-white dark:border-slate-900 bg-white dark:bg-slate-900'
                }`}
              >
                <div className={`p-2 rounded-xl ${paymentMethod === method.id ? 'bg-[#2bee6c] text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
                  <method.icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-black dark:text-white uppercase tracking-tighter">{method.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Promo Code */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-[24px] border border-slate-100 dark:border-slate-800 flex items-center gap-3">
          <Tag className="w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Enter Promo Code" 
            className="flex-1 bg-transparent text-sm font-bold outline-none dark:text-white"
          />
          <button className="text-[10px] font-black text-[#2bee6c] uppercase tracking-widest">Apply</button>
        </div>

        {/* Price Breakdown */}
        <section className="bg-white dark:bg-slate-900 p-6 rounded-[32px] border border-slate-100 dark:border-slate-800 space-y-4 shadow-sm">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500 font-bold">Subtotal</span>
            <span className="font-black dark:text-white">Rs. {subtotal}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500 font-bold">Shipping Fee</span>
            <span className="font-black dark:text-white">Rs. {shippingFee}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500 font-bold">VAT (13%)</span>
            <span className="font-black dark:text-white">Rs. {tax}</span>
          </div>
          <div className="h-px bg-slate-50 dark:bg-slate-800" />
          <div className="flex justify-between items-center">
            <span className="text-lg font-black dark:text-white">Total Amount</span>
            <span className="text-xl font-black text-[#2bee6c]">Rs. {total}</span>
          </div>
          <div className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
            <Info className="w-4 h-4 text-slate-400" />
            <p className="text-[10px] text-slate-500 font-medium">Prices are inclusive of all taxes and delivery charges.</p>
          </div>
        </section>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] p-6 bg-white/90 dark:bg-slate-950/90 backdrop-blur-2xl border-t border-slate-100 dark:border-slate-800 z-40">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total to Pay</p>
            <p className="text-2xl font-black dark:text-white">Rs. {total}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black text-[#2bee6c] uppercase tracking-widest">Estimated Delivery</p>
            <p className="text-sm font-bold dark:text-white">{shippingMethod === 'express' ? 'Tomorrow' : 'Mar 7 - Mar 9'}</p>
          </div>
        </div>
        <button
          onClick={handlePlaceOrder}
          disabled={isPlacing}
          className="w-full bg-slate-900 dark:bg-[#2bee6c] text-white dark:text-slate-900 font-black py-5 rounded-[24px] shadow-2xl flex items-center justify-center gap-3 disabled:opacity-50 group hover:scale-[1.02] active:scale-95 transition-all"
        >
          {isPlacing ? (
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white dark:border-slate-900"></div>
          ) : (
            <>
              <span className="uppercase tracking-widest text-sm">
                {paymentMethod === 'esewa' ? 'Pay with eSewa' : 'Place Order'}
              </span>
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};


