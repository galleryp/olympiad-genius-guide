import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Users, BookOpen, Sparkles, ArrowRight, Calculator, Atom, Dna, Beaker, Brain, FileText, Calendar, Layers, BarChart3 } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ThemeToggle } from "@/components/ThemeToggle";

const Landing = () => {
  const [stats, setStats] = useState({
    total_users: 1000,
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
      <nav className="border-b border-border bg-background sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Trophy className="w-6 h-6 text-primary" />
              <span className="text-lg font-bold text-foreground">OlympiadOS</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <Link to="/auth" className="text-sm text-foreground hover:text-primary transition-colors">
                Lessons
              </Link>
              <Link to="/auth" className="text-sm text-foreground hover:text-primary transition-colors">
                Practice
              </Link>
              <Link to="/reviews" className="text-sm text-foreground hover:text-primary transition-colors">
                Reviews
              </Link>
              <Link to="/about" className="text-sm text-foreground hover:text-primary transition-colors">
                About Us
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link to="/auth">
              <Button variant="ghost" size="sm" className="text-foreground hover:text-primary">
                Login
              </Button>
            </Link>
            <Link to="/auth">
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-6 pt-16 pb-12 md:pt-24 md:pb-20">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">Students' #1 Choice</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-fade-in" style={{ animationDelay: "100ms" }}>
            <span className="text-foreground">Zero Paywalls. Master </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary-glow animate-pulse">
              Every Olympiad
            </span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: "200ms" }}>
            Ace AMC, AIME, USAPhO, USABO, USNCO, Science Bowl, and Science Bee with interactive lessons, unlimited practice, flashcards, personalized mock exams, and your own AI tutor. All in one place, and all completely free.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center animate-fade-in" style={{ animationDelay: "300ms" }}>
            <Link to="/auth">
              <Button size="lg" className="bg-gradient-to-r from-primary to-primary-glow text-primary-foreground hover:opacity-90 hover:scale-105 transition-all rounded-lg px-6 h-11 shadow-md hover:shadow-lg">
                Start Learning
                <Sparkles className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
          <p className="text-sm text-muted-foreground mt-4 animate-fade-in" style={{ animationDelay: "400ms" }}>Free Forever. Zero Paywalls.</p>
        </div>
      </header>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          <div className="text-center float-animation" style={{ animationDelay: "0s" }}>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-1 stat-glow">
              #1
            </div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Students' Choice</div>
          </div>
          <div className="text-center float-animation" style={{ animationDelay: "0.2s" }}>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-1 stat-glow">
              9+
            </div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Olympiads</div>
          </div>
          <div className="text-center float-animation" style={{ animationDelay: "0.4s" }}>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-1 stat-glow">
              100%
            </div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Free Forever</div>
          </div>
          <div className="text-center float-animation" style={{ animationDelay: "0.6s" }}>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-1 stat-glow">
              12,000+
            </div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Practice Questions</div>
          </div>
          <div className="text-center float-animation" style={{ animationDelay: "0.8s" }}>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-1 stat-glow">
              {stats.total_problems_solved.toLocaleString()}+
            </div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Problems Solved</div>
          </div>
          <div className="text-center float-animation" style={{ animationDelay: "1s" }}>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-1 stat-glow">
              {stats.total_users.toLocaleString()}+
            </div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Happy Learners</div>
          </div>
        </div>
      </section>

      {/* Curriculums Section */}
      <section className="bg-muted/30 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Curriculums</h2>
            <p className="text-muted-foreground text-sm">
              Looking for a different curriculum or course? <a href="mailto:gowripaliwal@gmail.com" className="text-primary hover:underline cursor-pointer font-medium">Contact us</a>
            </p>
          </div>

          <Tabs defaultValue="mathematics" className="w-full">
            <TabsList className="bg-transparent border-b border-border w-full justify-start rounded-none h-auto p-0 mb-6">
              <TabsTrigger 
                value="mathematics" 
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 text-sm"
              >
                Mathematics
              </TabsTrigger>
              <TabsTrigger 
                value="physics"
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 text-sm"
              >
                Physics
              </TabsTrigger>
              <TabsTrigger 
                value="biology"
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 text-sm"
              >
                Biology
              </TabsTrigger>
              <TabsTrigger 
                value="chemistry"
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 text-sm"
              >
                Chemistry
              </TabsTrigger>
            </TabsList>

          <TabsContent value="mathematics" className="mt-0">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-foreground mb-4">Mathematics</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <Link to="/contest/amc8">
                    <Card className="olympiad-card p-4 cursor-pointer border-blue-300 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 dark:border-blue-700 relative overflow-hidden shadow-sm hover:shadow-lg transition-all">
                      <div className="flex items-center gap-3 relative z-10">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-md">
                          <Calculator className="w-4 h-4 text-white" />
                        </div>
                        <h4 className="font-semibold text-blue-900 dark:text-blue-100 text-sm">AMC 8</h4>
                      </div>
                    </Card>
                  </Link>
                  <Link to="/contest/amc10">
                    <Card className="olympiad-card p-4 cursor-pointer border-purple-300 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 dark:border-purple-700 relative overflow-hidden shadow-sm hover:shadow-lg transition-all" style={{ animationDelay: "0.5s" }}>
                      <div className="flex items-center gap-3 relative z-10">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center shadow-md">
                          <Calculator className="w-4 h-4 text-white" />
                        </div>
                        <h4 className="font-semibold text-purple-900 dark:text-purple-100 text-sm">AMC 10</h4>
                      </div>
                    </Card>
                  </Link>
                  <Link to="/contest/amc12">
                    <Card className="olympiad-card p-4 cursor-pointer border-amber-300 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900 dark:border-amber-700 relative overflow-hidden shadow-sm hover:shadow-lg transition-all" style={{ animationDelay: "1s" }}>
                      <div className="flex items-center gap-3 relative z-10">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-md">
                          <Calculator className="w-4 h-4 text-white" />
                        </div>
                        <h4 className="font-semibold text-amber-900 dark:text-amber-100 text-sm">AMC 12</h4>
                      </div>
                    </Card>
                  </Link>
                  <Link to="/contest/aime">
                    <Card className="olympiad-card p-4 cursor-pointer border-red-300 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900 dark:border-red-700 relative overflow-hidden shadow-sm hover:shadow-lg transition-all" style={{ animationDelay: "1.5s" }}>
                      <div className="flex items-center gap-3 relative z-10">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-md">
                          <Brain className="w-4 h-4 text-white" />
                        </div>
                        <h4 className="font-semibold text-red-900 dark:text-red-100 text-sm">AIME</h4>
                      </div>
                    </Card>
                  </Link>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="physics" className="mt-0">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-foreground mb-4">Physics</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <Link to="/contest/uspho">
                    <Card className="olympiad-card p-4 cursor-pointer border-cyan-300 bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-950 dark:to-cyan-900 dark:border-cyan-700 relative overflow-hidden shadow-sm hover:shadow-lg transition-all">
                      <div className="flex items-center gap-3 relative z-10">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center shadow-md">
                          <Atom className="w-4 h-4 text-white" />
                        </div>
                        <h4 className="font-semibold text-cyan-900 dark:text-cyan-100 text-sm">USAPhO</h4>
                      </div>
                    </Card>
                  </Link>
                  <Link to="/contest/sciencebowl">
                    <Card className="olympiad-card p-4 cursor-pointer border-teal-300 bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-950 dark:to-teal-900 dark:border-teal-700 relative overflow-hidden shadow-sm hover:shadow-lg transition-all" style={{ animationDelay: "0.5s" }}>
                      <div className="flex items-center gap-3 relative z-10">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center shadow-md">
                          <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <h4 className="font-semibold text-teal-900 dark:text-teal-100 text-sm">Science Bowl</h4>
                      </div>
                    </Card>
                  </Link>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="biology" className="mt-0">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-foreground mb-4">Biology</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <Link to="/contest/usabo">
                    <Card className="olympiad-card p-4 cursor-pointer border-emerald-300 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950 dark:to-emerald-900 dark:border-emerald-700 relative overflow-hidden shadow-sm hover:shadow-lg transition-all">
                      <div className="flex items-center gap-3 relative z-10">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-md">
                          <Dna className="w-4 h-4 text-white" />
                        </div>
                        <h4 className="font-semibold text-emerald-900 dark:text-emerald-100 text-sm">USABO</h4>
                      </div>
                    </Card>
                  </Link>
                  <Link to="/contest/sciencebee">
                    <Card className="olympiad-card p-4 cursor-pointer border-orange-300 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 dark:border-orange-700 relative overflow-hidden shadow-sm hover:shadow-lg transition-all" style={{ animationDelay: "0.5s" }}>
                      <div className="flex items-center gap-3 relative z-10">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-md">
                          <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <h4 className="font-semibold text-orange-900 dark:text-orange-100 text-sm">Science Bee</h4>
                      </div>
                    </Card>
                  </Link>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="chemistry" className="mt-0">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-foreground mb-4">Chemistry</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <Link to="/contest/usnco">
                    <Card className="olympiad-card p-4 cursor-pointer border-pink-300 bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-950 dark:to-pink-900 dark:border-pink-700 relative overflow-hidden shadow-sm hover:shadow-lg transition-all">
                      <div className="flex items-center gap-3 relative z-10">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center shadow-md">
                          <Beaker className="w-4 h-4 text-white" />
                        </div>
                        <h4 className="font-semibold text-pink-900 dark:text-pink-100 text-sm">USNCO</h4>
                      </div>
                    </Card>
                  </Link>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 bg-card border-border hover:border-primary hover:scale-105 transition-all animate-fade-in group" style={{ animationDelay: "100ms" }}>
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <BookOpen className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">12,000+ Problems</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Official problems from AMC, AIME, USAPhO, USABO, USNCO, Science Bowl, and Science Bee
            </p>
          </Card>

          <Card className="p-6 bg-card border-border hover:border-primary hover:scale-105 transition-all animate-fade-in group" style={{ animationDelay: "200ms" }}>
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">AI-Powered Assistant</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Get personalized hints and step-by-step guidance from our advanced AI tutor - always there to help you understand tough concepts
            </p>
          </Card>

          <Card className="p-6 bg-card border-border hover:border-primary hover:scale-105 transition-all animate-fade-in group" style={{ animationDelay: "300ms" }}>
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <Trophy className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Smart Tracking</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Track your progress and identify areas for improvement
            </p>
          </Card>
        </div>

        {/* New Feature Cards */}
        <h3 className="text-xl font-bold text-foreground mb-6 text-center animate-fade-in">Premium Tools (All Free)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link to="/auth" className="group">
            <Card className="p-5 bg-card border-border hover:border-primary hover:scale-105 transition-all animate-fade-in h-full" style={{ animationDelay: "400ms" }}>
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <FileText className="w-5 h-5 text-blue-500" />
              </div>
              <h4 className="font-semibold text-foreground mb-1">Formula Reference</h4>
              <p className="text-xs text-muted-foreground">Essential formulas for every olympiad</p>
            </Card>
          </Link>

          <Link to="/auth" className="group">
            <Card className="p-5 bg-card border-border hover:border-primary hover:scale-105 transition-all animate-fade-in h-full" style={{ animationDelay: "500ms" }}>
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500/20 to-teal-500/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Calendar className="w-5 h-5 text-green-500" />
              </div>
              <h4 className="font-semibold text-foreground mb-1">Study Planner</h4>
              <p className="text-xs text-muted-foreground">Personalized study schedules</p>
            </Card>
          </Link>

          <Link to="/auth" className="group">
            <Card className="p-5 bg-card border-border hover:border-primary hover:scale-105 transition-all animate-fade-in h-full" style={{ animationDelay: "600ms" }}>
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-red-500/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Layers className="w-5 h-5 text-orange-500" />
              </div>
              <h4 className="font-semibold text-foreground mb-1">Flashcards</h4>
              <p className="text-xs text-muted-foreground">Spaced repetition learning</p>
            </Card>
          </Link>

          <Link to="/auth" className="group">
            <Card className="p-5 bg-card border-border hover:border-primary hover:scale-105 transition-all animate-fade-in h-full" style={{ animationDelay: "700ms" }}>
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500/20 to-purple-500/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <BarChart3 className="w-5 h-5 text-pink-500" />
              </div>
              <h4 className="font-semibold text-foreground mb-1">Analytics</h4>
              <p className="text-xs text-muted-foreground">Track strengths & weaknesses</p>
            </Card>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-primary-glow py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Ready to Excel?
          </h2>
          <p className="text-base md:text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of students mastering olympiad competitions with OlympiadOS
          </p>
          <Link to="/auth">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-lg px-8 h-11 shadow-md">
              Get Started Today
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Landing;
