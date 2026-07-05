import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen, Calendar, TrendingUp, Clock, CheckCircle,
  ArrowRight, Trash2, GraduationCap, Star, AlertTriangle,
  BarChart3, Users
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useCourseStore } from '../../store/courseStore';
import { useToast } from '../../store/uiStore';
import { getDept, ANNOUNCEMENTS } from '../../data/mockCourses';

function StatCard({ icon: Icon, iconBg, iconColor, label, value, sub, trend }) {
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ background: iconBg }}>
        <Icon size={22} color={iconColor} />
      </div>
      <div>
        <div className="stat-value gradient-text">{value}</div>
        <div className="stat-label">{label}</div>
        {sub && (
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 4 }}>{sub}</div>
        )}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { getEnrolledCourses, dropCourse, isLoading } = useCourseStore();
  const toast = useToast();
  const [droppingId, setDroppingId] = useState(null);
  const [activeTab, setActiveTab] = useState('enrolled');
  const [dismissedAnnouncements, setDismissedAnnouncements] = useState([]);

  const enrolled = getEnrolledCourses();
  const totalCredits = enrolled.reduce((sum, c) => sum + c.credits, 0);

  const handleDrop = async (course) => {
    if (!window.confirm(`Drop ${course.code}: ${course.title}?`)) return;
    setDroppingId(course.id);
    await dropCourse(course.id);
    setDroppingId(null);
    toast.success(`Dropped ${course.code} successfully.`);
  };

  const visibleAnnouncements = ANNOUNCEMENTS.filter(a => !dismissedAnnouncements.includes(a.id));

  if (!user) {
    return (
      <div style={{ paddingTop: 'var(--navbar-height)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', padding: 'var(--space-12)' }}>
          <div style={{ fontSize: 'var(--text-5xl)', marginBottom: 'var(--space-4)' }}>🔒</div>
          <h2 style={{ fontWeight: 800, fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-4)' }}>Sign in required</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-6)' }}>You need to be logged in to view your dashboard.</p>
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/login')}>Sign In</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: 'var(--navbar-height)', minHeight: '100vh' }}>
      {/* Announcements */}
      {visibleAnnouncements.map((ann, i) => (
        <motion.div
          key={ann.id}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className={`announcement-bar ${ann.type}`}
        >
          <span>{ann.message}</span>
          <button
            onClick={() => setDismissedAnnouncements(d => [...d, ann.id])}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', opacity: 0.7, display: 'flex' }}
          >
            ✕
          </button>
        </motion.div>
      ))}

      {/* Header */}
      <div style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)', padding: 'var(--space-4) 0', position: 'relative', overflow: 'hidden' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
              <div>
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', marginBottom: 6 }}>
                  Fall 2025 · {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                </div>
                <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', fontWeight: 800, letterSpacing: '-0.03em' }}>
                  Welcome back, <span className="text-accent">{user.name.split(' ')[0]}</span> 👋
                </h1>
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 4, marginBottom: 'var(--space-4)' }}>
                  {user.major} · Year {user.year} · {user.studentId}
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                  <button className="btn btn-secondary" onClick={() => navigate('/schedule')}>
                    <Calendar size={16} /> View Schedule
                  </button>
                  <button className="btn btn-primary" onClick={() => navigate('/catalog')}>
                    <BookOpen size={16} /> Browse Courses
                  </button>
                </div>
              </div>
              
              <div className="dashboard-hero-img">
                <img 
                  src="/assets/dashboard_hero.png" 
                  alt="Student Dashboard" 
                  style={{ height: 160, objectFit: 'contain', animation: 'float 4s ease-in-out infinite' }} 
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container" style={{ padding: 'var(--space-5) var(--space-6)' }}>
        {/* Stats */}
        <div className="dashboard-grid" style={{ marginBottom: 'var(--space-5)' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
            <StatCard
              icon={BookOpen}
              iconBg="var(--accent-muted)"
              iconColor="var(--accent)"
              label="Enrolled Courses"
              value={enrolled.length}
              sub={`${totalCredits} credit hours this semester`}
            />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <StatCard
              icon={Star}
              iconBg="var(--warning-muted)"
              iconColor="var(--warning)"
              label="Current GPA"
              value={user.gpa.toFixed(2)}
              sub="Out of 4.0 scale"
            />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <StatCard
              icon={GraduationCap}
              iconBg="var(--success-muted)"
              iconColor="var(--success)"
              label="Credits Earned"
              value={user.credits}
              sub={`${Math.max(0, 128 - user.credits)} credits to graduation`}
            />
          </motion.div>
        </div>

        {/* Progress to Graduation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-6)',
            marginBottom: 'var(--space-6)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
            <div style={{ fontWeight: 700, fontSize: 'var(--text-base)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <BarChart3 size={18} color="var(--accent)" />
              Degree Progress
            </div>
            <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
              {user.credits} / 128 credits · {Math.round((user.credits / 128) * 100)}% complete
            </span>
          </div>
          <div className="progress-bar" style={{ height: 10, marginBottom: 'var(--space-3)' }}>
            <motion.div
              className="progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${(user.credits / 128) * 100}%` }}
              transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
            />
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-6)', flexWrap: 'wrap' }}>
            {[
              { label: 'Core Requirements', progress: 65, total: 80 },
              { label: 'Major Courses', progress: 18, total: 36 },
              { label: 'Electives', progress: 4, total: 12 },
            ].map(req => (
              <div key={req.label} style={{ flex: 1, minWidth: 120 }}>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 4 }}>{req.label}</div>
                <div style={{ fontSize: 'var(--text-sm)', fontWeight: 700 }}>
                  {req.progress}/{req.total} cr
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Enrolled Courses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-5)' }}>
            <h2 style={{ fontWeight: 800, fontSize: 'var(--text-xl)', letterSpacing: '-0.02em' }}>
              My Courses
            </h2>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => navigate('/catalog')}
            >
              + Add Course
            </button>
          </div>

          {enrolled.length === 0 ? (
            <div className="empty-state" style={{ padding: 'var(--space-8) var(--space-6)' }}>
              <img 
                src="/assets/dashboard_empty.png" 
                alt="No courses" 
                style={{ height: 180, objectFit: 'contain', animation: 'float 5s ease-in-out infinite', marginBottom: 'var(--space-2)' }} 
              />
              <div style={{ fontWeight: 700, fontSize: 'var(--text-lg)' }}>No courses enrolled yet</div>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', maxWidth: 300, textAlign: 'center' }}>
                Browse the catalog and add courses to your enrollment cart.
              </div>
              <button className="btn btn-primary" onClick={() => navigate('/catalog')}>
                <BookOpen size={16} /> Browse Catalog
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {enrolled.map((course, i) => {
                const dept = getDept(course.department);
                const isDroppingThis = droppingId === course.id;
                return (
                  <motion.div
                    key={course.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: i * 0.06 }}
                    style={{
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-xl)',
                      padding: 'var(--space-5)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--space-4)',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div
                      style={{
                        width: 48, height: 48,
                        borderRadius: 'var(--radius-xl)',
                        background: dept.bg,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 20, flexShrink: 0,
                      }}
                    >
                      {dept.emoji}
                    </div>

                    <div style={{ flex: 1, minWidth: 160 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: dept.color, fontWeight: 600 }}>
                          {course.code}
                        </span>
                        <span className="badge badge-success" style={{ fontSize: 10 }}>
                          <CheckCircle size={9} /> Enrolled
                        </span>
                        <span className="badge badge-neutral" style={{ fontSize: 10 }}>
                          {course.credits} cr
                        </span>
                      </div>
                      <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)', marginBottom: 2 }}>{course.title}</div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                        {course.instructor} · {course.schedule.days.join('/')} {course.schedule.startTime}–{course.schedule.endTime} · {course.location}
                      </div>
                    </div>

                    <motion.button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDrop(course)}
                      disabled={isDroppingThis || isLoading}
                      whileTap={{ scale: 0.95 }}
                      style={{ flexShrink: 0 }}
                    >
                      {isDroppingThis ? (
                        <span className="spin" style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block' }} />
                      ) : (
                        <><Trash2 size={13} /> Drop</>
                      )}
                    </motion.button>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{ marginTop: 'var(--space-8)' }}
        >
          <h2 style={{ fontWeight: 800, fontSize: 'var(--text-xl)', letterSpacing: '-0.02em', marginBottom: 'var(--space-5)' }}>
            Quick Actions
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-4)' }}>
            {[
              { icon: BookOpen, label: 'Browse Catalog', desc: 'Find new courses', color: 'var(--accent)', bg: 'var(--accent-muted)', path: '/catalog' },
              { icon: Calendar, label: 'View Schedule', desc: 'Weekly calendar', color: 'var(--accent2)', bg: 'var(--accent2-muted)', path: '/schedule' },
              { icon: Users, label: 'My Profile', desc: 'Account & transcript', color: 'var(--success)', bg: 'var(--success-muted)', path: '/profile' },
            ].map(action => (
              <motion.button
                key={action.label}
                onClick={() => navigate(action.path)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-xl)',
                  padding: 'var(--space-5)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-4)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all var(--transition-base)',
                }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-lg)', background: action.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <action.icon size={20} color={action.color} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>{action.label}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{action.desc}</div>
                </div>
                <ArrowRight size={16} color="var(--text-muted)" style={{ marginLeft: 'auto', flexShrink: 0 }} />
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
