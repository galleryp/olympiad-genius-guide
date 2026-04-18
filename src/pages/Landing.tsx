import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Trophy, BookOpen, Sparkles, ArrowRight, FileText, Calendar, Layers, BarChart3,
  Star, Zap, Shield, Globe, ChevronRight, Brain, Target, Rocket, MessageCircle,
} from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ThemeToggle } from "@/components/ThemeToggle";
import SlotCounter from "@/components/SlotCounter";
import GradientMesh from "@/components/landing/GradientMesh";
import TiltCard from "@/components/TiltCard";
import AnimatedText from "@/components/AnimatedText";
import { motion, useScroll, useTransform } from "framer-motion";

// Lazy-load heavy 3D scene so initial paint is fast
const FloatingShapes = lazy(() => import("@/components/three/FloatingShapes"));

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] as const },
};

const staggerContainer = {
  initial: {},
  animate: { transition: { staggerChildren: 0.08 } },
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] as const },
};

const Landing = () => {
  const [stats, setStats] = useState({
    total_users: 185000,
    total_problems_solved: 1247000,
    total_problems: 50000,
  });
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);

  useEffect(() => {
    const fetchStats = async () => {
      const { data, error } = await supabase.from("global_stats").select("*");
      if (data && !error) {
        const statsObj: any = {};
        data.forEach((stat) => { statsObj[stat.stat_key] = stat.stat_value; });
        setStats((prev) => ({
          total_users: Math.max(prev.total_users, statsObj.total_users ?? 0),
          total_problems_solved: Math.max(prev.total_problems_solved, statsObj.total_problems_solved ?? 0),
          total_problems: Math.max(prev.total_problems, statsObj.total_problems ?? 0),
        }));
      }
    };
    fetchStats();
    const channel = supabase
      .channel("global-stats-changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "global_stats" }, (payload) => {
        if (payload.new && typeof payload.new === "object" && "stat_key" in payload.new && "stat_value" in payload.new) {
          const newData = payload.new as { stat_key: string; stat_value: number };
          setStats((prev) => ({
            ...prev,
            [newData.stat_key]: Math.max(prev[newData.stat_key as keyof typeof prev] ?? 0, newData.stat_value),
          }));
        }
      })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, []);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Global animated gradient mesh */}
      <div className="fixed inset-0 -z-10">
        <GradientMesh intensity="vivid" />
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="border-b border-border/40 glass sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <div className="flex items-center gap-8">
            <motion.div className="flex items-center gap-2.5" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <div className="relative">
                <div className="w-9 h-9 rounded-xl bg-gradient-hero flex items-center justify-center shadow-glow">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <motion.div
                  className="absolute inset-0 rounded-xl bg-gradient-hero blur-lg -z-10"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </div>
              <span className="text-xl font-display font-bold gradient-text-rainbow">OlympiadOS</span>
            </motion.div>
            <div className="hidden md:flex items-center gap-6">
              {["Lessons", "Practice", "Reviews", "About Us"].map((item) => (
                <motion.div key={item} whileHover={{ y: -2 }}>
                  <Link
                    to={item === "Reviews" ? "/reviews" : item === "About Us" ? "/about" : "/auth"}
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-hero group-hover:w-full transition-all duration-300" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link to="/auth">
              <Button variant="ghost" size="sm" className="font-medium">Login</Button>
            </Link>
            <Link to="/auth">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="sm" className="bg-gradient-hero text-white shadow-glow hover:shadow-glow-pink transition-all font-semibold rounded-xl">
                  Get Started
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </motion.div>
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Hero with 3D shapes */}
      <header className="relative max-w-7xl mx-auto px-6 pt-12 pb-20 md:pt-20 md:pb-28">
        {/* 3D scene floats behind content on the right */}
        <div className="absolute inset-0 pointer-events-none hidden md:block">
          <Suspense fallback={null}>
            <div className="absolute right-0 top-0 w-[60%] h-[120%] opacity-90">
              <FloatingShapes className="w-full h-full" />
            </div>
          </Suspense>
        </div>

        <motion.div
          className="relative max-w-3xl"
          style={{ opacity: heroOpacity, scale: heroScale }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full border border-primary/30 mb-6 shadow-soft"
          >
            <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }}>
              <Sparkles className="w-4 h-4 text-primary" />
            </motion.div>
            <span className="text-sm font-semibold text-foreground">Students' #1 Olympiad Platform</span>
            <motion.span
              className="px-2 py-0.5 bg-gradient-hero rounded-full text-xs font-bold text-white"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              FREE
            </motion.span>
          </motion.div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-[1.05] tracking-tight">
            <AnimatedText
              text="Make olympiads"
              as="span"
              className="text-shimmer block"
              stagger={0.04}
            />
            <AnimatedText
              text="ridiculously fun."
              as="span"
              className="gradient-text-aurora block"
              stagger={0.04}
              delay={0.4}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed"
          >
            Ace AMC, AIME, USAPhO, USABO, USNCO, and more with{" "}
            <strong className="text-foreground font-semibold">∞ AI-generated problems</strong>, smart flashcards, AP unit notes, and your own personal AI tutor. 100% free, forever.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 items-start"
          >
            <Link to="/auth">
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="bg-gradient-hero text-white hover:opacity-95 rounded-2xl px-8 h-14 text-base font-bold shadow-pop">
                  Start Learning Free
                  <Sparkles className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            </Link>
            <Link to="/reviews">
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" variant="outline" className="rounded-2xl px-8 h-14 text-base font-semibold border-2 hover:bg-card backdrop-blur">
                  See Reviews
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-sm text-muted-foreground mt-8 flex flex-wrap items-center gap-5"
          >
            <span className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-success" /> Free Forever
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-warning" /> No Credit Card
            </span>
            <span className="flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-primary" /> Global Access
            </span>
          </motion.div>
        </motion.div>
      </header>

      {/* Stats Section - glowing glass cards */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4"
        >
          {[
            { value: "#1", label: "Students' Choice" },
            { value: "15+", label: "Olympiads" },
            { value: "100%", label: "Free Forever" },
            { value: "∞", label: "AI Problems" },
            { value: "slot", numericTarget: stats.total_problems_solved || 891400, label: "Problems Solved" },
            { value: "slot", numericTarget: stats.total_users || 124800, label: "Happy Learners" },
          ].map((stat) => (
            <motion.div key={stat.label} variants={fadeInUp}>
              <div className="glass rounded-2xl p-4 text-center border border-border/40 hover:border-primary/40 transition-all bouncy-hover h-full">
                <div className="text-2xl md:text-3xl font-display font-bold gradient-text mb-1">
                  {stat.value === "slot" && stat.numericTarget ? <SlotCounter target={stat.numericTarget} /> : stat.value}
                </div>
                <div className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wider font-medium">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How it works - 3 step bouncy section */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-3">How it works</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Three steps to <span className="gradient-text">olympiad mastery</span></h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { num: "01", icon: Target, title: "Pick your olympiad", desc: "Choose from AMC, AIME, USAPhO, USABO, AP exams, SAT, and more.", grad: "bg-gradient-cool" },
            { num: "02", icon: Brain, title: "Practice with AI", desc: "Get infinite, unique problems tailored to your skill level. Stuck? Your AI tutor is one tap away.", grad: "bg-gradient-hero" },
            { num: "03", icon: Rocket, title: "Track & dominate", desc: "Watch your accuracy climb, conquer weak topics, and score top percentile on test day.", grad: "bg-gradient-warm" },
          ].map((step, i) => (
            <motion.div key={step.num} variants={fadeInUp}>
              <TiltCard className="h-full">
                <Card className="p-7 h-full glass border-border/40 rounded-3xl relative overflow-hidden">
                  <div className={`absolute -top-12 -right-12 w-40 h-40 rounded-full ${step.grad} opacity-20 blur-2xl`} />
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-2xl ${step.grad} flex items-center justify-center shadow-medium`}>
                      <step.icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-4xl font-display font-bold text-muted-foreground/30">{step.num}</span>
                  </div>
                  <h3 className="text-xl font-display font-bold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </Card>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Curriculums Section */}
      <section className="relative py-16 md:py-20">
        <div className="absolute inset-0 bg-gradient-subtle opacity-60" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent mb-3">Curriculums</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-3">Every test, <span className="gradient-text">covered.</span></h2>
            <p className="text-muted-foreground text-sm">
              Looking for a different curriculum? <a href="https://sjsanjoseai.weebly.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">Contact us</a>
            </p>
          </motion.div>

          <Tabs defaultValue="mathematics" className="w-full">
            <TabsList className="bg-transparent border-b border-border w-full justify-start rounded-none h-auto p-0 mb-6 flex-wrap gap-2">
              {["mathematics", "physics", "biology", "chemistry", "sat", "ap"].map((tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className="data-[state=active]:bg-gradient-hero data-[state=active]:text-white data-[state=active]:shadow-medium rounded-xl px-4 py-2 text-sm capitalize font-semibold transition-all"
                >
                  {tab === "sat" ? "SAT Prep" : tab === "ap" ? "AP Exams" : tab}
                </TabsTrigger>
              ))}
            </TabsList>

            {[
              { val: "mathematics", items: [
                { id: "amc8", name: "AMC 8", grad: "bg-gradient-cool" },
                { id: "amc10", name: "AMC 10", grad: "bg-gradient-hero" },
                { id: "amc12", name: "AMC 12", grad: "bg-gradient-warm" },
                { id: "aime", name: "AIME", grad: "bg-gradient-accent" },
              ]},
              { val: "physics", items: [
                { id: "uspho", name: "USAPhO", grad: "bg-gradient-cool" },
                { id: "sciencebowl", name: "Science Bowl", grad: "bg-gradient-hero" },
              ]},
              { val: "biology", items: [
                { id: "usabo", name: "USABO", grad: "bg-gradient-cool" },
                { id: "sciencebee", name: "Science Bee", grad: "bg-gradient-warm" },
              ]},
              { val: "chemistry", items: [
                { id: "usnco", name: "USNCO", grad: "bg-gradient-accent" },
                { id: "apchem", name: "AP Chemistry", grad: "bg-gradient-warm" },
              ]},
              { val: "sat", items: [
                { id: "sat", name: "SAT Math", grad: "bg-gradient-cool" },
              ]},
              { val: "ap", items: [
                { id: "apcalc", name: "AP Calculus", grad: "bg-gradient-hero" },
                { id: "apphysics", name: "AP Physics", grad: "bg-gradient-cool" },
                { id: "apchem", name: "AP Chemistry", grad: "bg-gradient-warm" },
                { id: "apbio", name: "AP Biology", grad: "bg-gradient-accent" },
              ]},
            ].map((tab) => (
              <TabsContent key={tab.val} value={tab.val} className="mt-0">
                <motion.div
                  variants={staggerContainer}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
                >
                  {tab.items.map((item) => (
                    <motion.div key={item.id} variants={scaleIn}>
                      <Link to={`/contest/${item.id}`}>
                        <Card className="p-5 cursor-pointer glass border-border/40 rounded-2xl hover:border-primary/40 transition-all bouncy-hover relative overflow-hidden group">
                          <div className={`absolute -top-8 -right-8 w-24 h-24 rounded-full ${item.grad} opacity-30 blur-xl group-hover:opacity-60 transition-opacity`} />
                          <div className={`w-10 h-10 rounded-xl ${item.grad} flex items-center justify-center shadow-soft mb-3`}>
                            <Trophy className="w-5 h-5 text-white" />
                          </div>
                          <h4 className="font-display font-bold text-base text-foreground">{item.name}</h4>
                        </Card>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent mb-3">Features</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Built different. <span className="gradient-text">Built for you.</span></h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {[
            { icon: Sparkles, title: "∞ AI Problems", desc: "Never run out of practice. Our AI generates fresh, unique olympiad-style problems on demand.", grad: "bg-gradient-hero", glow: "268 92% 62%", badge: "NEW" },
            { icon: BookOpen, title: "50,000+ Problems", desc: "Official problems from AMC, AIME, USAPhO, USABO, USNCO, plus unlimited AI-generated ones.", grad: "bg-gradient-cool", glow: "195 95% 55%", badge: null },
            { icon: MessageCircle, title: "AI Tutor + Flashcards", desc: "Chat with a Socratic AI tutor. Generate flashcards on any topic. Track progress with adaptive analytics.", grad: "bg-gradient-warm", glow: "320 95% 65%", badge: "HOT" },
          ].map((feature) => (
            <motion.div key={feature.title} variants={fadeInUp}>
              <TiltCard className="h-full" glowColor={feature.glow}>
                <Card className="p-7 glass border-border/40 rounded-3xl h-full relative overflow-hidden">
                  {feature.badge && (
                    <span className="absolute top-4 right-4 text-[10px] font-bold px-2.5 py-1 rounded-full bg-gradient-hero text-white shadow-medium">{feature.badge}</span>
                  )}
                  <motion.div
                    className={`w-14 h-14 rounded-2xl ${feature.grad} flex items-center justify-center mb-5 shadow-medium`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <feature.icon className="w-7 h-7 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-display font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                </Card>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

        <motion.h3 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl font-display font-bold mb-6 text-center">
          Premium Tools <span className="gradient-text">(All Free)</span>
        </motion.h3>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {[
            { icon: FileText, title: "Formulas", desc: "Reference for every olympiad", grad: "bg-gradient-cool" },
            { icon: Calendar, title: "Study Plan", desc: "AI-personalized schedule", grad: "bg-gradient-hero" },
            { icon: Layers, title: "Flashcards", desc: "Spaced repetition learning", grad: "bg-gradient-warm" },
            { icon: BarChart3, title: "Analytics", desc: "Track your every win", grad: "bg-gradient-accent" },
          ].map((tool) => (
            <motion.div key={tool.title} variants={fadeInUp}>
              <Link to="/auth" className="group block h-full">
                <Card className="p-5 glass border-border/40 rounded-2xl h-full bouncy-hover hover:border-primary/40 transition-all">
                  <motion.div className={`w-11 h-11 rounded-xl ${tool.grad} flex items-center justify-center mb-3 shadow-soft`} whileHover={{ scale: 1.1, rotate: 8 }}>
                    <tool.icon className="w-5 h-5 text-white" />
                  </motion.div>
                  <h4 className="font-display font-bold text-base text-foreground mb-1">{tool.title}</h4>
                  <p className="text-xs text-muted-foreground">{tool.desc}</p>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="relative py-16 md:py-20">
        <div className="absolute inset-0 bg-gradient-subtle opacity-60" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-3">Loved by students</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold">Don't just take our word.</h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              { quote: "OlympiadOS helped me qualify for AIME in just 3 months of practice!", name: "Alex K.", role: "AMC 10 Qualifier", grad: "bg-gradient-cool" },
              { quote: "The AI tutor explains concepts better than any textbook I've used.", name: "Sarah M.", role: "USABO Semifinalist", grad: "bg-gradient-hero" },
              { quote: "Finally, a free platform that doesn't compromise on quality!", name: "James L.", role: "Science Bowl Captain", grad: "bg-gradient-warm" },
            ].map((t, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <Card className="p-7 glass border-border/40 rounded-3xl h-full bouncy-hover">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (<Star key={i} className="w-4 h-4 fill-warning text-warning" />))}
                  </div>
                  <p className="text-foreground mb-5 leading-relaxed">"{t.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full ${t.grad} flex items-center justify-center text-white font-bold shadow-soft`}>
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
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
          className="relative rounded-[2.5rem] bg-gradient-hero p-12 md:p-20 text-center overflow-hidden shadow-pop noise"
        >
          <motion.div
            className="absolute -top-20 -left-20 w-80 h-80 bg-white/20 rounded-full blur-3xl"
            animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/20 rounded-full blur-3xl"
            animate={{ x: [0, -60, 0], y: [0, -40, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="relative">
            <motion.h2
              className="text-4xl md:text-6xl font-display font-bold text-white mb-5 leading-tight"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              Ready to dominate <br className="hidden md:block" />your olympiad?
            </motion.h2>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto text-lg md:text-xl">
              Join {(stats.total_users || 48700).toLocaleString()}+ students already practicing on OlympiadOS. 100% free, forever.
            </p>
            <Link to="/auth">
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }} className="inline-block">
                <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/95 rounded-2xl px-10 h-14 text-base font-bold shadow-xl">
                  Start Learning Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 glass py-12 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-hero flex items-center justify-center">
                <Trophy className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold gradient-text-rainbow">OlympiadOS</span>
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
