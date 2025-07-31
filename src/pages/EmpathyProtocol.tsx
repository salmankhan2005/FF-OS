import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BookOpen, 
  Brain, 
  Heart, 
  Users, 
  Award,
  Play,
  Lock,
  CheckCircle,
  Star,
  Target,
  Zap,
  Globe
} from "lucide-react";

const EmpathyProtocol = () => {
  const [selectedAge, setSelectedAge] = useState<string>("adult");
  const [userProgress, setUserProgress] = useState(67);

  const ageGroups = [
    { id: "child", label: "Child (5-12)", icon: "🧒", courses: 24, color: "bg-healing" },
    { id: "teen", label: "Teen (13-17)", icon: "🧑‍🎓", courses: 32, color: "bg-primary" },
    { id: "adult", label: "Adult (18-65)", icon: "👩‍💼", courses: 45, color: "bg-secondary" },
    { id: "elder", label: "Elder (65+)", icon: "👴", courses: 28, color: "bg-accent" }
  ];

  const courses = [
    {
      id: 1,
      title: "Understanding Emotional Intelligence",
      level: "Beginner",
      duration: "15 min",
      progress: 100,
      locked: false,
      badge: "Foundation",
      description: "Learn the basics of recognizing and understanding emotions"
    },
    {
      id: 2,
      title: "Active Listening Mastery",
      level: "Intermediate", 
      duration: "25 min",
      progress: 78,
      locked: false,
      badge: "Communication",
      description: "Develop deep listening skills for meaningful connections"
    },
    {
      id: 3,
      title: "Cultural Emotional Awareness",
      level: "Advanced",
      duration: "30 min", 
      progress: 0,
      locked: false,
      badge: "Global",
      description: "Navigate emotions across different cultures and contexts"
    },
    {
      id: 4,
      title: "Trauma-Informed Support",
      level: "Expert",
      duration: "45 min",
      progress: 0,
      locked: true,
      badge: "Specialist",
      description: "Provide support for those with trauma backgrounds"
    }
  ];

  const achievements = [
    { icon: Heart, title: "Empathy Champion", earned: true, description: "Completed 10 empathy courses" },
    { icon: Users, title: "Community Builder", earned: true, description: "Helped 50+ community members" },
    { icon: Globe, title: "Cultural Bridge", earned: false, description: "Master 5 cultural awareness modules" },
    { icon: Star, title: "Emotional Mentor", earned: false, description: "Guide 10 learners through their journey" }
  ];

  const interactiveStories = [
    {
      title: "The Workplace Conflict",
      scenario: "Workplace",
      difficulty: "Medium",
      participants: 1247,
      rating: 4.8,
      completed: true
    },
    {
      title: "Family Dinner Tension", 
      scenario: "Family",
      difficulty: "Hard",
      participants: 892,
      rating: 4.9,
      completed: false
    },
    {
      title: "School Bullying Response",
      scenario: "Education",
      difficulty: "Medium",
      participants: 2156,
      rating: 4.7,
      completed: false
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner": return "bg-healing";
      case "Intermediate": return "bg-primary";
      case "Advanced": return "bg-secondary";
      case "Expert": return "bg-accent";
      default: return "bg-muted";
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Brain className="w-8 h-8 text-primary animate-pulse" />
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              Empathy Protocol™
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-ocean bg-clip-text text-transparent">Universal Emotional Literacy</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Building emotional intelligence across all ages, cultures, and contexts. 
            Transform how humanity understands and supports each other.
          </p>
        </div>

        {/* Progress Overview */}
        <Card className="bg-gradient-emotion border-0 shadow-glow-accent text-primary-foreground">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-6 h-6" />
              Your Learning Journey
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold">{userProgress}%</div>
                <div className="text-sm opacity-80">Overall Progress</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">12</div>
                <div className="text-sm opacity-80">Courses Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">847</div>
                <div className="text-sm opacity-80">People Helped</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">2</div>
                <div className="text-sm opacity-80">Badges Earned</div>
              </div>
            </div>
            <Progress value={userProgress} className="h-2" />
          </CardContent>
        </Card>

        {/* Age Group Selection */}
        <div>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Users className="w-6 h-6 text-healing" />
            Choose Your Path
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {ageGroups.map((group) => (
              <Card 
                key={group.id}
                className={`cursor-pointer transition-glow hover:shadow-glow-healing ${
                  selectedAge === group.id ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => setSelectedAge(group.id)}
              >
                <CardContent className="p-4 text-center">
                  <div className="text-3xl mb-2">{group.icon}</div>
                  <h3 className="font-semibold">{group.label}</h3>
                  <div className="text-sm text-muted-foreground">{group.courses} courses</div>
                  <Badge className={`${group.color} text-white mt-2`}>
                    {group.id === selectedAge ? "Selected" : "Available"}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Course Modules */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-primary" />
              Micro-Courses
            </h2>
            <div className="space-y-4">
              {courses.map((course) => (
                <Card key={course.id} className="hover:shadow-glow-primary transition-glow">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <Badge className={`${getLevelColor(course.level)} text-white`}>
                        {course.level}
                      </Badge>
                      <div className="flex items-center gap-2">
                        {course.locked ? (
                          <Lock className="w-4 h-4 text-muted-foreground" />
                        ) : course.progress === 100 ? (
                          <CheckCircle className="w-4 h-4 text-healing" />
                        ) : (
                          <Play className="w-4 h-4 text-primary" />
                        )}
                        <span className="text-sm text-muted-foreground">{course.duration}</span>
                      </div>
                    </div>
                    <CardTitle className="text-lg">{course.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{course.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <Progress value={course.progress} className="h-2" />
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-xs">
                          {course.badge}
                        </Badge>
                        <Button 
                          variant={course.locked ? "outline" : "healing"} 
                          size="sm"
                          disabled={course.locked}
                        >
                          {course.locked ? "Locked" : course.progress > 0 ? "Continue" : "Start"}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            {/* Interactive Stories */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Heart className="w-6 h-6 text-accent" />
                Interactive Stories
              </h2>
              <div className="space-y-4">
                {interactiveStories.map((story, index) => (
                  <Card key={index} className="hover:shadow-glow-accent transition-glow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{story.title}</h3>
                        {story.completed && <CheckCircle className="w-4 h-4 text-healing" />}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                        <span>{story.scenario}</span>
                        <Badge variant="outline" className="text-xs">
                          {story.difficulty}
                        </Badge>
                        <span className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-warning fill-current" />
                          {story.rating}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          {story.participants.toLocaleString()} participants
                        </span>
                        <Button variant="accent" size="sm">
                          <Play className="w-3 h-3 mr-1" />
                          {story.completed ? "Replay" : "Start"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Award className="w-6 h-6 text-warning" />
                Achievements
              </h2>
              <div className="grid grid-cols-1 gap-3">
                {achievements.map((achievement, index) => {
                  const Icon = achievement.icon;
                  return (
                    <Card key={index} className={`${achievement.earned ? "border-healing/20 bg-healing/5" : "opacity-60"}`}>
                      <CardContent className="p-3">
                        <div className="flex items-center gap-3">
                          <Icon className={`w-6 h-6 ${achievement.earned ? "text-healing" : "text-muted-foreground"}`} />
                          <div className="flex-1">
                            <h3 className="font-semibold">{achievement.title}</h3>
                            <p className="text-sm text-muted-foreground">{achievement.description}</p>
                          </div>
                          {achievement.earned && <CheckCircle className="w-5 h-5 text-healing" />}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Global Impact */}
        <Card className="bg-gradient-calm border-primary/20 shadow-glow-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-center justify-center">
              <Zap className="w-6 h-6 text-primary" />
              Global Empathy Network
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-primary">50M+</div>
                <div className="text-sm text-muted-foreground">Students Trained</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">12.4K</div>
                <div className="text-sm text-muted-foreground">Schools Participating</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">89%</div>
                <div className="text-sm text-muted-foreground">Empathy Score Increase</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">195</div>
                <div className="text-sm text-muted-foreground">Countries Active</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EmpathyProtocol;