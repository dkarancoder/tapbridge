
import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { ToastProvider } from "./context/ToastContext";
import { Layout } from "./components/layout/Header";
import { CartDrawer } from "./components/cart/CartDrawer";
import HomePage from "./pages/Home";
import ShopPage from "./pages/Shop";
import ProductDetailsPage from "./pages/ProductDetails";
import CustomizePage from "./pages/Customize";
import HowItWorksPage from "./pages/HowItWorks";
import AboutPage from "./pages/About";
import ContactPage from "./pages/Contact";
import FaqPage from "./pages/FAQ";
import CheckoutPage from "./pages/Checkout";
import PaymentInstructionsPage from "./pages/Payment";
import OrderConfirmationPage from "./pages/Confirmation";
import TrackingPage from "./pages/Tracking";
import {
  TermsPage,
  PrivacyPage,
  ShippingPage,
  RefundPage,
} from "./pages/Policies";
import NotFoundPage from "./pages/NotFound";

const ScrollToTop = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, search]);

  return null;
};

const AppRoutes = () => {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <Layout>
        <div key={location.pathname + location.search} className="animate-fade-up">
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:slug" element={<ProductDetailsPage />} />
            <Route path="/customize" element={<CustomizePage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/payment-instructions" element={<PaymentInstructionsPage />} />
            <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
            <Route path="/track-order" element={<TrackingPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/shipping-policy" element={<ShippingPage />} />
            <Route path="/cancellation-refund" element={<RefundPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </Layout>
      <CartDrawer />
    </>
  );
};

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowSplash(false);
    }, 1600);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      {showSplash && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#050506]">
          <img
            src="/images/logo.png"
            alt="TapBridge"
            className="h-32 w-32 object-contain animate-pulse"
          />
        </div>
      )}

      <BrowserRouter>
        <ToastProvider>
          <CartProvider>
            <AppRoutes />
          </CartProvider>
        </ToastProvider>
      </BrowserRouter>
    </>
  );
}
