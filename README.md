# Nexus AI - Digital Twin OS

Nexus is a production-quality AI platform built for the **Build Your Vision Hackathon 2026**. It serves as a digital twin operating system for human productivity, focus, and wellbeing.

## 🚀 Vision
Most productivity tools only track tasks. Nexus creates a dynamic **digital twin** of a user’s life system — modeling energy, workload, focus, stress, and burnout risk in real time.

## ✨ Key Features
- **Cinematic Landing Page**: High-end futuristic introduction.
- **Digital Twin Creation Engine**: Multi-step onboarding to initialize your behavioral profile.
- **Life Systems Dashboard**: Real-time visualization of your operational state.
- **Cognitive Constellation Map**: Animated SVG-based visualization of mental states (Stress, Focus, Motivation).
- **Burnout Prediction Engine**: Predictive algorithms to prevent systemic exhaustion.
- **Productivity Simulation Engine**: "What-if" scenarios for schedule and habit changes.
- **Adaptive AI Planner**: Dynamically optimized schedules based on energy modeling.
- **Demo Mode**: Instant access to specialized profiles (Founder, Student, Burnout-Risk).

## 🛠️ Tech Stack
- **Frontend**: Next.js 15, TypeScript, Tailwind CSS
- **Animations**: Framer Motion
- **Visualizations**: Recharts, SVG/Canvas
- **AI**: Gemini 1.5 Flash API (with fallback logic)
- **State Management**: Zustand (Persisted)
- **UI Components**: shadcn/ui

## 📦 Setup & Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/mihika-3159/Nexus-AI.git
   cd Nexus-AI
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file from `.env.example` and add your Gemini API key:
   ```bash
   cp .env.example .env
   ```

4. **Run development server**:
   ```bash
   npm run dev
   ```

## 🧠 AI Usage
Nexus uses the **Gemini API** to generate personalized insights, optimize schedules, and analyze behavioral patterns. If no API key is provided, the system seamlessly transitions to a robust fallback logic to ensure the platform remains fully functional for the demo.

## 🏆 Hackathon Details
- **Project**: Nexus AI
- **Category**: Human Performance & Wellbeing
- **Submission**: Build Your Vision Hackathon 2026
