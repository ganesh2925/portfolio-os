import { create } from 'zustand';

export interface OSWindow {
  id: string;
  title: string;
  appId: string;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
}

interface OSState {
  windows: OSWindow[];
  activeWindowId: string | null;
  highestZIndex: number;
  openApp: (appId: string, title: string) => void;
  closeApp: (id: string) => void;
  minimizeApp: (id: string) => void;
  maximizeApp: (id: string) => void;
  focusApp: (id: string) => void;
}

export const useOSStore = create<OSState>((set, get) => ({
  windows: [],
  activeWindowId: null,
  highestZIndex: 10,

  openApp: (appId, title) => {
    set((state) => {
      const existingWindow = state.windows.find((w) => w.appId === appId);
      const newZIndex = state.highestZIndex + 1;

      if (existingWindow) {
        return {
          windows: state.windows.map((w) =>
            w.id === existingWindow.id ? { ...w, isMinimized: false, zIndex: newZIndex } : w
          ),
          activeWindowId: existingWindow.id,
          highestZIndex: newZIndex,
        };
      }

      const newId = `window_${Date.now()}`;
      return {
        windows: [
          ...state.windows,
          {
            id: newId,
            title,
            appId,
            isMinimized: false,
            isMaximized: true,
            zIndex: newZIndex,
          },
        ],
        activeWindowId: newId,
        highestZIndex: newZIndex,
      };
    });
  },

  closeApp: (id) => {
    set((state) => ({
      windows: state.windows.filter((w) => w.id !== id),
      activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
    }));
  },

  minimizeApp: (id) => {
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, isMinimized: true } : w
      ),
      activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
    }));
  },

  maximizeApp: (id) => {
    set((state) => {
      const newZIndex = state.highestZIndex + 1;
      return {
        windows: state.windows.map((w) =>
          w.id === id ? { ...w, isMaximized: !w.isMaximized, zIndex: newZIndex } : w
        ),
        activeWindowId: id,
        highestZIndex: newZIndex,
      };
    });
  },

  focusApp: (id) => {
    const { activeWindowId, highestZIndex } = get();
    if (activeWindowId === id) return; // already focused
    
    const newZIndex = highestZIndex + 1;
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, zIndex: newZIndex, isMinimized: false } : w
      ),
      activeWindowId: id,
      highestZIndex: newZIndex,
    }));
  },
}));
