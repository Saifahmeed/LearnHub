import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, BookOpen, ArrowRight, GraduationCap } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useToast } from '../../store/uiStore';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading, error, clearError } = useAuthStore();
  const toast = useToast();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    if (!form.email || !form.password) return;
    const ok = await login(form.email, form.password);
    if (ok) {
      toast.success('Welcome back! 🎓');
      navigate('/dashboard');
    }
  };

  const fillDemo = () => {
    setForm({ email: 'ahmed.hassan@alm.edu', password: 'Demo@123' });
    clearError();
  };

  return (
    <div className="auth-page" style={{ minHeight: '100vh' }}>
      {/* Left Panel */}
      <div className="auth-panel auth-panel-left">
        <div style={{ position: 'absolute', inset: 0 }}>
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
            backgroundSize: '40px 40px', opacity: 0.4,
          }} />
        </div>

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 400 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 'var(--space-10)' }}>
            <div className="navbar-logo-icon" style={{ width: 44, height: 44 }}>
              <BookOpen size={22} color="white" />
            </div>
            <span style={{ fontWeight: 800, fontSize: 'var(--text-2xl)', letterSpacing: '-0.03em' }} className="gradient-text">
              LearnHub
            </span>
          </div>

          <h2 style={{ fontSize: 'clamp(1.875rem, 3vw, 2.5rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.2, marginBottom: 'var(--space-4)' }}>
            Welcome back to your{' '}
            <span className="gradient-text">student portal</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 'var(--text-sm)' }}>
            Sign in to access your course catalog, manage enrollments, and view your academic schedule.
          </p>

          {/* Stats */}
          <div style={{ display: 'flex', gap: 'var(--space-6)', marginTop: 'var(--space-10)' }}>
            {[
              { value: '52+', label: 'Courses' },
              { value: '8', label: 'Departments' },
              { value: '4.2K', label: 'Students' },
            ].map(stat => (
              <div key={stat.label}>
                <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 900, letterSpacing: '-0.03em' }} className="gradient-text">{stat.value}</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="auth-panel auth-panel-right">
        <div className="auth-form-container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 'var(--space-8)' }}>
              <div className="navbar-logo-icon">
                <BookOpen size={18} color="white" />
              </div>
              <span style={{ fontWeight: 800, fontSize: 'var(--text-lg)' }} className="gradient-text">LearnHub</span>
            </div>

            <h1 className="auth-form-title">Sign in</h1>
            <p className="auth-form-subtitle">
              Access your student portal with your university credentials.
            </p>

            {/* Demo fill button */}
            <motion.button
              className="btn btn-secondary"
              style={{ width: '100%', marginBottom: 'var(--space-5)', gap: 8 }}
              onClick={fillDemo}
              whileTap={{ scale: 0.98 }}
            >
              <GraduationCap size={16} color="var(--accent)" />
              <span>Use Demo Account</span>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                ahmed.hassan@alm.edu
              </span>
            </motion.button>

            <div className="auth-divider">
              <div className="auth-divider-line" />
              <span className="auth-divider-text">or sign in manually</span>
              <div className="auth-divider-line" />
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {/* Email */}
              <div className="form-group">
                <label className="form-label">University Email</label>
                <div className="input-wrapper">
                  <span className="input-icon-left"><Mail size={16} /></span>
                  <input
                    className="form-input has-icon-left"
                    placeholder="student@alm.edu"
                    type="email"
                    value={form.email}
                    onChange={e => { setForm(f => ({ ...f, email: e.target.value })); clearError(); }}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <label className="form-label" style={{ marginBottom: 0 }}>Password</label>
                  <button
                    type="button"
                    style={{ fontSize: 'var(--text-xs)', color: 'var(--accent)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="input-wrapper">
                  <span className="input-icon-left"><Lock size={16} /></span>
                  <input
                    className="form-input has-icon-left has-icon-right"
                    placeholder="Enter your password"
                    type={showPass ? 'text' : 'password'}
                    value={form.password}
                    onChange={e => { setForm(f => ({ ...f, password: e.target.value })); clearError(); }}
                    autoComplete="current-password"
                    required
                  />
                  <button type="button" className="input-icon-right" onClick={() => setShowPass(!showPass)}>
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Error */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    style={{
                      background: 'var(--danger-muted)',
                      border: '1px solid hsla(355,82%,62%,0.3)',
                      borderRadius: 'var(--radius-lg)',
                      padding: 'var(--space-3) var(--space-4)',
                      fontSize: 'var(--text-sm)',
                      color: 'var(--danger)',
                    }}
                  >
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                className="btn btn-primary btn-lg"
                style={{ width: '100%' }}
                type="submit"
                disabled={isLoading || !form.email || !form.password}
                whileTap={{ scale: 0.98 }}
              >
                {isLoading ? (
                  <span className="spin" style={{ width: 20, height: 20, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block' }} />
                ) : (
                  <>Sign In <ArrowRight size={18} /></>
                )}
              </motion.button>
            </form>

            <div style={{ textAlign: 'center', marginTop: 'var(--space-6)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
              Don't have an account?{' '}
              <button
                className="btn btn-ghost"
                style={{ color: 'var(--accent)', padding: '0 4px', fontWeight: 600 }}
                onClick={() => navigate('/register')}
              >
                Create one
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
