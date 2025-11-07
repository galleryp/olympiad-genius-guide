import { Link, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Target, Brain, TrendingUp, ArrowLeft, LogOut } from "lucide-react";
import { getProblemCount } from "@/data/problems";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const olympiads = [
  {
    id: "amc8",
    name: "AMC 8",
    description: "Middle school mathematics competition",
    icon: Trophy,
    color: "from-primary to-primary-glow",
  },
  {
    id: "amc10",
    name: "AMC 10",
    description: "High school mathematics (grades 10 and below)",
    icon: Target,
    color: "from-accent to-accent-glow",
  },
  {
    id: "amc12",
    name: "AMC 12",
    description: "High school mathematics (all grades)",
    icon: Brain,
    color: "from-primary to-primary-glow",
  },
  {
    id: "aime",
    name: "AIME",
    description: "American Invitational Mathematics Examination",
    icon: TrendingUp,
    color: "from-accent to-accent-glow",
  },
  {
    id: "usamo",
    name: "USAMO",
    description: "USA Mathematical Olympiad",
    icon: Trophy,
    color: "from-primary to-primary-glow",
  },
  {
    id: "usajmo",
    name: "USAJMO",
    description: "USA Junior Mathematical Olympiad",
    icon: Target,
    color: "from-accent to-accent-glow",
  },
  {
    id: "uspho",
    name: "USAPhO",
    description: "USA Physics Olympiad",
    icon: Brain,
    color: "from-primary to-primary-glow",
  },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({
        title: "Error",
        description: "Failed to sign out",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Signed out",
        description: "You've been successfully signed out",
      });
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle pb-20">
      {/* Hero Section */}
      <header className="bg-gradient-hero text-primary-foreground px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-start mb-4">
            <Link to="/" className="inline-flex items-center gap-2 text-primary-foreground/90 hover:text-primary-foreground">
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </Link>
            <Button
              variant="ghost"
              onClick={handleLogout}
              className="text-primary-foreground hover:bg-white/20"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">OlympiadOS</h1>
          <p className="text-lg opacity-90">Master olympiad problems with AI-powered practice</p>
        </div>
      </header>

      {/* Stats Section */}
      <div className="max-w-4xl mx-auto px-6 -mt-8">
        <Card className="p-6 shadow-medium bg-card">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-3xl font-bold text-primary">0</div>
              <div className="text-sm text-muted-foreground mt-1">Problems Solved</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent">0%</div>
              <div className="text-sm text-muted-foreground mt-1">Accuracy</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-success">0</div>
              <div className="text-sm text-muted-foreground mt-1">Day Streak</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Olympiads Grid */}
      <div className="max-w-4xl mx-auto px-6 mt-8">
        <h2 className="text-2xl font-bold text-foreground mb-4">Choose Your Olympiad</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {olympiads.map((olympiad) => {
            const Icon = olympiad.icon;
            return (
              <Link key={olympiad.id} to={`/problems/${olympiad.id}`}>
                <Card className="p-6 hover:shadow-glow transition-all duration-300 cursor-pointer group bg-card border-border">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${olympiad.color} shadow-soft`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {olympiad.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">{olympiad.description}</p>
                      <div className="mt-3 text-xs text-muted-foreground">
                        {getProblemCount(olympiad.id)} problems available
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
