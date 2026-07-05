import { create } from 'zustand';

// Simulated session persistence
const SESSION_KEY = 'learnhub_session';

const loadSession = () => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
};

const saveSession = (user) => {
  if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  else localStorage.removeItem(SESSION_KEY);
};

// Demo users
const DEMO_USERS = {
  'ahmed.hassan@alm.edu': {
    id: 'u1',
    name: 'Ahmed Hassan',
    email: 'ahmed.hassan@alm.edu',
    studentId: 'S-900123456',
    major: 'Computer Science',
    department: 'cs',
    year: 3,
    gpa: 3.72,
    credits: 87,
    avatar: 'AH',
    isVerified: true,
    password: 'Demo@123',
    enrolledCourseIds: ['cs101', 'cs201', 'math201', 'eng101'],
    completedCourseIds: ['cs101', 'math101'],
    grades: { 'cs101': 'A', 'math101': 'A-' },
  },
};

export const useAuthStore = create((set, get) => ({
  user: loadSession(),
  pendingVerificationEmail: null,
  isLoading: false,
  error: null,

  register: async (name, email, password) => {
    set({ isLoading: true, error: null });
    await new Promise(r => setTimeout(r, 1200)); // simulate network

    // Validate university email
    if (!email.endsWith('@alm.edu') && !email.endsWith('@university.edu')) {
      set({ isLoading: false, error: 'Please use your official university email address (@alm.edu).' });
      return false;
    }

    // Simulate email already exists
    if (DEMO_USERS[email]) {
      set({ isLoading: false, error: 'An account with this email already exists. Please log in.' });
      return false;
    }

    // Create new user (unverified)
    const newUser = {
      id: `u_${Date.now()}`,
      name,
      email,
      studentId: `S-${Math.floor(900000000 + Math.random() * 99999999)}`,
      major: 'Undeclared',
      department: 'cs',
      year: 1,
      gpa: 0.0,
      credits: 0,
      avatar: name.split(' ').map(p => p[0]).join('').toUpperCase().slice(0, 2),
      isVerified: false,
      password,
      enrolledCourseIds: [],
      completedCourseIds: [],
      grades: {},
    };
    DEMO_USERS[email] = newUser;
    set({ isLoading: false, pendingVerificationEmail: email });
    return true;
  },

  verifyEmail: async (email) => {
    set({ isLoading: true });
    await new Promise(r => setTimeout(r, 1500));
    if (DEMO_USERS[email]) {
      DEMO_USERS[email].isVerified = true;
    }
    set({ isLoading: false, pendingVerificationEmail: null });
    return true;
  },

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    await new Promise(r => setTimeout(r, 1000));

    const user = DEMO_USERS[email];
    if (!user) {
      set({ isLoading: false, error: 'No account found with this email address.' });
      return false;
    }
    if (user.password !== password) {
      set({ isLoading: false, error: 'Incorrect password. Please try again.' });
      return false;
    }
    if (!user.isVerified) {
      set({ isLoading: false, error: 'Please verify your email before logging in. Check your inbox.' });
      return false;
    }

    saveSession(user);
    set({ isLoading: false, user });
    return true;
  },

  logout: () => {
    saveSession(null);
    set({ user: null });
  },

  updateUser: (updates) => {
    const user = { ...get().user, ...updates };
    saveSession(user);
    set({ user });
    if (DEMO_USERS[user.email]) {
      DEMO_USERS[user.email] = { ...DEMO_USERS[user.email], ...updates };
    }
  },

  clearError: () => set({ error: null }),
}));
