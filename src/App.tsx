import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import Home from './pages';
import Homepage from './pages/home';
import BlogPage from './pages/blog';
import BlogDetailPage from './pages/blog-detail';

const LoginPage = lazy(() => import('./pages/login'));
const PrivacyPolicypage = lazy(() => import('./pages/privacy-policy'));
const RefundPolicyPage = lazy(() => import('./pages/refuntPolicyPage'));
const ShopPage = lazy(() => import('./pages/shop'));
const BikeParkingTag = lazy(() => import('./pages/solution/bike-parking-tag'));
const UpdatesPage = lazy(() => import('./pages/updates'));
const SignupPage = lazy(() => import('./pages/signup'));
const PasswordReset = lazy(() => import('./pages/forgotPassword'));
const ContactComponent = lazy(() => import('./pages/contact'));
const CarCarkingTag = lazy(() => import('./pages/solution/car-parking-tag'));
const Howto = lazy(() => import('./pages/howto'));
const AboutPage = lazy(() => import('./pages/about'));

// Loading fallback component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
  </div>
);

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  }, [pathname]);

  return null;
}

function AppContent() {
  return (
    <div className="overflow-hidden">
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<PasswordReset />} />
          <Route path="/" element={<Home />}>
            <Route index element={<Homepage />} />
            <Route path="howto" element={<Howto />} />
            <Route path="/about">
              <Route path="about" element={<AboutPage />} />
              <Route path="privacy-policy" element={<PrivacyPolicypage />} />
              <Route path="refund-policy" element={<RefundPolicyPage />} />
              <Route path="shop" element={<ShopPage />} />
            </Route>
            <Route path="contact" element={<ContactComponent />} />
            <Route path="car_parking_tag" element={<CarCarkingTag />} />
            <Route path="bike_parking_tag" element={<BikeParkingTag />} />
            <Route path="updates" element={<UpdatesPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:id" element={<BlogDetailPage />} />
          </Route>
        </Routes>
      </Suspense>
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}

export default App;
