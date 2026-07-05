import { AnimatePresence, motion } from 'framer-motion';
import {
  X, Star, Clock, MapPin, Users, BookOpen,
  ShoppingCart, CheckCircle, Lock, ExternalLink,
  AlertTriangle, ChevronRight
} from 'lucide-react';
import { useCourseStore } from '../store/courseStore';
import { useUIStore, useToast } from '../store/uiStore';
import { useAuthStore } from '../store/authStore';
import { getDept, COURSES } from '../data/mockCourses';

export default function CourseDetailModal() {
  const { selectedCourse, clearSelectedCourse, addToCart, cart, getEnrolledCourses } = useCourseStore();
  const { openCart } = useUIStore();
  const user = useAuthStore(s => s.user);
  const toast = useToast();

  const course = selectedCourse;
  if (!course) return null;

  const dept = getDept(course.department);
  const enrolled = getEnrolledCourses();
  const isEnrolled = enrolled.some(c => c.id === course.id);
  const inCart = cart.some(c => c.id === course.id);
  const seatPct = Math.round((course.enrolled / course.capacity) * 100);
  const isClosed = course.status === 'closed';

  const prereqCourses = COURSES.filter(c => course.prerequisites.includes(c.code));

  const handleEnroll = () => {
    if (!user) { toast.warning('Please sign in to enroll.'); return; }
    if (isEnrolled) { toast.info('Already enrolled!'); return; }
    if (inCart) { openCart(); clearSelectedCourse(); return; }
    const result = addToCart(course);
    if (result === true) {
      toast.success(`${course.code} added to cart!`);
      openCart();
      clearSelectedCourse();
    } else if (result?.conflict) {
      toast.error(`Schedule conflict with ${result.conflict}!`);
    }
  };

  return (
    <AnimatePresence>
      {course && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={clearSelectedCourse}
        >
          <motion.div
            className="modal"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', flex: 1 }}>
                <div
                  style={{
                    width: 52, height: 52, borderRadius: 'var(--radius-xl)',
                    background: dept.bg, fontSize: 22,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {dept.emoji}
                </div>
                <div>
                  <div style={{
                    fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)',
                    color: dept.color, fontWeight: 600, letterSpacing: '0.05em',
                    marginBottom: 2,
                  }}>
                    {course.code}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: 'var(--text-xl)', lineHeight: 1.2, letterSpacing: '-0.02em' }}>
                    {course.title}
                  </div>
                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 4 }}>
                    {dept.name} · {course.semester}
                  </div>
                </div>
              </div>
              <button className="btn btn-ghost btn-icon" onClick={clearSelectedCourse}>
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="modal-body">
              {/* Status Row */}
              <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-6)', flexWrap: 'wrap' }}>
                {isEnrolled && <span className="badge badge-success"><CheckCircle size={11} /> Enrolled</span>}
                {inCart && !isEnrolled && <span className="badge badge-accent"><ShoppingCart size={11} /> In Cart</span>}
                {isClosed && <span className="badge badge-danger"><Lock size={11} /> Registration Closed</span>}
                {!isClosed && !isEnrolled && <span className="badge badge-teal">Open for Registration</span>}
                <span className="badge badge-neutral">
                  <Star size={10} fill="var(--warning)" color="var(--warning)" />
                  {course.rating} · {course.reviews} reviews
                </span>
              </div>

              {/* Description */}
              <p style={{
                fontSize: 'var(--text-sm)', color: 'var(--text-secondary)',
                lineHeight: 1.8, marginBottom: 'var(--space-6)',
              }}>
                {course.description}
              </p>

              {/* Detail Grid */}
              <div className="detail-grid" style={{ marginBottom: 'var(--space-6)' }}>
                <div className="detail-item">
                  <div className="detail-label">Instructor</div>
                  <div className="detail-value">{course.instructor}</div>
                </div>
                <div className="detail-item">
                  <div className="detail-label">Credits</div>
                  <div className="detail-value">{course.credits} Credit Hours</div>
                </div>
                <div className="detail-item">
                  <div className="detail-label">Schedule</div>
                  <div className="detail-value">
                    {course.schedule.days.join(', ')} · {course.schedule.startTime}–{course.schedule.endTime}
                  </div>
                </div>
                <div className="detail-item">
                  <div className="detail-label">Location</div>
                  <div className="detail-value">{course.location}</div>
                </div>
                <div className="detail-item">
                  <div className="detail-label">Enrollment</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', fontWeight: 600 }}>
                      <span>{course.enrolled} enrolled</span>
                      <span style={{ color: 'var(--text-muted)' }}>{course.capacity} max</span>
                    </div>
                    <div className="progress-bar" style={{ height: 6 }}>
                      <div
                        className="progress-fill"
                        style={{
                          width: `${seatPct}%`,
                          background: seatPct >= 90 ? 'var(--danger)' : seatPct >= 70 ? 'var(--warning)' : 'var(--success)',
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="detail-item">
                  <div className="detail-label">Course Level</div>
                  <div className="detail-value">{course.level}-level</div>
                </div>
              </div>

              {/* Tags */}
              <div style={{ marginBottom: 'var(--space-6)' }}>
                <div className="detail-label" style={{ marginBottom: 'var(--space-3)' }}>Topics</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                  {course.tags.map(tag => (
                    <span key={tag} style={{
                      background: `${dept.color}15`,
                      color: dept.color,
                      border: `1px solid ${dept.color}25`,
                      borderRadius: 'var(--radius-full)',
                      padding: '0.3rem 0.75rem',
                      fontSize: 'var(--text-xs)',
                      fontWeight: 600,
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Prerequisites */}
              {course.prerequisites.length > 0 && (
                <div>
                  <div className="detail-label" style={{ marginBottom: 'var(--space-3)' }}>Prerequisites</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                    {course.prerequisites.map(code => (
                      <div key={code} style={{
                        display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                        background: 'var(--bg-card)', border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-lg)', padding: 'var(--space-3) var(--space-4)',
                      }}>
                        <ChevronRight size={14} color="var(--text-muted)" />
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: 'var(--accent)', fontWeight: 600 }}>{code}</span>
                        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                          {prereqCourses.find(c => c.code === code)?.title || 'Required prerequisite'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Waitlist */}
              {isClosed && course.waitlistEnabled && (
                <div style={{
                  marginTop: 'var(--space-6)',
                  background: 'var(--warning-muted)',
                  border: '1px solid hsla(38,95%,58%,0.25)',
                  borderRadius: 'var(--radius-xl)',
                  padding: 'var(--space-4)',
                  display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                  fontSize: 'var(--text-sm)', color: 'var(--warning)',
                }}>
                  <AlertTriangle size={16} />
                  <div>
                    <div style={{ fontWeight: 700, marginBottom: 2 }}>Course is Full</div>
                    <div style={{ opacity: 0.85 }}>{course.waitlist} students on waitlist. You can join the waitlist.</div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="modal-footer">
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                <div>{course.enrolled}/{course.capacity} seats taken</div>
                {course.waitlist > 0 && <div>{course.waitlist} on waitlist</div>}
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                <button className="btn btn-secondary" onClick={clearSelectedCourse}>Close</button>
                <motion.button
                  className={`btn ${isEnrolled ? 'btn-success' : isClosed && !course.waitlistEnabled ? 'btn-secondary' : 'btn-primary'}`}
                  onClick={handleEnroll}
                  whileTap={{ scale: 0.97 }}
                  disabled={isEnrolled || (isClosed && !course.waitlistEnabled)}
                >
                  {isEnrolled ? (
                    <><CheckCircle size={15} /> Enrolled</>
                  ) : inCart ? (
                    <><ShoppingCart size={15} /> View Cart</>
                  ) : isClosed ? (
                    course.waitlistEnabled ? 'Join Waitlist' : 'Registration Closed'
                  ) : (
                    <><ShoppingCart size={15} /> Add to Cart</>
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
