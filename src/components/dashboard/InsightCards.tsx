"use client";

import { motion } from "framer-motion";
import { Sparkles, AlertTriangle, CheckCircle2, ArrowRight } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";

export function InsightCards() {
  const { twin } = useAppStore();

  const insights = [
    {
      type: 'warning',
      icon: <AlertTriangle className="text-amber-500" />,
      title: 'Burnout Threshold Approaching',
      description: 'Your workload density is 20% higher than your average recovery capacity. Stress accumulation predicted in 48h.',
    },
    {
      type: 'optimization',
      icon: <Sparkles className="text-primary" />,
      title: 'Peak Focus Window',
      description: 'Your digital twin shows maximum cognitive clarity between 9:00 AM and 11:30 AM. Schedule deep work here.',
    },
    {
      type: 'positive',
      icon: <CheckCircle2 className="text-emerald-500" />,
      title: 'Sleep Sync Successful',
      description: 'Systemic consistency is improving. Current sleep cycle matches 92% of your biological requirement.',
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold font-outfit">AI System Insights</h3>
        <span className="text-xs font-medium text-primary hover:underline cursor-pointer flex items-center gap-1">
          View All <ArrowRight className="w-3 h-3" />
        </span>
      </div>

      {insights.map((insight, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          <Card className="glass border-border/50 hover:border-primary/30 transition-all duration-300">
            <CardContent className="p-4 flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-background/50 flex items-center justify-center shrink-0">
                {insight.icon}
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm">{insight.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{insight.description}</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
