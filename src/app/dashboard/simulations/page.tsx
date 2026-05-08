"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { 
  Zap, 
  Activity, 
  TrendingUp, 
  TrendingDown, 
  AlertCircle,
  Play,
  RotateCcw,
  ShieldCheck,
  Brain
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';

export default function SimulationsPage() {
  const { twin } = useAppStore();
  const [params, setParams] = useState({
    workloadAdd: 0,
    sleepChange: 0,
    focusBoost: 0,
    recoveryTime: 0
  });

  const [results, setResults] = useState({
    stress: twin.stress,
    burnout: twin.burnoutRisk,
    productivity: twin.productivityScore,
    sustainability: 85
  });

  const [history, setHistory] = useState<any[]>([]);

  // Simple simulation logic
  useEffect(() => {
    const newStress = Math.min(100, Math.max(0, twin.stress + (params.workloadAdd * 0.5) - (params.recoveryTime * 0.3)));
    const newBurnout = Math.min(100, Math.max(0, twin.burnoutRisk + (params.workloadAdd * 0.8) - (params.sleepChange * 0.4) - (params.recoveryTime * 0.2)));
    const newProd = Math.min(100, Math.max(0, twin.productivityScore + (params.focusBoost * 0.4) - (newStress * 0.1)));
    const newSustain = Math.min(100, Math.max(0, 100 - (newBurnout * 0.7) - (newStress * 0.3)));

    setResults({
      stress: Math.round(newStress),
      burnout: Math.round(newBurnout),
      productivity: Math.round(newProd),
      sustainability: Math.round(newSustain)
    });

    // Generate 14-day projection data
    const newHistory = Array.from({ length: 14 }, (_, i) => ({
      day: `Day ${i + 1}`,
      stress: Math.min(100, Math.max(0, newStress + (i * (params.workloadAdd > 10 ? 2 : -1)))),
      burnout: Math.min(100, Math.max(0, newBurnout + (i * (params.workloadAdd > 20 ? 3 : -0.5)))),
      productivity: Math.min(100, Math.max(0, newProd - (i * 0.5)))
    }));
    setHistory(newHistory);
  }, [params, twin]);

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold font-outfit">Productivity Simulator</h2>
          <p className="text-muted-foreground text-sm">Model systemic outcomes by adjusting operational variables.</p>
        </div>
        <Button variant="outline" onClick={() => setParams({ workloadAdd: 0, sleepChange: 0, focusBoost: 0, recoveryTime: 0 })} className="rounded-2xl gap-2">
          <RotateCcw className="w-4 h-4" /> Reset Model
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Control Panel */}
        <div className="space-y-6">
          <Card className="glass border-border/50">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Brain className="w-5 h-5 text-primary" /> Parameter Input
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between">
                  <Label>Increase Workload (%)</Label>
                  <span className="text-primary font-mono font-bold">+{params.workloadAdd}%</span>
                </div>
                <Slider 
                  value={[params.workloadAdd]} 
                  onValueChange={(val) => setParams(p => ({ ...p, workloadAdd: Array.isArray(val) ? val[0] : val }))}
                  max={100} 
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between">
                  <Label>Change Sleep (Hours)</Label>
                  <span className={params.sleepChange >= 0 ? 'text-emerald-500 font-mono font-bold' : 'text-rose-500 font-mono font-bold'}>
                    {params.sleepChange > 0 ? '+' : ''}{params.sleepChange}h
                  </span>
                </div>
                <Slider 
                  value={[params.sleepChange]} 
                  onValueChange={(val) => setParams(p => ({ ...p, sleepChange: Array.isArray(val) ? val[0] : val }))}
                  min={-4}
                  max={4}
                  step={0.5}
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between">
                  <Label>Focus Optimization (%)</Label>
                  <span className="text-primary font-mono font-bold">+{params.focusBoost}%</span>
                </div>
                <Slider 
                  value={[params.focusBoost]} 
                  onValueChange={(val) => setParams(p => ({ ...p, focusBoost: Array.isArray(val) ? val[0] : val }))}
                  max={100} 
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between">
                  <Label>Additional Recovery (%)</Label>
                  <span className="text-emerald-500 font-mono font-bold">+{params.recoveryTime}%</span>
                </div>
                <Slider 
                  value={[params.recoveryTime]} 
                  onValueChange={(val) => setParams(p => ({ ...p, recoveryTime: Array.isArray(val) ? val[0] : val }))}
                  max={100} 
                />
              </div>

              <Button className="w-full h-14 rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 neon-glow-cyan gap-2 text-lg">
                <Play className="w-5 h-5 fill-current" /> RUN SIMULATION
              </Button>
            </CardContent>
          </Card>

          <Card className="glass border-border/50 bg-primary/5">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-sm">System Recommendation</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Based on these parameters, your <span className="text-foreground font-bold">burnout risk increases by 15%</span>. We suggest adding 45 minutes of active recovery to maintain stability.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results & Visualization */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <ResultCard label="Predicted Stress" value={`${results.stress}%`} icon={<Activity className="text-rose-500" />} />
            <ResultCard label="Burnout Risk" value={`${results.burnout}%`} icon={<AlertCircle className="text-rose-500" />} />
            <ResultCard label="Productivity" value={`${results.productivity}%`} icon={<Zap className="text-primary" />} />
            <ResultCard label="Sustainability" value={`${results.sustainability}%`} icon={<TrendingUp className="text-emerald-500" />} />
          </div>

          <Card className="glass border-border/50">
            <CardHeader>
              <CardTitle className="text-lg font-bold">14-Day Trajectory Simulation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={history}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="day" stroke="#666" fontSize={10} />
                    <YAxis stroke="#666" fontSize={10} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="stress" stroke="#f43f5e" strokeWidth={3} dot={false} />
                    <Line type="monotone" dataKey="burnout" stroke="#eab308" strokeWidth={3} dot={false} />
                    <Line type="monotone" dataKey="productivity" stroke="var(--primary)" strokeWidth={3} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="glass border-border/50 p-6">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-500" /> Key Differentiators
              </h4>
              <ul className="space-y-3">
                <li className="text-xs text-muted-foreground flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Increased sleep duration reduces baseline stress by 12%.
                </li>
                <li className="text-xs text-muted-foreground flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Focus optimization maintains productivity during overload.
                </li>
              </ul>
            </Card>

            <Card className="glass border-border/50 p-6">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <TrendingDown className="w-4 h-4 text-rose-500" /> Risk Factors
              </h4>
              <ul className="space-y-3">
                <li className="text-xs text-muted-foreground flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                  Workload &gt; 40% leads to exponential burnout growth.
                </li>
                <li className="text-xs text-muted-foreground flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                  Stress exceeding 80% causes cognitive collapse.
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResultCard({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <Card className="glass border-border/50">
      <CardContent className="p-4 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
          {icon}
        </div>
        <p className="text-2xl font-black font-outfit">{value}</p>
      </CardContent>
    </Card>
  );
}
