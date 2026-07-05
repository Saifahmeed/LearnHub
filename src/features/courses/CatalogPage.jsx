import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X, BookOpen, LayoutGrid, List, ChevronDown } from 'lucide-react';
import CourseCard from '../../components/CourseCard';
import { DEPARTMENTS, LEVELS, CREDITS } from '../../data/mockCourses';
import { useCourseStore } from '../../store/courseStore';

function SkeletonCard() {
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-2xl)', overflow: 'hidden', padding: 'var(--space-5)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
        <div>
          <div className="skeleton" style={{ width: 60, height: 14, marginBottom: 8 }} />
          <div className="skeleton" style={{ width: 40, height: 20 }} />
        </div>
        <div className="skeleton" style={{ width: 44, height: 44, borderRadius: 'var(--radius-xl)' }} />
      </div>
      <div className="skeleton" style={{ width: '85%', height: 18, marginBottom: 8 }} />
      <div className="skeleton" style={{ width: '60%', height: 14, marginBottom: 16 }} />
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {[80, 90, 50].map((w, i) => (
          <div key={i} className="skeleton" style={{ width: w, height: 22, borderRadius: 'var(--radius-full)' }} />
        ))}
      </div>
      <div style={{ height: 1, background: 'var(--border)', marginBottom: 16 }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="skeleton" style={{ width: 100, height: 12 }} />
        <div className="skeleton" style={{ width: 80, height: 32, borderRadius: 'var(--radius-lg)' }} />
      </div>
    </div>
  );
}

function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="announcement-bar warning"
      style={{ position: 'relative', zIndex: 10 }}
    >
      <span>⚠️ Registration for Spring 2026 opens November 1st. Advisor approval required for 400+ level courses.</span>
      <button
        onClick={() => setDismissed(true)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', opacity: 0.7, display: 'flex' }}
      >
        <X size={16} />
      </button>
    </motion.div>
  );
}

export default function CatalogPage() {
  const {
    searchQuery, setSearchQuery,
    filters, setFilter, clearFilters,
    showFilters, toggleFilters,
    getFilteredCourses,
  } = useCourseStore();
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  const results = getFilteredCourses();
  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  const handleSearch = useCallback((val) => {
    setLoading(true);
    setSearchQuery(val);
    setTimeout(() => setLoading(false), 300);
  }, [setSearchQuery]);

  return (
    <div style={{ paddingTop: 'var(--navbar-height)', minHeight: '100vh' }}>
      <AnnouncementBar />

      {/* Header */}
      <div style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)', padding: 'var(--space-8) 0 var(--space-6)' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div style={{ marginBottom: 'var(--space-2)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <div className="section-label" style={{ margin: 0 }}>
                <BookOpen size={12} />
                Fall 2025
              </div>
            </div>
            <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 'var(--space-6)' }}>
              Course Catalog
            </h1>

            {/* Search + Controls */}
            <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', alignItems: 'center' }}>
              <div className="search-bar-wrapper" style={{ flex: 1, minWidth: 260 }}>
                <Search size={16} className="search-icon" />
                <input
                  className="search-bar"
                  placeholder="Search by course name, code, instructor, or topic..."
                  value={searchQuery}
                  onChange={e => handleSearch(e.target.value)}
                />
                {searchQuery && (
                  <button
                    onClick={() => { setSearchQuery(''); }}
                    style={{
                      position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                      background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)',
                      display: 'flex',
                    }}
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <button
                className={`btn ${showFilters ? 'btn-primary' : 'btn-secondary'}`}
                onClick={toggleFilters}
                style={{ gap: 8, flexShrink: 0 }}
              >
                <SlidersHorizontal size={16} />
                Filters
                {activeFilterCount > 0 && (
                  <span style={{
                    background: 'rgba(255,255,255,0.3)',
                    borderRadius: 'var(--radius-full)',
                    width: 18, height: 18,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 11, fontWeight: 700,
                  }}>
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <div style={{ display: 'flex', gap: 4, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 4 }}>
                <button
                  className={`btn btn-sm ${viewMode === 'grid' ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => setViewMode('grid')}
                  title="Grid view"
                >
                  <LayoutGrid size={14} />
                </button>
                <button
                  className={`btn btn-sm ${viewMode === 'list' ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => setViewMode('list')}
                  title="List view"
                >
                  <List size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Filters Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: 'hidden', borderBottom: '1px solid var(--border)', background: 'var(--bg-secondary)' }}
          >
            <div className="container" style={{ paddingTop: 'var(--space-5)', paddingBottom: 'var(--space-6)' }}>
              <div className="filter-panel-grid">
                {/* Department */}
                <div className="form-group">
                  <label className="form-label">Department</label>
                  <select
                    className="form-input"
                    value={filters.department}
                    onChange={e => setFilter('department', e.target.value)}
                  >
                    <option value="">All Departments</option>
                    {DEPARTMENTS.map(d => (
                      <option key={d.id} value={d.id}>{d.emoji} {d.name}</option>
                    ))}
                  </select>
                </div>

                {/* Level */}
                <div className="form-group">
                  <label className="form-label">Course Level</label>
                  <select
                    className="form-input"
                    value={filters.level}
                    onChange={e => setFilter('level', e.target.value)}
                  >
                    <option value="">All Levels</option>
                    {LEVELS.map(l => (
                      <option key={l} value={l}>{l}-level</option>
                    ))}
                  </select>
                </div>

                {/* Credits */}
                <div className="form-group">
                  <label className="form-label">Credit Hours</label>
                  <select
                    className="form-input"
                    value={filters.credits}
                    onChange={e => setFilter('credits', e.target.value)}
                  >
                    <option value="">Any Credits</option>
                    {CREDITS.map(c => (
                      <option key={c} value={c}>{c} Credits</option>
                    ))}
                  </select>
                </div>

                {/* Status */}
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select
                    className="form-input"
                    value={filters.status}
                    onChange={e => setFilter('status', e.target.value)}
                  >
                    <option value="">All Status</option>
                    <option value="open">Open</option>
                    <option value="closed">Closed / Full</option>
                  </select>
                </div>

                {/* Days */}
                <div className="form-group">
                  <label className="form-label">Day</label>
                  <select
                    className="form-input"
                    value={filters.days}
                    onChange={e => setFilter('days', e.target.value)}
                  >
                    <option value="">Any Day</option>
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
                  {results.length} course{results.length !== 1 ? 's' : ''} match your filters
                </span>
                {activeFilterCount > 0 && (
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={clearFilters}
                    style={{ color: 'var(--danger)' }}
                  >
                    <X size={14} /> Clear all filters
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Department Quick Filters */}
      <div style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-primary)' }}>
        <div className="container" style={{ paddingTop: 'var(--space-4)', paddingBottom: 'var(--space-4)' }}>
          <div className="filter-chips">
            <button
              className={`filter-chip ${!filters.department ? 'active' : ''}`}
              onClick={() => setFilter('department', '')}
            >
              All
            </button>
            {DEPARTMENTS.map(dept => (
              <button
                key={dept.id}
                className={`filter-chip ${filters.department === dept.id ? 'active' : ''}`}
                onClick={() => setFilter('department', filters.department === dept.id ? '' : dept.id)}
              >
                {dept.emoji} {dept.code}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="container" style={{ paddingBottom: 'var(--space-16)' }}>
        {/* Result count */}
        <div style={{
          paddingTop: 'var(--space-5)',
          paddingBottom: 'var(--space-3)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 'var(--space-2)',
        }}>
          <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', fontWeight: 500 }}>
            {loading ? 'Searching...' : (
              searchQuery || activeFilterCount > 0
                ? `${results.length} result${results.length !== 1 ? 's' : ''} found`
                : `${results.length} courses available`
            )}
          </div>
          {(searchQuery || activeFilterCount > 0) && (
            <button
              className="btn btn-ghost btn-sm"
              onClick={clearFilters}
              style={{ fontSize: 'var(--text-xs)' }}
            >
              Show all courses
            </button>
          )}
        </div>

        {loading ? (
          <div className={viewMode === 'grid' ? 'course-grid' : ''} style={viewMode === 'list' ? { display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', paddingTop: 'var(--space-3)' } : {}}>
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : results.length === 0 ? (
          <motion.div
            className="empty-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="empty-state-icon">
              <BookOpen size={32} />
            </div>
            <div style={{ fontWeight: 700, fontSize: 'var(--text-xl)' }}>No courses found</div>
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', maxWidth: 320, textAlign: 'center' }}>
              Try adjusting your search or filters to find what you're looking for.
            </div>
            <button className="btn btn-primary" onClick={clearFilters}>
              Clear All Filters
            </button>
          </motion.div>
        ) : (
          <div
            className={viewMode === 'grid' ? 'course-grid' : ''}
            style={viewMode === 'list' ? { display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', paddingTop: 'var(--space-3)' } : {}}
          >
            <AnimatePresence mode="popLayout">
              {results.map((course, i) => (
                <CourseCard key={course.id} course={course} index={i} />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
