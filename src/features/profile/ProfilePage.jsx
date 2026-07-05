import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, GraduationCap, BookOpen, Star, Edit2, Award, Calendar, Settings, Bell, Shield, MapPin, Phone } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useCourseStore } from '../../store/courseStore';
import { getDept } from '../../data/mockCourses';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { getEnrolledCourses } = useCourseStore();

  if (!user) {
    return (
      <div style={{ paddingTop: 'var(--navbar-height)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontWeight: 800, marginBottom: 'var(--space-4)' }}>Sign in required</h2>
          <button className="btn btn-primary" onClick={() => navigate('/login')}>Sign In</button>
        </div>
      </div>
    );
  }

  const enrolled = getEnrolledCourses();
  const totalCredits = enrolled.reduce((s, c) => s + c.credits, 0);

  // Grade mapping for display
  const GRADE_POINTS = { 'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7, 'C+': 2.3, 'C': 2.0 };
  const grades = user.grades || { 'cs101': 'A', 'math101': 'A-' };

  return (
    <div style={{ paddingTop: 'var(--navbar-height)', minHeight: '100vh', paddingBottom: 'var(--space-16)' }}>
      <div className="container" style={{ paddingTop: 'var(--space-8)' }}>
        
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-2xl)',
            marginBottom: 'var(--space-6)',
          }}
        >
          {/* Banner */}
          <div className="profile-banner">
            <div style={{ position: 'relative', zIndex: 1, width: '100%', height: '100%' }}>
              <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
                backgroundSize: '40px 40px', opacity: 0.4,
              }} />
              {/* Decorative elements */}
              <div style={{ position: 'absolute', right: 40, top: 20, width: 200, height: 200, background: 'var(--accent)', filter: 'blur(80px)', opacity: 0.2, borderRadius: '50%' }} />
            </div>
          </div>

          <div style={{ padding: '0 var(--space-8) var(--space-8) var(--space-8)' }}>
            {/* Avatar positioned nicely */}
            <div className="profile-avatar-lg">
              {user.avatar}
            </div>
            
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
              <div>
                <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 6 }}>
                  {user.name}
                </h1>
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontWeight: 600, background: 'var(--accent-muted)', padding: '2px 8px', borderRadius: 'var(--radius-md)' }}>
                    ID: {user.studentId}
                  </span>
                  <span>{user.major}</span>
                  <span>·</span>
                  <span>Year {user.year}</span>
                </div>
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', marginTop: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Mail size={14} /> {user.email}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
                <button className="btn btn-secondary">
                  <Edit2 size={15} /> Edit Profile
                </button>
              </div>
            </div>

            {/* Quick stats */}
            <div style={{ display: 'flex', gap: 'var(--space-8)', marginTop: 'var(--space-8)', flexWrap: 'wrap' }}>
              {[
                { label: 'Cumulative GPA', value: user.gpa.toFixed(2), icon: Star, color: 'var(--warning)' },
                { label: 'Credits Earned', value: user.credits, icon: Award, color: 'var(--success)' },
                { label: 'Current Semester', value: `${totalCredits} cr`, icon: BookOpen, color: 'var(--accent)' },
                { label: 'Class Standing', value: `Year ${user.year}`, icon: GraduationCap, color: 'var(--accent2)' },
              ].map(stat => (
                <div key={stat.label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 'var(--radius-lg)',
                    background: `${stat.color}18`, border: `1px solid ${stat.color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <stat.icon size={20} color={stat.color} />
                  </div>
                  <div>
                    <div style={{ fontSize: 'var(--text-xl)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1 }}>{stat.value}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-6)' }}>
          
          {/* Current Enrollment */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius-2xl)', padding: 'var(--space-6)',
            }}
          >
            <div style={{ fontWeight: 800, fontSize: 'var(--text-lg)', marginBottom: 'var(--space-5)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <BookOpen size={18} color="var(--accent)" />
              Current Semester
            </div>
            {enrolled.length === 0 ? (
              <div style={{ color: 'var(--text-muted)', fontSize: 'var(--text-sm)', textAlign: 'center', padding: 'var(--space-8)' }}>
                No courses enrolled this semester.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {enrolled.map(course => {
                  const dept = getDept(course.department);
                  return (
                    <div key={course.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 'var(--space-3)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)' }}>
                      <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: dept.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>
                        {dept.emoji}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {course.title}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{course.code}</div>
                      </div>
                      <span className="badge badge-neutral" style={{ fontSize: 11, flexShrink: 0 }}>
                        {course.credits} cr
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Transcript / History */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius-2xl)', padding: 'var(--space-6)',
              display: 'flex', flexDirection: 'column'
            }}
          >
            <div style={{ fontWeight: 800, fontSize: 'var(--text-lg)', marginBottom: 'var(--space-5)', display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Award size={18} color="var(--warning)" />
                Academic History
              </div>
              <button className="btn btn-ghost" style={{ fontSize: 12, padding: '4px 8px', height: 'auto' }}>View Full</button>
            </div>
            {Object.keys(grades).length === 0 ? (
              <div style={{ color: 'var(--text-muted)', fontSize: 'var(--text-sm)', textAlign: 'center', padding: 'var(--space-8)' }}>
                No completed courses yet.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', flex: 1 }}>
                {Object.entries(grades).map(([courseId, grade]) => {
                  const course = enrolled.find(c => c.id === courseId) || { code: courseId.toUpperCase(), title: 'Completed Course', credits: 3, department: 'cs' };
                  const points = GRADE_POINTS[grade] || 0;
                  const gradeColor = points >= 3.7 ? 'var(--success)' : points >= 2.7 ? 'var(--warning)' : 'var(--danger)';
                  return (
                    <div key={courseId} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 'var(--space-3)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>
                          {typeof course.code === 'string' ? course.code : courseId.toUpperCase()}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{course.credits} cr</div>
                      </div>
                      <div style={{
                        fontWeight: 900, fontSize: 'var(--text-xl)',
                        color: gradeColor,
                        minWidth: 36, textAlign: 'center',
                      }}>
                        {grade}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>
                        {points.toFixed(1)} pts
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Academic Advisor */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}
          >
            <div style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius-2xl)', padding: 'var(--space-6)',
            }}>
              <div style={{ fontWeight: 800, fontSize: 'var(--text-lg)', marginBottom: 'var(--space-5)', display: 'flex', alignItems: 'center', gap: 10 }}>
                <User size={18} color="var(--accent2)" />
                Academic Advisor
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
                <div style={{ width: 56, height: 56, borderRadius: 'var(--radius-full)', background: 'var(--accent-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 700, color: 'var(--accent)' }}>
                  SJ
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 'var(--text-base)' }}>Dr. Sarah Jenkins</div>
                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Computer Science Dept.</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
                  <Mail size={14} /> s.jenkins@alm.edu
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
                  <Phone size={14} /> +1 (555) 019-2831
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
                  <MapPin size={14} /> Science Bldg, Room 402
                </div>
              </div>
              <button className="btn btn-secondary" style={{ width: '100%', marginTop: 'var(--space-4)' }}>
                <Calendar size={15} /> Schedule Meeting
              </button>
            </div>

            {/* Achievements & Badges */}
            <div style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius-2xl)', padding: 'var(--space-6)',
            }}>
              <div style={{ fontWeight: 800, fontSize: 'var(--text-lg)', marginBottom: 'var(--space-5)', display: 'flex', alignItems: 'center', gap: 10 }}>
                <Shield size={18} color="var(--success)" />
                Achievements
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: 'var(--space-3)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', flex: 1, minWidth: 90 }}>
                  <div style={{ fontSize: 24 }}>🏆</div>
                  <div style={{ fontSize: 11, fontWeight: 700, textAlign: 'center' }}>Dean's List<br/>Fall 2024</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: 'var(--space-3)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', flex: 1, minWidth: 90 }}>
                  <div style={{ fontSize: 24 }}>⭐</div>
                  <div style={{ fontSize: 11, fontWeight: 700, textAlign: 'center' }}>Top 10%<br/>CS Major</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: 'var(--space-3)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', flex: 1, minWidth: 90 }}>
                  <div style={{ fontSize: 24 }}>💡</div>
                  <div style={{ fontSize: 11, fontWeight: 700, textAlign: 'center' }}>Honor<br/>Society</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
