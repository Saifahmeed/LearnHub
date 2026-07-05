import { create } from 'zustand';

let toastId = 0;

export const useUIStore = create((set, get) => ({
  toasts: [],
  cartOpen: false,

  addToast: (message, type = 'info', duration = 4000) => {
    const id = ++toastId;
    set(state => ({ toasts: [...state.toasts, { id, message, type }] }));
    setTimeout(() => get().removeToast(id), duration);
    return id;
  },

  removeToast: (id) =>
    set(state => ({ toasts: state.toasts.filter(t => t.id !== id) })),

  toast: {
    success: (msg) => { },
    error: (msg) => { },
    warning: (msg) => { },
    info: (msg) => { },
  },

  toggleCart: () => set(state => ({ cartOpen: !state.cartOpen })),
  openCart: () => set({ cartOpen: true }),
  closeCart: () => set({ cartOpen: false }),
}));

// Helper hook for toast shortcuts
export const useToast = () => {
  const addToast = useUIStore(s => s.addToast);
  return {
    success: (msg) => addToast(msg, 'success'),
    error:   (msg) => addToast(msg, 'error'),
    warning: (msg) => addToast(msg, 'warning'),
    info:    (msg) => addToast(msg, 'info'),
  };
};
