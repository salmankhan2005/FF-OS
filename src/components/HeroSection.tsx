import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, Heart, Globe, Zap } from "lucide-react";
import heroEarth from "@/assets/hero-earth.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-calm">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.1)_0%,transparent_50%)] animate-pulse-glow"></div>
      </div>
      
      {/* Hero image */}
      <div className="absolute inset-0 opacity-30">
        <img 
          src={heroEarth} 
          alt="Global emotional infrastructure" 
          className="w-full h-full object-cover animate-breathe"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Main headline */}
        <div className="mb-8 animate-float">
          <h1 className="text-6xl md:text-8xl font-bold bg-gradient-emotion bg-clip-text text-transparent mb-6">
            FeelFree OS
          </h1>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px bg-gradient-ocean flex-1 max-w-32"></div>
            <Globe className="w-6 h-6 text-primary animate-pulse-glow" />
            <div className="h-px bg-gradient-ocean flex-1 max-w-32"></div>
          </div>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            The world's first <span className="text-primary font-semibold">planetary-scale emotional infrastructure</span> —
            proactively detecting distress, delivering healing, and making emotional well-being a universal human right.
          </p>
        </div>

        {/* Key metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <Card className="p-4 bg-card/80 backdrop-blur-sm border-primary/20 hover:shadow-glow-primary transition-glow">
            <Brain className="w-8 h-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-primary">8B+</div>
            <div className="text-sm text-muted-foreground">People Connected</div>
          </Card>
          <Card className="p-4 bg-card/80 backdrop-blur-sm border-secondary/20 hover:shadow-glow-healing transition-glow">
            <Heart className="w-8 h-8 text-secondary mx-auto mb-2" />
            <div className="text-2xl font-bold text-secondary">24/7</div>
            <div className="text-sm text-muted-foreground">Emotional Guardian</div>
          </Card>
          <Card className="p-4 bg-card/80 backdrop-blur-sm border-healing/20 hover:shadow-glow-healing transition-glow">
            <Zap className="w-8 h-8 text-healing mx-auto mb-2" />
            <div className="text-2xl font-bold text-healing">&lt;30s</div>
            <div className="text-sm text-muted-foreground">Crisis Response</div>
          </Card>
          <Card className="p-4 bg-card/80 backdrop-blur-sm border-accent/20 hover:shadow-glow-accent transition-glow">
            <Globe className="w-8 h-8 text-accent mx-auto mb-2" />
            <div className="text-2xl font-bold text-accent">195</div>
            <div className="text-sm text-muted-foreground">Countries Active</div>
          </Card>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="hero" size="lg" className="text-lg px-8 py-6">
            <Brain className="w-5 h-5 mr-2" />
            Join the Emotional Revolution
          </Button>
          <Button variant="outline" size="lg" className="text-lg px-8 py-6 border-primary/30 hover:border-primary">
            <Globe className="w-5 h-5 mr-2" />
            Explore Global Impact
          </Button>
        </div>

        {/* Subtitle */}
        <p className="mt-8 text-muted-foreground italic">
          "Because emotional well-being isn't a luxury — it's infrastructure."
        </p>
      </div>
    </section>
  );
};

export default HeroSection;