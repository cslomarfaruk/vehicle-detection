import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface HistoryItem {
  id: string;
  timestamp: number;
  className: string;
  confidence: number;
  imageUri?: string;
}

interface HistoryState {
  items: HistoryItem[];
  addItem: (item: Omit<HistoryItem, 'id' | 'timestamp'>) => void;
  clearHistory: () => void;
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((state) => ({
          items: [
            {
              ...item,
              id: Math.random().toString(36).substr(2, 9),
              timestamp: Date.now(),
            },
            ...state.items,
          ].slice(0, 100), // Keep last 100 items
        })),
      clearHistory: () => set({ items: [] }),
    }),
    {
      name: 'vehicle-detection-history',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
