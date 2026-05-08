"use client";

import { useAppStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { 
  LayoutDashboard, 
  Activity, 
  Brain, 
  Zap, 
  Settings, 
  LogOut, 
  Sparkles,
  BarChart3,
  Calendar
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { icon: <LayoutDashboard className="w-5 h-5" />, label: "Overview", href: "/dashboard" },
  { icon: <Activity className="w-5 h-5" />, label: "Life Systems", href: "/dashboard/systems" },
  { icon: <Zap className="w-5 h-5" />, label: "Simulations", href: "/dashboard/simulations" },
  { icon: <Calendar className="w-5 h-5" />, label: "Adaptive Planner", href: "/dashboard/planner" },
  { icon: <Sparkles className="w-5 h-5" />, label: "AI Insights", href: "/dashboard/insights" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isOnboarded, reset } = useAppStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isOnboarded) {
      router.push("/onboarding");
    }
  }, [isOnboarded, router]);

  if (!isOnboarded) return null;

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 border-r border-border/50 bg-background/50 backdrop-blur-xl flex flex-col z-20">
        <div className="p-8 flex items-center gap-3">
          <Zap className="w-8 h-8 text-primary fill-primary/20" />
          <span className="text-2xl font-bold tracking-tighter font-outfit text-glow-cyan">NEXUS</span>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href}>
              <div className={`
                flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group
                ${pathname === item.href 
                  ? 'bg-primary/10 text-primary border border-primary/20' 
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'}
              `}>
                <div className={`${pathname === item.href ? 'text-primary' : 'group-hover:text-primary'} transition-colors`}>
                  {item.icon}
                </div>
                <span className="font-medium">{item.label}</span>
              </div>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-border/50 space-y-2">
          <Button variant="ghost" className="w-full justify-start rounded-2xl gap-3 text-muted-foreground">
            <Settings className="w-5 h-5" /> Settings
          </Button>
          <Button 
            variant="ghost" 
            onClick={() => { reset(); router.push("/"); }}
            className="w-full justify-start rounded-2xl gap-3 text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut className="w-5 h-5" /> Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        {/* Top Header */}
        <header className="sticky top-0 z-10 px-8 py-4 bg-background/50 backdrop-blur-md border-b border-border/50 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-medium text-muted-foreground">Operational State</h2>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-lg font-bold font-outfit">Digital Twin Active</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 rounded-full glass border-border/50 flex items-center gap-3">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-background bg-primary/20" />
                ))}
              </div>
              <span className="text-xs font-medium text-muted-foreground">3 System Alerts</span>
            </div>
          </div>
        </header>

        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
