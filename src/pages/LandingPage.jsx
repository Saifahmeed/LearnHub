import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  ArrowRight, BookOpen, Shield, Search, Calendar,
  GraduationCap, Users, Zap, Star, CheckCircle,
  ChevronRight, Sparkles, TrendingUp, BarChart3,
} from 'lucide-react';

function AnimatedCounter({ target, suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const FEATURES = [
  {
    icon: Shield,
    color: 'var(--accent)',
    bg: 'var(--accent-muted)',
    title: 'Secure University Portal',
    description: 'Register only with your official university email. Verified accounts and JWT-secured sessions keep your data safe.',
  },
  {
    icon: Search,
    color: 'var(--accent2)',
    bg: 'var(--accent2-muted)',
    title: 'Smart Course Search',
    description: 'Find courses instantly with live search and advanced filters by department, level, credits, schedule, and more.',
  },
  {
    icon: Calendar,
    color: 'var(--success)',
    bg: 'var(--success-muted)',
    title: 'Visual Schedule Builder',
    description: 'Build your perfect semester schedule with a weekly calendar view. Conflict detection prevents double-booking.',
  },
  {
    icon: Zap,
    color: 'var(--warning)',
    bg: 'var(--warning-muted)',
    title: 'Instant Enrollment',
    description: 'Add courses to your cart, review your schedule, and confirm enrollment in seconds. Waitlist management included.',
  },
  {
    icon: BarChart3,
    color: 'var(--danger)',
    bg: 'var(--danger-muted)',
    title: 'GPA & Progress Tracker',
    description: 'Track your academic progress, GPA trends, completed credits, and degree requirements all in one dashboard.',
  },
  {
    icon: Users,
    color: 'var(--info)',
    bg: 'var(--info-muted)',
    title: 'Department Directory',
    description: 'Browse 8+ departments and 50+ courses. Rating and review system helps you choose the best instructors.',
  },
];

const STEPS = [
  { num: '01', title: 'Create Your Account', desc: 'Register with your university email address.' },
  { num: '02', title: 'Verify Your Identity', desc: 'Confirm your email to activate your student portal.' },
  { num: '03', title: 'Search & Explore', desc: 'Browse the full course catalog with powerful filters.' },
  { num: '04', title: 'Enroll & Succeed', desc: 'Build your schedule and confirm your enrollment.' },
];

export default function LandingPage() {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } },
  };

  return (
    <div style={{ paddingTop: 'var(--navbar-height)' }}>
      {/* ── Hero ────────────────────────────────────── */}
      <section className="hero">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-12)', flexWrap: 'wrap-reverse' }}>
            <motion.div
              className="hero-content"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              style={{ flex: 1, minWidth: 320 }}
            >
            <motion.div className="hero-badge" variants={itemVariants}>
              <Sparkles size={14} />
              Introducing LearnHub 2.0 — The Future of Course Registration
            </motion.div>

            <motion.h1 className="hero-title" variants={itemVariants}>
              Your Academic Journey{' '}
              <span className="gradient-text">Starts Here</span>
            </motion.h1>

            <motion.p className="hero-description" variants={itemVariants}>
              The modern university portal that makes course registration effortless.
              Search, enroll, and manage your entire academic schedule — all in one beautiful interface.
            </motion.p>

            <motion.div className="hero-cta" variants={itemVariants}>
              <motion.button
                className="btn btn-primary btn-lg"
                onClick={() => navigate('/register')}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{ gap: 'var(--space-3)' }}
              >
                Get Started Free
                <ArrowRight size={18} />
              </motion.button>
              <motion.button
                className="btn btn-secondary btn-lg"
                onClick={() => navigate('/catalog')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <BookOpen size={18} />
                Browse Courses
              </motion.button>
            </motion.div>

            <motion.div className="hero-stats" variants={itemVariants}>
              {[
                { value: 52, suffix: '+', label: 'Courses Available' },
                { value: 8, suffix: '', label: 'Departments' },
                { value: 4200, suffix: '+', label: 'Students Enrolled' },
                { value: 98, suffix: '%', label: 'Satisfaction Rate' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="hero-stat-value gradient-text">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="hero-stat-label">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
            
          <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ flex: 1, minWidth: 320, display: 'flex', justifyContent: 'center' }}
            >
              <img 
                src="/assets/landing_hero.png" 
                alt="Students managing schedule" 
                style={{ width: '100%', maxWidth: 600, objectFit: 'contain', animation: 'float 6s ease-in-out infinite' }} 
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Features ────────────────────────────────── */}
      <section className="features-section">
        <div className="container">
          <motion.div
            className="section-heading"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-label">
              <Star size={12} />
              Why LearnHub
            </div>
            <h2 className="section-title">
              Everything you need to{' '}
              <span className="gradient-text">succeed academically</span>
            </h2>
            <p className="section-subtitle">
              Built by students, for students. LearnHub replaces clunky Banner systems
              with a fast, intuitive, and beautiful registration experience.
            </p>
          </motion.div>

          <div className="features-grid">
            {FEATURES.map((feat, i) => (
              <motion.div
                key={feat.title}
                className="feature-card"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <div className="feature-icon" style={{ background: feat.bg }}>
                  <feat.icon size={22} color={feat.color} strokeWidth={2} />
                </div>
                <h3 className="feature-title">{feat.title}</h3>
                <p className="feature-description">{feat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ────────────────────────────── */}
      <section style={{ padding: 'var(--space-24) 0', background: 'var(--bg-secondary)' }}>
        <div className="container">
          <motion.div
            className="section-heading"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-label">
              <ChevronRight size={12} />
              How It Works
            </div>
            <h2 className="section-title">Registered in <span className="gradient-text">4 simple steps</span></h2>
          </motion.div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 'var(--space-6)',
          }}>
            {STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-2xl)',
                  padding: 'var(--space-8)',
                  position: 'relative',
                }}
              >
                <div style={{
                  fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.05em',
                  background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  marginBottom: 'var(--space-4)',
                  lineHeight: 1,
                }}>
                  {step.num}
                </div>
                <h3 style={{ fontWeight: 700, marginBottom: 'var(--space-2)', fontSize: 'var(--text-lg)' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ──────────────────────────────── */}
      <section style={{ padding: 'var(--space-24) 0' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              background: 'var(--bg-card-hover)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-2xl)',
              padding: 'var(--space-12) var(--space-8)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 'var(--space-8)', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: 320, textAlign: 'left' }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'var(--accent-muted)',
                border: '1px solid var(--border-accent)',
                borderRadius: 'var(--radius-full)',
                padding: '6px 16px',
                fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--accent)',
                marginBottom: 'var(--space-6)',
              }}>
                <GraduationCap size={14} />
                Fall 2025 Registration Open Now
              </div>
              <h2 style={{ fontSize: 'clamp(1.875rem, 4vw, 2.75rem)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 'var(--space-4)' }}>
                Ready to build your{' '}
                <span className="text-accent">perfect semester?</span>
              </h2>
              <p style={{ fontSize: 'var(--text-lg)', color: 'var(--text-secondary)', marginBottom: 'var(--space-8)', maxWidth: 480 }}>
                Join thousands of students who use LearnHub to plan and register for their courses.
              </p>
              <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
                <motion.button
                  className="btn btn-primary btn-lg"
                  onClick={() => navigate('/register')}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <GraduationCap size={18} />
                  Start Your Journey
                </motion.button>
                <motion.button
                  className="btn btn-secondary btn-lg"
                  onClick={() => navigate('/login')}
                  whileHover={{ scale: 1.02 }}
                >
                  I have an account
                </motion.button>
              </div>
              </div>
              <div style={{ flex: 1, minWidth: 320, display: 'flex', justifyContent: 'center' }}>
                <img 
                  src="/assets/landing_cta.png" 
                  alt="Student success" 
                  style={{ width: '100%', maxWidth: 400, objectFit: 'contain', animation: 'float 5s ease-in-out infinite', marginTop: 'var(--space-4)' }} 
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--border)',
        padding: 'var(--space-8) 0',
        background: 'var(--bg-secondary)',
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', fontWeight: 800 }}>
            <div className="navbar-logo-icon">
              <BookOpen size={16} color="white" />
            </div>
            <span className="gradient-text">LearnHub</span>
          </div>
          <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
            © 2025 LearnHub. University Course Management Portal.
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
            {['Catalog', 'Dashboard', 'Schedule'].map(l => (
              <button key={l} className="btn btn-ghost" style={{ fontSize: 'var(--text-sm)' }}
                onClick={() => navigate(`/${l.toLowerCase()}`)}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
