import { Link, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Trophy, Target, Brain, TrendingUp, ArrowLeft, LogOut, FileText, Calendar, Layers, BarChart3,
  Calculator, Award, Zap, Microscope, FlaskConical, Rocket, Star, Sparkles,
} from "lucide-react";
import { getProblemCount } from "@/data/problems";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import GradientMesh from "@/components/landing/GradientMesh";
import TiltCard from "@/components/TiltCard";

type Olympiad = {
  id: string;
  name: string;
  description: string;
  icon: typeof Trophy;
  grad: string;
  glow: string;
};

const olympiads: Olympiad[] = [
  { id: "amc8",        name: "AMC 8",         description: "Middle school mathematics competition",       icon: Calculator,  grad: "bg-gradient-cool",     glow: "195 95% 55%" },
  { id: "amc10",       name: "AMC 10",        description: "High school mathematics (grades 10 and below)", icon: Award,     grad: "bg-gradient-hero",     glow: "268 92% 62%" },
  { id: "amc12",       name: "AMC 12",        description: "High school mathematics (all grades)",        icon: Trophy,      grad: "bg-gradient-warm",     glow: "25 95% 62%" },
  { id: "aime",        name: "AIME",          description: "American Invitational Mathematics Examination", icon: Star,      grad: "bg-gradient-accent",   glow: "320 95% 65%" },
  { id: "sat",         name: "SAT Math",      description: "College Board SAT Mathematics section prep",  icon: Target,      grad: "bg-gradient-cool",     glow: "195 95% 55%" },
  { id: "apcalc",      name: "AP Calculus",   description: "AP Calculus AB & BC preparation",             icon: TrendingUp,  grad: "bg-gradient-hero",     glow: "268 92% 62%" },
  { id: "apphysics",   name: "AP Physics",    description: "AP Physics 1, 2, C preparation",              icon: Rocket,      grad: "bg-gradient-cool",     glow: "195 95% 55%" },
  { id: "apchem",      name: "AP Chemistry",  description: "AP Chemistry exam preparation",               icon: FlaskConical, grad: "bg-gradient-warm",    glow: "25 95% 62%" },
  { id: "apbio",       name: "AP Biology",    description: "AP Biology exam preparation",                 icon: Microscope,  grad: "bg-gradient-accent",   glow: "320 95% 65%" },
  { id: "uspho",       name: "USAPhO",        description: "USA Physics Olympiad",                        icon: Rocket,      grad: "bg-gradient-cool",     glow: "195 95% 55%" },
  { id: "sciencebowl", name: "Science Bowl",  description: "National Science Bowl competition",           icon: Zap,         grad: "bg-gradient-hero",     glow: "268 92% 62%" },
  { id: "sciencebee",  name: "Science Bee",   description: "International Science Bee competition",       icon: Brain,       grad: "bg-gradient-warm",     glow: "25 95% 62%" },
  { id: "usabo",       name: "USABO",         description: "USA Biology Olympiad",                        icon: Microscope,  grad: "bg-gradient-accent",   glow: "320 95% 65%" },
  { id: "usnco",       name: "USNCO",         description: "USA National Chemistry Olympiad",             icon: FlaskConical, grad: "bg-gradient-warm",    glow: "25 95% 62%" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] as const } },
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [stats, setStats] = useState({ totalSolved: 0, correctCount: 0, accuracy: 0, streak: 0 });
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const fetchUserStats = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        const { data: profile } = await supabase
          .from("profiles").select("full_name").eq("id", user.id).single();
        if (profile?.full_name) setUserName(profile.full_name.split(" ")[0]);

        const { data: attempts } = await supabase
          .from("problem_attempts")
          .select("correct, attempted_at")
          .eq("user_id", user.id)
          .order("attempted_at", { ascending: false });

        if (attempts) {
          const totalSolved = attempts.length;
          const correctCount = attempts.filter((a) => a.correct).length;
          const accuracy = totalSolved > 0 ? Math.round((correctCount / totalSolved) * 100) : 0;

          const today = new Date();
          today.setHours(0, 0, 0, 0);
          let streak = 0;
          let currentDate = new Date(today);
          const attemptDates = new Set(
            attempts.map((a) => {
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
      toast({ title: "Error", description: "Failed to sign out", variant: "destructive" });
    } else {
      toast({ title: "Signed out", description: "You've been successfully signed out" });
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20 relative overflow-x-hidden">
      {/* Animated Gradient Mesh Background */}
      <div className="fixed inset-0 -z-10">
        <GradientMesh intensity="subtle" />
      </div>

      {/* Hero Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative px-6 py-12 md:py-16 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-hero opacity-95" />
        <div className="absolute inset-0 noise" />
        <motion.div
          className="absolute -top-32 -left-32 w-96 h-96 bg-white/15 rounded-full blur-3xl"
          animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-32 -right-32 w-96 h-96 bg-white/15 rounded-full blur-3xl"
          animate={{ x: [0, -60, 0], y: [0, -40, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="max-w-5xl mx-auto relative">
          <div className="flex justify-between items-start mb-6">
            <motion.div whileHover={{ x: -5 }}>
              <Link to="/" className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors text-sm font-medium">
                <ArrowLeft className="w-5 h-5" /> Back to Home
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" onClick={handleLogout} className="text-white hover:bg-white/20 rounded-xl">
                <LogOut className="w-4 h-4 mr-2" /> Sign Out
              </Button>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-3 text-white leading-[1.05] flex flex-wrap items-center gap-3">
              <span className="text-shimmer">{userName ? `Hey ${userName}` : "Welcome back"}</span>
              <motion.span
                animate={{ rotate: [0, 14, -14, 0], scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 2.5 }}
                className="inline-block"
              >
                <Sparkles className="w-8 h-8" />
              </motion.span>
            </h1>
            <p className="text-lg text-white/90 font-mono text-sm md:text-base tracking-wide">
              {`> Ready to crush some problems today?`}
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-2 mt-6"
          >
            {[
              { to: "/formulas", icon: FileText, label: "Formulas" },
              { to: "/study-plan", icon: Calendar, label: "Study Plan" },
              { to: "/flashcards", icon: Layers, label: "Flashcards" },
              { to: "/analytics", icon: BarChart3, label: "Analytics" },
            ].map((item, i) => (
              <motion.div
                key={item.to}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.08, ease: [0.34, 1.56, 0.64, 1] }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to={item.to}>
                  <Button size="sm" className="bg-card hover:bg-secondary text-foreground border border-border rounded-xl font-semibold shadow-medium">
                    <item.icon className="w-4 h-4 mr-1.5" /> {item.label}
                  </Button>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.header>

      {/* Stats Section - floating glass card */}
      <div className="max-w-5xl mx-auto px-6 -mt-10 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.4 }}>
          <Card className="p-6 md:p-8 shadow-pop glass border-border/40 rounded-3xl">
            {loading ? (
              <div className="text-center py-4">
                <motion.div
                  className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { value: stats.totalSolved, label: "Problems Viewed", grad: "bg-gradient-cool" },
                  { value: `${stats.accuracy}%`, label: "Accuracy", grad: "bg-gradient-hero" },
                  { value: stats.streak, label: "Day Streak 🔥", grad: "bg-gradient-warm" },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1, ease: [0.34, 1.56, 0.64, 1] }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className={`text-4xl md:text-5xl font-display font-bold gradient-text mb-1`}>{stat.value}</div>
                    <div className="text-xs text-muted-foreground mt-1 uppercase tracking-wider font-semibold">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            )}
          </Card>
        </motion.div>
      </div>

      {/* Olympiads Grid */}
      <div className="max-w-5xl mx-auto px-6 mt-12">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="mb-6">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-2">Pick your battle</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold">Choose your <span className="gradient-text">olympiad</span></h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {olympiads.map((olympiad) => {
            const Icon = olympiad.icon;
            return (
              <motion.div key={olympiad.id} variants={itemVariants}>
                <TiltCard glowColor={olympiad.glow}>
                  <Link to={`/contest/${olympiad.id}`}>
                    <Card className="p-6 cursor-pointer glass border-border/40 rounded-3xl overflow-hidden relative group hover:border-primary/40 transition-all">
                      <div className={`absolute -top-12 -right-12 w-40 h-40 rounded-full ${olympiad.grad} opacity-20 blur-2xl group-hover:opacity-40 transition-opacity`} />
                      <div className="flex items-start gap-4 relative">
                        <motion.div
                          className={`p-3 rounded-2xl ${olympiad.grad} shadow-medium shrink-0`}
                          whileHover={{ rotate: 8, scale: 1.1 }}
                        >
                          <Icon className="w-6 h-6 text-white" />
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-xl font-display font-bold text-foreground group-hover:gradient-text transition-all">
                            {olympiad.name}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1 leading-snug">{olympiad.description}</p>
                          <div className="mt-3 text-xs text-primary font-semibold flex items-center gap-1">
                            <Sparkles className="w-3 h-3" /> {getProblemCount(olympiad.id)} problems available
                          </div>
                        </div>
                      </div>
                    </Card>
                  </Link>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
