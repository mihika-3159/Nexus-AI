import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DigitalTwinState, FocusStyle, Insight, Task } from '@/types';

interface AppState {
  twin: DigitalTwinState;
  insights: Insight[];
  tasks: Task[];
  isOnboarded: boolean;
  
  // Actions
  updateTwin: (updates: Partial<DigitalTwinState>) => void;
  addInsight: (insight: Insight) => void;
  setTasks: (tasks: Task[]) => void;
  setBoarded: (status: boolean) => void;
  reset: () => void;
}

const initialTwin: DigitalTwinState = {
  energy: 85,
  stress: 20,
  workload: 40,
  focus: 90,
  cognitiveLoad: 30,
  productivityScore: 88,
  burnoutRisk: 10,
  sleepHours: 8,
  workHours: 6,
  focusStyle: 'deep-work',
  habitConsistency: 95,
  lastUpdate: new Date().toISOString(),
  history: [],
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      twin: initialTwin,
      insights: [],
      tasks: [],
      isOnboarded: false,

      updateTwin: (updates) => set((state) => ({
        twin: { 
          ...state.twin, 
          ...updates, 
          lastUpdate: new Date().toISOString() 
        }
      })),

      addInsight: (insight) => set((state) => ({
        insights: [insight, ...state.insights].slice(0, 10)
      })),

      setTasks: (tasks) => set({ tasks }),
      
      setBoarded: (status) => set({ isOnboarded: status }),

      reset: () => set({ 
        twin: initialTwin, 
        insights: [], 
        tasks: [], 
        isOnboarded: false 
      }),
    }),
    {
      name: 'nexus-storage',
    }
  )
);
