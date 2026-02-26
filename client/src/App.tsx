import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Pages & Components
import Home from "@/pages/Home";
import CourseDetails from "@/pages/CourseDetails";
import NotFound from "@/pages/not-found";
import { Navbar } from "@/components/Navbar";
import { AIChatWidget } from "@/components/AIChatWidget";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/course/:id" component={CourseDetails} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider delayDuration={300}>
        <div className="min-h-screen flex flex-col bg-background font-sans selection:bg-primary/30 selection:text-primary-foreground">
          <Navbar />
          <main className="flex-1 w-full">
            <Router />
          </main>
          
          {/* Global Floating AI Widget */}
          <AIChatWidget />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
