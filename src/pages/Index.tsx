import HeroSection from "@/components/HeroSection";
import EmotionRadar from "@/components/EmotionRadar";
import CoreFeatures from "@/components/CoreFeatures";
import GlobalImpact from "@/components/GlobalImpact";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import Chatbot from "@/components/Chatbot";
import { Bot, Heart } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      
      {/* Quick AI Assistant Access */}
      <section className="py-8 bg-gradient-calm">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2">
            <Heart className="w-6 h-6 text-accent animate-pulse" />
            Need Support Right Now?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our AI assistant is here 24/7 to provide emotional support, guide you through our features, 
            and help you on your wellness journey.
          </p>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" className="bg-gradient-emotion hover:opacity-90">
                <Bot className="w-5 h-5 mr-2" />
                Talk to FeelFree Assistant
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] w-[95vw] p-0">
              <Chatbot isFullscreen={true} />
            </DialogContent>
          </Dialog>
        </div>
      </section>
      
      <EmotionRadar />
      <CoreFeatures />
      <GlobalImpact />
    </div>
  );
};

export default Index;
