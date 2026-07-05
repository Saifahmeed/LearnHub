import { AnimatePresence, motion } from 'framer-motion';
import { X, ShoppingCart, Trash2, CheckCircle, AlertTriangle, BookOpen } from 'lucide-react';
import { useCourseStore } from '../store/courseStore';
import { useUIStore, useToast } from '../store/uiStore';
import { useAuthStore } from '../store/authStore';
import { getDept } from '../data/mockCourses';
import { useState } from 'react';

export default function CartSidebar() {
  const { cart, removeFromCart, enrollCart, clearCart, isLoading } = useCourseStore();
  const { cartOpen, closeCart } = useUIStore();
  const user = useAuthStore(s => s.user);
  const toast = useToast();
  const [confirming, setConfirming] = useState(false);

  const totalCredits = cart.reduce((sum, c) => sum + c.credits, 0);

  const handleEnroll = async () => {
    if (cart.length === 0) return;
    setConfirming(false);
    const ok = await enrollCart();
    if (ok) {
      toast.success(`Successfully enrolled in ${cart.length > 0 ? 'your courses' : 'the course'}!`);
      closeCart();
    }
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            style={{
              position: 'fixed', inset: 0, zIndex: 399,
              background: 'hsla(222,28%,3%,0.5)',
              backdropFilter: 'blur(4px)',
            }}
          />

          {/* Sidebar */}
          <motion.div
            className="cart-sidebar"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          >
            {/* Header */}
            <div className="cart-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <ShoppingCart size={20} color="var(--accent)" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 'var(--text-base)' }}>
                    Enrollment Cart
                  </div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                    {cart.length} course{cart.length !== 1 ? 's' : ''} · {totalCredits} credits
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                {cart.length > 0 && (
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={clearCart}
                    style={{ color: 'var(--danger)' }}
                  >
                    Clear all
                  </button>
                )}
                <button className="btn btn-ghost btn-icon" onClick={closeCart}>
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Items */}
            <div className="cart-items">
              <AnimatePresence mode="popLayout">
                {cart.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{
                      flex: 1, display: 'flex', flexDirection: 'column',
                      alignItems: 'center', justifyContent: 'center',
                      gap: 'var(--space-4)', textAlign: 'center', padding: 'var(--space-12) var(--space-6)',
                    }}
                  >
                    <div style={{
                      width: 64, height: 64,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-2xl)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <BookOpen size={28} color="var(--text-muted)" />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', marginBottom: 4 }}>Cart is empty</div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                        Browse the catalog and click "Enroll" to add courses here.
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  cart.map(course => {
                    const dept = getDept(course.department);
                    return (
                      <motion.div
                        key={course.id}
                        className="cart-item"
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                      >
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                              <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: dept.color, fontWeight: 600 }}>
                                {course.code}
                              </span>
                              <span className="badge badge-neutral" style={{ fontSize: 10 }}>
                                {course.credits} cr
                              </span>
                            </div>
                            <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', lineHeight: 1.3, marginBottom: 4 }}>
                              {course.title}
                            </div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                              {course.schedule.days.join('/')} · {course.schedule.startTime}–{course.schedule.endTime}
                            </div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{course.location}</div>
                          </div>
                          <button
                            className="btn btn-ghost btn-icon"
                            onClick={() => removeFromCart(course.id)}
                            style={{ color: 'var(--text-muted)', flexShrink: 0 }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="cart-footer">
                <div style={{
                  background: 'var(--accent-muted)',
                  border: '1px solid var(--border-accent)',
                  borderRadius: 'var(--radius-lg)',
                  padding: 'var(--space-3) var(--space-4)',
                  display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                  fontSize: 'var(--text-xs)', color: 'var(--accent)', fontWeight: 500,
                }}>
                  <AlertTriangle size={13} />
                  Enrollment is final. Review your schedule for conflicts.
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', fontWeight: 600 }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Total Credits</span>
                  <span style={{ color: totalCredits > 18 ? 'var(--danger)' : 'var(--text-primary)' }}>
                    {totalCredits} / 18 max
                  </span>
                </div>

                <motion.button
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%', gap: 'var(--space-3)' }}
                  onClick={handleEnroll}
                  disabled={isLoading}
                  whileTap={{ scale: 0.98 }}
                >
                  {isLoading ? (
                    <><span className="spin" style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block' }} /> Processing...</>
                  ) : (
                    <><CheckCircle size={18} /> Confirm Enrollment</>
                  )}
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
