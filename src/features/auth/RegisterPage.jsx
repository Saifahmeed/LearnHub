import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, BookOpen, ArrowRight, CheckCircle, User, GraduationCap } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useToast } from '../../store/uiStore';

const UNIVERSITIES = [
  'American Leadership Mechanism (ALM)',
  'Cairo University',
  'Ain Shams University',
  'Alexandria University',
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register, isLoading, error, clearError, pendingVerificationEmail } = useAuthStore();
  const toast = useToast();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [agreed, setAgreed] = useState(false);

  const validate = () => {
    const errors = {};
    if (!form.name.trim()) errors.name = 'Full name is required.';
    if (!form.email) errors.email = 'Email is required.';
    else if (!form.email.includes('@')) errors.email = 'Enter a valid email address.';
    else if (!form.email.endsWith('@alm.edu') && !form.email.endsWith('@university.edu'))
      errors.email = 'Must be an official university email (e.g. @alm.edu).';
    if (!form.password) errors.password = 'Password is required.';
    else if (form.password.length < 8) errors.password = 'Minimum 8 characters.';
    else if (!/[A-Z]/.test(form.password)) errors.password = 'Must include an uppercase letter.';
    else if (!/[0-9]/.test(form.password)) errors.password = 'Must include a number.';
    if (form.password !== form.confirm) errors.confirm = 'Passwords do not match.';
    if (!agreed) errors.agreed = 'You must accept the terms.';
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    const errors = validate();
    if (Object.keys(errors).length) { setFieldErrors(errors); return; }
    setFieldErrors({});
    const ok = await register(form.name.trim(), form.email, form.password);
    if (ok) toast.success('Account created! Please verify your email.');
  };

  const handleChange = (field, value) => {
    setForm(f => ({ ...f, [field]: value }));
    if (fieldErrors[field]) setFieldErrors(f => ({ ...f, [field]: '' }));
    clearError();
  };

  const passwordStrength = () => {
    const p = form.password;
    if (!p) return 0;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    return score;
  };

  const strengthInfo = [
    { label: 'Too weak', color: 'var(--danger)' },
    { label: 'Weak', color: 'var(--danger)' },
    { label: 'Fair', color: 'var(--warning)' },
    { label: 'Good', color: 'var(--success)' },
    { label: 'Strong', color: 'var(--success)' },
  ];

  // Verification Sent Screen
  if (pendingVerificationEmail) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-6)' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            maxWidth: 480, width: '100%', textAlign: 'center',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-2xl)',
            padding: 'var(--space-12)',
          }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 15, stiffness: 200, delay: 0.2 }}
            style={{
              width: 80, height: 80,
              background: 'var(--success-muted)',
              border: '2px solid var(--success)',
              borderRadius: 'var(--radius-full)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto var(--space-8)',
              boxShadow: '0 0 40px hsla(152,70%,48%,0.3)',
            }}
          >
            <Mail size={32} color="var(--success)" />
          </motion.div>

          <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: 'var(--space-3)' }}>
            Check Your Email!
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', lineHeight: 1.7, marginBottom: 'var(--space-2)' }}>
            We sent a verification link to:
          </p>
          <div style={{
            background: 'var(--accent-muted)',
            border: '1px solid var(--border-accent)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-3) var(--space-5)',
            fontWeight: 700, color: 'var(--accent)',
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-sm)',
            marginBottom: 'var(--space-6)',
          }}>
            {pendingVerificationEmail}
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: 'var(--text-xs)', lineHeight: 1.7, marginBottom: 'var(--space-8)' }}>
            Click the link in the email to activate your account. The link expires in 24 hours.
            <br />
            <strong style={{ color: 'var(--text-secondary)' }}>For this demo, the link is simulated.</strong>
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            <motion.button
              className="btn btn-primary btn-lg"
              style={{ width: '100%' }}
              onClick={async () => {
                const { verifyEmail } = useAuthStore.getState();
                await verifyEmail(pendingVerificationEmail);
                toast.success('Email verified! You can now log in.');
                navigate('/login');
              }}
              whileTap={{ scale: 0.98 }}
            >
              <CheckCircle size={18} />
              Simulate Email Verification
            </motion.button>
            <button className="btn btn-ghost" onClick={() => navigate('/login')}>
              Back to Sign In
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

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
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 420 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 'var(--space-10)' }}>
            <div className="navbar-logo-icon" style={{ width: 44, height: 44 }}>
              <BookOpen size={22} color="white" />
            </div>
            <span style={{ fontWeight: 800, fontSize: 'var(--text-2xl)', letterSpacing: '-0.03em' }} className="gradient-text">
              LearnHub
            </span>
          </div>

          <h2 style={{ fontSize: 'clamp(1.875rem, 3vw, 2.5rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.2, marginBottom: 'var(--space-4)' }}>
            Start your academic journey with{' '}
            <span className="gradient-text">confidence</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 'var(--space-8)', fontSize: 'var(--text-sm)' }}>
            Join 4,200+ students who use LearnHub to plan and manage their university courses.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {[
              'Official university email required',
              'Secure JWT session management',
              'Schedule conflict detection',
              'Real-time seat availability',
            ].map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <CheckCircle size={16} color="var(--success)" />
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{item}</span>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: 'var(--space-10)',
            background: 'var(--bg-glass)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-5)',
            backdropFilter: 'blur(12px)',
          }}>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 8 }}>Demo credentials</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--accent)' }}>
              ahmed.hassan@alm.edu
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
              Demo@123
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="auth-panel auth-panel-right">
        <div className="auth-form-container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="auth-form-title">Create account</h1>
            <p className="auth-form-subtitle">
              Use your official university email to register.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {/* Name */}
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <div className="input-wrapper">
                  <span className="input-icon-left"><User size={16} /></span>
                  <input
                    className={`form-input has-icon-left ${fieldErrors.name ? 'error' : ''}`}
                    placeholder="Ahmed Hassan"
                    value={form.name}
                    onChange={e => handleChange('name', e.target.value)}
                    autoComplete="name"
                  />
                </div>
                {fieldErrors.name && <div className="form-error">{fieldErrors.name}</div>}
              </div>

              {/* Email */}
              <div className="form-group">
                <label className="form-label">University Email</label>
                <div className="input-wrapper">
                  <span className="input-icon-left"><Mail size={16} /></span>
                  <input
                    className={`form-input has-icon-left ${fieldErrors.email ? 'error' : ''}`}
                    placeholder="student@alm.edu"
                    type="email"
                    value={form.email}
                    onChange={e => handleChange('email', e.target.value)}
                    autoComplete="email"
                  />
                </div>
                {fieldErrors.email && <div className="form-error">{fieldErrors.email}</div>}
              </div>

              {/* Password */}
              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="input-wrapper">
                  <span className="input-icon-left"><Lock size={16} /></span>
                  <input
                    className={`form-input has-icon-left has-icon-right ${fieldErrors.password ? 'error' : ''}`}
                    placeholder="Min. 8 chars, uppercase, number"
                    type={showPass ? 'text' : 'password'}
                    value={form.password}
                    onChange={e => handleChange('password', e.target.value)}
                    autoComplete="new-password"
                  />
                  <button type="button" className="input-icon-right" onClick={() => setShowPass(!showPass)}>
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {form.password && (
                  <div style={{ display: 'flex', gap: 4, marginTop: 6, alignItems: 'center' }}>
                    {[1,2,3,4].map(i => (
                      <div key={i} style={{
                        flex: 1, height: 3, borderRadius: 2,
                        background: i <= passwordStrength() ? strengthInfo[passwordStrength()].color : 'var(--border)',
                        transition: 'background 0.3s',
                      }} />
                    ))}
                    <span style={{ fontSize: 11, color: strengthInfo[passwordStrength()].color, whiteSpace: 'nowrap', fontWeight: 600 }}>
                      {strengthInfo[passwordStrength()].label}
                    </span>
                  </div>
                )}
                {fieldErrors.password && <div className="form-error">{fieldErrors.password}</div>}
              </div>

              {/* Confirm */}
              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <div className="input-wrapper">
                  <span className="input-icon-left"><Lock size={16} /></span>
                  <input
                    className={`form-input has-icon-left ${fieldErrors.confirm ? 'error' : ''}`}
                    placeholder="Repeat your password"
                    type={showPass ? 'text' : 'password'}
                    value={form.confirm}
                    onChange={e => handleChange('confirm', e.target.value)}
                    autoComplete="new-password"
                  />
                </div>
                {fieldErrors.confirm && <div className="form-error">{fieldErrors.confirm}</div>}
              </div>

              {/* Terms */}
              <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={e => { setAgreed(e.target.checked); setFieldErrors(f => ({ ...f, agreed: '' })); }}
                  style={{ marginTop: 2, accentColor: 'var(--accent)' }}
                />
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  I agree to the <span style={{ color: 'var(--accent)' }}>Terms of Service</span> and{' '}
                  <span style={{ color: 'var(--accent)' }}>Privacy Policy</span>. I confirm I am a registered student.
                </span>
              </label>
              {fieldErrors.agreed && <div className="form-error">{fieldErrors.agreed}</div>}

              {/* API Error */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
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
                style={{ width: '100%', marginTop: 'var(--space-2)' }}
                type="submit"
                disabled={isLoading}
                whileTap={{ scale: 0.98 }}
              >
                {isLoading ? (
                  <span className="spin" style={{ width: 20, height: 20, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block' }} />
                ) : (
                  <>Create Account <ArrowRight size={18} /></>
                )}
              </motion.button>
            </form>

            <div style={{ textAlign: 'center', marginTop: 'var(--space-6)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
              Already have an account?{' '}
              <button
                className="btn btn-ghost"
                style={{ color: 'var(--accent)', padding: '0 4px', fontWeight: 600 }}
                onClick={() => navigate('/login')}
              >
                Sign in
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
