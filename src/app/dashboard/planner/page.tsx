"use client";

import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Zap, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  Brain, 
  Sparkles,
  ArrowRight,
  Filter
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const SCHEDULE = [
  { time: '08:00 AM', task: 'Deep Work: Project Architecture', duration: '120m', type: 'deep', energy: 'High' },
  { time: '10:30 AM', task: 'Cognitive Recovery & Hydration', duration: '15m', type: 'recovery', energy: 'Med' },
  { time: '11:00 AM', task: 'Strategic Sync: Core Team', duration: '45m', type: 'collab', energy: 'Med' },
  { time: '12:00 PM', task: 'Metabolic Fueling (Lunch)', duration: '60m', type: 'recovery', energy: 'Low' },
  { time: '01:30 PM', task: 'Focus Sprint: Frontend Implementation', duration: '90m', type: 'deep', energy: 'Med' },
  { time: '03:15 PM', task: 'Active Recovery: Sunlight/Walk', duration: '30m', type: 'recovery', energy: 'Low' },
  { time: '04:00 PM', task: 'Administrative Overflow', duration: '60m', type: 'shallow', energy: 'Low' },
];

export default function PlannerPage() {
  const { twin } = useAppStore();

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold font-outfit">Adaptive AI Planner</h2>
          <p className="text-muted-foreground text-sm">Systemic schedule optimization based on real-time energy modeling.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="rounded-2xl gap-2">
            <Filter className="w-4 h-4" /> Constraints
          </Button>
          <Button className="rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 neon-glow-cyan gap-2">
            <Sparkles className="w-4 h-4" /> RE-OPTIMIZE SCHEDULE
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Current Plan */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="glass border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" /> Today's Optimized Path
              </CardTitle>
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">98% OPTIMIZED</Badge>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border/30">
                {SCHEDULE.map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-6 flex items-center gap-6 group hover:bg-primary/5 transition-colors"
                  >
                    <div className="w-20 text-xs font-mono text-muted-foreground">{item.time}</div>
                    
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm">{item.task}</h4>
                        <Badge className={`text-[10px] h-4 px-1.5 ${
                          item.type === 'deep' ? 'bg-primary/20 text-primary' : 
                          item.type === 'recovery' ? 'bg-emerald-500/20 text-emerald-500' : 
                          'bg-muted text-muted-foreground'
                        } border-none uppercase tracking-widest`}>
                          {item.type}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {item.duration}</span>
                        <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> {item.energy} Energy Required</span>
                      </div>
                    </div>

                    <Button variant="ghost" size="icon" className="rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                      <CheckCircle2 className="w-5 h-5 text-muted-foreground hover:text-emerald-500" />
                    </Button>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Reasoning & Logic */}
        <div className="space-y-6">
          <Card className="glass border-border/50">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Brain className="w-5 h-5 text-primary" /> System Logic
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Cognitive Clarity</span>
                  <span className="text-primary font-bold">HIGH</span>
                </div>
                <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: '85%' }} />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-background/50 border border-border/50 space-y-3">
                <h5 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <Sparkles className="w-3 h-3 text-primary" /> Reasoning Engine
                </h5>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  "We've front-loaded your project architecture because your digital twin predicts a <span className="text-foreground font-bold">15% focus decline</span> after 1:00 PM today due to limited sleep."
                </p>
                <div className="pt-2 flex items-center gap-2 text-[10px] text-primary font-bold cursor-pointer group">
                  EXPLORE MODEL <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <h5 className="text-sm font-bold">Optimization Priorities</h5>
                <div className="space-y-3">
                  <PriorityItem label="Burnout Prevention" active={true} />
                  <PriorityItem label="Deep Work Maximization" active={true} />
                  <PriorityItem label="Circadian Alignment" active={true} />
                  <PriorityItem label="Meeting Consolidation" active={false} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass border-border/50 bg-gradient-to-br from-primary/10 to-transparent">
            <CardContent className="p-6 text-center space-y-4">
              <Zap className="w-8 h-8 text-primary mx-auto" />
              <div className="space-y-1">
                <h4 className="font-bold">Focus Shield Active</h4>
                <p className="text-xs text-muted-foreground">Nexus is actively filtering notifications during deep work blocks.</p>
              </div>
              <Button size="sm" variant="outline" className="w-full rounded-xl text-xs">VIEW SHIELD LOGS</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function PriorityItem({ label, active }: { label: string; active: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-muted-foreground">{label}</span>
      <div className={`w-3 h-3 rounded-full ${active ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-muted'}`} />
    </div>
  );
}
