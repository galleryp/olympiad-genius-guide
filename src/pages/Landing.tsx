import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Users, BookOpen, Sparkles, ArrowRight, Calculator, Atom, Dna, Beaker, Brain, FileText, Calendar, Layers, BarChart3, Zap, Shield, Clock, Star, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AnimatedCounter } from "@/components/ui/animated-counter";

const Landing = () => {
  const [stats, setStats] = useState({
    total_users: 1000,
    total_problems_solved: 0,
    total_problems: 12000,
  });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    const fetchStats = async () => {
      const { data, error } = await supabase
        .from("global_stats")
        .select("*");

      if (data && !error) {
        const statsObj: Record<string, number> = {};
        data.forEach((stat) => {
          statsObj[stat.stat_key] = stat.stat_value;
        });
        setStats(prev => ({ ...prev, ...statsObj }));
      }
    };

    fetchStats();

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
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <nav className="border-b border-border/50 bg-background/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-10">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-primary-glow group-hover:shadow-glow transition-all duration-300">
                <Trophy className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">OlympiadOS</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link to="/auth" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                Practice
              </Link>
              <Link to="/reviews" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                Reviews
              </Link>
              <Link to="/about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                About
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/auth">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground font-medium">
                Sign In
              </Button>
            </Link>
            <Link to="/auth">
              <Button size="sm" className="bg-gradient-to-r from-primary to-primary-glow text-primary-foreground shadow-md hover:shadow-glow hover:scale-105 transition-all duration-300">
                Get Started Free
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative max-w-7xl mx-auto px-6 pt-20 pb-16 md:pt-32 md:pb-24">
        {/* Background Effects */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "1s" }} />
        </div>

        <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-8 hover:bg-primary/15 transition-colors cursor-default">
            <Star className="w-4 h-4 text-primary fill-primary" />
            <span className="text-sm font-semibold text-primary">Trusted by {stats.total_users.toLocaleString()}+ students</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[1.1] tracking-tight">
            <span className="text-foreground">Master Every</span>
            <br />
            <span className="text-gradient">Science Olympiad</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Free AI-powered practice for AMC, AIME, USAPhO, USABO, USNCO, Science Bowl & Science Bee. 
            12,000+ problems, personalized learning, zero paywalls.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/auth">
              <Button size="lg" className="bg-gradient-to-r from-primary via-primary-glow to-primary text-primary-foreground px-8 h-14 text-lg font-semibold shadow-xl hover:shadow-glow hover:scale-105 transition-all duration-300 rounded-xl">
                Start Learning — It's Free
                <Sparkles className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg font-medium rounded-xl border-2 hover:bg-muted/50 transition-all">
                Learn More
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-8 rounded-3xl bg-gradient-to-br from-muted/50 to-muted/30 border border-border/50">
          {[
            { value: 12000, suffix: "+", label: "Practice Problems", icon: BookOpen },
            { value: 9, suffix: "+", label: "Olympiads Covered", icon: Trophy },
            { value: stats.total_users, suffix: "+", label: "Active Students", icon: Users },
            { value: 100, suffix: "%", label: "Free Forever", icon: Shield },
          ].map((stat, idx) => (
            <div key={idx} className="text-center group">
              <div className="flex justify-center mb-3">
                <div className="p-3 rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
              </div>
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} duration={2000} />
              </div>
              <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculums Section */}
      <section className="bg-muted/30 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Choose Your Path</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive practice materials for every major science olympiad
            </p>
          </div>

          <Tabs defaultValue="mathematics" className="w-full">
            <TabsList className="bg-background/80 backdrop-blur-sm border border-border/50 w-full md:w-auto justify-start rounded-xl p-1 mb-8">
              {[
                { value: "mathematics", icon: Calculator, label: "Math" },
                { value: "physics", icon: Atom, label: "Physics" },
                { value: "biology", icon: Dna, label: "Biology" },
                { value: "chemistry", icon: Beaker, label: "Chemistry" },
              ].map((tab) => (
                <TabsTrigger 
                  key={tab.value}
                  value={tab.value} 
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg px-6 py-2.5 flex items-center gap-2 transition-all"
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {[
              {
                value: "mathematics",
                title: "Mathematics Olympiads",
                items: [
                  { id: "amc8", name: "AMC 8", desc: "Middle school level", icon: Calculator },
                  { id: "amc10", name: "AMC 10", desc: "Grades 10 and below", icon: Calculator },
                  { id: "amc12", name: "AMC 12", desc: "All high school grades", icon: Calculator },
                  { id: "aime", name: "AIME", desc: "Invitational exam", icon: Brain },
                ],
              },
              {
                value: "physics",
                title: "Physics Olympiads",
                items: [
                  { id: "uspho", name: "USAPhO", desc: "USA Physics Olympiad", icon: Atom },
                  { id: "sciencebowl", name: "Science Bowl", desc: "National competition", icon: Zap },
                ],
              },
              {
                value: "biology",
                title: "Biology Olympiads",
                items: [
                  { id: "usabo", name: "USABO", desc: "USA Biology Olympiad", icon: Dna },
                  { id: "sciencebee", name: "Science Bee", desc: "International competition", icon: Sparkles },
                ],
              },
              {
                value: "chemistry",
                title: "Chemistry Olympiads",
                items: [
                  { id: "usnco", name: "USNCO", desc: "National Chemistry Olympiad", icon: Beaker },
                ],
              },
            ].map((tab) => (
              <TabsContent key={tab.value} value={tab.value} className="mt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {tab.items.map((item) => (
                    <Link key={item.id} to={`/contest/${item.id}`}>
                      <Card className="p-5 hover:border-primary hover:shadow-glow hover:-translate-y-1 transition-all duration-300 cursor-pointer border-border/50 bg-card/80 backdrop-blur-sm group">
                        <div className="flex items-center gap-4">
                          <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                            <item.icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">{item.name}</h4>
                            <p className="text-sm text-muted-foreground">{item.desc}</p>
                          </div>
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Everything You Need</h2>
          <p className="text-muted-foreground text-lg">Powerful tools to accelerate your olympiad preparation</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: BookOpen,
              title: "12,000+ Problems",
              description: "Curated problems from AMC, AIME, USAPhO, USABO, USNCO, and more",
              gradient: "from-primary/20 to-primary/5",
            },
            {
              icon: Sparkles,
              title: "AI Tutor",
              description: "Get personalized hints and step-by-step explanations instantly",
              gradient: "from-accent/20 to-accent/5",
            },
            {
              icon: BarChart3,
              title: "Smart Analytics",
              description: "Track progress, identify weaknesses, and optimize your study time",
              gradient: "from-success/20 to-success/5",
            },
            {
              icon: Layers,
              title: "Flashcard System",
              description: "Spaced repetition flashcards for concepts and formulas",
              gradient: "from-warning/20 to-warning/5",
            },
            {
              icon: Calendar,
              title: "Study Planner",
              description: "Personalized study plans with daily reminders and goals",
              gradient: "from-primary/20 to-primary/5",
            },
            {
              icon: FileText,
              title: "Formula Sheets",
              description: "Comprehensive reference sheets for every subject",
              gradient: "from-accent/20 to-accent/5",
            },
          ].map((feature, idx) => (
            <Card 
              key={idx}
              className={`p-8 bg-gradient-to-br ${feature.gradient} border-border/50 hover:border-primary/50 hover:-translate-y-1 transition-all duration-300 group`}
            >
              <div className="w-14 h-14 rounded-2xl bg-background flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-md">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Premium Tools Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 rounded-full border border-success/20 mb-6">
              <Shield className="w-4 h-4 text-success" />
              <span className="text-sm font-semibold text-success">100% Free Forever</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Premium Tools, Zero Cost</h2>
            <p className="text-muted-foreground text-lg">Access all features without any paywalls or subscriptions</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { href: "/formulas", icon: FileText, title: "Formula Sheet", desc: "120+ formulas with LaTeX" },
              { href: "/study-plan", icon: Calendar, title: "Study Planner", desc: "AI-generated plans" },
              { href: "/flashcards", icon: Layers, title: "Flashcards", desc: "100+ concept cards" },
              { href: "/analytics", icon: BarChart3, title: "Analytics", desc: "Track your progress" },
            ].map((tool, idx) => (
              <Link key={idx} to="/auth" className="group">
                <Card className="p-6 bg-card/80 backdrop-blur-sm border-border/50 hover:border-primary hover:shadow-glow hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <tool.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-foreground group-hover:text-primary transition-colors mb-1">{tool.title}</h4>
                      <p className="text-sm text-muted-foreground">{tool.desc}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="p-12 rounded-3xl bg-gradient-to-br from-primary via-primary-glow to-primary relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.05%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Excel?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-xl mx-auto">
              Join thousands of students mastering olympiad problems with AI-powered practice
            </p>
            <Link to="/auth">
              <Button size="lg" variant="secondary" className="bg-background text-primary hover:bg-background/90 px-8 h-14 text-lg font-semibold shadow-xl hover:scale-105 transition-all duration-300 rounded-xl">
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-primary/10">
                <Trophy className="w-5 h-5 text-primary" />
              </div>
              <span className="font-bold text-foreground">OlympiadOS</span>
            </div>
            <div className="flex items-center gap-8 text-sm text-muted-foreground">
              <Link to="/about" className="hover:text-primary transition-colors">About</Link>
              <Link to="/reviews" className="hover:text-primary transition-colors">Reviews</Link>
              <a href="mailto:gowripaliwal@gmail.com" className="hover:text-primary transition-colors">Contact</a>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 OlympiadOS. Free forever.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
