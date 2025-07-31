import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  User, 
  Heart, 
  Brain, 
  Shield, 
  Settings,
  Calendar,
  Mic,
  Watch,
  Globe,
  Lock,
  Smartphone,
  AlertTriangle,
  Users,
  TrendingUp,
  Star
} from "lucide-react";

const EmoPassport = () => {
  const [inputPreference, setInputPreference] = useState("voice");
  const [privacyLevel, setPrivacyLevel] = useState("private");

  const emotionalTimeline = [
    {
      date: "2024-03-15",
      mood: "Anxious",
      score: 3.2,
      trigger: "Work presentation",
      support: "Used breathing exercise, talked to Sarah",
      outcome: "Improved to 6.8 by evening"
    },
    {
      date: "2024-03-10", 
      mood: "Joyful",
      score: 8.9,
      trigger: "Family gathering",
      support: "Shared gratitude with community",
      outcome: "Sustained high mood for 3 days"
    },
    {
      date: "2024-03-05",
      mood: "Overwhelmed", 
      score: 2.1,
      trigger: "Multiple deadlines",
      support: "AI companion guided meditation",
      outcome: "Gradual recovery over 2 days"
    },
    {
      date: "2024-02-28",
      mood: "Content",
      score: 7.5,
      trigger: "Completed empathy course",
      support: "Celebrated with peer group",
      outcome: "Maintained balance"
    }
  ];

  const personalTriggers = [
    { trigger: "Public Speaking", frequency: "High", lastOccurred: "3 days ago", strategies: ["Breathing", "Grounding"] },
    { trigger: "Conflict Situations", frequency: "Medium", lastOccurred: "1 week ago", strategies: ["Active Listening", "Time-out"] },
    { trigger: "Overwhelm", frequency: "Medium", lastOccurred: "5 days ago", strategies: ["Prioritization", "Support Network"] },
    { trigger: "Isolation", frequency: "Low", lastOccurred: "2 weeks ago", strategies: ["Community Connection", "Reach Out"] }
  ];

  const safeContacts = [
    { name: "Sarah Chen", relationship: "Best Friend", response: "< 5 min", availability: "24/7", phone: "+1-555-0123" },
    { name: "Dr. Martinez", relationship: "Therapist", response: "< 30 min", availability: "9AM-6PM", phone: "+1-555-0124" },
    { name: "Mom", relationship: "Family", response: "< 2 min", availability: "Always", phone: "+1-555-0125" },
    { name: "Crisis Hotline", relationship: "Professional", response: "Immediate", availability: "24/7", phone: "988" }
  ];

  const wearableData = [
    { device: "Apple Watch", status: "Connected", lastSync: "2 min ago", metrics: ["Heart Rate", "Stress", "Sleep"] },
    { device: "Fitbit Sense", status: "Connected", lastSync: "5 min ago", metrics: ["HRV", "Activity", "Temperature"] },
    { device: "Oura Ring", status: "Offline", lastSync: "2 hours ago", metrics: ["Sleep", "Recovery", "Readiness"] }
  ];

  const languageSettings = {
    primary: "English (US)",
    secondary: ["Spanish", "Mandarin"],
    culturalContext: "Western/Mixed",
    communicationStyle: "Direct but Empathetic"
  };

  const getMoodColor = (score: number) => {
    if (score >= 7) return "text-healing";
    if (score >= 5) return "text-secondary"; 
    if (score >= 3) return "text-warning";
    return "text-destructive";
  };

  const getFrequencyColor = (frequency: string) => {
    switch (frequency) {
      case "High": return "bg-destructive";
      case "Medium": return "bg-warning";
      case "Low": return "bg-healing";
      default: return "bg-muted";
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <User className="w-8 h-8 text-primary animate-pulse" />
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              EmoPassport
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-ocean bg-clip-text text-transparent">Your Emotional Journey</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your complete emotional health timeline, preferences, and support network. 
            Private by default, empowering by design.
          </p>
        </div>

        {/* Emotional Health Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-primary/20 hover:shadow-glow-primary transition-glow">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Heart className="w-5 h-5 text-primary" />
                Current State
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-healing">7.2</div>
              <div className="text-sm text-muted-foreground">Balanced & Growing</div>
              <Progress value={72} className="mt-2 h-2" />
            </CardContent>
          </Card>

          <Card className="border-primary/20 hover:shadow-glow-primary transition-glow">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <TrendingUp className="w-5 h-5 text-healing" />
                7-Day Average
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-healing">6.8</div>
              <div className="text-sm text-muted-foreground">+0.4 from last week</div>
            </CardContent>
          </Card>

          <Card className="border-primary/20 hover:shadow-glow-primary transition-glow">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Users className="w-5 h-5 text-accent" />
                Support Used
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">23</div>
              <div className="text-sm text-muted-foreground">Times this month</div>
            </CardContent>
          </Card>

          <Card className="border-primary/20 hover:shadow-glow-primary transition-glow">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Star className="w-5 h-5 text-warning" />
                Resilience Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-warning">8.4</div>
              <div className="text-sm text-muted-foreground">Strong emotional tools</div>
            </CardContent>
          </Card>
        </div>

        {/* Emotional Timeline & Triggers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Emotional Timeline */}
          <div>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Calendar className="w-6 h-6 text-secondary" />
              Emotional Health Timeline
            </h2>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {emotionalTimeline.map((entry, index) => (
                <Card key={index} className="hover:shadow-glow-secondary transition-glow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-secondary/10 text-secondary border-secondary/20">
                            {entry.mood}
                          </Badge>
                          <span className={`font-bold ${getMoodColor(entry.score)}`}>
                            {entry.score}/10
                          </span>
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">{entry.date}</div>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div><strong>Trigger:</strong> {entry.trigger}</div>
                      <div><strong>Support:</strong> {entry.support}</div>
                      <div><strong>Outcome:</strong> {entry.outcome}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Personal Triggers */}
          <div>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-warning" />
              Personal Triggers & Strategies
            </h2>
            <div className="space-y-4">
              {personalTriggers.map((item, index) => (
                <Card key={index} className="hover:shadow-glow-warning transition-glow">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{item.trigger}</h3>
                      <Badge className={`${getFrequencyColor(item.frequency)} text-white`}>
                        {item.frequency}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground mb-2">
                      Last occurred: {item.lastOccurred}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {item.strategies.map((strategy, stratIndex) => (
                        <Badge key={stratIndex} variant="outline" className="text-xs">
                          {strategy}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Safe Contacts */}
        <div>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Shield className="w-6 h-6 text-healing" />
            Safe Contact Network
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {safeContacts.map((contact, index) => (
              <Card key={index} className="hover:shadow-glow-healing transition-glow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold">{contact.name}</h3>
                      <div className="text-sm text-muted-foreground">{contact.relationship}</div>
                    </div>
                    <Badge 
                      variant={contact.availability === "24/7" || contact.availability === "Always" ? "secondary" : "outline"}
                      className="text-xs"
                    >
                      {contact.availability}
                    </Badge>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div>Response: {contact.response}</div>
                    <div className="text-muted-foreground">{contact.phone}</div>
                  </div>
                  <Button variant="healing" size="sm" className="w-full mt-3">
                    Quick Contact
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Preferences & Settings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Preferences */}
          <Card className="bg-gradient-calm border-primary/20 shadow-glow-primary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mic className="w-6 h-6 text-primary" />
                Input Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Mood Input Style</label>
                <div className="flex gap-2">
                  <Button 
                    variant={inputPreference === "voice" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setInputPreference("voice")}
                  >
                    <Mic className="w-3 h-3 mr-1" />
                    Voice
                  </Button>
                  <Button 
                    variant={inputPreference === "text" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setInputPreference("text")}
                  >
                    Text
                  </Button>
                  <Button 
                    variant={inputPreference === "sensor" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setInputPreference("sensor")}
                  >
                    <Watch className="w-3 h-3 mr-1" />
                    Sensor
                  </Button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Privacy Level</label>
                <div className="flex gap-2">
                  <Button 
                    variant={privacyLevel === "private" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setPrivacyLevel("private")}
                  >
                    <Lock className="w-3 h-3 mr-1" />
                    Private
                  </Button>
                  <Button 
                    variant={privacyLevel === "community" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setPrivacyLevel("community")}
                  >
                    Community
                  </Button>
                  <Button 
                    variant={privacyLevel === "public" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setPrivacyLevel("public")}
                  >
                    Public
                  </Button>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <h3 className="font-semibold mb-2">Language & Culture</h3>
                <div className="space-y-2 text-sm">
                  <div>Primary: {languageSettings.primary}</div>
                  <div>Secondary: {languageSettings.secondary.join(", ")}</div>
                  <div>Cultural Context: {languageSettings.culturalContext}</div>
                  <div>Style: {languageSettings.communicationStyle}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Wearable Integration */}
          <Card className="hover:shadow-glow-secondary transition-glow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Watch className="w-6 h-6 text-secondary" />
                Wearable Integration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {wearableData.map((device, index) => (
                <div key={index} className="p-3 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4" />
                      <span className="font-medium">{device.device}</span>
                    </div>
                    <Badge 
                      variant={device.status === "Connected" ? "secondary" : "outline"}
                      className="text-xs"
                    >
                      {device.status}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground mb-2">
                    Last sync: {device.lastSync}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {device.metrics.map((metric, metricIndex) => (
                      <Badge key={metricIndex} variant="outline" className="text-xs">
                        {metric}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
              
              <Button variant="secondary" className="w-full">
                <Settings className="w-4 h-4 mr-2" />
                Manage Devices
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Privacy & Security */}
        <Card className="bg-gradient-emotion border-0 shadow-glow-accent text-primary-foreground">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="w-6 h-6" />
              Privacy & Security
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold">100%</div>
                <div className="text-sm opacity-80">Your Data Ownership</div>
              </div>
              <div>
                <div className="text-2xl font-bold">0</div>
                <div className="text-sm opacity-80">Data Sales</div>
              </div>
              <div>
                <div className="text-2xl font-bold">🔒</div>
                <div className="text-sm opacity-80">End-to-End Encryption</div>
              </div>
            </div>
            <div className="mt-4 text-center">
              <Button variant="hero" className="bg-primary-foreground/20 hover:bg-primary-foreground/30">
                <Shield className="w-4 h-4 mr-2" />
                View Privacy Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EmoPassport;