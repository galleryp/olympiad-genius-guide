import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Trophy, Users, BookOpen, Sparkles, ArrowRight, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const Landing = () => {
  const [stats, setStats] = useState({
    total_users: 0,
    total_problems_solved: 0,
    total_problems: 12000,
  });

  useEffect(() => {
    // Fetch initial stats
    const fetchStats = async () => {
      const { data, error } = await supabase
        .from("global_stats")
        .select("*");

      if (data && !error) {
        const statsObj: any = {};
        data.forEach((stat) => {
          statsObj[stat.stat_key] = stat.stat_value;
        });
        setStats(statsObj);
      }
    };

    fetchStats();

    // Subscribe to real-time updates
    const channel = supabase
      .channel("global-stats-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "global_stats",
        },
        (payload) => {
          if (payload.new && typeof payload.new === 'object' && 'stat_key' in payload.new && 'stat_value' in payload.new) {
            const newData = payload.new as { stat_key: string; stat_value: number };
            setStats((prev) => ({
              ...prev,
              [newData.stat_key]: newData.stat_value,
            }));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-95" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
        
        <nav className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Trophy className="w-8 h-8 text-primary-foreground" />
            <h1 className="text-2xl font-bold text-primary-foreground">OlympiadOS</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/auth">
              <Button variant="ghost" className="text-primary-foreground hover:bg-white/20">
                Sign In
              </Button>
            </Link>
            <Link to="/auth">
              <Button variant="secondary" className="shadow-medium">
                Sign Up
              </Button>
            </Link>
          </div>
        </nav>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-primary-foreground mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">AI-Powered Olympiad Training</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6">
              Master Olympiads
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-10 max-w-3xl mx-auto">
              Practice 12,000+ problems from AMC, AIME, USAPhO, USABO, USNCO, Science Bowl, and more with personalized AI guidance
            </p>
            <Link to="/auth">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-xl text-lg px-8 py-6 h-auto">
                Start Learning Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-8 text-center shadow-xl bg-card border-border">
            <BookOpen className="w-12 h-12 text-primary mx-auto mb-4" />
            <div className="text-4xl font-bold text-foreground mb-2">{stats.total_problems.toLocaleString()}</div>
            <div className="text-muted-foreground">Practice Problems</div>
          </Card>
          <Card className="p-8 text-center shadow-xl bg-card border-border">
            <Trophy className="w-12 h-12 text-accent mx-auto mb-4" />
            <div className="text-4xl font-bold text-foreground mb-2">{stats.total_problems_solved.toLocaleString()}</div>
            <div className="text-muted-foreground">Problems Solved</div>
          </Card>
          <Card className="p-8 text-center shadow-xl bg-card border-border">
            <Users className="w-12 h-12 text-success mx-auto mb-4" />
            <div className="text-4xl font-bold text-foreground mb-2">{stats.total_users.toLocaleString()}</div>
            <div className="text-muted-foreground">Active Students</div>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Why OlympiadOS?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The most comprehensive platform for math and science olympiad preparation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="p-8 bg-card border-border shadow-medium hover:shadow-glow transition-all">
            <div className="w-14 h-14 rounded-2xl bg-gradient-hero flex items-center justify-center mb-6">
              <BookOpen className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">12,000+ Problems</h3>
            <p className="text-muted-foreground">
              Official problems from AMC 8/10/12, AIME, USAPhO, USABO, USNCO, Science Bowl, and Science Bee past exams
            </p>
          </Card>

          <Card className="p-8 bg-card border-border shadow-medium hover:shadow-glow transition-all">
            <div className="w-14 h-14 rounded-2xl bg-gradient-accent flex items-center justify-center mb-6">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">AI Tutor</h3>
            <p className="text-muted-foreground">
              Get personalized hints and explanations from our AI tutor trained on olympiad problems
            </p>
          </Card>

          <Card className="p-8 bg-card border-border shadow-medium hover:shadow-glow transition-all">
            <div className="w-14 h-14 rounded-2xl bg-gradient-hero flex items-center justify-center mb-6">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">Smart Tracking</h3>
            <p className="text-muted-foreground">
              Never repeat problems and focus on topics you struggle with using adaptive learning
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-accent to-primary py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.15),transparent_50%)]" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white mb-6 shadow-glow">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Start Your Journey Today</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            Ready to Excel?
          </h2>
          <p className="text-xl md:text-2xl text-white/95 mb-10 font-medium drop-shadow-md">
            Join thousands of students mastering olympiad competitions with OlympiadOS
          </p>
          <Link to="/auth">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-xl hover:shadow-glow text-lg px-8 py-6 h-auto transition-all transform hover:scale-105">
              Get Started Today
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Landing;
