import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Leaf, 
  School, 
  Building, 
  Heart,
  TrendingUp,
  Users,
  DollarSign,
  Globe
} from "lucide-react";

const GlobalImpact = () => {
  const impactStats = [
    {
      icon: Users,
      title: "Lives Transformed",
      value: "847M",
      change: "+12% this month",
      description: "People who experienced measurable improvement in emotional well-being"
    },
    {
      icon: Leaf,
      title: "Trees Planted",
      value: "1.2M",
      change: "+45K this week",
      description: "Real environmental impact from healing milestones achieved"
    },
    {
      icon: DollarSign,
      title: "Community Investment",
      value: "$45M",
      change: "+$2.3M this month",
      description: "Direct funding to underserved communities for wellness programs"
    },
    {
      icon: School,
      title: "Educational Institutions",
      value: "12.4K",
      change: "+127 this month",
      description: "Schools implementing Empathy Protocol™ curriculum worldwide"
    }
  ];

  const globalReach = [
    { region: "North America", coverage: 94, population: "579M", color: "primary" },
    { region: "Europe", coverage: 91, population: "747M", color: "secondary" },
    { region: "Asia", coverage: 87, population: "4.6B", color: "healing" },
    { region: "Africa", coverage: 76, population: "1.4B", color: "accent" },
    { region: "South America", coverage: 83, population: "434M", color: "primary" },
    { region: "Oceania", coverage: 89, population: "45M", color: "secondary" }
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Globe className="w-6 h-6 text-healing animate-float" />
            <Badge variant="secondary" className="bg-healing/10 text-healing border-healing/20">
              Real-Time Impact
            </Badge>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Measuring <span className="bg-gradient-healing bg-clip-text text-transparent">Planetary Healing</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Every interaction, every moment of healing, every life transformed creates ripples 
            that change our world. See the measurable impact of global emotional infrastructure.
          </p>
        </div>

        {/* Impact Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {impactStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card 
                key={index}
                className="relative overflow-hidden hover:shadow-glow-healing transition-glow border-healing/20 bg-card/80 backdrop-blur-sm group"
              >
                <div className="absolute inset-0 bg-gradient-healing opacity-5 group-hover:opacity-10 transition-smooth"></div>
                
                <CardHeader className="relative pb-2">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-5 h-5 text-healing" />
                    <Badge className="text-xs bg-healing/10 text-healing border-healing/20">
                      Live
                    </Badge>
                  </div>
                  <CardTitle className="text-lg text-healing">
                    {stat.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative">
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="flex items-center gap-1 text-sm text-healing mb-3">
                    <TrendingUp className="w-3 h-3" />
                    {stat.change}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {stat.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Global Coverage */}
        <Card className="mb-16 bg-gradient-calm border-primary/20 shadow-glow-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-center justify-center">
              <Globe className="w-6 h-6 text-primary" />
              Global Coverage by Region
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {globalReach.map((region, index) => (
                <div key={index} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{region.region}</span>
                    <span className="text-sm text-muted-foreground">{region.population}</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Coverage</span>
                      <span className="font-bold">{region.coverage}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full bg-${region.color} animate-pulse`}
                        style={{ width: `${region.coverage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Crisis Prevention Success */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <Card className="bg-gradient-emotion border-0 shadow-glow-accent text-primary-foreground">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-6 h-6" />
                Crisis Prevention Success
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold mb-2">99.7%</div>
              <p className="text-primary-foreground/80 mb-4">
                Of emotional crises prevented before reaching critical stages through 
                Silent Guardian Network early intervention.
              </p>
              <div className="flex items-center gap-4 text-sm">
                <div className="text-center">
                  <div className="text-xl font-bold">142K</div>
                  <div className="text-primary-foreground/70">Lives Saved Today</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold">24/7</div>
                  <div className="text-primary-foreground/70">Active Monitoring</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-glow-healing transition-glow border-healing/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="w-6 h-6 text-healing" />
                Institutional Transformation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Workplace Stress Reduction</span>
                <span className="font-bold text-healing">-67%</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Student Mental Health Improvement</span>
                <span className="font-bold text-healing">+89%</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Prison Recidivism Reduction</span>
                <span className="font-bold text-healing">-42%</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Healthcare System Relief</span>
                <span className="font-bold text-healing">+156%</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Button variant="healing" size="lg">
            <TrendingUp className="w-5 h-5 mr-2" />
            View Full Impact Dashboard
          </Button>
        </div>
      </div>
    </section>
  );
};

export default GlobalImpact;