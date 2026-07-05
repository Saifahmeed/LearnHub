import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, BookOpen, Clock, MapPin } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useCourseStore } from '../../store/courseStore';
import { getDept } from '../../data/mockCourses';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const HOURS = Array.from({ length: 12 }, (_, i) => i + 8); // 8am - 7pm

function timeToRow(timeStr) {
  const [time, period] = timeStr.split(' ');
  let [h, m] = time.split(':').map(Number);
  if (period === 'PM' && h !== 12) h += 12;
  if (period === 'AM' && h === 12) h = 0;
  return h - 8; // offset from 8am
}

function timeDuration(start, end) {
  const s = timeToRow(start);
  const [et, ep] = end.split(' ');
  let [eh, em] = et.split(':').map(Number);
  if (ep === 'PM' && eh !== 12) eh += 12;
  if (ep === 'AM' && eh === 12) eh = 0;
  return (eh - 8) - s + (em > 0 ? 1 : 0);
}

export default function SchedulePage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { getEnrolledCourses } = useCourseStore();

  if (!user) {
    return (
      <div style={{ paddingTop: 'var(--navbar-height)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', padding: 'var(--space-12)' }}>
          <div style={{ fontSize: 64, marginBottom: 'var(--space-4)' }}>🔒</div>
          <h2 style={{ fontWeight: 800, fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-4)' }}>Sign in to view your schedule</h2>
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/login')}>Sign In</button>
        </div>
      </div>
    );
  }

  const enrolled = getEnrolledCourses();

  // Build schedule grid
  const scheduleMap = {};
  enrolled.forEach(course => {
    const dept = getDept(course.department);
    course.schedule.days.forEach(day => {
      const key = `${day}-${course.id}`;
      scheduleMap[key] = { course, dept };
    });
  });

  return (
    <div style={{ paddingTop: 'var(--navbar-height)', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)', padding: 'var(--space-8) 0' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
              <div>
                <div className="section-label" style={{ marginBottom: 'var(--space-2)' }}>
                  <Calendar size={12} />
                  Fall 2025
                </div>
                <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 800, letterSpacing: '-0.03em' }}>
                  Weekly Schedule
                </h1>
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 4 }}>
                  {enrolled.length} course{enrolled.length !== 1 ? 's' : ''} · {enrolled.reduce((s, c) => s + c.credits, 0)} credit hours
                </div>
              </div>
              <button className="btn btn-primary" onClick={() => navigate('/catalog')}>
                <BookOpen size={16} /> Add Courses
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container" style={{ padding: 'var(--space-8) var(--space-6)' }}>
        {enrolled.length === 0 ? (
          <motion.div
            className="empty-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="empty-state-icon"><Calendar size={32} /></div>
            <div style={{ fontWeight: 700, fontSize: 'var(--text-xl)' }}>Your schedule is empty</div>
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', maxWidth: 300, textAlign: 'center' }}>
              Enroll in courses from the catalog to see them appear here.
            </div>
            <button className="btn btn-primary" onClick={() => navigate('/catalog')}>
              Browse Catalog
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Schedule Table */}
            <div style={{
              overflowX: 'auto',
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-2xl)',
              marginBottom: 'var(--space-8)',
            }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '70px repeat(5, 1fr)',
                minWidth: 600,
              }}>
                {/* Header row */}
                <div style={{
                  background: 'var(--bg-secondary)',
                  borderBottom: '1px solid var(--border)',
                  borderRight: '1px solid var(--border)',
                  padding: 'var(--space-3)',
                }} />
                {DAYS.map(day => (
                  <div
                    key={day}
                    style={{
                      background: 'var(--bg-secondary)',
                      borderBottom: '1px solid var(--border)',
                      borderRight: '1px solid var(--border)',
                      padding: 'var(--space-3)',
                      textAlign: 'center',
                      fontSize: 'var(--text-xs)',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {day}
                  </div>
                ))}

                {/* Time rows */}
                {HOURS.map(hour => (
                  <div key={hour} style={{ display: 'contents' }}>
                    {/* Time label */}
                    <div style={{
                      borderBottom: '1px solid var(--border)',
                      borderRight: '1px solid var(--border)',
                      padding: 'var(--space-2) var(--space-3)',
                      fontSize: 11,
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--text-muted)',
                      background: 'var(--bg-secondary)',
                      whiteSpace: 'nowrap',
                      display: 'flex',
                      alignItems: 'center',
                      minHeight: 64,
                    }}>
                      {hour > 12 ? `${hour - 12}:00 PM` : `${hour}:00 ${hour === 12 ? 'PM' : 'AM'}`}
                    </div>

                    {/* Day cells */}
                    {DAYS.map(day => {
                      const cellCourse = Object.values(scheduleMap).find(({ course }) => {
                        const startRow = timeToRow(course.schedule.startTime);
                        return course.schedule.days.includes(day) && startRow === hour - 8;
                      });

                      return (
                        <div
                          key={day}
                          style={{
                            borderBottom: '1px solid var(--border)',
                            borderRight: '1px solid var(--border)',
                            padding: 'var(--space-1)',
                            minHeight: 64,
                            background: 'var(--bg-primary)',
                            position: 'relative',
                          }}
                        >
                          {cellCourse && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              style={{
                                background: `linear-gradient(135deg, ${cellCourse.dept.color}22, ${cellCourse.dept.color}11)`,
                                border: `1px solid ${cellCourse.dept.color}44`,
                                borderLeft: `3px solid ${cellCourse.dept.color}`,
                                borderRadius: 'var(--radius-md)',
                                padding: '6px 8px',
                                height: '100%',
                                fontSize: 11,
                                cursor: 'pointer',
                              }}
                              title={`${cellCourse.course.code}: ${cellCourse.course.title}`}
                            >
                              <div style={{ fontWeight: 700, color: cellCourse.dept.color, lineHeight: 1.2, marginBottom: 2 }}>
                                {cellCourse.course.code}
                              </div>
                              <div style={{ color: 'var(--text-secondary)', lineHeight: 1.2 }}>
                                {cellCourse.course.title.length > 20
                                  ? cellCourse.course.title.slice(0, 18) + '…'
                                  : cellCourse.course.title}
                              </div>
                            </motion.div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* Course List */}
            <h2 style={{ fontWeight: 800, fontSize: 'var(--text-xl)', marginBottom: 'var(--space-5)', letterSpacing: '-0.02em' }}>
              Enrolled Courses
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'var(--space-4)' }}>
              {enrolled.map((course, i) => {
                const dept = getDept(course.department);
                return (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                    style={{
                      background: 'var(--bg-card)',
                      border: `1px solid var(--border)`,
                      borderTop: `3px solid ${dept.color}`,
                      borderRadius: 'var(--radius-xl)',
                      padding: 'var(--space-5)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 'var(--space-3)' }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: 'var(--radius-lg)',
                        background: dept.bg, fontSize: 16,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        {dept.emoji}
                      </div>
                      <div>
                        <div style={{ fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)', color: dept.color, fontWeight: 600 }}>
                          {course.code}
                        </div>
                        <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)', lineHeight: 1.2 }}>
                          {course.title}
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                        <Clock size={11} /> {course.schedule.days.join(', ')} · {course.schedule.startTime}–{course.schedule.endTime}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                        <MapPin size={11} /> {course.location}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
