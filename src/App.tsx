import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import SupportHub from "./pages/SupportHub";
import FeelZones from "./pages/FeelZones";
import EmpathyProtocol from "./pages/EmpathyProtocol";
import ImpactWallet from "./pages/ImpactWallet";
import VirtualSanctuary from "./pages/VirtualSanctuary";
import EmoPassport from "./pages/EmoPassport";
import NotFound from "./pages/NotFound";
import Navigation from "./components/Navigation";
import BottomNavigation from "./components/BottomNavigation";
import GlobalChatbot from "./components/GlobalChatbot";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="min-h-screen bg-background">
          <Navigation />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/support" element={<SupportHub />} />
              <Route path="/feelzones" element={<FeelZones />} />
              <Route path="/learn" element={<EmpathyProtocol />} />
              <Route path="/impact" element={<ImpactWallet />} />
              <Route path="/sanctuary" element={<VirtualSanctuary />} />
              <Route path="/profile" element={<EmoPassport />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <BottomNavigation />
          <GlobalChatbot />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
