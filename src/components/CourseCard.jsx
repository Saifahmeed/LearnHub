import { motion } from 'framer-motion';
import { Star, Users, Clock, MapPin, ShoppingCart, CheckCircle, Lock } from 'lucide-react';
import { getDept } from '../data/mockCourses';
import { useAuthStore } from '../store/authStore';
import { useCourseStore } from '../store/courseStore';
import { useUIStore, useToast } from '../store/uiStore';

function SeatBar({ enrolled, capacity }) {
  const pct = Math.round((enrolled / capacity) * 100);
  const cls = pct >= 90 ? 'high' : pct >= 70 ? 'medium' : 'low';
  const available = capacity - enrolled;
  return (
    <div className="seat-indicator">
      <div className="seat-bar">
        <div
          className={`seat-bar-fill ${cls}`}
          style={{ width: `${Math.min(pct, 100)}%` }}
        />
      </div>
      <span style={{
        fontSize: 'var(--text-xs)',
        color: cls === 'high' ? 'var(--danger)' : cls === 'medium' ? 'var(--warning)' : 'var(--success)',
        fontWeight: 600,
        whiteSpace: 'nowrap',
      }}>
        {available > 0 ? `${available} left` : 'Full'}
      </span>
    </div>
  );
}

export default function CourseCard({ course, index = 0 }) {
  const dept = getDept(course.department);
  const user = useAuthStore(s => s.user);
  const { addToCart, cart, getEnrolledCourses } = useCourseStore();
  const { openCart } = useUIStore();
  const { setSelectedCourse } = useCourseStore();
  const toast = useToast();

  const enrolled = getEnrolledCourses();
  const isEnrolled = enrolled.some(c => c.id === course.id);
  const inCart = cart.some(c => c.id === course.id);
  const isFull = course.enrolled >= course.capacity && course.status !== 'open' && !course.waitlistEnabled;
  const isClosed = course.status === 'closed';

  const handleEnrollClick = (e) => {
    e.stopPropagation();
    if (!user) {
      toast.warning('Please log in to enroll in courses.');
      return;
    }
    if (isEnrolled) {
      toast.info(`You are already enrolled in ${course.code}.`);
      return;
    }
    if (inCart) {
      openCart();
      return;
    }
    const result = addToCart(course);
    if (result === true) {
      toast.success(`${course.code} added to your cart!`);
      openCart();
    } else if (result && result.conflict) {
      toast.error(`Schedule conflict with ${result.conflict}!`);
    } else {
      toast.info(`${course.code} is already in your cart.`);
    }
  };

  return (
    <motion.div
      className="course-card"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      onClick={() => setSelectedCourse(course)}
      whileHover={{ y: -3 }}
    >
      <div className="course-card-header">
        <div>
          <div className="course-code">{course.code}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginTop: 4 }}>
            {isEnrolled && (
              <span className="badge badge-success" style={{ fontSize: 10 }}>
                <CheckCircle size={9} /> Enrolled
              </span>
            )}
            {inCart && !isEnrolled && (
              <span className="badge badge-accent" style={{ fontSize: 10 }}>
                <ShoppingCart size={9} /> In Cart
              </span>
            )}
            {isClosed && !isEnrolled && (
              <span className="badge badge-danger" style={{ fontSize: 10 }}>
                <Lock size={9} /> Closed
              </span>
            )}
          </div>
        </div>
        <div
          className="course-dept-icon"
          style={{ background: dept.bg }}
          title={dept.name}
        >
          {dept.emoji}
        </div>
      </div>

      <div className="course-card-body">
        <div className="course-title">{course.title}</div>
        <div className="course-instructor">
          <div style={{
            width: 22, height: 22,
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${dept.color}44, ${dept.color}22)`,
            border: `1px solid ${dept.color}33`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 10, fontWeight: 700, color: dept.color, flexShrink: 0,
          }}>
            {course.instructor.split(' ').pop()[0]}
          </div>
          {course.instructor}
        </div>

        <div className="course-meta">
          <span className="badge badge-neutral">
            <Clock size={10} />
            {course.schedule.days.join('/')} {course.schedule.startTime}
          </span>
          <span className="badge badge-neutral">
            <MapPin size={10} />
            {course.location.split(' ').slice(0, 2).join(' ')}
          </span>
          <span
            className="badge"
            style={{
              background: `${dept.color}18`,
              color: dept.color,
              border: `1px solid ${dept.color}28`,
            }}
          >
            {course.credits} cr
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {course.tags.slice(0, 3).map(tag => (
            <span key={tag} style={{
              fontSize: 11, fontWeight: 500,
              color: 'var(--text-muted)',
              background: 'var(--bg-card-hover)',
              borderRadius: 'var(--radius-sm)',
              padding: '2px 6px',
            }}>
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <div className="course-card-footer">
        <div>
          <SeatBar enrolled={course.enrolled} capacity={course.capacity} />
          <div style={{
            display: 'flex', alignItems: 'center', gap: 4,
            marginTop: 4, fontSize: 'var(--text-xs)', color: 'var(--text-muted)',
          }}>
            <Star size={11} fill="var(--warning)" color="var(--warning)" />
            {course.rating} ({course.reviews})
          </div>
        </div>

        <motion.button
          className={`btn btn-sm ${
            isEnrolled ? 'btn-success' :
            inCart ? 'btn-secondary' :
            isClosed ? 'btn-secondary' :
            'btn-primary'
          }`}
          onClick={handleEnrollClick}
          whileTap={{ scale: 0.95 }}
          style={{ flexShrink: 0 }}
        >
          {isEnrolled ? (
            <><CheckCircle size={13} /> Enrolled</>
          ) : inCart ? (
            <><ShoppingCart size={13} /> In Cart</>
          ) : isClosed ? (
            course.waitlistEnabled ? 'Join Waitlist' : 'Closed'
          ) : (
            <><ShoppingCart size={13} /> Enroll</>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}
