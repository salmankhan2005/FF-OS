import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import SettingsSidebar from "./SettingsSidebar";
import { 
  Home, 
  Heart, 
  MapPin, 
  BookOpen, 
  Wallet, 
  Building,
  User,
  Menu,
  X,
  Settings
} from "lucide-react";

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isNavSidebarOpen, setIsNavSidebarOpen] = useState(false);

  const navItems = [
    { 
      to: "/", 
      icon: Home, 
      label: "Emotion Pulse", 
      badge: "Live",
      description: "Your emotional dashboard"
    },
    { 
      to: "/support", 
      icon: Heart, 
      label: "Support Hub", 
      badge: "24/7",
      description: "Instant help & healing"
    },
    { 
      to: "/feelzones", 
      icon: MapPin, 
      label: "FeelZones", 
      badge: "AR",
      description: "Emotional geography"
    },
    { 
      to: "/learn", 
      icon: BookOpen, 
      label: "Empathy Protocol", 
      badge: "New",
      description: "Emotional literacy"
    },
    { 
      to: "/impact", 
      icon: Wallet, 
      label: "Impact Wallet", 
      badge: "NFTrees",
      description: "Track your healing impact"
    },
    { 
      to: "/sanctuary", 
      icon: Building, 
      label: "Virtual Sanctuary", 
      badge: "VR",
      description: "Your safe space"
    },
    { 
      to: "/profile", 
      icon: User, 
      label: "EmoPassport", 
      badge: "Private",
      description: "Your emotional journey"
    }
  ];

  const getNavClasses = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-glow relative ${
      isActive 
        ? "bg-primary text-primary-foreground shadow-glow-primary" 
        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
    }`;

  return (
    <>
      {/* Desktop Header with Menu Button */}
      <header className="hidden lg:flex fixed top-0 left-0 right-0 h-16 bg-card/95 backdrop-blur-sm border-b border-border z-50 items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsNavSidebarOpen(!isNavSidebarOpen)}
          >
            {isNavSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
          <h1 className="text-xl font-bold bg-gradient-emotion bg-clip-text text-transparent">
            FeelFree OS
          </h1>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsSettingsOpen(true)}
        >
          <Settings className="w-5 h-5" />
        </Button>
      </header>

      {/* Desktop Navigation Sidebar */}
      <nav className={`hidden lg:block fixed top-0 left-0 h-full w-80 bg-card/95 backdrop-blur-sm border-r border-border z-40 transition-transform duration-300 ${
        isNavSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="p-6 pt-20">
          {/* Logo */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold bg-gradient-emotion bg-clip-text text-transparent">
              FeelFree OS
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Your mind matters. Your emotions are infrastructure.
            </p>
          </div>

          {/* Navigation Items */}
          <div className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink 
                  key={item.to} 
                  to={item.to} 
                  className={getNavClasses}
                  onClick={() => setIsNavSidebarOpen(false)}
                >
                  <div className="flex items-center gap-3 flex-1">
                    <Icon className="w-5 h-5" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{item.label}</span>
                        <Badge variant="secondary" className="text-xs">
                          {item.badge}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {item.description}
                      </div>
                    </div>
                  </div>
                </NavLink>
              );
            })}
          </div>

          {/* Settings Button */}
          <div className="mt-8 pt-4 border-t border-border">
            <Button
              variant="default"
              className="w-full justify-start gap-3 bg-primary/10 hover:bg-primary/20 text-primary border-primary/20"
              onClick={() => setIsSettingsOpen(true)}
            >
              <Settings className="w-5 h-5" />
              <span>Settings & Safety</span>
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        {/* Mobile Header */}
        <header className="fixed top-0 left-0 right-0 h-16 bg-card/95 backdrop-blur-sm border-b border-border z-50 flex items-center justify-between px-4">
          <h1 className="text-lg font-bold bg-gradient-emotion bg-clip-text text-transparent">
            FeelFree OS
          </h1>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSettingsOpen(true)}
            >
              <Settings className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </header>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 pt-16">
            <nav className="bg-card m-4 rounded-lg border border-border p-4">
              <div className="space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink 
                      key={item.to} 
                      to={item.to} 
                      className={getNavClasses}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <Icon className="w-5 h-5" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{item.label}</span>
                            <Badge variant="secondary" className="text-xs">
                              {item.badge}
                            </Badge>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {item.description}
                          </div>
                        </div>
                      </div>
                    </NavLink>
                  );
                })}
              </div>
            </nav>
          </div>
        )}
      </div>

      {/* Content Spacer */}
      <div className="h-16"></div>

      {/* Settings Sidebar */}
      <SettingsSidebar 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />
    </>
  );
};

export default Navigation;