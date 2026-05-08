"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { 
  Brain, 
  ChevronRight, 
  ChevronLeft, 
  Sparkles, 
  Zap, 
  Activity, 
  Shield 
} from "lucide-react";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { FocusStyle } from "@/types";

const STEPS = [
  { id: 'baseline', title: 'Operational Baseline', icon: <Activity className="w-5 h-5" /> },
  { id: 'patterns', title: 'Behavioral Patterns', icon: <Brain className="w-5 h-5" /> },
  { id: 'focus', title: 'Focus Architecture', icon: <Zap className="w-5 h-5" /> },
  { id: 'init', title: 'Twin Initialization', icon: <Sparkles className="w-5 h-5" /> },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { twin, updateTwin, setBoarded } = useAppStore();
  const [currentStep, setCurrentStep] = useState(0);
  const [isInitializing, setIsInitializing] = useState(false);

  const nextStep = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(curr => curr + 1);
    } else {
      startInitialization();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(curr => curr - 1);
    }
  };

  const startInitialization = () => {
    setIsInitializing(true);
    // Simulate AI calculation
    setTimeout(() => {
      setBoarded(true);
      router.push("/dashboard");
    }, 4000);
  };

  return (
    <main className="min-h-screen bg-background relative overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-[120px] animate-pulse" />
      </div>

      <div className="w-full max-w-2xl relative z-10">
        <AnimatePresence mode="wait">
          {!isInitializing ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-4">
                  {STEPS[currentStep].icon}
                  <span>STEP {currentStep + 1} OF {STEPS.length}</span>
                </div>
                <h1 className="text-4xl font-bold font-outfit mb-2">{STEPS[currentStep].title}</h1>
                <p className="text-muted-foreground">Configuring your digital twin operational parameters.</p>
              </div>

              <Card className="glass border-border/50 rounded-3xl overflow-hidden">
                <CardContent className="p-8">
                  {currentStep === 0 && (
                    <div className="space-y-8">
                      <div className="space-y-4">
                        <Label>Average Daily Sleep (Hours)</Label>
                        <div className="pt-2">
                          <Slider 
                            value={[twin.sleepHours]} 
                            onValueChange={(val) => updateTwin({ sleepHours: Array.isArray(val) ? val[0] : val })}
                            max={12} 
                            step={0.5} 
                          />
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>4h</span>
                          <span className="text-primary font-medium">{twin.sleepHours} Hours</span>
                          <span>12h</span>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <Label>Work/Study Hours Per Day</Label>
                        <div className="pt-2">
                          <Slider 
                            value={[twin.workHours]} 
                            onValueChange={(val) => updateTwin({ workHours: Array.isArray(val) ? val[0] : val })}
                            max={16} 
                            step={0.5} 
                          />
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>2h</span>
                          <span className="text-primary font-medium">{twin.workHours} Hours</span>
                          <span>16h</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {currentStep === 1 && (
                    <div className="space-y-8">
                      <div className="space-y-4">
                        <Label>Current Stress Level</Label>
                        <div className="pt-2">
                          <Slider 
                            value={[twin.stress]} 
                            onValueChange={(val) => updateTwin({ stress: Array.isArray(val) ? val[0] : val })}
                            max={100} 
                          />
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>CALM</span>
                          <span className="text-primary font-medium">{twin.stress}%</span>
                          <span>CRITICAL</span>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <Label>Workload Density</Label>
                        <div className="pt-2">
                          <Slider 
                            value={[twin.workload]} 
                            onValueChange={(val) => updateTwin({ workload: Array.isArray(val) ? val[0] : val })}
                            max={100} 
                          />
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>LIGHT</span>
                          <span className="text-primary font-medium">{twin.workload}%</span>
                          <span>OVERLOADED</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {currentStep === 2 && (
                    <div className="space-y-8">
                      <div className="space-y-4">
                        <Label>Focus Architecture</Label>
                        <Select 
                          value={twin.focusStyle} 
                          onValueChange={(val: FocusStyle | null) => { if (val) updateTwin({ focusStyle: val }); }}
                        >
                          <SelectTrigger className="h-14 rounded-2xl bg-background/50 border-border/50">
                            <SelectValue placeholder="Select focus style" />
                          </SelectTrigger>
                          <SelectContent className="glass">
                            <SelectItem value="deep-work">Deep Work (High Intensity)</SelectItem>
                            <SelectItem value="pomodoro">Pomodoro (Structured Cycles)</SelectItem>
                            <SelectItem value="flow-state">Flow State (Uninterrupted)</SelectItem>
                            <SelectItem value="sprint">Sprints (Short Bursts)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-4">
                        <Label>Habit Consistency</Label>
                        <div className="pt-2">
                          <Slider 
                            value={[twin.habitConsistency]} 
                            onValueChange={(val) => updateTwin({ habitConsistency: Array.isArray(val) ? val[0] : val })}
                            max={100} 
                          />
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>CHAOTIC</span>
                          <span className="text-primary font-medium">{twin.habitConsistency}%</span>
                          <span>SYSTEMIC</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {currentStep === 3 && (
                    <div className="text-center py-10 space-y-6">
                      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Shield className="w-10 h-10 text-primary animate-pulse" />
                      </div>
                      <h2 className="text-2xl font-bold">Ready for Initialization?</h2>
                      <p className="text-muted-foreground">Nexus is ready to construct your digital twin and simulate your behavioral outcomes.</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <div className="flex items-center justify-between mt-8">
                <Button 
                  variant="ghost" 
                  onClick={prevStep} 
                  disabled={currentStep === 0}
                  className="rounded-full px-6"
                >
                  <ChevronLeft className="mr-2 w-4 h-4" /> Back
                </Button>
                
                <div className="flex gap-2">
                  {STEPS.map((_, i) => (
                    <div 
                      key={i} 
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${i === currentStep ? 'w-6 bg-primary' : 'bg-border'}`} 
                    />
                  ))}
                </div>

                <Button 
                  onClick={nextStep}
                  className="rounded-full px-8 bg-primary text-primary-foreground hover:bg-primary/90 neon-glow-cyan"
                >
                  {currentStep === STEPS.length - 1 ? 'Initialize Twin' : 'Continue'}
                  <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-12"
            >
              <div className="relative w-48 h-48 mx-auto">
                <motion.div 
                  className="absolute inset-0 border-4 border-primary/20 rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                />
                <motion.div 
                  className="absolute inset-0 border-t-4 border-primary rounded-full shadow-[0_0_20px_var(--primary)]"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Brain className="w-16 h-16 text-primary animate-pulse" />
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-bold font-outfit tracking-tighter">Constructing Digital Twin...</h2>
                <div className="flex flex-col items-center gap-2">
                  <div className="flex gap-4 text-xs font-mono text-muted-foreground">
                    <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0 }}>ANALYZING BEHAVIOR</motion.span>
                    <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.5 }}>MODELING NEURONS</motion.span>
                    <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1.5, delay: 1 }}>SYNCING SYSTEMS</motion.span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
