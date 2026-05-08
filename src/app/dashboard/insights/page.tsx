"use client";

import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Sparkles, 
  Brain, 
  Zap, 
  Activity, 
  TrendingUp, 
  Clock,
  ArrowRight,
  MessageSquare,
  Shield,
  Lightbulb
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function InsightsPage() {
  const { twin } = useAppStore();

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h2 className="text-3xl font-bold font-outfit">Behavioral Insights</h2>
        <p className="text-muted-foreground text-sm">Deep learning analysis of your systemic operational patterns.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <InsightGroup 
            title="Focus & Productivity" 
            icon={<Zap className="w-5 h-5 text-primary" />}
            insights={[
              {
                title: "Cognitive Decay Pattern",
                description: "Your focus quality drops significantly after 90 minutes of continuous deep work. We suggest a 5-minute micro-break every 50 minutes.",
                impact: "High",
                type: "optimization"
              },
              {
                title: "Context Switching Overhead",
                description: "Switching between design and coding tasks increases your cognitive load by 25%. Batching these tasks would save 45m daily.",
                impact: "Med",
                type: "warning"
              }
            ]}
          />

          <InsightGroup 
            title="Energy & Wellbeing" 
            icon={<Activity className="w-5 h-5 text-emerald-500" />}
            insights={[
              {
                title: "Sleep-Stress Correlation",
                description: "Days with < 6.5h sleep correlate with 40% higher cortisol accumulation by 4 PM.",
                impact: "Critical",
                type: "warning"
              },
              {
                title: "Recovery Efficiency",
                description: "Your digital twin recovers 3x faster during active rest (walking) compared to passive rest (scrolling).",
                impact: "High",
                type: "positive"
              }
            ]}
          />

          <Card className="glass border-border/50 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Brain className="w-5 h-5 text-primary" /> Long-term Behavioral Model
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Nexus has modeled your behavior over the last 30 days. Your "Systemic Consistency" is currently at <span className="text-foreground font-bold">84%</span>. Maintaining this for another 10 days will likely reset your baseline stress threshold.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-background/50 border border-border/50 text-center space-y-1">
                  <div className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Resilience</div>
                  <div className="text-xl font-bold text-primary">8.4/10</div>
                </div>
                <div className="p-4 rounded-2xl bg-background/50 border border-border/50 text-center space-y-1">
                  <div className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Adaptability</div>
                  <div className="text-xl font-bold text-primary">7.2/10</div>
                </div>
                <div className="p-4 rounded-2xl bg-background/50 border border-border/50 text-center space-y-1">
                  <div className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Recovery</div>
                  <div className="text-xl font-bold text-primary">9.1/10</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="glass border-border/50">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-500" /> Strategic Tips
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <TipItem text="Block 2:00 PM - 3:00 PM for 'Shallow Work' to align with your natural energy dip." />
              <TipItem text="Increase protein intake during lunch to mitigate the afternoon cognitive slump." />
              <TipItem text="Shift complex problem solving to 10:00 AM for maximum neural synchronization." />
            </CardContent>
          </Card>

          <Card className="glass border-border/50 relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardContent className="p-6 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-bold">Ask Nexus AI</h4>
              <p className="text-xs text-muted-foreground">Get deep-dive answers about your behavioral patterns.</p>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="How can I reduce morning stress?" 
                  className="w-full bg-background/50 border border-border/50 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-primary/50"
                />
                <ArrowRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass border-border/50 bg-emerald-500/5">
            <CardContent className="p-6 space-y-4 text-center">
              <Shield className="w-8 h-8 text-emerald-500 mx-auto" />
              <h4 className="font-bold">Recovery Mode Recommended</h4>
              <p className="text-xs text-muted-foreground">Your digital twin shows early signs of neural fatigue. We recommend a "Tech-Free Hour" before sleep.</p>
              <Button size="sm" className="w-full rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white border-none">ENABLE RECOVERY</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function InsightGroup({ title, icon, insights }: { title: string; icon: React.ReactNode; insights: any[] }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        {icon}
        <h3 className="text-xl font-bold font-outfit">{title}</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="glass border-border/50 h-full hover:border-primary/30 transition-all group">
              <CardContent className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <Badge variant="outline" className={`text-[10px] ${
                    insight.type === 'optimization' ? 'text-primary border-primary/20' : 
                    insight.type === 'warning' ? 'text-rose-500 border-rose-500/20' : 
                    'text-emerald-500 border-emerald-500/20'
                  }`}>
                    {insight.type.toUpperCase()}
                  </Badge>
                  <span className="text-[10px] font-bold text-muted-foreground">IMPACT: {insight.impact}</span>
                </div>
                <h4 className="font-bold group-hover:text-primary transition-colors">{insight.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{insight.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TipItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-xl bg-background/30 border border-border/20">
      <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
      <p className="text-xs text-muted-foreground leading-relaxed">{text}</p>
    </div>
  );
}
