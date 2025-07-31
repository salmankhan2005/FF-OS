import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Eye, 
  Calendar, 
  Navigation, 
  Smartphone,
  Wifi,
  Heart,
  Users,
  Clock,
  Star
} from "lucide-react";

const FeelZones = () => {
  const [viewMode, setViewMode] = useState<"map" | "ar">("map");
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  const nearbyZones = [
    {
      id: "1",
      name: "Serenity Garden Pod",
      type: "Meditation Space",
      distance: "0.2 miles",
      mood: "Calm",
      users: 12,
      rating: 4.9,
      available: true,
      features: ["Nature Sounds", "Aromatherapy", "Guided Meditation"]
    },
    {
      id: "2", 
      name: "Unity Circle",
      type: "Group Support",
      distance: "0.5 miles",
      mood: "Supportive",
      users: 8,
      rating: 4.8,
      available: true,
      features: ["Peer Support", "Safe Space", "Facilitator Present"]
    },
    {
      id: "3",
      name: "Creative Expression Hub",
      type: "Art Therapy",
      distance: "0.8 miles", 
      mood: "Inspiring",
      users: 15,
      rating: 4.7,
      available: false,
      features: ["Art Supplies", "Music Room", "Movement Space"]
    },
    {
      id: "4",
      name: "Digital Detox Sanctuary",
      type: "Tech-Free Zone",
      distance: "1.2 miles",
      mood: "Peaceful",
      users: 6,
      rating: 4.9,
      available: true,
      features: ["No Devices", "Nature Views", "Reading Materials"]
    }
  ];

  const emotionalHotspots = [
    { area: "Financial District", mood: "Stressed", intensity: 8.2, color: "warning" },
    { area: "University Campus", mood: "Anxious", intensity: 7.1, color: "accent" },
    { area: "Community Center", mood: "Uplifted", intensity: 3.2, color: "healing" },
    { area: "City Park", mood: "Calm", intensity: 2.8, color: "secondary" }
  ];

  const getMoodColor = (mood: string) => {
    switch (mood.toLowerCase()) {
      case "calm": case "peaceful": return "bg-secondary";
      case "supportive": case "uplifted": return "bg-healing";
      case "inspiring": return "bg-primary";
      case "stressed": return "bg-warning";
      case "anxious": return "bg-accent";
      default: return "bg-muted";
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <MapPin className="w-8 h-8 text-primary animate-pulse" />
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              FeelZones
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-ocean bg-clip-text text-transparent">Emotional Geography</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover nearby emotional support zones, visualize mood patterns in AR, 
            and find your perfect healing space in the real world.
          </p>
        </div>

        {/* View Mode Toggle */}
        <div className="flex justify-center">
          <div className="flex bg-muted rounded-lg p-1">
            <Button
              variant={viewMode === "map" ? "default" : "ghost"}
              onClick={() => setViewMode("map")}
              className="rounded-md"
            >
              <MapPin className="w-4 h-4 mr-2" />
              Map View
            </Button>
            <Button
              variant={viewMode === "ar" ? "default" : "ghost"}
              onClick={() => setViewMode("ar")}
              className="rounded-md"
            >
              <Eye className="w-4 h-4 mr-2" />
              AR Mode
            </Button>
          </div>
        </div>

        {viewMode === "map" ? (
          <>
            {/* Map Placeholder & Emotional Hotspots */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card className="h-96 bg-gradient-calm border-primary/20 shadow-glow-primary">
                  <CardContent className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <MapPin className="w-16 h-16 text-primary mx-auto mb-4 animate-float" />
                      <h3 className="text-xl font-semibold mb-2">Interactive Emotional Map</h3>
                      <p className="text-muted-foreground mb-4">
                        Live visualization of emotional patterns and support zones
                      </p>
                      <Button variant="hero">
                        <Navigation className="w-4 h-4 mr-2" />
                        Enable Location Services
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <Card className="h-96 overflow-y-auto">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="w-5 h-5 text-accent" />
                      Emotional Hotspots
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {emotionalHotspots.map((spot, index) => (
                      <div key={index} className="p-3 rounded-lg border border-border">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">{spot.area}</span>
                          <Badge className={`${getMoodColor(spot.mood)} text-white`}>
                            {spot.mood}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Intensity</span>
                          <span className="font-bold">{spot.intensity}/10</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-1.5 mt-1">
                          <div 
                            className={`h-1.5 rounded-full ${getMoodColor(spot.mood)}`}
                            style={{ width: `${spot.intensity * 10}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Nearby FeelZones */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-healing" />
                Nearby Support Zones
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {nearbyZones.map((zone) => (
                  <Card 
                    key={zone.id} 
                    className={`hover:shadow-glow-healing transition-glow cursor-pointer ${
                      selectedZone === zone.id ? "ring-2 ring-primary" : ""
                    } ${!zone.available ? "opacity-60" : ""}`}
                    onClick={() => setSelectedZone(zone.id)}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <Badge className={`${getMoodColor(zone.mood)} text-white`}>
                          {zone.mood}
                        </Badge>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-warning fill-current" />
                          <span className="text-xs">{zone.rating}</span>
                        </div>
                      </div>
                      <CardTitle className="text-lg">{zone.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{zone.type}</p>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-1">
                          <Navigation className="w-3 h-3" />
                          {zone.distance}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {zone.users} active
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1">
                        {zone.features.map((feature, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <Button 
                          variant={zone.available ? "healing" : "outline"} 
                          size="sm" 
                          className="flex-1"
                          disabled={!zone.available}
                        >
                          <Calendar className="w-3 h-3 mr-1" />
                          {zone.available ? "Visit" : "Full"}
                        </Button>
                        <Button variant="outline" size="sm">
                          <Heart className="w-3 h-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </>
        ) : (
          /* AR Mode */
          <Card className="h-96 bg-gradient-emotion border-0 shadow-glow-accent text-primary-foreground">
            <CardContent className="flex items-center justify-center h-full">
              <div className="text-center">
                <Smartphone className="w-16 h-16 mx-auto mb-4 animate-pulse" />
                <h3 className="text-xl font-semibold mb-2">Augmented Reality Mode</h3>
                <p className="text-primary-foreground/80 mb-4 max-w-md">
                  Point your device to see real-time emotional data overlaid on your environment.
                  Discover hidden support zones and mood patterns around you.
                </p>
                <div className="space-y-2">
                  <Button variant="hero" className="bg-primary-foreground/20 hover:bg-primary-foreground/30">
                    <Smartphone className="w-4 h-4 mr-2" />
                    Launch AR Camera
                  </Button>
                  <div className="text-sm text-primary-foreground/70">
                    Requires camera permissions
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Anonymous Check-in */}
        <Card className="bg-gradient-calm border-healing/20 shadow-glow-healing">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-6 h-6 text-healing" />
              Anonymous Check-in System
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-healing">100%</div>
                <div className="text-sm text-muted-foreground">Anonymous</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-healing">0</div>
                <div className="text-sm text-muted-foreground">Data Stored</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-healing">∞</div>
                <div className="text-sm text-muted-foreground">Privacy Protected</div>
              </div>
            </div>
            <div className="text-center">
              <Button variant="healing" size="lg">
                <Wifi className="w-5 h-5 mr-2" />
                Check Into Nearest Zone
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FeelZones;