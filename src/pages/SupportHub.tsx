import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import Chatbot from "@/components/Chatbot";
import { 
  Heart, 
  MessageCircle, 
  Music, 
  Wind, 
  Shield, 
  Globe, 
  Headphones,
  Phone,
  Video,
  UserCheck,
  Bot,
  Languages
} from "lucide-react";

const SupportHub = () => {
  const supportOptions = [
    {
      category: "Talk Now",
      icon: MessageCircle,
      options: [
        { type: "Peer Listener", available: 23, wait: "< 2 min", icon: UserCheck },
        { type: "Licensed Therapist", available: 8, wait: "< 15 min", icon: Phone },
        { type: "AI Buddy", available: "∞", wait: "Instant", icon: Bot },
        { type: "Video Session", available: 12, wait: "< 5 min", icon: Video }
      ]
    },
    {
      category: "Heal Now",
      icon: Wind,
      options: [
        { type: "Instant Calm Music", tracks: 2847, icon: Music },
        { type: "Guided Breathwork", sessions: 156, icon: Wind },
        { type: "Grounding Exercises", techniques: 89, icon: Shield },
        { type: "Nature Sounds", environments: 124, icon: Headphones }
      ]
    }
  ];

  const crisisSupport = {
    active: false,
    location: "San Francisco, CA",
    responseTime: "< 3 minutes",
    responders: 4
  };

  console.log('SupportHub rendering');

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8"
         style={{ backgroundColor: 'hsl(220 25% 8%)', color: 'hsl(200 15% 95%)' }}>
      <div className="max-w-6xl mx-auto space-y-8"
           style={{ backgroundColor: 'hsl(220 22% 12%)', padding: '2rem', borderRadius: '0.75rem' }}>
        {/* Header */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-8 h-8 text-accent animate-pulse" />
            <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">
              Support Hub
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            You're <span className="bg-gradient-healing bg-clip-text text-transparent">Never Alone</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Instant access to human connection, AI support, and healing tools. 
            Your emotional well-being is our priority, 24/7.
          </p>
        </div>

        {/* Crisis Mode */}
        <Card className="border-accent/20 shadow-glow-accent bg-gradient-emotion text-primary-foreground">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-6 h-6" />
              Silent Guardian Network
              <Badge className="bg-primary-foreground/20 text-primary-foreground">
                {crisisSupport.active ? "ACTIVE" : "Standby"}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold">{crisisSupport.responseTime}</div>
                <div className="text-sm opacity-80">Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{crisisSupport.responders}</div>
                <div className="text-sm opacity-80">Nearby Responders</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">🌍</div>
                <div className="text-sm opacity-80">{crisisSupport.location}</div>
              </div>
            </div>
            <Button 
              variant="hero" 
              size="lg" 
              className="w-full bg-primary-foreground/20 hover:bg-primary-foreground/30"
            >
              <Shield className="w-5 h-5 mr-2" />
              Activate Crisis Mode
            </Button>
          </CardContent>
        </Card>

        {/* Support Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {supportOptions.map((category) => {
            const CategoryIcon = category.icon;
            return (
              <Card key={category.category} className="hover:shadow-glow-healing transition-glow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CategoryIcon className="w-6 h-6 text-healing" />
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {category.options.map((option, index) => {
                    const OptionIcon = option.icon;
                    return (
                      <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-smooth">
                        <div className="flex items-center gap-3">
                          <OptionIcon className="w-5 h-5 text-primary" />
                          <div>
                            <div className="font-medium">{option.type}</div>
                            <div className="text-sm text-muted-foreground">
                              {option.available && `${option.available} available`}
                              {option.wait && ` • ${option.wait} wait`}
                              {option.tracks && `${option.tracks} tracks`}
                              {option.sessions && `${option.sessions} sessions`}
                              {option.techniques && `${option.techniques} techniques`}
                              {option.environments && `${option.environments} environments`}
                            </div>
                          </div>
                        </div>
                        {option.type === "AI Buddy" ? (
                          <Button variant="healing" size="sm">
                            Chat Now
                          </Button>
                        ) : (
                          <Button variant="healing" size="sm">
                            Connect
                          </Button>
                        )}
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Language & Accessibility */}
        <Card className="bg-gradient-calm border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Languages className="w-6 h-6 text-primary" />
              Universal Access
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">142</div>
                <div className="text-sm text-muted-foreground">Languages Supported</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Screen Reader Compatible</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Cultural Sensitivity</div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 justify-center">
              <Button variant="outline" size="sm">Voice-Only Mode</Button>
              <Button variant="outline" size="sm">High Contrast</Button>
              <Button variant="outline" size="sm">Large Text</Button>
              <Button variant="outline" size="sm">Audio Descriptions</Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="hover:shadow-glow-primary transition-glow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-6 h-6 text-secondary" />
              Your Support Network
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span>Peer support sessions completed</span>
                <Badge className="bg-healing/10 text-healing border-healing/20">7 this month</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>People you've helped</span>
                <Badge className="bg-accent/10 text-accent border-accent/20">23 lives touched</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Healing energy shared</span>
                <Badge className="bg-primary/10 text-primary border-primary/20">1,247 karma points</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SupportHub;