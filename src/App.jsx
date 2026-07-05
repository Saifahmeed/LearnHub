import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import './styles/index.css';

import Navbar from './components/Navbar';
import ToastContainer from './components/Toast';
import CartSidebar from './components/CartSidebar';
import CourseDetailModal from './components/CourseDetailModal';

import LandingPage from './pages/LandingPage';
import NotFoundPage from './pages/NotFoundPage';

import RegisterPage from './features/auth/RegisterPage';
import LoginPage from './features/auth/LoginPage';

import CatalogPage from './features/courses/CatalogPage';
import DashboardPage from './features/dashboard/DashboardPage';
import SchedulePage from './features/schedule/SchedulePage';
import ProfilePage from './features/profile/ProfilePage';

const pageVariants = {
  initial:  { opacity: 0, y: 12 },
  animate:  { opacity: 1, y: 0 },
  exit:     { opacity: 0, y: -8 },
};

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
        style={{ minHeight: '100vh' }}
      >
        <Routes location={location}>
          <Route path="/"          element={<LandingPage />} />
          <Route path="/register"  element={<RegisterPage />} />
          <Route path="/login"     element={<LoginPage />} />
          <Route path="/catalog"   element={<CatalogPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/schedule"  element={<SchedulePage />} />
          <Route path="/profile"   element={<ProfilePage />} />
          <Route path="*"          element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <AnimatedRoutes />
      <CartSidebar />
      <CourseDetailModal />
      <ToastContainer />
    </BrowserRouter>
  );
}
