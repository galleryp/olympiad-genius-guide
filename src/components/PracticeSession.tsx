import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  CheckCircle2, XCircle, ArrowRight, Trophy, ArrowLeft, Lightbulb, MessageSquare,
  Send, Filter, Sparkles, Infinity as InfinityIcon, Wand2, Keyboard, Timer, Flame,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import type { Problem } from "@/data/problems";
import LatexRenderer from "./LatexRenderer";
import Confetti from "./Confetti";
import { cn } from "@/lib/utils";

interface PracticeSessionProps {
  problems: Problem[];
  olympiadId: string;
  olympiadName: string;
  mode?: string;
  timeLimit?: number;
}

const PracticeSession = ({ problems, olympiadId, olympiadName, mode = "practice", timeLimit }: PracticeSessionProps) => {
  const [allProblems, setAllProblems] = useState<Problem[]>(problems);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState<Problem[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [revealedHints, setRevealedHints] = useState(0);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiMessage, setAiMessage] = useState("");
  const [aiChat, setAiChat] = useState<Array<{ role: string; content: string }>>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");
  const [selectedTopic, setSelectedTopic] = useState<string>("all");
  const [isGeneratingProblem, setIsGeneratingProblem] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(timeLimit ? timeLimit * 60 : 0);
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [confettiShow, setConfettiShow] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const { toast } = useToast();
  const navigate = useNavigate();
  const chatEndRef = useRef<HTMLDivElement>(null);

  const difficulties = ["Easy", "Medium", "Hard", "Very Hard"];
  const topics = [...new Set(allProblems.map((p) => p.topic))];

  const filteredProblems = isReviewMode
    ? wrongAnswers
    : allProblems.filter((problem) => {
        const matchesDifficulty = selectedDifficulty === "all" || problem.difficulty === selectedDifficulty;
        const matchesTopic = selectedTopic === "all" || problem.topic === selectedTopic;
        return matchesDifficulty && matchesTopic;
      });

  const currentProblem = filteredProblems[currentIndex];
  const progress = currentProblem ? ((currentIndex + 1) / filteredProblems.length) * 100 : 0;

  useEffect(() => {
    setAllProblems(problems);
  }, [problems]);

  useEffect(() => {
    setCurrentIndex(0);
    setSelectedAnswer("");
    setIsAnswered(false);
    setShowExplanation(false);
    setShowHints(false);
    setRevealedHints(0);
    setAiOpen(false);
    setAiChat([]);
    setCorrectAnswers(0);
    setStreak(0);
  }, [selectedDifficulty, selectedTopic]);

  // Reset timer for each new question
  useEffect(() => {
    setQuestionStartTime(Date.now());
  }, [currentIndex]);

  // Timer effect for timed mode
  useEffect(() => {
    if (mode === "timed" && timeRemaining > 0 && !isAnswered) {
      const timer = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            toast({ title: "Time's Up!", description: "Moving to results", variant: "destructive" });
            setTimeout(() => navigate("/dashboard"), 1500);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [mode, timeRemaining, isAnswered, navigate, toast]);

  // Track problem view
  useEffect(() => {
    if (!currentProblem) return;
    const trackProblemView = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data: existing } = await supabase
            .from("problem_attempts")
            .select("id")
            .eq("user_id", user.id)
            .eq("problem_id", currentProblem.id)
            .maybeSingle();
          if (!existing) {
            await supabase.from("problem_attempts").insert({
              user_id: user.id,
              problem_id: currentProblem.id,
              olympiad_id: olympiadId,
              correct: false,
            });
          }
        }
      } catch (error) {
        console.error("Error tracking problem view:", error);
      }
    };
    trackProblemView();
  }, [currentProblem?.id, olympiadId]);

  const checkAnswer = useCallback(async () => {
    if (!currentProblem) return;
    if (!selectedAnswer) {
      toast({ title: "Pick an answer first", variant: "destructive" });
      return;
    }
    const isCorrect = selectedAnswer === currentProblem.answer;
    setIsAnswered(true);
    setShowExplanation(true);

    if (isCorrect) {
      setCorrectAnswers((p) => p + 1);
      setStreak((s) => {
        const ns = s + 1;
        setBestStreak((b) => Math.max(b, ns));
        return ns;
      });
      setConfettiShow(true);
      setTimeout(() => setConfettiShow(false), 1800);
    } else {
      setStreak(0);
      setWrongAnswers((prev) => (prev.find((p) => p.id === currentProblem.id) ? prev : [...prev, currentProblem]));
    }

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const timeSpent = Math.round((Date.now() - questionStartTime) / 1000);
        await supabase
          .from("problem_attempts")
          .update({ correct: isCorrect, time_spent_seconds: timeSpent, hints_used: revealedHints })
          .eq("user_id", user.id)
          .eq("problem_id", currentProblem.id);
      }
    } catch (error) {
      console.error("Error updating attempt:", error);
    }
  }, [selectedAnswer, currentProblem, toast, questionStartTime, revealedHints]);

  const generateSimilarProblem = async () => {
    if (!currentProblem) return;
    setIsGeneratingProblem(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-problem", {
        body: { olympiadId, topic: currentProblem.topic, difficulty: currentProblem.difficulty, count: 3 },
      });
      if (error) throw error;
      if (data.problems?.length > 0) {
        setAllProblems((prev) => [...prev, ...data.problems]);
        toast({ title: `+${data.problems.length} fresh AI problems ✨`, description: "Loaded into your queue." });
      }
    } catch (error: any) {
      const msg = error?.message || "";
      if (msg.includes("429")) toast({ title: "Slow down", description: "Rate limit. Try in a moment.", variant: "destructive" });
      else toast({ title: "Generation Error", description: "Try again!", variant: "destructive" });
    } finally {
      setIsGeneratingProblem(false);
    }
  };

  const generateBatchAIProblems = async () => {
    setIsGeneratingProblem(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-problem", {
        body: {
          olympiadId,
          topic: selectedTopic !== "all" ? selectedTopic : undefined,
          difficulty: selectedDifficulty !== "all" ? selectedDifficulty : "Medium",
          count: 5,
        },
      });
      if (error) throw error;
      if (data.problems?.length > 0) {
        setAllProblems((prev) => [...prev, ...data.problems]);
        toast({ title: `${data.problems.length} AI problems ready 🤖`, description: "Infinite practice unlocked." });
      }
    } catch {
      toast({ title: "Error", description: "Failed to generate problems.", variant: "destructive" });
    } finally {
      setIsGeneratingProblem(false);
    }
  };

  const nextQuestion = useCallback(() => {
    if (currentIndex < filteredProblems.length - 1) {
      setCurrentIndex((p) => p + 1);
      setSelectedAnswer("");
      setIsAnswered(false);
      setShowExplanation(false);
      setShowHints(false);
      setRevealedHints(0);
      setAiOpen(false);
      setAiChat([]);
      setAiMessage("");
    } else {
      const score = Math.round((correctAnswers / filteredProblems.length) * 100);
      if (isReviewMode) {
        toast({ title: "Review complete 🎊", description: `Reviewed ${wrongAnswers.length} problems` });
        navigate("/dashboard");
      } else if (wrongAnswers.length > 0 && mode === "timed") {
        toast({ title: "Session complete 🎊", description: `${correctAnswers}/${filteredProblems.length} (${score}%). Review wrong?` });
      } else {
        toast({ title: "Session complete 🎊", description: `${correctAnswers}/${filteredProblems.length} (${score}%)` });
        navigate("/dashboard");
      }
    }
  }, [currentIndex, filteredProblems.length, correctAnswers, isReviewMode, wrongAnswers.length, mode, navigate, toast]);

  const startReviewMode = () => {
    if (wrongAnswers.length === 0) {
      toast({ title: "All correct!", description: "Nothing to review" });
      navigate("/dashboard");
      return;
    }
    setIsReviewMode(true);
    setCurrentIndex(0);
    setSelectedAnswer("");
    setIsAnswered(false);
    setShowExplanation(false);
    setShowHints(false);
    setRevealedHints(0);
    setCorrectAnswers(0);
    toast({ title: "Review mode", description: `Practicing ${wrongAnswers.length} problems` });
  };

  const sendAIMessage = async () => {
    if (!aiMessage.trim() || isAiLoading || !currentProblem) return;
    const userMessage = aiMessage;
    setAiMessage("");
    setAiChat((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsAiLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("adaptive-practice", {
        body: {
          messages: [...aiChat, { role: "user", content: userMessage }],
          problem: currentProblem.problem,
          hints: currentProblem.hints,
          userAnswer: selectedAnswer,
          correctAnswer: currentProblem.answer,
          conceptTags: currentProblem.conceptTags || [currentProblem.topic],
        },
      });
      if (error) throw error;
      setAiChat((prev) => [...prev, { role: "assistant", content: data.response }]);
      if (data.weakConcepts?.length > 0) {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          for (const concept of data.weakConcepts) {
            await supabase.from("weak_concepts").upsert(
              { user_id: user.id, olympiad_id: olympiadId, concept_tag: concept, incorrect_count: 1, total_attempts: 1 },
              { onConflict: "user_id,olympiad_id,concept_tag", ignoreDuplicates: false }
            );
          }
        }
      }
      setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch (error) {
      console.error("AI error:", error);
      toast({ title: "AI error", description: "Try again.", variant: "destructive" });
    } finally {
      setIsAiLoading(false);
    }
  };

  const revealNextHint = () => {
    if (!currentProblem) return;
    if (revealedHints < currentProblem.hints.length) setRevealedHints((p) => p + 1);
    if (!showHints) setShowHints(true);
  };

  // ===== Keyboard shortcuts =====
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Ignore if typing in input/textarea
      const target = e.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") return;
      if (!currentProblem) return;

      // 1-5 / A-E -> pick choice
      const numKey = parseInt(e.key, 10);
      if (numKey >= 1 && numKey <= currentProblem.choices.length && !isAnswered) {
        setSelectedAnswer(String.fromCharCode(64 + numKey));
        return;
      }
      const upper = e.key.toUpperCase();
      if (["A", "B", "C", "D", "E"].includes(upper) && !isAnswered) {
        const idx = upper.charCodeAt(0) - 65;
        if (idx < currentProblem.choices.length) {
          setSelectedAnswer(upper);
          return;
        }
      }
      if (e.key === "Enter") {
        e.preventDefault();
        if (isAnswered) nextQuestion();
        else checkAnswer();
      }
      if (upper === "H") setShowHints((p) => !p);
      if (upper === "I") setAiOpen((p) => !p);
      if (e.key === "?") setShowShortcuts((p) => !p);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [currentProblem, isAnswered, checkAnswer, nextQuestion]);

  if (!currentProblem || filteredProblems.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <Card className="p-10 text-center glass border-border/40 rounded-3xl max-w-md">
          {isReviewMode ? (
            <>
              <Trophy className="w-12 h-12 mx-auto mb-3 text-primary" />
              <p className="text-muted-foreground mb-5">No problems left to review.</p>
              <Button onClick={() => navigate("/dashboard")}>Back to Dashboard</Button>
            </>
          ) : (
            <>
              <p className="text-muted-foreground mb-4">No problems match your filters.</p>
              <Button onClick={() => { setSelectedDifficulty("all"); setSelectedTopic("all"); }}>
                Reset Filters
              </Button>
            </>
          )}
        </Card>
      </div>
    );
  }

  // Session complete prompt
  if (!isReviewMode && currentIndex >= filteredProblems.length && wrongAnswers.length > 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
        <div className="fixed inset-0 gradient-mesh -z-10" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <Card className="p-10 max-w-md text-center glass-strong border-border/40 rounded-3xl">
            <motion.div
              animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              <Trophy className="w-20 h-20 mx-auto mb-4 text-primary" style={{ filter: "drop-shadow(0 0 20px hsl(var(--primary) / 0.6))" }} />
            </motion.div>
            <h2 className="text-3xl font-display font-bold mb-2 gradient-text-aurora">Session Complete</h2>
            <p className="text-muted-foreground mb-2">
              <span className="text-2xl font-bold text-foreground">{correctAnswers}</span>
              <span className="text-muted-foreground"> / {filteredProblems.length}</span>
              <span className="ml-2 text-foreground font-semibold">({Math.round((correctAnswers / filteredProblems.length) * 100)}%)</span>
            </p>
            <p className="text-warning mb-6 text-sm">{wrongAnswers.length} wrong — practice them?</p>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => navigate("/dashboard")} className="flex-1 rounded-xl">Skip</Button>
              <Button onClick={startReviewMode} className="flex-1 bg-gradient-hero text-white shadow-glow rounded-xl">
                Review Wrong
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-background pb-32 relative">
      {/* Ambient background */}
      <div className="fixed inset-0 -z-10 gradient-mesh opacity-60" />
      <div className="fixed inset-0 -z-10 bg-grid opacity-30" />

      <Confetti show={confettiShow} />

      {/* Compact sticky header */}
      <header className="sticky top-0 z-40 glass-strong border-b border-border/40">
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-3 flex items-center gap-3 md:gap-5">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/dashboard")}
            className="text-muted-foreground hover:text-foreground rounded-xl shrink-0"
          >
            <ArrowLeft className="w-4 h-4 md:mr-1.5" />
            <span className="hidden md:inline">Exit</span>
          </Button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground truncate">
                {olympiadName} {isReviewMode && "· Review"}
              </span>
              <span className="text-xs font-mono text-primary shrink-0">
                {currentIndex + 1}/{filteredProblems.length}
              </span>
            </div>
            <div className="relative h-1.5 rounded-full overflow-hidden bg-muted">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-aurora"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                style={{ boxShadow: "0 0 12px hsl(var(--primary) / 0.6)" }}
              />
            </div>
          </div>

          {/* Live stats */}
          <div className="flex items-center gap-2 md:gap-4 shrink-0">
            {mode === "timed" && !isReviewMode && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg glass border border-border/40">
                <Timer className={cn("w-3.5 h-3.5", timeRemaining < 60 ? "text-destructive animate-pulse" : "text-accent")} />
                <span className={cn("text-sm font-mono font-semibold", timeRemaining < 60 && "text-destructive")}>
                  {formatTime(timeRemaining)}
                </span>
              </div>
            )}
            <AnimatePresence>
              {streak >= 2 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ ease: [0.34, 1.56, 0.64, 1] }}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gradient-pink text-white shadow-glow-pink"
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span className="text-sm font-bold">{streak}</span>
                </motion.div>
              )}
            </AnimatePresence>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg glass border border-success/30">
              <CheckCircle2 className="w-3.5 h-3.5 text-success" />
              <span className="text-sm font-mono font-semibold text-success">{correctAnswers}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main grid: question + sticky AI helper */}
      <div className="max-w-5xl mx-auto px-4 md:px-6 mt-6 md:mt-8 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6">
        <div className="space-y-5 min-w-0">
          {/* Filters */}
          {!isReviewMode && mode === "practice" && (
            <Card className="p-4 md:p-5 glass border-border/40 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <Filter className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold">Filters</span>
                <Badge className="ml-auto bg-gradient-aurora text-white border-0 text-[10px] gap-1">
                  <InfinityIcon className="w-3 h-3" /> AI Mode
                </Badge>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                  <SelectTrigger className="h-9 rounded-xl bg-background/60"><SelectValue placeholder="Difficulty" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Difficulties</SelectItem>
                    {difficulties.map((d) => (<SelectItem key={d} value={d}>{d}</SelectItem>))}
                  </SelectContent>
                </Select>
                <Select value={selectedTopic} onValueChange={setSelectedTopic}>
                  <SelectTrigger className="h-9 rounded-xl bg-background/60"><SelectValue placeholder="Topic" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Topics</SelectItem>
                    {topics.map((t) => (<SelectItem key={t} value={t}>{t}</SelectItem>))}
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={generateBatchAIProblems}
                disabled={isGeneratingProblem}
                size="sm"
                className="w-full bg-gradient-aurora text-white border-0 rounded-xl font-semibold shadow-soft hover:shadow-glow-cyan transition-shadow"
              >
                {isGeneratingProblem ? (
                  <><div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />Generating…</>
                ) : (
                  <><Wand2 className="w-3.5 h-3.5 mr-2" />Generate 5 AI Problems<InfinityIcon className="w-3.5 h-3.5 ml-2" /></>
                )}
              </Button>
            </Card>
          )}

          {/* Problem card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProblem.id}
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -24, filter: "blur(6px)" }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            >
              <Card className="relative gradient-border p-6 md:p-8 rounded-2xl overflow-hidden">
                <div className="flex items-center gap-2 mb-5 flex-wrap">
                  <Badge className="bg-gradient-violet text-white border-0 shadow-soft">{currentProblem.difficulty}</Badge>
                  <Badge variant="outline" className="border-accent/40 text-accent">{currentProblem.topic}</Badge>
                  <Badge variant="secondary" className="font-mono text-xs">{currentProblem.year} #{currentProblem.number}</Badge>
                  {currentProblem.source && (
                    <Badge variant="outline" className="border-muted text-muted-foreground text-xs">{currentProblem.source}</Badge>
                  )}
                </div>

                <h2 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3">// Problem</h2>
                <div className="text-lg md:text-xl text-foreground leading-relaxed mb-7">
                  <LatexRenderer content={currentProblem.problem} />
                </div>

                {/* Answer options */}
                <div className="space-y-2.5">
                  {currentProblem.choices.map((choice, index) => {
                    const optionLetter = String.fromCharCode(65 + index);
                    const isCorrect = optionLetter === currentProblem.answer;
                    const isSelected = selectedAnswer === optionLetter;
                    const isWrong = isAnswered && isSelected && !isCorrect;
                    const showCorrect = isAnswered && isCorrect;

                    return (
                      <motion.button
                        key={index}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => !isAnswered && setSelectedAnswer(optionLetter)}
                        whileHover={!isAnswered ? { scale: 1.01, x: 4 } : undefined}
                        whileTap={!isAnswered ? { scale: 0.99 } : undefined}
                        animate={isWrong ? { x: [0, -8, 8, -8, 8, 0] } : {}}
                        transition={{ duration: 0.4 }}
                        className={cn(
                          "w-full text-left p-4 rounded-xl border-2 transition-all relative overflow-hidden group",
                          "flex items-center gap-4",
                          !isAnswered && !isSelected && "border-border/60 hover:border-primary/50 bg-card/40",
                          !isAnswered && isSelected && "border-primary bg-primary/10 shadow-neon",
                          showCorrect && "border-success bg-success/15 shadow-[0_0_24px_hsl(var(--success)/0.4)]",
                          isWrong && "border-destructive bg-destructive/15",
                          isAnswered && !isSelected && !isCorrect && "border-border/40 opacity-50"
                        )}
                      >
                        {/* Letter chip */}
                        <span
                          className={cn(
                            "shrink-0 w-9 h-9 rounded-lg flex items-center justify-center font-mono font-bold text-sm transition-all",
                            !isAnswered && !isSelected && "bg-muted text-muted-foreground group-hover:bg-primary/20 group-hover:text-primary",
                            !isAnswered && isSelected && "bg-gradient-violet text-white shadow-glow",
                            showCorrect && "bg-success text-success-foreground",
                            isWrong && "bg-destructive text-destructive-foreground"
                          )}
                        >
                          {optionLetter}
                        </span>
                        <span className="flex-1 text-base text-foreground">
                          <LatexRenderer content={choice} />
                        </span>
                        {showCorrect && (
                          <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ ease: [0.34, 1.56, 0.64, 1] }}>
                            <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                          </motion.div>
                        )}
                        {isWrong && (
                          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                            <XCircle className="w-5 h-5 text-destructive shrink-0" />
                          </motion.div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Quick action row */}
                {!isAnswered && (
                  <div className="flex items-center gap-2 mt-5 flex-wrap">
                    <Button
                      onClick={revealNextHint}
                      variant="outline"
                      size="sm"
                      className="rounded-xl border-warning/40 text-warning hover:bg-warning/10"
                    >
                      <Lightbulb className="w-4 h-4 mr-1.5" />
                      Hint {revealedHints > 0 && `(${revealedHints}/${currentProblem.hints.length})`}
                    </Button>
                    <Button
                      onClick={() => setAiOpen((p) => !p)}
                      variant="outline"
                      size="sm"
                      className="rounded-xl border-accent/40 text-accent hover:bg-accent/10"
                    >
                      <MessageSquare className="w-4 h-4 mr-1.5" />
                      Ask AI
                    </Button>
                    <Button
                      onClick={() => setShowShortcuts((p) => !p)}
                      variant="ghost"
                      size="sm"
                      className="rounded-xl text-muted-foreground ml-auto"
                    >
                      <Keyboard className="w-4 h-4 mr-1.5" />
                      Shortcuts
                    </Button>
                  </div>
                )}
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Hints */}
          <AnimatePresence>
            {showHints && revealedHints > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="p-5 glass border-warning/30 rounded-2xl">
                  <div className="flex items-center gap-2 mb-3">
                    <Lightbulb className="w-4 h-4 text-warning" />
                    <span className="text-sm font-bold text-warning">Hints</span>
                  </div>
                  <div className="space-y-2.5">
                    {currentProblem.hints.slice(0, revealedHints).map((hint, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.08 }}
                        className="p-3 rounded-xl bg-warning/5 border border-warning/20"
                      >
                        <span className="text-[10px] font-mono uppercase tracking-wider text-warning font-bold">Hint {idx + 1}</span>
                        <div className="text-sm text-foreground mt-1"><LatexRenderer content={hint} /></div>
                      </motion.div>
                    ))}
                    {revealedHints < currentProblem.hints.length && (
                      <Button
                        onClick={revealNextHint}
                        variant="outline"
                        size="sm"
                        className="w-full rounded-xl border-warning/40 text-warning hover:bg-warning/10"
                      >
                        Reveal next ({revealedHints + 1}/{currentProblem.hints.length})
                      </Button>
                    )}
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Explanation */}
          <AnimatePresence>
            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
              >
                <Card className="p-6 glass-strong border-success/40 rounded-2xl">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4 text-success" />
                    <span className="text-sm font-mono uppercase tracking-wider text-success font-bold">// Solution</span>
                  </div>
                  <LatexRenderer content={currentProblem.solution} className="text-foreground" />
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action buttons */}
          {!isAnswered ? (
            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
              <Button
                onClick={checkAnswer}
                className="w-full h-14 text-base font-bold rounded-2xl bg-gradient-aurora text-white shadow-glow hover:shadow-glow-pink transition-all border-0"
                size="lg"
              >
                Submit Answer
                <span className="ml-3 text-xs font-mono opacity-70 px-2 py-0.5 rounded bg-white/20">↵ Enter</span>
              </Button>
            </motion.div>
          ) : (
            <div className="space-y-3">
              <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                <Button
                  onClick={nextQuestion}
                  className="w-full h-14 text-base font-bold rounded-2xl bg-gradient-aurora text-white shadow-glow hover:shadow-glow-pink transition-all border-0"
                  size="lg"
                >
                  {currentIndex < filteredProblems.length - 1 ? (
                    <>Next Question <ArrowRight className="w-5 h-5 ml-2" /></>
                  ) : (
                    <>Finish Session <Trophy className="w-5 h-5 ml-2" /></>
                  )}
                  <span className="ml-3 text-xs font-mono opacity-70 px-2 py-0.5 rounded bg-white/20">↵</span>
                </Button>
              </motion.div>
              {mode === "practice" && !isReviewMode && currentIndex >= filteredProblems.length - 2 && (
                <Button
                  onClick={generateSimilarProblem}
                  disabled={isGeneratingProblem}
                  variant="outline"
                  className="w-full rounded-xl border-accent/40 text-accent hover:bg-accent/10"
                  size="lg"
                >
                  {isGeneratingProblem ? (
                    <><div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin mr-2" />Generating…</>
                  ) : (
                    <><Wand2 className="w-4 h-4 mr-2" />Keep going — generate more<InfinityIcon className="w-4 h-4 ml-2" /></>
                  )}
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Side AI helper panel (desktop) */}
        <AnimatePresence>
          {aiOpen && mode === "practice" && (
            <motion.aside
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ ease: [0.4, 0, 0.2, 1] }}
              className="lg:w-[340px] lg:sticky lg:top-24 lg:self-start"
            >
              <Card className="glass-strong border-accent/30 rounded-2xl overflow-hidden flex flex-col h-[600px] max-h-[calc(100vh-7rem)]">
                <div className="p-4 border-b border-border/40 flex items-center gap-2 bg-gradient-cyan/10">
                  <div className="w-8 h-8 rounded-lg bg-gradient-cyan flex items-center justify-center shadow-glow-cyan">
                    <MessageSquare className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">AI Tutor</p>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Socratic mode</p>
                  </div>
                  <Button size="sm" variant="ghost" onClick={() => setAiOpen(false)} className="h-7 w-7 p-0">
                    <XCircle className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {aiChat.length === 0 && (
                    <div className="text-center py-8">
                      <Sparkles className="w-8 h-8 mx-auto mb-2 text-accent opacity-50" />
                      <p className="text-xs text-muted-foreground">Ask anything about this problem.<br />I'll guide you, not solve it.</p>
                    </div>
                  )}
                  {aiChat.map((msg, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn(
                        "p-3 rounded-xl text-sm",
                        msg.role === "user"
                          ? "bg-primary/15 border border-primary/30 ml-4"
                          : "bg-muted/50 border border-border/40 mr-4"
                      )}
                    >
                      <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1">
                        {msg.role === "user" ? "You" : "Tutor"}
                      </p>
                      {msg.role === "user"
                        ? <p className="text-foreground">{msg.content}</p>
                        : <LatexRenderer content={msg.content} className="text-foreground text-sm" />}
                    </motion.div>
                  ))}
                  {isAiLoading && (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground p-3">
                      <div className="w-3 h-3 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                      Thinking…
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>
                <div className="p-3 border-t border-border/40 flex gap-2">
                  <Textarea
                    value={aiMessage}
                    onChange={(e) => setAiMessage(e.target.value)}
                    placeholder="Ask for a nudge…"
                    className="resize-none rounded-xl text-sm min-h-0"
                    rows={2}
                    onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendAIMessage(); } }}
                  />
                  <Button onClick={sendAIMessage} disabled={isAiLoading || !aiMessage.trim()} size="icon" className="bg-gradient-cyan text-white shrink-0 rounded-xl">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      {/* Shortcuts overlay */}
      <AnimatePresence>
        {showShortcuts && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowShortcuts(false)}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong rounded-2xl p-6 max-w-sm w-full border border-border/40"
            >
              <div className="flex items-center gap-2 mb-4">
                <Keyboard className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-lg">Keyboard Shortcuts</h3>
              </div>
              <div className="space-y-2 text-sm">
                {[
                  ["1-5 / A-E", "Pick answer"],
                  ["Enter", "Submit / Next"],
                  ["H", "Toggle hints"],
                  ["I", "Toggle AI tutor"],
                  ["?", "This menu"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between py-1.5 border-b border-border/30 last:border-0">
                    <span className="text-muted-foreground">{v}</span>
                    <kbd className="px-2.5 py-1 rounded-lg bg-muted text-foreground font-mono text-xs border border-border">{k}</kbd>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PracticeSession;
