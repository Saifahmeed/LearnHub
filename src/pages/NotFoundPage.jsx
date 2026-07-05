import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexDirection: 'column', gap: 'var(--space-6)', textAlign: 'center', padding: 'var(--space-8)',
      paddingTop: 'var(--navbar-height)',
    }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', damping: 20 }}
      >
        <div style={{ fontSize: 100, lineHeight: 1, marginBottom: 'var(--space-6)' }}>404</div>
        <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 'var(--space-4)' }}>
          Page not found
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-8)', maxWidth: 360 }}>
          The page you're looking for doesn't exist or may have moved.
        </p>
        <button className="btn btn-primary btn-lg" onClick={() => navigate('/')}>
          <Home size={18} /> Back to Home
        </button>
      </motion.div>
    </div>
  );
}
