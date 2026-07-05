import { create } from 'zustand';
import { COURSES } from '../data/mockCourses';
import { useAuthStore } from './authStore';

export const useCourseStore = create((set, get) => ({
  courses: COURSES,
  searchQuery: '',
  filters: {
    department: '',
    level: '',
    credits: '',
    status: '',
    days: '',
  },
  cart: [],           // courses staged for enrollment
  isLoading: false,
  selectedCourse: null,
  showFilters: false,

  setSearchQuery: (q) => set({ searchQuery: q }),

  setFilter: (key, value) =>
    set(state => ({ filters: { ...state.filters, [key]: value } })),

  clearFilters: () => set({
    searchQuery: '',
    filters: { department: '', level: '', credits: '', status: '', days: '' },
  }),

  setSelectedCourse: (course) => set({ selectedCourse: course }),
  clearSelectedCourse: () => set({ selectedCourse: null }),
  toggleFilters: () => set(state => ({ showFilters: !state.showFilters })),

  getFilteredCourses: () => {
    const { courses, searchQuery, filters } = get();
    const q = searchQuery.toLowerCase().trim();

    return courses.filter(course => {
      if (q) {
        const haystack = `${course.code} ${course.title} ${course.instructor} ${course.tags.join(' ')}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (filters.department && course.department !== filters.department) return false;
      if (filters.level && course.level !== Number(filters.level)) return false;
      if (filters.credits && course.credits !== Number(filters.credits)) return false;
      if (filters.status && course.status !== filters.status) return false;
      if (filters.days && !course.schedule.days.includes(filters.days)) return false;
      return true;
    });
  },

  addToCart: (course) => {
    const { cart } = get();
    if (cart.find(c => c.id === course.id)) return false; // already in cart
    // Check schedule conflict
    const conflict = cart.find(c =>
      c.schedule.days.some(d => course.schedule.days.includes(d)) &&
      timesOverlap(c.schedule.startTime, c.schedule.endTime, course.schedule.startTime, course.schedule.endTime)
    );
    if (conflict) return { conflict: conflict.code };
    set(state => ({ cart: [...state.cart, course] }));
    return true;
  },

  removeFromCart: (courseId) =>
    set(state => ({ cart: state.cart.filter(c => c.id !== courseId) })),

  clearCart: () => set({ cart: [] }),

  enrollCart: async () => {
    const { cart, courses } = get();
    const updateUser = useAuthStore.getState().updateUser;
    const user = useAuthStore.getState().user;

    set({ isLoading: true });
    await new Promise(r => setTimeout(r, 1400));

    // Update enrolled seats in courses
    const updatedCourses = courses.map(c => {
      const inCart = cart.find(ci => ci.id === c.id);
      if (inCart && c.enrolled < c.capacity) {
        return { ...c, enrolled: c.enrolled + 1 };
      }
      return c;
    });

    const newIds = cart.map(c => c.id);
    const existing = user?.enrolledCourseIds || [];
    const merged = [...new Set([...existing, ...newIds])];

    updateUser({ enrolledCourseIds: merged });
    set({ courses: updatedCourses, cart: [], isLoading: false });
    return true;
  },

  dropCourse: async (courseId) => {
    const updateUser = useAuthStore.getState().updateUser;
    const user = useAuthStore.getState().user;
    set({ isLoading: true });
    await new Promise(r => setTimeout(r, 800));

    const newIds = (user?.enrolledCourseIds || []).filter(id => id !== courseId);
    updateUser({ enrolledCourseIds: newIds });

    const { courses } = get();
    const updatedCourses = courses.map(c =>
      c.id === courseId ? { ...c, enrolled: Math.max(0, c.enrolled - 1) } : c
    );
    set({ courses: updatedCourses, isLoading: false });
  },

  getEnrolledCourses: () => {
    const { courses } = get();
    const user = useAuthStore.getState().user;
    const ids = user?.enrolledCourseIds || [];
    return courses.filter(c => ids.includes(c.id));
  },
}));

function timeToMinutes(t) {
  const [time, period] = t.split(' ');
  let [h, m] = time.split(':').map(Number);
  if (period === 'PM' && h !== 12) h += 12;
  if (period === 'AM' && h === 12) h = 0;
  return h * 60 + m;
}

function timesOverlap(s1, e1, s2, e2) {
  const a = timeToMinutes(s1), b = timeToMinutes(e1);
  const c = timeToMinutes(s2), d = timeToMinutes(e2);
  return a < d && c < b;
}
