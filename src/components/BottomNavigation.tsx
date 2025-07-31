import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Activity, 
  Mic, 
  WifiOff, 
  MessageCircle,
  AlertTriangle,
  Heart
} from "lucide-react";

const BottomNavigation = () => {
  const [moodLevel, setMoodLevel] = useState(7.2);
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [sosActive, setSosActive] = useState(false);

  const handleSOSActivation = () => {
    setSosActive(true);
    // Simulate SOS activation
    setTimeout(() => setSosActive(false), 3000);
  };

  return (
    <>
      {/* Floating SOS Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          variant={sosActive ? "destructive" : "emotion"}
          size="icon"
          className={`w-16 h-16 rounded-full shadow-glow-accent ${
            sosActive ? "animate-pulse-glow" : "animate-float"
          }`}
          onClick={handleSOSActivation}
        >
          {sosActive ? (
            <AlertTriangle className="w-8 h-8" />
          ) : (
            <Shield className="w-8 h-8" />
          )}
        </Button>
        {sosActive && (
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
            <Badge className="bg-destructive text-destructive-foreground animate-pulse">
              Silent Guardian Activated
            </Badge>
          </div>
        )}
      </div>

      {/* Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 lg:left-80 z-40">
        <Card className="m-4 mb-6 bg-card/95 backdrop-blur-sm border-primary/20 shadow-glow-primary">
          <div className="p-4">
            <div className="flex items-center justify-between">
              {/* Real-time Mood Tracker */}
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gradient-emotion p-1 animate-pulse">
                    <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                      <Activity className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <Badge className="absolute -top-2 -right-2 bg-healing text-healing-foreground text-xs">
                    {moodLevel}
                  </Badge>
                </div>
                <div className="text-sm">
                  <div className="font-medium">Emotional State</div>
                  <div className="text-muted-foreground">Balanced & Growing</div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex items-center gap-2">
                {/* Voice Log */}
                <Button variant="ghost" size="icon" className="relative">
                  <Mic className="w-4 h-4" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                </Button>

                {/* Daily Check-in */}
                <Button variant="ghost" size="icon">
                  <MessageCircle className="w-4 h-4" />
                </Button>

                {/* Offline Mode Toggle */}
                <Button 
                  variant={isOfflineMode ? "default" : "ghost"} 
                  size="icon"
                  onClick={() => setIsOfflineMode(!isOfflineMode)}
                >
                  <WifiOff className="w-4 h-4" />
                </Button>

                {/* Quick Support */}
                <Button variant="healing" size="icon">
                  <Heart className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Daily Reminder */}
            <div className="mt-3 pt-3 border-t border-border">
              <div className="text-xs text-muted-foreground text-center">
                💙 Remember: You've helped 3 people today. Your emotional wellness matters.
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Content Spacer */}
      <div className="h-32"></div>
    </>
  );
};

export default BottomNavigation;