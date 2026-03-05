/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HomeScreen } from './screens/HomeScreen';
import { CheckoutScreen } from './screens/CheckoutScreen';
import { PlaceholderScreen } from './screens/PlaceholderScreen';
import { AdminScreen } from './screens/AdminScreen';
import { BillScreen } from './screens/BillScreen';
import { CategoriesScreen } from './screens/CategoriesScreen';
import { PaymentStatusScreen } from './screens/PaymentStatusScreen';
import { BottomNav } from './components/BottomNav';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AnimatePresence } from 'motion/react';

function AppContent() {
  const location = useLocation();
  const showBottomNav = ['/', '/categories', '/orders', '/profile'].includes(location.pathname);

  return (
    <div className="relative flex min-h-screen w-full flex-col max-w-[430px] mx-auto bg-[#f6f8f6] dark:bg-slate-950 shadow-2xl overflow-hidden font-sans selection:bg-[#2bee6c]/30">
      <ErrorBoundary>
        <div className="flex-1 flex flex-col overflow-hidden">
          <AnimatePresence mode="wait">
            <Routes location={location}>
              <Route path="/" element={<HomeScreen />} />
              <Route path="/checkout" element={<CheckoutScreen />} />
              <Route path="/checkout/success" element={<PaymentStatusScreen type="success" />} />
              <Route path="/checkout/failure" element={<PaymentStatusScreen type="failure" />} />
              <Route path="/admin" element={<AdminScreen />} />
              <Route path="/bill/:orderId" element={<BillScreen />} />
              <Route path="/categories" element={<CategoriesScreen />} />
              <Route path="/orders" element={<PlaceholderScreen title="Orders" />} />
              <Route path="/profile" element={<PlaceholderScreen title="Profile" />} />
              <Route path="*" element={<HomeScreen />} />
            </Routes>
          </AnimatePresence>
        </div>
      </ErrorBoundary>
      {showBottomNav && <BottomNav />}
    </div>
  );
}




export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}


