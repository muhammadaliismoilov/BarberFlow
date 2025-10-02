import { useState } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Users, Calendar, Briefcase, FileText } from "lucide-react";
import Dashboard from "@/pages/Dashboard";
import Customers from "@/pages/Customers";
import Queue from "@/pages/Queue";
import Services from "@/pages/Services";
import Reports from "@/pages/Reports";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/customers" component={Customers} />
      <Route path="/queue" component={Queue} />
      <Route path="/services" component={Services} />
      <Route path="/reports" component={Reports} />
    </Switch>
  );
}

function App() {
  const [location, setLocation] = useLocation();

  const navItems = [
    { path: "/", label: "Hisobot", icon: LayoutDashboard, testId: "nav-dashboard" },
    { path: "/customers", label: "Mijozlar", icon: Users, testId: "nav-customers" },
    { path: "/queue", label: "Navbat", icon: Calendar, testId: "nav-queue" },
    { path: "/services", label: "Xizmatlar", icon: Briefcase, testId: "nav-services" },
    { path: "/reports", label: "Hisobotlar", icon: FileText, testId: "nav-reports" },
  ];

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="flex h-screen w-full flex-col">
          <header className="border-b bg-card">
            <div className="flex items-center gap-2 p-2 overflow-x-auto">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location === item.path;
                return (
                  <Button
                    key={item.path}
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setLocation(item.path)}
                    data-testid={item.testId}
                    className="flex items-center gap-2 whitespace-nowrap"
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{item.label}</span>
                  </Button>
                );
              })}
            </div>
          </header>
          <main className="flex-1 overflow-auto">
            <Router />
          </main>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
