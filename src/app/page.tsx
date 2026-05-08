import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Brain, Cpu, LineChart, Shield, Sparkles, Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      
      {/* Features Grid */}
      <section id="features" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-outfit mb-4">A Systemic Approach to Life.</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Nexus doesn't just track your time. It simulates your entire behavioral system using advanced AI modeling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Brain className="w-10 h-10" />}
              title="Cognitive Twin"
              description="A real-time digital replica of your focus patterns, stress levels, and cognitive endurance."
            />
            <FeatureCard 
              icon={<Cpu className="w-10 h-10" />}
              title="Burnout Predictor"
              description="Proprietary algorithms that analyze your workload density to predict exhaustion days before it hits."
            />
            <FeatureCard 
              icon={<Zap className="w-10 h-10" />}
              title="Adaptive Planning"
              description="An AI engine that dynamically restructures your schedule based on your current energy state."
            />
            <FeatureCard 
              icon={<LineChart className="w-10 h-10" />}
              title="Behavioral Simulator"
              description="Run 'what-if' scenarios to see how changing your sleep or workload impacts your long-term success."
            />
            <FeatureCard 
              icon={<Shield className="w-10 h-10" />}
              title="Wellbeing Shield"
              description="Active interventions that protect your recovery periods and prevent systemic overload."
            />
            <FeatureCard 
              icon={<Sparkles className="w-10 h-10" />}
              title="Systemic Insights"
              description="Deep-learning insights that uncover hidden patterns in your productivity and health."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border/50">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold font-outfit tracking-tighter">NEXUS</span>
          </div>
          <div className="text-sm text-muted-foreground">
            © 2026 Nexus AI. Built for Build Your Vision Hackathon.
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Twitter</a>
            <a href="#" className="hover:text-primary transition-colors">GitHub</a>
            <a href="#" className="hover:text-primary transition-colors">Docs</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-8 rounded-3xl glass hover:border-primary/50 transition-all duration-300 group">
      <div className="mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-2xl font-bold font-outfit mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}
