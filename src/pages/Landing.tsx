import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Users, BookOpen, Sparkles, ArrowRight, FileText, Calendar, Layers, BarChart3, Star, Zap, Shield, Globe, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ThemeToggle } from "@/components/ThemeToggle";
import { motion, useScroll, useTransform } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, ease: "easeOut" }
};

const Landing = () => {
  const [stats, setStats] = useState({
    total_users: 185000,
    total_problems_solved: 1247000,
    total_problems: 50000,
  });
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  useEffect(() => {
    const fetchStats = async () => {
      const { data, error } = await supabase
        .from("global_stats")
        .select("*");

      if (data && !error) {
        const statsObj: any = {};
        data.forEach((stat) => {
          statsObj[stat.stat_key] = stat.stat_value;
        });
        setStats(prev => ({
          total_users: Math.max(prev.total_users, statsObj.total_users ?? 0),
          total_problems_solved: Math.max(prev.total_problems_solved, statsObj.total_problems_solved ?? 0),
          total_problems: Math.max(prev.total_problems, statsObj.total_problems ?? 0),
        }));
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
              [newData.stat_key]: Math.max(prev[newData.stat_key as keyof typeof prev] ?? 0, newData.stat_value),
            }));
          }
        }
      )
      .subscribe();

    // Live increment effect - slowly tick up stats to feel alive
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        total_problems_solved: prev.total_problems_solved + Math.floor(Math.random() * 3) + 1,
        total_users: prev.total_users + (Math.random() < 0.3 ? 1 : 0),
      }));
    }, 4000);

    return () => {
      supabase.removeChannel(channel);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <motion.div 
          className="absolute top-20 -left-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
          animate={{ 
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-20 -right-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
          animate={{ 
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="border-b border-border/50 bg-background/80 backdrop-blur-xl sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <div className="flex items-center gap-8">
            <motion.div 
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="relative">
                <Trophy className="w-7 h-7 text-primary" />
                <motion.div 
                  className="absolute inset-0 bg-primary/30 rounded-full blur-lg"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary-glow">OlympiadOS</span>
            </motion.div>
            <div className="hidden md:flex items-center gap-6">
              {["Lessons", "Practice", "Reviews", "About Us"].map((item, i) => (
                <motion.div key={item} whileHover={{ y: -2 }} whileTap={{ y: 0 }}>
                  <Link 
                    to={item === "Reviews" ? "/reviews" : item === "About Us" ? "/about" : "/auth"} 
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors relative group"
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link to="/auth">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                Login
              </Button>
            </Link>
            <Link to="/auth">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="sm" className="bg-gradient-to-r from-primary to-primary-glow text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-shadow">
                  Get Started
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </motion.div>
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-6 pt-16 pb-12 md:pt-24 md:pb-20 relative">
        <motion.div 
          className="text-center"
          style={{ opacity, scale }}
        >
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-6"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-4 h-4 text-primary" />
            </motion.div>
            <span className="text-sm font-medium text-primary">Students' #1 Choice</span>
            <motion.span 
              className="px-2 py-0.5 bg-primary/20 rounded-full text-xs font-semibold text-primary"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              NEW
            </motion.span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="text-foreground">Zero Paywalls. Master </span>
            <motion.span 
              className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary-glow to-primary inline-block"
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              style={{ backgroundSize: "200% 200%" }}
            >
              Every Olympiad
            </motion.span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-lg text-muted-foreground mb-8 max-w-3xl mx-auto"
          >
            Ace AMC, AIME, USAPhO, USABO, USNCO, Science Bowl, and Science Bee with <strong className="text-foreground">∞ AI-generated practice questions</strong>, AI flashcards on any topic, AP unit notes, personalized mock exams, and your own AI tutor. All completely free.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 justify-center items-center"
          >
            <Link to="/auth">
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px hsl(var(--primary) / 0.4)" }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" className="bg-gradient-to-r from-primary to-primary-glow text-primary-foreground hover:opacity-90 rounded-xl px-8 h-12 text-base font-semibold shadow-xl shadow-primary/25">
                  Start Learning Free
                  <Sparkles className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            </Link>
            <Link to="/reviews">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" variant="outline" className="rounded-xl px-8 h-12 text-base border-2 hover:bg-muted/50">
                  See Reviews
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            </Link>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-sm text-muted-foreground mt-6 flex items-center justify-center gap-4"
          >
            <span className="flex items-center gap-1">
              <Shield className="w-4 h-4 text-success" />
              Free Forever
            </span>
            <span className="flex items-center gap-1">
              <Zap className="w-4 h-4 text-warning" />
              No Credit Card
            </span>
            <span className="flex items-center gap-1">
              <Globe className="w-4 h-4 text-primary" />
              Global Access
            </span>
          </motion.p>
        </motion.div>
      </header>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8"
        >
          {[
            { value: "#1", label: "Students' Choice", color: "text-primary" },
            { value: "15+", label: "Olympiads", color: "text-primary" },
            { value: "100%", label: "Free Forever", color: "text-success" },
            { value: "∞", label: "AI Practice Questions", color: "text-primary" },
            { value: `${(stats.total_problems_solved || 891400).toLocaleString()}+`, label: "Problems Solved", color: "text-primary" },
            { value: `${(stats.total_users || 124800).toLocaleString()}+`, label: "Happy Learners", color: "text-primary" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              className="text-center group"
            >
              <motion.div 
                className={`text-3xl md:text-4xl font-bold ${stat.color} mb-1`}
                whileHover={{ scale: 1.1 }}
              >
                {stat.value}
              </motion.div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Curriculums Section */}
      <section className="bg-muted/30 py-16 md:py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Curriculums</h2>
            <p className="text-muted-foreground text-sm">
              Looking for a different curriculum or course? <a href="https://sjsanjoseai.weebly.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline cursor-pointer font-medium">Contact us</a>
            </p>
          </motion.div>

          <Tabs defaultValue="mathematics" className="w-full">
            <TabsList className="bg-transparent border-b border-border w-full justify-start rounded-none h-auto p-0 mb-6 flex-wrap">
              {["mathematics", "physics", "biology", "chemistry", "sat", "ap"].map((tab) => (
                <TabsTrigger 
                  key={tab}
                  value={tab}
                  className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 text-sm capitalize"
                >
                  {tab === "sat" ? "SAT Prep" : tab === "ap" ? "AP Exams" : tab}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="mathematics" className="mt-0">
              <motion.div 
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
              >
                {[
                  { id: "amc8", name: "AMC 8", color: "blue" },
                  { id: "amc10", name: "AMC 10", color: "purple" },
                  { id: "amc12", name: "AMC 12", color: "amber" },
                  { id: "aime", name: "AIME", color: "red" },
                ].map((item) => (
                  <motion.div key={item.id} variants={scaleIn}>
                    <Link to={`/contest/${item.id}`}>
                      <Card className={`p-4 cursor-pointer border-${item.color}-300 bg-gradient-to-br from-${item.color}-50 to-${item.color}-100 dark:from-${item.color}-950 dark:to-${item.color}-900 dark:border-${item.color}-700 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300`}>
                        <h4 className={`font-semibold text-${item.color}-900 dark:text-${item.color}-100 text-sm`}>{item.name}</h4>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>

            <TabsContent value="physics" className="mt-0">
              <motion.div 
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
              >
                <motion.div variants={scaleIn}>
                  <Link to="/contest/uspho">
                    <Card className="p-4 cursor-pointer border-cyan-300 bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-950 dark:to-cyan-900 dark:border-cyan-700 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
                      <h4 className="font-semibold text-cyan-900 dark:text-cyan-100 text-sm">USAPhO</h4>
                    </Card>
                  </Link>
                </motion.div>
                <motion.div variants={scaleIn}>
                  <Link to="/contest/sciencebowl">
                    <Card className="p-4 cursor-pointer border-teal-300 bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-950 dark:to-teal-900 dark:border-teal-700 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
                      <h4 className="font-semibold text-teal-900 dark:text-teal-100 text-sm">Science Bowl</h4>
                    </Card>
                  </Link>
                </motion.div>
              </motion.div>
            </TabsContent>

            <TabsContent value="biology" className="mt-0">
              <motion.div 
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
              >
                <motion.div variants={scaleIn}>
                  <Link to="/contest/usabo">
                    <Card className="p-4 cursor-pointer border-emerald-300 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950 dark:to-emerald-900 dark:border-emerald-700 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
                      <h4 className="font-semibold text-emerald-900 dark:text-emerald-100 text-sm">USABO</h4>
                    </Card>
                  </Link>
                </motion.div>
                <motion.div variants={scaleIn}>
                  <Link to="/contest/sciencebee">
                    <Card className="p-4 cursor-pointer border-orange-300 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 dark:border-orange-700 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
                      <h4 className="font-semibold text-orange-900 dark:text-orange-100 text-sm">Science Bee</h4>
                    </Card>
                  </Link>
                </motion.div>
              </motion.div>
            </TabsContent>

            <TabsContent value="chemistry" className="mt-0">
              <motion.div variants={scaleIn} initial="initial" whileInView="animate" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <motion.div variants={scaleIn}>
                  <Link to="/contest/usnco">
                    <Card className="p-4 cursor-pointer border-pink-300 bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-950 dark:to-pink-900 dark:border-pink-700 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
                      <h4 className="font-semibold text-pink-900 dark:text-pink-100 text-sm">USNCO</h4>
                    </Card>
                  </Link>
                </motion.div>
                <motion.div variants={scaleIn}>
                  <Link to="/contest/apchem">
                    <Card className="p-4 cursor-pointer border-rose-300 bg-gradient-to-br from-rose-50 to-rose-100 dark:from-rose-950 dark:to-rose-900 dark:border-rose-700 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
                      <h4 className="font-semibold text-rose-900 dark:text-rose-100 text-sm">AP Chemistry</h4>
                    </Card>
                  </Link>
                </motion.div>
              </motion.div>
            </TabsContent>

            <TabsContent value="sat" className="mt-0">
              <motion.div 
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
              >
                <motion.div variants={scaleIn}>
                  <Link to="/contest/sat">
                    <Card className="p-4 cursor-pointer border-indigo-300 bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-950 dark:to-indigo-900 dark:border-indigo-700 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
                      <h4 className="font-semibold text-indigo-900 dark:text-indigo-100 text-sm">SAT Math</h4>
                    </Card>
                  </Link>
                </motion.div>
              </motion.div>
            </TabsContent>

            <TabsContent value="ap" className="mt-0">
              <motion.div 
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
              >
                <motion.div variants={scaleIn}>
                  <Link to="/contest/apcalc">
                    <Card className="p-4 cursor-pointer border-violet-300 bg-gradient-to-br from-violet-50 to-violet-100 dark:from-violet-950 dark:to-violet-900 dark:border-violet-700 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
                      <h4 className="font-semibold text-violet-900 dark:text-violet-100 text-sm">AP Calculus</h4>
                    </Card>
                  </Link>
                </motion.div>
                <motion.div variants={scaleIn}>
                  <Link to="/contest/apphysics">
                    <Card className="p-4 cursor-pointer border-sky-300 bg-gradient-to-br from-sky-50 to-sky-100 dark:from-sky-950 dark:to-sky-900 dark:border-sky-700 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
                      <h4 className="font-semibold text-sky-900 dark:text-sky-100 text-sm">AP Physics</h4>
                    </Card>
                  </Link>
                </motion.div>
                <motion.div variants={scaleIn}>
                  <Link to="/contest/apchem">
                    <Card className="p-4 cursor-pointer border-rose-300 bg-gradient-to-br from-rose-50 to-rose-100 dark:from-rose-950 dark:to-rose-900 dark:border-rose-700 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
                      <h4 className="font-semibold text-rose-900 dark:text-rose-100 text-sm">AP Chemistry</h4>
                    </Card>
                  </Link>
                </motion.div>
                <motion.div variants={scaleIn}>
                  <Link to="/contest/apbio">
                    <Card className="p-4 cursor-pointer border-lime-300 bg-gradient-to-br from-lime-50 to-lime-100 dark:from-lime-950 dark:to-lime-900 dark:border-lime-700 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
                      <h4 className="font-semibold text-lime-900 dark:text-lime-100 text-sm">AP Biology</h4>
                    </Card>
                  </Link>
                </motion.div>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {[
            { icon: Sparkles, title: "∞ AI-Generated Problems", desc: "Never run out of practice. Our AI generates fresh, unique olympiad-style problems on demand — infinite questions, zero repeats.", color: "from-purple-500 to-pink-500", badge: "NEW" },
            { icon: BookOpen, title: "50,000+ Practice Problems", desc: "Official problems from AMC, AIME, USAPhO, USABO, USNCO, Science Bowl, Science Bee, plus unlimited AI-generated ones.", color: "from-blue-500 to-purple-500", badge: null },
            { icon: Trophy, title: "AI Flashcards + Smart Tracking", desc: "Generate custom AI flashcards on any topic, study AP unit notes, and track your progress with adaptive analytics.", color: "from-amber-500 to-orange-500", badge: "HOT" },
          ].map((feature, i) => (
            <motion.div key={feature.title} variants={fadeInUp}>
              <Card className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 group h-full relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                {feature.badge && (
                  <span className={`absolute top-3 right-3 text-xs font-bold px-2 py-0.5 rounded-full bg-gradient-to-r ${feature.color} text-white shadow`}>{feature.badge}</span>
                )}
                <motion.div 
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </motion.div>
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.h3 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xl font-bold text-foreground mb-6 text-center"
        >
          Premium Tools <span className="text-primary">(All Free)</span>
        </motion.h3>
        
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {[
            { icon: FileText, title: "Formula Reference", desc: "Essential formulas for every olympiad", color: "from-blue-500 to-purple-500" },
            { icon: Calendar, title: "Study Planner", desc: "AI-powered personalized study schedule", color: "from-green-500 to-teal-500" },
            { icon: Layers, title: "Flashcards", desc: "Spaced repetition learning system", color: "from-orange-500 to-red-500" },
            { icon: BarChart3, title: "Analytics", desc: "Detailed performance insights", color: "from-pink-500 to-purple-500" },
          ].map((tool) => (
            <motion.div key={tool.title} variants={fadeInUp}>
              <Link to="/auth" className="group block h-full">
                <Card className="p-5 bg-card border-border hover:border-primary/50 transition-all duration-300 h-full relative overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${tool.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                  <motion.div 
                    className={`w-10 h-10 rounded-lg bg-gradient-to-br ${tool.color} flex items-center justify-center mb-3 shadow-md`}
                    whileHover={{ scale: 1.1 }}
                  >
                    <tool.icon className="w-5 h-5 text-white" />
                  </motion.div>
                  <h4 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">{tool.title}</h4>
                  <p className="text-xs text-muted-foreground">{tool.desc}</p>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="bg-muted/30 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Loved by Students</h2>
            <p className="text-muted-foreground">Join thousands of successful olympiad competitors</p>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              { quote: "OlympiadOS helped me qualify for AIME in just 3 months of practice!", name: "Alex K.", role: "AMC 10 Qualifier", stars: 5 },
              { quote: "The AI tutor explains concepts better than any textbook I've used.", name: "Sarah M.", role: "USABO Semifinalist", stars: 5 },
              { quote: "Finally, a free platform that doesn't compromise on quality!", name: "James L.", role: "Science Bowl Captain", stars: 5 },
            ].map((testimonial, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <Card className="p-6 bg-card border-border h-full">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-foreground mb-4 italic">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl bg-gradient-to-r from-primary to-primary-glow p-12 md:p-16 text-center overflow-hidden"
        >
          <motion.div 
            className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yIDItNCAyLTRzLTItMi00LTJjLTIgMC00IDItNCAyczIgNCA0IDRjMiAwIDQtMiA0LTJzLTIgMi0yIDR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"
            animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <div className="relative">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Ready to Master Your Olympiad?
            </motion.h2>
            <p className="text-primary-foreground/90 mb-8 max-w-2xl mx-auto text-lg">
              Join {(stats.total_users || 48700).toLocaleString()}+ students already practicing on OlympiadOS. 100% free, forever.
            </p>
            <Link to="/auth">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block"
              >
                <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 rounded-xl px-8 h-12 text-base font-semibold shadow-xl">
                  Start Learning Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Trophy className="w-6 h-6 text-primary" />
              <span className="font-bold text-foreground">OlympiadOS</span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link to="/about" className="hover:text-foreground transition-colors">About</Link>
              <Link to="/reviews" className="hover:text-foreground transition-colors">Reviews</Link>
              <a href="mailto:gowripaliwal@gmail.com" className="hover:text-foreground transition-colors">Contact</a>
            </div>
            <p className="text-sm text-muted-foreground">© 2025 OlympiadOS. Free for everyone.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
