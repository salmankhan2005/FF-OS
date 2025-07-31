import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Building, 
  Headset, 
  Users, 
  UserPlus,
  Palette,
  Settings,
  Play,
  Eye,
  Heart,
  Sparkles,
  TreePine,
  Waves,
  Mountain,
  Star
} from "lucide-react";

const VirtualSanctuary = () => {
  const [selectedEnvironment, setSelectedEnvironment] = useState("forest");
  const [viewMode, setViewMode] = useState<"2D" | "AR" | "VR">("2D");
  const [isPrivate, setIsPrivate] = useState(true);

  const environments = [
    {
      id: "forest",
      name: "Enchanted Forest",
      description: "Ancient trees with soft sunlight filtering through leaves",
      mood: "Peaceful",
      icon: TreePine,
      users: 1247,
      image: "🌲",
      features: ["Nature Sounds", "Gentle Breeze", "Bird Songs"]
    },
    {
      id: "ocean",
      name: "Tranquil Beach",
      description: "Endless ocean waves with warm sand beneath your feet",
      mood: "Calming",
      icon: Waves,
      users: 892,
      image: "🌊",
      features: ["Wave Sounds", "Sea Breeze", "Sunset Views"]
    },
    {
      id: "mountain",
      name: "Serene Peak",
      description: "Majestic mountain vista with crisp clean air",
      mood: "Inspiring",
      icon: Mountain,
      users: 567,
      image: "⛰️",
      features: ["Mountain Air", "Panoramic Views", "Soft Wind"]
    },
    {
      id: "cosmic",
      name: "Cosmic Garden",
      description: "Floating among stars with ethereal energy flows",
      mood: "Transcendent",
      icon: Star,
      users: 334,
      image: "✨",
      features: ["Ambient Energy", "Floating Elements", "Cosmic Sounds"]
    }
  ];

  const activeVisitors = [
    { name: "Dr. Sarah Chen", role: "Therapist", avatar: "👩‍⚕️", status: "Available", specialty: "Anxiety Support" },
    { name: "Marcus", role: "Peer Supporter", avatar: "👨‍🦱", status: "In Session", specialty: "Grief Counseling" },
    { name: "AI Companion Luna", role: "Co-regulator", avatar: "🤖", status: "Always Available", specialty: "24/7 Support" },
    { name: "Emma Rodriguez", role: "Friend", avatar: "👩‍🎨", status: "Available", specialty: "Creative Healing" }
  ];

  const customizationOptions = [
    {
      category: "Lighting",
      options: ["Golden Hour", "Soft Moonlight", "Aurora Borealis", "Warm Candlelight"]
    },
    {
      category: "Sounds",
      options: ["Nature Symphony", "Meditation Bells", "White Noise", "Complete Silence"]
    },
    {
      category: "Weather",
      options: ["Gentle Rain", "Light Snow", "Warm Breeze", "Clear Skies"]
    },
    {
      category: "Elements",
      options: ["Flowing Water", "Floating Crystals", "Healing Orbs", "Energy Patterns"]
    }
  ];

  const getEnvironmentIcon = (id: string) => {
    const env = environments.find(e => e.id === id);
    return env ? env.icon : TreePine;
  };

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Building className="w-8 h-8 text-secondary animate-float" />
            <Badge variant="secondary" className="bg-secondary/10 text-secondary border-secondary/20">
              Virtual Sanctuary
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-healing bg-clip-text text-transparent">Your Emotional Safe Space</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Build and customize your perfect healing environment. Connect with supporters, 
            find inner peace, and experience emotional wellness in immersive reality.
          </p>
        </div>

        {/* View Mode Selector */}
        <div className="flex justify-center">
          <div className="flex bg-muted rounded-lg p-1">
            <Button
              variant={viewMode === "2D" ? "default" : "ghost"}
              onClick={() => setViewMode("2D")}
              className="rounded-md"
            >
              <Eye className="w-4 h-4 mr-2" />
              2D Mode
            </Button>
            <Button
              variant={viewMode === "AR" ? "default" : "ghost"}
              onClick={() => setViewMode("AR")}
              className="rounded-md"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              AR Mode
            </Button>
            <Button
              variant={viewMode === "VR" ? "default" : "ghost"}
              onClick={() => setViewMode("VR")}
              className="rounded-md"
            >
              <Headset className="w-4 h-4 mr-2" />
              VR Mode
            </Button>
          </div>
        </div>

        {/* Main Sanctuary View */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Environment Showcase */}
          <div className="lg:col-span-2">
            <Card className="h-96 bg-gradient-healing border-secondary/20 shadow-glow-healing overflow-hidden">
              <div className="h-full relative">
                {/* Selected Environment Display */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-4 animate-float">
                      {environments.find(e => e.id === selectedEnvironment)?.image}
                    </div>
                    <h3 className="text-2xl font-bold text-secondary mb-2">
                      {environments.find(e => e.id === selectedEnvironment)?.name}
                    </h3>
                    <p className="text-secondary/80 mb-4 max-w-md">
                      {environments.find(e => e.id === selectedEnvironment)?.description}
                    </p>
                    <div className="flex gap-2 justify-center">
                      <Button variant="healing">
                        <Play className="w-4 h-4 mr-2" />
                        Enter Sanctuary
                      </Button>
                      <Button variant="outline" className="border-secondary/30">
                        <Settings className="w-4 h-4 mr-2" />
                        Customize
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Privacy Toggle */}
                <div className="absolute top-4 right-4">
                  <Button
                    variant={isPrivate ? "secondary" : "outline"}
                    size="sm"
                    onClick={() => setIsPrivate(!isPrivate)}
                  >
                    {isPrivate ? "Private" : "Open"}
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Current Visitors */}
          <div>
            <Card className="h-96 overflow-y-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-accent" />
                  Active Visitors
                  <Badge className="bg-accent/10 text-accent border-accent/20">
                    {activeVisitors.length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {activeVisitors.map((visitor, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-smooth">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{visitor.avatar}</div>
                      <div>
                        <div className="font-medium">{visitor.name}</div>
                        <div className="text-xs text-muted-foreground">{visitor.role}</div>
                        <div className="text-xs text-secondary">{visitor.specialty}</div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <Badge 
                        variant={visitor.status === "Available" ? "secondary" : "outline"}
                        className="text-xs"
                      >
                        {visitor.status}
                      </Badge>
                      {visitor.status === "Available" && (
                        <Button variant="ghost" size="sm">
                          <UserPlus className="w-3 h-3" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Environment Selection */}
        <div>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Palette className="w-6 h-6 text-primary" />
            Choose Your Environment
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {environments.map((env) => {
              const Icon = env.icon;
              return (
                <Card 
                  key={env.id}
                  className={`cursor-pointer transition-glow hover:shadow-glow-healing ${
                    selectedEnvironment === env.id ? "ring-2 ring-secondary shadow-glow-healing" : ""
                  }`}
                  onClick={() => setSelectedEnvironment(env.id)}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div className="text-3xl">{env.image}</div>
                      <Badge className="bg-secondary/10 text-secondary border-secondary/20">
                        {env.mood}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{env.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{env.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {env.users} users
                        </span>
                        <span className="text-secondary">Active now</span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1">
                        {env.features.map((feature, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Customization Panel */}
        <Card className="bg-gradient-calm border-primary/20 shadow-glow-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="w-6 h-6 text-primary" />
              Personalization Options
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {customizationOptions.map((category, index) => (
                <div key={index}>
                  <h3 className="font-semibold mb-3">{category.category}</h3>
                  <div className="space-y-2">
                    {category.options.map((option, optIndex) => (
                      <Button 
                        key={optIndex}
                        variant="outline" 
                        size="sm" 
                        className="w-full justify-start text-sm"
                      >
                        {option}
                      </Button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Sanctuary Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="hover:shadow-glow-primary transition-glow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-accent" />
                AI Co-Regulator
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Advanced AI that adapts to your emotional state and provides real-time support 
                through breathing guidance, grounding exercises, and compassionate conversation.
              </p>
              <Button variant="accent" size="sm" className="w-full">
                Activate AI Support
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-glow-secondary transition-glow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-secondary" />
                Invite Support Network
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Safely invite trusted friends, family members, or professional therapists 
                to join your sanctuary for guided healing sessions.
              </p>
              <Button variant="secondary" size="sm" className="w-full">
                Send Invitations
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-glow-healing transition-glow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Headset className="w-5 h-5 text-healing" />
                VR/AR Compatible
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Experience your sanctuary in full immersion with VR headsets or overlay 
                elements in your real space with AR technology.
              </p>
              <Button variant="healing" size="sm" className="w-full">
                Enable Immersion
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default VirtualSanctuary;