import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";

// Pages
import LandingPage from "@/pages/LandingPage";
import LoginPage from "@/pages/LoginPage";
import SignupPage from "@/pages/SignupPage";
import Dashboard from "@/pages/Dashboard";
import ProjectDetail from "@/pages/ProjectDetail";
import ProjectSpinUp from "@/pages/ProjectSpinUp";
import SprintPlanner from "@/pages/SprintPlanner";
import CommsHub from "@/pages/CommsHub";
import ResearchWorkspace from "@/pages/ResearchWorkspace";
import LaunchConsole from "@/pages/LaunchConsole";
import HandoverKB from "@/pages/HandoverKB";
import SupportQueue from "@/pages/SupportQueue";
import Billing from "@/pages/Billing";
import Settings from "@/pages/Settings";
import AdminDashboard from "@/pages/AdminDashboard";
import IntakeChat from "@/pages/IntakeChat";
import NotFound from "@/pages/NotFound";

// React Query client with optimal defaults
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="system" storageKey="opscrew-theme">
        <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/intake" element={<IntakeChat />} />
            
            {/* Protected routes */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
            <Route path="/project/:id/spin-up" element={<ProjectSpinUp />} />
            <Route path="/project/:id/sprint" element={<SprintPlanner />} />
            <Route path="/project/:id/comms" element={<CommsHub />} />
            <Route path="/project/:id/research" element={<ResearchWorkspace />} />
            <Route path="/project/:id/launch" element={<LaunchConsole />} />
            <Route path="/project/:id/handover" element={<HandoverKB />} />
            <Route path="/project/:id/support" element={<SupportQueue />} />
            <Route path="/billing" element={<Billing />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/admin" element={<AdminDashboard />} />
            
            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        <Toaster />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
