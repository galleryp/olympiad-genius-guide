import { Link, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Trophy, Target, Brain, TrendingUp, ArrowLeft, LogOut, FileText, Calendar, Layers, BarChart3,
  Calculator, Award, Zap, Atom, Beaker, Microscope, FlaskConical, Rocket, Star
} from "lucide-react";
import { getProblemCount } from "@/data/problems";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";

const olympiads = [
  {
    id: "amc8",
    name: "AMC 8",
    description: "Middle school mathematics competition",
    icon: Calculator,
    color: "from-blue-500 to-blue-400",
    bgColor: "bg-blue-500",
  },
  {
    id: "amc10",
    name: "AMC 10",
    description: "High school mathematics (grades 10 and below)",
    icon: Award,
    color: "from-purple-500 to-purple-400",
    bgColor: "bg-purple-500",
  },
  {
    id: "amc12",
    name: "AMC 12",
    description: "High school mathematics (all grades)",
    icon: Trophy,
    color: "from-amber-500 to-amber-400",
    bgColor: "bg-amber-500",
  },
  {
    id: "aime",
    name: "AIME",
    description: "American Invitational Mathematics Examination",
    icon: Star,
    color: "from-red-500 to-red-400",
    bgColor: "bg-red-500",
  },
  {
    id: "uspho",
    name: "USAPhO",
    description: "USA Physics Olympiad",
    icon: Rocket,
    color: "from-cyan-500 to-cyan-400",
    bgColor: "bg-cyan-500",
  },
  {
    id: "sciencebowl",
    name: "Science Bowl",
    description: "National Science Bowl competition",
    icon: Zap,
    color: "from-green-500 to-green-400",
    bgColor: "bg-green-500",
  },
  {
    id: "sciencebee",
    name: "Science Bee",
    description: "International Science Bee competition",
    icon: Target,
    color: "from-orange-500 to-orange-400",
    bgColor: "bg-orange-500",
  },
  {
    id: "usabo",
    name: "USABO",
    description: "USA Biology Olympiad",
    icon: Microscope,
    color: "from-emerald-500 to-emerald-400",
    bgColor: "bg-emerald-500",
  },
  {
    id: "usnco",
    name: "USNCO",
    description: "USA National Chemistry Olympiad",
    icon: FlaskConical,
    color: "from-pink-500 to-pink-400",
    bgColor: "bg-pink-500",
  },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [stats, setStats] = useState({
    totalSolved: 0,
    correctCount: 0,
    accuracy: 0,
    streak: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserStats = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        // Get total problems attempted and correct answers
        const { data: attempts } = await supabase
          .from("problem_attempts")
          .select("correct, attempted_at")
          .eq("user_id", user.id)
          .order("attempted_at", { ascending: false });

        if (attempts) {
          const totalSolved = attempts.length;
          const correctCount = attempts.filter(a => a.correct).length;
          const accuracy = totalSolved > 0 ? Math.round((correctCount / totalSolved) * 100) : 0;

          // Calculate streak (consecutive days with at least one problem)
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          
          let streak = 0;
          let currentDate = new Date(today);
          
          const attemptDates = new Set(
            attempts.map(a => {
              const date = new Date(a.attempted_at);
              date.setHours(0, 0, 0, 0);
              return date.getTime();
            })
          );

          while (attemptDates.has(currentDate.getTime())) {
            streak++;
            currentDate.setDate(currentDate.getDate() - 1);
          }

          setStats({ totalSolved, correctCount, accuracy, streak });
        }
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserStats();
  }, []);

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
          
          {/* Quick Links */}
          <div className="flex flex-wrap gap-2 mt-4">
            <Link to="/formulas">
              <Button size="sm" variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-0">
                <FileText className="w-4 h-4 mr-1" /> Formulas
              </Button>
            </Link>
            <Link to="/study-plan">
              <Button size="sm" variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-0">
                <Calendar className="w-4 h-4 mr-1" /> Study Plan
              </Button>
            </Link>
            <Link to="/flashcards">
              <Button size="sm" variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-0">
                <Layers className="w-4 h-4 mr-1" /> Flashcards
              </Button>
            </Link>
            <Link to="/analytics">
              <Button size="sm" variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-0">
                <BarChart3 className="w-4 h-4 mr-1" /> Analytics
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <div className="max-w-4xl mx-auto px-6 -mt-8">
        <Card className="p-6 shadow-medium bg-card">
          {loading ? (
            <div className="text-center py-4">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-3xl font-bold text-primary">{stats.totalSolved}</div>
                <div className="text-sm text-muted-foreground mt-1">Problems Viewed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">{stats.accuracy}%</div>
                <div className="text-sm text-muted-foreground mt-1">Accuracy</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-success">{stats.streak}</div>
                <div className="text-sm text-muted-foreground mt-1">Day Streak</div>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Olympiads Grid */}
      <div className="max-w-4xl mx-auto px-6 mt-8">
        <h2 className="text-2xl font-bold text-foreground mb-4">Choose Your Olympiad</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {olympiads.map((olympiad, index) => {
            const Icon = olympiad.icon;
            return (
              <Link key={olympiad.id} to={`/contest/${olympiad.id}`}>
                <Card 
                  className="p-6 hover:shadow-glow transition-all duration-300 cursor-pointer group bg-card border-border animate-fade-in relative overflow-hidden"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Flicker overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer pointer-events-none" />
                  
                  <div className="flex items-start gap-4 relative z-10">
                    <div 
                      className={`p-3 rounded-xl bg-gradient-to-br ${olympiad.color} shadow-lg animate-flicker`}
                      style={{ animationDelay: `${index * 200}ms` }}
                    >
                      <Icon className="w-6 h-6 text-white drop-shadow-lg" />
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
