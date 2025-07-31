import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Activity, MapPin, TrendingUp, Users } from "lucide-react";

const EmotionRadar = () => {
  const emotionalZones = [
    { id: 1, location: "New York City", mood: "Stressed", intensity: 7.2, population: "8.3M", color: "bg-warning" },
    { id: 2, location: "Tokyo", mood: "Calm", intensity: 4.1, population: "13.9M", color: "bg-healing" },
    { id: 3, location: "London", mood: "Anxious", intensity: 6.8, population: "9M", color: "bg-accent" },
    { id: 4, location: "São Paulo", mood: "Energetic", intensity: 8.5, population: "12.3M", color: "bg-primary" },
    { id: 5, location: "Mumbai", mood: "Hopeful", intensity: 6.2, population: "20.4M", color: "bg-secondary" },
    { id: 6, location: "Sydney", mood: "Content", intensity: 3.9, population: "5.3M", color: "bg-healing" },
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Activity className="w-6 h-6 text-primary animate-pulse" />
            <Badge variant="secondary" className="text-sm">Live Global Data</Badge>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            EmotionRadar<span className="text-primary">™</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real-time emotional heatmaps across the planet. See how humanity feels, where support is needed, 
            and watch healing spread through communities in living color.
          </p>
        </div>

        {/* Global overview */}
        <Card className="mb-8 bg-gradient-calm border-primary/20 shadow-glow-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Global Emotional Pulse
              <Badge className="ml-auto bg-healing text-healing-foreground">Live</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">6.2B</div>
                <div className="text-sm text-muted-foreground">Active Sensors</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary mb-1">142K</div>
                <div className="text-sm text-muted-foreground">Interventions Today</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-healing mb-1">94%</div>
                <div className="text-sm text-muted-foreground">Positive Outcomes</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-1">7.1</div>
                <div className="text-sm text-muted-foreground">Global Wellness Score</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Live city data */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {emotionalZones.map((zone) => (
            <Card key={zone.id} className="relative overflow-hidden hover:shadow-glow-primary transition-glow">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="font-semibold">{zone.location}</span>
                  </div>
                  <Badge className={`${zone.color} text-white`}>
                    {zone.mood}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Intensity</span>
                    <span className="font-bold">{zone.intensity}/10</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${zone.color} animate-pulse`}
                      style={{ width: `${zone.intensity * 10}%` }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {zone.population}
                    </span>
                    <span className="text-healing flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      +2.3% today
                    </span>
                  </div>
                </div>
              </CardContent>
              
              {/* Pulse animation overlay */}
              <div className="absolute inset-0 border-2 border-transparent animate-pulse-glow rounded-lg"></div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="emotion" size="lg">
            <Activity className="w-5 h-5 mr-2" />
            Access Full Emotional Atlas
          </Button>
        </div>
      </div>
    </section>
  );
};

export default EmotionRadar;