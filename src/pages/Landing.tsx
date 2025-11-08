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
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Trophy className="w-7 h-7 text-primary" />
            <h1 className="text-xl font-bold text-foreground">OlympiadOS</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/auth">
              <Button variant="ghost" size="sm">
                Login
              </Button>
            </Link>
            <Link to="/auth">
              <Button size="sm" className="rounded-lg">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-6 pt-20 pb-16 md:pt-32 md:pb-24">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full text-primary mb-6 border border-primary/20">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">#1 Free Olympiad Prep Platform</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-foreground">Zero Paywalls. </span>
            <span className="bg-clip-text text-transparent bg-gradient-hero">
              Master Every Olympiad
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
            Ace AMC, AIME, USAPhO, USABO, USNCO, Science Bowl, and Science Bee with 12,000+ practice problems, personalized mock exams, and your own AI tutor. All in one place, and all completely free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/auth">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg rounded-lg px-8 h-12">
                Start Learning
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
          <p className="text-sm text-muted-foreground mt-4">Free Forever. Zero Paywalls.</p>
        </div>
      </header>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-hero mb-2">
              #348
            </div>
            <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-wide">Student's Choice</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-hero mb-2">
              9+
            </div>
            <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-wide">Olympiads</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-hero mb-2">
              100%
            </div>
            <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-wide">Free Forever</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-hero mb-2">
              {stats.total_problems.toLocaleString()}
            </div>
            <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-wide">Practice Problems</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-hero mb-2">
              {stats.total_problems_solved.toLocaleString()}+
            </div>
            <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-wide">Problems Solved</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-hero mb-2">
              {stats.total_users.toLocaleString()}+
            </div>
            <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-wide">Happy Learners</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <Card className="p-8 bg-card border-border hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">12,000+ Problems</h3>
            <p className="text-muted-foreground leading-relaxed">
              Official problems from AMC 8/10/12, AIME, USAPhO, USABO, USNCO, Science Bowl, and Science Bee past exams
            </p>
          </Card>

          <Card className="p-8 bg-card border-border hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
              <Sparkles className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">AI Tutor</h3>
            <p className="text-muted-foreground leading-relaxed">
              Get personalized hints and explanations from our AI tutor trained on olympiad problems
            </p>
          </Card>

          <Card className="p-8 bg-card border-border hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center mb-6">
              <TrendingUp className="w-6 h-6 text-success" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">Smart Tracking</h3>
            <p className="text-muted-foreground leading-relaxed">
              Track your progress across all olympiads and identify areas for improvement
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Ready to </span>
            <span className="bg-clip-text text-transparent bg-gradient-hero">Excel?</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join thousands of students mastering olympiad competitions with OlympiadOS
          </p>
          <Link to="/auth">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg rounded-lg px-8 h-12">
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
