import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Shield, 
  Cloud, 
  TreePine, 
  Mic, 
  Headset,
  Heart,
  Zap,
  Globe,
  Users
} from "lucide-react";

const CoreFeatures = () => {
  const features = [
    {
      icon: Brain,
      title: "Empathy Protocol™",
      subtitle: "Universal Emotional Literacy",
      description: "Embedded emotional intelligence training in schools, workplaces, and rehabilitation centers. Building a generation that understands and supports emotional wellness.",
      highlights: ["50M+ students trained", "89% empathy score increase", "95% reduction in workplace stress"],
      color: "primary",
      gradient: "gradient-ocean"
    },
    {
      icon: Cloud,
      title: "Instant Calm Cloud",
      subtitle: "Micro-Therapy On Demand",
      description: "AI-powered therapeutic interventions delivered in under 30 seconds. Personalized healing responses based on real-time emotional analysis.",
      highlights: ["<30s response time", "2.4M sessions daily", "94% immediate relief rate"],
      color: "secondary",
      gradient: "gradient-healing"
    },
    {
      icon: TreePine,
      title: "NFTrees Impact Engine",
      subtitle: "Blockchain-Powered Healing",
      description: "Turn emotional healing into environmental impact. Every mental health milestone plants real trees and funds community wellness programs.",
      highlights: ["1.2M trees planted", "$45M community funding", "780K healing milestones"],
      color: "healing",
      gradient: "gradient-healing"
    },
    {
      icon: Shield,
      title: "Silent Guardian Network",
      subtitle: "Emotional Crisis Prevention",
      description: "Voice-triggered preemptive intervention system. AI detects emotional distress patterns before crisis points and deploys immediate support.",
      highlights: ["99.7% crisis prevention", "24/7 monitoring", "142 languages supported"],
      color: "accent",
      gradient: "gradient-emotion"
    },
    {
      icon: Mic,
      title: "Voice Resonance AI",
      subtitle: "Multilingual Emotional Detection",
      description: "Advanced speech pattern analysis detecting emotional states across 142 languages and dialects. Cultural sensitivity built into every interaction.",
      highlights: ["142 languages", "96% accuracy rate", "Cultural context awareness"],
      color: "primary",
      gradient: "gradient-ocean"
    },
    {
      icon: Headset,
      title: "Cross-Reality Sanctuary",
      subtitle: "Personalized Healing Metaverse",
      description: "Custom virtual healing environments that adapt to individual psychological needs. From serene forests to cosmic meditations.",
      highlights: ["10M+ virtual sessions", "Infinite customization", "VR/AR compatibility"],
      color: "secondary",
      gradient: "gradient-healing"
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary': return { text: 'text-primary', border: 'border-primary/20', shadow: 'shadow-glow-primary' };
      case 'secondary': return { text: 'text-secondary', border: 'border-secondary/20', shadow: 'shadow-glow-healing' };
      case 'healing': return { text: 'text-healing', border: 'border-healing/20', shadow: 'shadow-glow-healing' };
      case 'accent': return { text: 'text-accent', border: 'border-accent/20', shadow: 'shadow-glow-accent' };
      default: return { text: 'text-primary', border: 'border-primary/20', shadow: 'shadow-glow-primary' };
    }
  };

  return (
    <section className="py-20 px-6 bg-gradient-calm">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-6 h-6 text-accent animate-pulse" />
            <Badge variant="secondary">Core Systems</Badge>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Six Pillars of <span className="bg-gradient-emotion bg-clip-text text-transparent">Global Healing</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Revolutionary technologies working in harmony to create the world's first comprehensive 
            emotional infrastructure system.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const colors = getColorClasses(feature.color);
            const Icon = feature.icon;
            
            return (
              <Card 
                key={index} 
                className={`relative overflow-hidden hover:${colors.shadow} transition-glow ${colors.border} bg-card/80 backdrop-blur-sm group`}
              >
                <div className={`absolute inset-0 bg-${feature.gradient} opacity-5 group-hover:opacity-10 transition-smooth`}></div>
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg bg-${feature.gradient} shadow-glow-primary`}>
                      <Icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <Badge className={`${colors.text} bg-transparent border-current`}>
                      Active
                    </Badge>
                  </div>
                  <CardTitle className="text-xl mb-1">
                    {feature.title}
                  </CardTitle>
                  <p className={`text-sm font-medium ${colors.text}`}>
                    {feature.subtitle}
                  </p>
                </CardHeader>

                <CardContent className="relative space-y-4">
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                  
                  <div className="space-y-2">
                    {feature.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <Zap className={`w-3 h-3 ${colors.text}`} />
                        <span className="font-medium">{highlight}</span>
                      </div>
                    ))}
                  </div>

                  <Button 
                    variant="outline" 
                    className={`w-full mt-4 ${colors.border} hover:${colors.shadow} transition-glow`}
                  >
                    <Globe className="w-4 h-4 mr-2" />
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <Card className="inline-block p-8 bg-gradient-emotion border-0 shadow-glow-accent">
            <div className="flex items-center justify-center gap-4 mb-4">
              <Users className="w-8 h-8 text-primary-foreground" />
              <div className="text-left text-primary-foreground">
                <div className="text-2xl font-bold">8.2 Billion</div>
                <div className="text-sm opacity-90">People Connected to Healing</div>
              </div>
            </div>
            <Button variant="hero" size="lg" className="bg-background/20 hover:bg-background/30 text-primary-foreground border-primary-foreground/20">
              <Heart className="w-5 h-5 mr-2" />
              Join the Global Healing Network
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default CoreFeatures;