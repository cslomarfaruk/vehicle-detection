import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SettingsState {
  confidenceThreshold: number;
  showBoxes: boolean;
  soundEnabled: boolean;
  vibrateEnabled: boolean;
  theme: 'dark' | 'light' | 'system';
  setConfidenceThreshold: (val: number) => void;
  toggleShowBoxes: () => void;
  toggleSound: () => void;
  toggleVibrate: () => void;
  setTheme: (theme: 'dark' | 'light' | 'system') => void;
  resetSettings: () => void;
}

const initialState = {
  confidenceThreshold: 0.5,
  showBoxes: true,
  soundEnabled: true,
  vibrateEnabled: true,
  theme: 'dark' as const,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...initialState,
      setConfidenceThreshold: (val) => set({ confidenceThreshold: val }),
      toggleShowBoxes: () => set((state) => ({ showBoxes: !state.showBoxes })),
      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
      toggleVibrate: () => set((state) => ({ vibrateEnabled: !state.vibrateEnabled })),
      setTheme: (theme) => set({ theme }),
      resetSettings: () => set(initialState),
    }),
    {
      name: 'vehicle-detection-settings',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
