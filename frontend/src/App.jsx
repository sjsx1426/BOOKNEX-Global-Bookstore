import { AnimatePresence, motion } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Layout from './components/Layout.jsx';
import CinematicIntro from './components/CinematicIntro.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import WavesBackground from './components/WavesBackground.jsx';
import Checkout from './pages/Checkout.jsx';
import Account from './pages/Account.jsx';
import OrderConfirmation from './pages/OrderConfirmation.jsx';
import { AuthorDetails, CategoryDetails, ForgotPassword, Legal, Orders, Profile, SearchResults, Tracking } from './pages/SupportingPages.jsx';
import {
  About,
  AdminDashboard,
  AdminLogin,
  BookDetails,
  Cart,
  Categories,
  Contact,
  Home,
  Login,
  NotFound,
  Register,
  Shop,
  Wishlist,
} from './pages';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        className="page-cinematic-enter flex flex-1 flex-col"
        initial={{ opacity: 0, y: 14, clipPath: 'inset(0 0 8% 0)' }}
        animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
        exit={{ opacity: 0, y: -10, filter: 'blur(8px)', clipPath: 'inset(8% 0 0 0)' }}
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/categories/:category" element={<CategoryDetails />} />
          <Route path="/books/:slug" element={<BookDetails />} />
          <Route path="/authors/:name" element={<AuthorDetails />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/account" element={<Account />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/tracking" element={<Tracking />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/privacy" element={<Legal type="privacy" />} />
          <Route path="/terms" element={<Legal type="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [introComplete, setIntroComplete] = useState(
    () => sessionStorage.getItem('booknex-intro') === 'seen',
  );

  useEffect(() => {
    if (!introComplete) document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [introComplete]);

  return (
    <>
      <WavesBackground />
      {!introComplete && (
        <CinematicIntro onComplete={() => {
          document.body.style.overflow = '';
          setIntroComplete(true);
        }} />
      )}
      {introComplete && (
        <Layout>
          <ScrollToTop />
          <AnimatedRoutes />
        </Layout>
      )}
    </>
  );
}
