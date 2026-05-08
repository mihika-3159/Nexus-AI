export type FocusStyle = 'deep-work' | 'pomodoro' | 'flow-state' | 'sprint';

export interface DigitalTwinState {
  // Energy Modeling (0-100)
  energy: number;
  // Stress Accumulation (0-100)
  stress: number;
  // Workload Density (0-100)
  workload: number;
  // Focus Quality (0-100)
  focus: number;
  // Cognitive Load (0-100)
  cognitiveLoad: number;
  // Productivity Score (0-100)
  productivityScore: number;
  // Burnout Risk (0-100)
  burnoutRisk: number;
  
  // User Inputs
  sleepHours: number;
  workHours: number;
  focusStyle: FocusStyle;
  habitConsistency: number;
  
  // Dynamic Data
  lastUpdate: string;
  history: Array<{
    timestamp: string;
    energy: number;
    stress: number;
    focus: number;
  }>;
}

export interface SimulationScenario {
  id: string;
  name: string;
  addedWorkload: number;
  sleepChange: number;
  focusChange: number;
  distractionChange: number;
}

export interface SimulationResult {
  predictedStress: number;
  predictedBurnout: number;
  productivityImpact: number;
  sustainabilityScore: number;
  timeline: Array<{
    day: number;
    stress: number;
    productivity: number;
  }>;
}

export interface Insight {
  id: string;
  type: 'optimization' | 'warning' | 'positive';
  message: string;
  timestamp: string;
}

export interface Task {
  id: string;
  title: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  estimatedEffort: number; // 1-10
  status: 'pending' | 'active' | 'completed';
  deadline?: string;
}
