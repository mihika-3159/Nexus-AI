"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 backdrop-blur-md bg-background/50 border-b border-border/50"
    >
      <div className="flex items-center gap-2">
        <Zap className="w-8 h-8 text-primary fill-primary/20" />
        <span className="text-2xl font-bold tracking-tighter font-outfit text-glow-cyan">NEXUS</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
        <Link href="#features" className="hover:text-primary transition-colors">Systems</Link>
        <Link href="#intelligence" className="hover:text-primary transition-colors">Intelligence</Link>
        <Link href="#simulations" className="hover:text-primary transition-colors">Simulations</Link>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" className="hidden sm:inline-flex text-muted-foreground hover:text-primary">
          Log In
        </Button>
        <Link href="/onboarding">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 neon-glow-cyan">
            Initialize Twin
          </Button>
        </Link>
      </div>
    </motion.nav>
  );
}
