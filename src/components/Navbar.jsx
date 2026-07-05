import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen, ShoppingCart, Bell, LogOut, User, LayoutDashboard,
  ChevronDown, Menu, X, Search, Calendar
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useCourseStore } from '../store/courseStore';
import { useUIStore, useToast } from '../store/uiStore';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const cart = useCourseStore(s => s.cart);
  const { toggleCart } = useUIStore();
  const toast = useToast();
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully. See you next time!');
    navigate('/');
    setUserMenuOpen(false);
  };

  const navLinks = user ? [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Courses', path: '/catalog', icon: BookOpen },
    { label: 'Schedule', path: '/schedule', icon: Calendar },
  ] : [
    { label: 'Catalog', path: '/catalog', icon: BookOpen },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        {/* Logo */}
        <div className="navbar-logo" onClick={() => navigate(user ? '/dashboard' : '/')}>
          <div className="navbar-logo-icon">
            <BookOpen size={18} color="white" strokeWidth={2.5} />
          </div>
          <span className="gradient-text">LearnHub</span>
        </div>

        {/* Desktop Nav */}
        <div className="navbar-nav">
          {navLinks.map(link => (
            <button
              key={link.path}
              className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
              onClick={() => navigate(link.path)}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right Actions */}
        <div className="navbar-actions">
          {user ? (
            <>
              {/* Cart */}
              <button
                className="btn btn-ghost btn-icon"
                onClick={toggleCart}
                style={{ position: 'relative' }}
                title="Enrollment Cart"
              >
                <ShoppingCart size={18} />
                {cart.length > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    style={{
                      position: 'absolute', top: 2, right: 2,
                      width: 16, height: 16,
                      background: 'var(--accent)',
                      borderRadius: '50%',
                      fontSize: 10, fontWeight: 700,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'white', border: '2px solid var(--bg-primary)',
                    }}
                  >
                    {cart.length}
                  </motion.span>
                )}
              </button>

              {/* User Menu */}
              <div style={{ position: 'relative' }} ref={menuRef}>
                <button
                  className="user-avatar"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  title={user.name}
                >
                  {user.avatar}
                </button>
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      className="dropdown-menu"
                      initial={{ opacity: 0, y: -8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                    >
                      <div style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--border)' }}>
                        <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>{user.name}</div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 2 }}>{user.email}</div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{user.studentId}</div>
                      </div>
                      <div className="dropdown-item" onClick={() => { navigate('/profile'); setUserMenuOpen(false); }}>
                        <User size={15} /> My Profile
                      </div>
                      <div className="dropdown-item" onClick={() => { navigate('/dashboard'); setUserMenuOpen(false); }}>
                        <LayoutDashboard size={15} /> Dashboard
                      </div>
                      <div className="dropdown-item danger" onClick={handleLogout}>
                        <LogOut size={15} /> Sign Out
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <>
              <button className="btn btn-ghost" onClick={() => navigate('/login')}>Sign In</button>
              <button className="btn btn-primary" onClick={() => navigate('/register')}>Get Started</button>
            </>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className="btn btn-ghost btn-icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ display: 'none' }}
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              position: 'absolute', top: '100%', left: 0, right: 0,
              background: 'var(--bg-secondary)',
              borderBottom: '1px solid var(--border)',
              overflow: 'hidden',
            }}
          >
            <div style={{ padding: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
              {navLinks.map(link => (
                <button
                  key={link.path}
                  className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                  onClick={() => navigate(link.path)}
                  style={{ justifyContent: 'flex-start', padding: 'var(--space-3) var(--space-4)' }}
                >
                  <link.icon size={16} />
                  {link.label}
                </button>
              ))}
              {!user && (
                <div style={{ display: 'flex', gap: 'var(--space-3)', paddingTop: 'var(--space-3)' }}>
                  <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => navigate('/login')}>Sign In</button>
                  <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => navigate('/register')}>Get Started</button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
