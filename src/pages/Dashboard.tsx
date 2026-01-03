import { Link, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Trophy, Target, Brain, TrendingUp, ArrowLeft, LogOut, FileText, Calendar, Layers, BarChart3,
  Calculator, Award, Zap, Atom, Beaker, Microscope, FlaskConical, Rocket, Star, Sparkles, GraduationCap
} from "lucide-react";
import { getProblemCount } from "@/data/problems";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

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
    id: "sat",
    name: "SAT Math",
    description: "College Board SAT Mathematics section prep",
    icon: Target,
    color: "from-indigo-500 to-indigo-400",
    bgColor: "bg-indigo-500",
  },
  {
    id: "apcalc",
    name: "AP Calculus",
    description: "AP Calculus AB & BC preparation",
    icon: TrendingUp,
    color: "from-violet-500 to-violet-400",
    bgColor: "bg-violet-500",
  },
  {
    id: "apphysics",
    name: "AP Physics",
    description: "AP Physics 1, 2, C preparation",
    icon: Rocket,
    color: "from-sky-500 to-sky-400",
    bgColor: "bg-sky-500",
  },
  {
    id: "apchem",
    name: "AP Chemistry",
    description: "AP Chemistry exam preparation",
    icon: FlaskConical,
    color: "from-rose-500 to-rose-400",
    bgColor: "bg-rose-500",
  },
  {
    id: "apbio",
    name: "AP Biology",
    description: "AP Biology exam preparation",
    icon: Microscope,
    color: "from-lime-500 to-lime-400",
    bgColor: "bg-lime-500",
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
    icon: Brain,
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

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
        description: "You've been successfully signed out",
      });
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20 relative overflow-hidden">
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

      {/* Hero Section */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-primary to-primary-glow text-primary-foreground px-6 py-12 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yIDItNCAyLTRzLTItMi00LTJjLTIgMC00IDItNCAyczIgNCA0IDRjMiAwIDQtMiA0LTJzLTIgMi0yIDR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
        <div className="max-w-4xl mx-auto relative">
          <div className="flex justify-between items-start mb-4">
            <motion.div whileHover={{ x: -5 }}>
              <Link to="/" className="inline-flex items-center gap-2 text-primary-foreground/90 hover:text-primary-foreground transition-colors">
                <ArrowLeft className="w-5 h-5" />
                Back to Home
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="ghost"
                onClick={handleLogout}
                className="text-primary-foreground hover:bg-white/20"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-3 flex items-center gap-3">
              {userName ? `Welcome back, ${userName}!` : "OlympiadOS"}
              <motion.div
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <Sparkles className="w-8 h-8" />
              </motion.div>
            </h1>
            <p className="text-lg opacity-90">Master olympiad problems with AI-powered practice</p>
          </motion.div>
          
          {/* Quick Links */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-2 mt-4"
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
                transition={{ delay: 0.4 + i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to={item.to}>
                  <Button size="sm" variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-sm">
                    <item.icon className="w-4 h-4 mr-1" /> {item.label}
                  </Button>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.header>

      {/* Stats Section */}
      <div className="max-w-4xl mx-auto px-6 -mt-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="p-6 shadow-xl bg-card/80 backdrop-blur-xl border-border/50">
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
                  { value: stats.totalSolved, label: "Problems Viewed", color: "text-primary" },
                  { value: `${stats.accuracy}%`, label: "Accuracy", color: "text-foreground" },
                  { value: stats.streak, label: "Day Streak", color: "text-success" },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
                    <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            )}
          </Card>
        </motion.div>
      </div>

      {/* Olympiads Grid */}
      <div className="max-w-4xl mx-auto px-6 mt-8">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="text-2xl font-bold text-foreground mb-4"
        >
          Choose Your Olympiad
        </motion.h2>
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {olympiads.map((olympiad, index) => {
            const Icon = olympiad.icon;
            return (
              <motion.div
                key={olympiad.id}
                variants={itemVariants}
                whileHover={{ scale: 1.03, y: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link to={`/contest/${olympiad.id}`}>
                  <Card 
                    className="p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group bg-card/80 backdrop-blur-sm border-border/50 overflow-hidden relative"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${olympiad.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                    <div className="flex items-start gap-4 relative">
                      <motion.div 
                        className={`p-3 rounded-xl bg-gradient-to-br ${olympiad.color} shadow-lg`}
                        whileHover={{ rotate: 5, scale: 1.1 }}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                          {olympiad.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">{olympiad.description}</p>
                        <div className="mt-3 text-xs text-primary font-medium flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          {getProblemCount(olympiad.id)} problems available
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
