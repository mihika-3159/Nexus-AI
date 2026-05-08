"use client";

import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { ConstellationMap } from "@/components/dashboard/ConstellationMap";
import { InsightCards } from "@/components/dashboard/InsightCards";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Zap, 
  Activity, 
  Brain, 
  TrendingUp, 
  ArrowUpRight, 
  AlertCircle,
  Clock,
  Target
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { DEMO_PROFILES } from "@/lib/demo-data";

const data = [
  { time: '08:00', energy: 90, stress: 20 },
  { time: '10:00', energy: 85, stress: 30 },
  { time: '12:00', energy: 70, stress: 45 },
  { time: '14:00', energy: 60, stress: 50 },
  { time: '16:00', energy: 55, stress: 40 },
  { time: '18:00', energy: 65, stress: 35 },
  { time: '20:00', energy: 50, stress: 45 },
  { time: '22:00', energy: 30, stress: 60 },
];

export default function DashboardPage() {
  const { twin, updateTwin } = useAppStore();

  const loadDemo = (key: string) => {
    const profile = DEMO_PROFILES[key];
    if (profile) {
      updateTwin(profile as any);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Demo Selector */}
      <div className="flex flex-wrap items-center gap-4 p-2 rounded-2xl glass border-border/50 w-fit">
        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Demo Mode:</span>
        <div className="flex gap-1">
          {Object.keys(DEMO_PROFILES).map((key) => (
            <button
              key={key}
              onClick={() => loadDemo(key)}
              className="px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-tighter hover:bg-primary/20 transition-colors border border-transparent hover:border-primary/30"
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={<Zap className="w-5 h-5 text-primary" />} 
          label="Energy Level" 
          value={`${twin.energy}%`} 
          trend="+5%" 
          positive={true}
        />
        <StatCard 
          icon={<Activity className="w-5 h-5 text-rose-500" />} 
          label="Stress Level" 
          value={`${twin.stress}%`} 
          trend="+12%" 
          positive={false}
        />
        <StatCard 
          icon={<Brain className="w-5 h-5 text-purple-500" />} 
          label="Cognitive Load" 
          value={`${twin.cognitiveLoad}%`} 
          trend="-2%" 
          positive={true}
        />
        <StatCard 
          icon={<Target className="w-5 h-5 text-emerald-500" />} 
          label="Efficiency Score" 
          value={`${twin.productivityScore}%`} 
          trend="+8%" 
          positive={true}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Constellation Map */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold font-outfit">Behavioral Constellation</h2>
              <p className="text-muted-foreground text-sm">Real-time simulation of your mental operating system.</p>
            </div>
            <div className="flex gap-2">
              <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs text-primary font-mono">LIVE SYNC</div>
              <div className="px-3 py-1 rounded-full bg-muted border border-border/50 text-xs text-muted-foreground font-mono">V2.4.0</div>
            </div>
          </div>
          
          <ConstellationMap />

          {/* Energy/Stress Graph */}
          <Card className="glass border-border/50 overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-bold">Circadian Rhythm Modeling</CardTitle>
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis 
                      dataKey="time" 
                      stroke="#666" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                    />
                    <YAxis 
                      stroke="#666" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="energy" 
                      stroke="var(--primary)" 
                      fillOpacity={1} 
                      fill="url(#colorEnergy)" 
                      strokeWidth={3}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="stress" 
                      stroke="#f43f5e" 
                      fillOpacity={1} 
                      fill="url(#colorStress)" 
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Insights & Prediction */}
        <div className="space-y-8">
          <Card className="glass border-border/50 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-rose-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardHeader>
              <div className="flex items-center gap-2 text-rose-500 mb-1">
                <AlertCircle className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-widest">Burnout Prediction</span>
              </div>
              <CardTitle className="text-4xl font-black font-outfit">{twin.burnoutRisk}%</CardTitle>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Systemic exhaustion predicted in <span className="text-foreground font-bold">4.2 days</span> based on current workload density and recovery patterns.
              </p>
            </CardHeader>
            <CardContent>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-rose-500 shadow-[0_0_10px_#f43f5e]" 
                  initial={{ width: 0 }}
                  animate={{ width: `${twin.burnoutRisk}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </div>
              <button className="w-full mt-6 py-3 rounded-2xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 text-xs font-bold transition-all duration-300">
                INITIATE RECOVERY PROTOCOL
              </button>
            </CardContent>
          </Card>

          <InsightCards />

          <Card className="glass border-border/50">
            <CardHeader>
              <div className="flex items-center gap-2 text-primary mb-1">
                <Clock className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-widest">Digital Twin Status</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Focus Style</span>
                <span className="font-bold text-primary uppercase">{twin.focusStyle}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Sync Frequency</span>
                <span className="font-bold">Real-time</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Behavioral Model</span>
                <span className="font-bold">Nexus-LTSM-4</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend, positive }: { icon: React.ReactNode; label: string; value: string; trend: string; positive: boolean }) {
  return (
    <Card className="glass border-border/50 hover:border-primary/50 transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded-xl bg-background/50 flex items-center justify-center">
            {icon}
          </div>
          <div className={`flex items-center gap-1 text-xs font-bold ${positive ? 'text-emerald-500' : 'text-rose-500'}`}>
            {trend} <ArrowUpRight className="w-3 h-3" />
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</p>
          <p className="text-3xl font-black font-outfit">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
