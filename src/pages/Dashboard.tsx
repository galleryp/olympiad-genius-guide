import { Link, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Target, Brain, TrendingUp, ArrowLeft, LogOut, FileText, Calendar, Layers, BarChart3, Sparkles, ChevronRight, Flame, Zap, Clock } from "lucide-react";
import { getProblemCount } from "@/data/problems";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { AnimatedCounter } from "@/components/ui/animated-counter";

const olympiads = [
  { id: "amc8", name: "AMC 8", description: "Middle school mathematics", icon: Trophy, color: "from-blue-500 to-cyan-500" },
  { id: "amc10", name: "AMC 10", description: "High school (grades 10 and below)", icon: Target, color: "from-violet-500 to-purple-500" },
  { id: "amc12", name: "AMC 12", description: "High school (all grades)", icon: Brain, color: "from-pink-500 to-rose-500" },
  { id: "aime", name: "AIME", description: "American Invitational Mathematics", icon: TrendingUp, color: "from-orange-500 to-amber-500" },
  { id: "uspho", name: "USAPhO", description: "USA Physics Olympiad", icon: Zap, color: "from-emerald-500 to-teal-500" },
  { id: "sciencebowl", name: "Science Bowl", description: "National Science Bowl", icon: Trophy, color: "from-blue-500 to-indigo-500" },
  { id: "sciencebee", name: "Science Bee", description: "International Science Bee", icon: Target, color: "from-yellow-500 to-orange-500" },
  { id: "usabo", name: "USABO", description: "USA Biology Olympiad", icon: Brain, color: "from-green-500 to-emerald-500" },
  { id: "usnco", name: "USNCO", description: "USA Chemistry Olympiad", icon: TrendingUp, color: "from-red-500 to-pink-500" },
];

const quickTools = [
  { href: "/formulas", icon: FileText, title: "Formula Sheet", desc: "Quick reference" },
  { href: "/study-plan", icon: Calendar, title: "Study Plan", desc: "Daily goals" },
  { href: "/flashcards", icon: Layers, title: "Flashcards", desc: "Concept review" },
  { href: "/analytics", icon: BarChart3, title: "Analytics", desc: "Track progress" },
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
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const fetchUserStats = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        // Get user name
        const { data: profile } = await supabase
          .from("profiles")
          .select("full_name")
          .eq("id", user.id)
          .single();
        
        if (profile?.full_name) {
          setUserName(profile.full_name.split(" ")[0]);
        }

        const { data: attempts } = await supabase
          .from("problem_attempts")
          .select("correct, attempted_at")
          .eq("user_id", user.id)
          .order("attempted_at", { ascending: false });

        if (attempts) {
          const totalSolved = attempts.length;
          const correctCount = attempts.filter(a => a.correct).length;
          const accuracy = totalSolved > 0 ? Math.round((correctCount / totalSolved) * 100) : 0;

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
        description: "See you next time!",
      });
      navigate("/");
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-primary-glow group-hover:shadow-glow transition-all">
              <Trophy className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">OlympiadOS</span>
          </Link>
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="text-muted-foreground hover:text-foreground"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Welcome Section */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary-glow to-primary p-8 md:p-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.05%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <p className="text-primary-foreground/80 text-sm font-medium mb-1">{getGreeting()}</p>
                <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">
                  {userName ? `Welcome back, ${userName}!` : "Welcome back!"}
                </h1>
                <p className="text-primary-foreground/80">Ready to practice?</p>
              </div>
              {stats.streak > 0 && (
                <div className="flex items-center gap-3 bg-background/20 backdrop-blur-sm rounded-2xl px-5 py-4">
                  <div className="p-2 rounded-xl bg-background/20">
                    <Flame className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary-foreground">{stats.streak}</div>
                    <div className="text-sm text-primary-foreground/80">Day Streak</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Stats Cards */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Problems Solved", value: stats.totalSolved, icon: Target, color: "text-primary" },
            { label: "Correct Answers", value: stats.correctCount, icon: Sparkles, color: "text-success" },
            { label: "Accuracy Rate", value: stats.accuracy, suffix: "%", icon: TrendingUp, color: "text-accent" },
            { label: "Day Streak", value: stats.streak, icon: Flame, color: "text-warning" },
          ].map((stat, idx) => (
            <Card key={idx} className="p-5 bg-card border-border/50 hover:border-primary/30 transition-colors">
              {loading ? (
                <div className="flex justify-center py-4">
                  <LoadingSpinner size="sm" />
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 mb-3">
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    <span className="text-sm text-muted-foreground font-medium">{stat.label}</span>
                  </div>
                  <div className="text-3xl font-bold text-foreground">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix || ""} />
                  </div>
                </>
              )}
            </Card>
          ))}
        </section>

        {/* Quick Tools */}
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-4">Quick Tools</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {quickTools.map((tool, idx) => (
              <Link key={idx} to={tool.href}>
                <Card className="p-4 bg-card border-border/50 hover:border-primary hover:shadow-glow hover:-translate-y-0.5 transition-all duration-300 group cursor-pointer h-full">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <tool.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors text-sm truncate">{tool.title}</h3>
                      <p className="text-xs text-muted-foreground truncate">{tool.desc}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Olympiads Grid */}
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-4">Choose Your Olympiad</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {olympiads.map((olympiad) => {
              const Icon = olympiad.icon;
              const problemCount = getProblemCount(olympiad.id);
              return (
                <Link key={olympiad.id} to={`/contest/${olympiad.id}`}>
                  <Card className="p-5 hover:shadow-glow hover:-translate-y-1 transition-all duration-300 cursor-pointer border-border/50 hover:border-primary/50 group h-full">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${olympiad.color} shadow-md group-hover:scale-110 transition-transform`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                          {olympiad.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-0.5 truncate">{olympiad.description}</p>
                        <div className="flex items-center gap-2 mt-3">
                          <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded-full">
                            <Clock className="w-3 h-3" />
                            {problemCount} problems
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
