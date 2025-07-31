import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Wallet, 
  TreePine, 
  Zap, 
  Trophy, 
  TrendingUp,
  Heart,
  Users,
  Leaf,
  Gift,
  Target,
  Star,
  DollarSign,
  Globe
} from "lucide-react";

const ImpactWallet = () => {
  const [karmaPoints, setKarmaPoints] = useState(1247);
  const [treeCount, setTreeCount] = useState(8);
  const [healingActions, setHealingActions] = useState(23);

  const nftrees = [
    {
      id: 1,
      name: "Healing Oak #247",
      location: "Costa Rica Rainforest",
      plantedDate: "2024-01-15",
      carbonOffset: "2.3 tons",
      communityImpact: "$45 donated",
      rarity: "Rare",
      image: "🌳"
    },
    {
      id: 2,
      name: "Serenity Pine #891",
      location: "Canadian Wilderness", 
      plantedDate: "2024-02-28",
      carbonOffset: "1.8 tons",
      communityImpact: "$32 donated",
      rarity: "Common",
      image: "🌲"
    },
    {
      id: 3,
      name: "Unity Willow #156",
      location: "Amazon Basin",
      plantedDate: "2024-03-10",
      carbonOffset: "3.1 tons",
      communityImpact: "$67 donated",
      rarity: "Legendary",
      image: "🌿"
    }
  ];

  const healingMilestones = [
    { 
      action: "Completed peer support session",
      points: 50,
      impact: "Helped Sarah overcome anxiety",
      date: "Today",
      verified: true
    },
    {
      action: "Shared emotional literacy lesson",
      points: 75,
      impact: "Taught empathy to 12 children",
      date: "Yesterday", 
      verified: true
    },
    {
      action: "Provided crisis intervention",
      points: 200,
      impact: "Prevented emotional crisis",
      date: "2 days ago",
      verified: true
    },
    {
      action: "Led community healing circle",
      points: 150,
      impact: "Guided 8 people through grief",
      date: "1 week ago",
      verified: false
    }
  ];

  const leaderboard = [
    { rank: 1, name: "Emma Chen", points: 15647, badge: "Legendary Healer", avatar: "👩‍⚕️" },
    { rank: 2, name: "Marcus Rodriguez", points: 14923, badge: "Community Guardian", avatar: "👨‍🏫" },
    { rank: 3, name: "Aisha Patel", points: 13856, badge: "Empathy Mentor", avatar: "👩‍🎓" },
    { rank: 4, name: "You", points: karmaPoints, badge: "Rising Star", avatar: "✨" },
    { rank: 5, name: "David Kim", points: 1089, badge: "Helper", avatar: "👨‍💼" }
  ];

  const tradingOpportunities = [
    {
      type: "Trade",
      offer: "500 Karma Points",
      receive: "1 Community Garden Tree",
      location: "Local Community Center",
      expires: "2 days"
    },
    {
      type: "Exchange", 
      offer: "3 NFTrees",
      receive: "Emotional Mentorship Session",
      location: "Virtual Sanctuary",
      expires: "1 week"
    },
    {
      type: "Donation",
      offer: "1000 Karma Points", 
      receive: "School Empathy Program Funding",
      location: "Global Initiative",
      expires: "3 days"
    }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Common": return "bg-muted";
      case "Rare": return "bg-primary";
      case "Legendary": return "bg-gradient-emotion";
      default: return "bg-secondary";
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Wallet className="w-8 h-8 text-healing animate-float" />
            <Badge variant="secondary" className="bg-healing/10 text-healing border-healing/20">
              Impact Wallet
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-healing bg-clip-text text-transparent">NFTrees Dashboard</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Transform healing into environmental impact. Every emotional milestone plants real trees, 
            funds communities, and builds a sustainable future.
          </p>
        </div>

        {/* Wallet Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-healing/20 hover:shadow-glow-healing transition-glow">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Zap className="w-5 h-5 text-healing" />
                Karma Points
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-healing">{karmaPoints.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">+127 this week</div>
            </CardContent>
          </Card>

          <Card className="border-healing/20 hover:shadow-glow-healing transition-glow">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <TreePine className="w-5 h-5 text-healing" />
                NFTrees Owned
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-healing">{treeCount}</div>
              <div className="text-sm text-muted-foreground">7.2 tons CO₂ offset</div>
            </CardContent>
          </Card>

          <Card className="border-healing/20 hover:shadow-glow-healing transition-glow">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Heart className="w-5 h-5 text-healing" />
                Healing Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-healing">{healingActions}</div>
              <div className="text-sm text-muted-foreground">This month</div>
            </CardContent>
          </Card>

          <Card className="border-healing/20 hover:shadow-glow-healing transition-glow">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <DollarSign className="w-5 h-5 text-healing" />
                Community Fund
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-healing">$144</div>
              <div className="text-sm text-muted-foreground">Generated for communities</div>
            </CardContent>
          </Card>
        </div>

        {/* NFTrees Collection */}
        <div>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <TreePine className="w-6 h-6 text-healing" />
            Your NFTrees Collection
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {nftrees.map((tree) => (
              <Card key={tree.id} className="hover:shadow-glow-healing transition-glow overflow-hidden">
                <div className={`h-2 ${getRarityColor(tree.rarity)}`}></div>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="text-4xl">{tree.image}</div>
                    <Badge className={`${getRarityColor(tree.rarity)} text-white`}>
                      {tree.rarity}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{tree.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{tree.location}</p>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Planted:</span>
                    <span>{tree.plantedDate}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Carbon Offset:</span>
                    <span className="text-healing font-medium">{tree.carbonOffset}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Community Impact:</span>
                    <span className="text-accent font-medium">{tree.communityImpact}</span>
                  </div>
                  <Button variant="healing" size="sm" className="w-full mt-3">
                    <Globe className="w-3 h-3 mr-1" />
                    View on Map
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Healing Actions & Leaderboard */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Healing Actions */}
          <div>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Target className="w-6 h-6 text-primary" />
              Recent Healing Actions
            </h2>
            <div className="space-y-4">
              {healingMilestones.map((milestone, index) => (
                <Card key={index} className="hover:shadow-glow-primary transition-glow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold">{milestone.action}</h3>
                        <p className="text-sm text-muted-foreground">{milestone.impact}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1">
                          <Badge className="bg-healing/10 text-healing border-healing/20">
                            +{milestone.points}
                          </Badge>
                          {milestone.verified && <Badge variant="outline" className="text-xs">Verified</Badge>}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">{milestone.date}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Leaderboard */}
          <div>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Trophy className="w-6 h-6 text-warning" />
              Community Healers
            </h2>
            <Card className="bg-gradient-calm border-primary/20 shadow-glow-primary">
              <CardContent className="p-4">
                <div className="space-y-3">
                  {leaderboard.map((user) => (
                    <div 
                      key={user.rank}
                      className={`flex items-center gap-3 p-3 rounded-lg ${
                        user.name === "You" ? "bg-primary/10 border border-primary/20" : "bg-muted/30"
                      }`}
                    >
                      <div className="text-2xl">{user.avatar}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{user.name}</span>
                          {user.rank <= 3 && <Star className="w-4 h-4 text-warning fill-current" />}
                        </div>
                        <div className="text-sm text-muted-foreground">{user.badge}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">#{user.rank}</div>
                        <div className="text-sm text-healing">{user.points.toLocaleString()} pts</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Trading & Exchange */}
        <div>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Gift className="w-6 h-6 text-accent" />
            Trading & Exchange Opportunities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tradingOpportunities.map((opportunity, index) => (
              <Card key={index} className="hover:shadow-glow-accent transition-glow">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{opportunity.type}</CardTitle>
                    <Badge variant="outline" className="text-xs">
                      {opportunity.expires} left
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">You give:</span>
                      <span className="font-medium">{opportunity.offer}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">You get:</span>
                      <span className="font-medium text-healing">{opportunity.receive}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Location:</span>
                      <span className="text-sm">{opportunity.location}</span>
                    </div>
                  </div>
                  <Button variant="accent" size="sm" className="w-full">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    Make {opportunity.type}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Global Impact Stats */}
        <Card className="bg-gradient-emotion border-0 shadow-glow-accent text-primary-foreground">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-center justify-center">
              <Users className="w-6 h-6" />
              Global NFTrees Impact
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold">1.2M</div>
                <div className="text-sm opacity-80">Trees Planted</div>
              </div>
              <div>
                <div className="text-2xl font-bold">$45M</div>
                <div className="text-sm opacity-80">Community Funding</div>
              </div>
              <div>
                <div className="text-2xl font-bold">780K</div>
                <div className="text-sm opacity-80">Healing Milestones</div>
              </div>
              <div>
                <div className="text-2xl font-bold">195</div>
                <div className="text-sm opacity-80">Countries Active</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ImpactWallet;