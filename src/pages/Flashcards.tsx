import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Trophy, ArrowLeft, RotateCcw, ChevronLeft, ChevronRight, Shuffle, Check, X, Sparkles, Flame, Target, Plus, Lightbulb, BookOpen, ChevronDown, ChevronUp, Wand2, Loader2, Brain, Star, TrendingUp, Info } from "lucide-react";
import LatexRenderer from "@/components/LatexRenderer";
import { Progress } from "@/components/ui/progress";
import { flashcardData, apNotes, Flashcard, APNote } from "@/data/flashcardData";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

// Spaced repetition difficulty levels
type CardDifficulty = "again" | "hard" | "good" | "easy";
interface CardState {
  id: string;
  interval: number; // days until next review
  easeFactor: number;
  dueDate: number; // timestamp
  repetitions: number;
}

const Flashcards = () => {
  const [cards, setCards] = useState<Flashcard[]>(flashcardData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [score, setScore] = useState({ correct: 0, incorrect: 0, hard: 0 });
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [masteredCards, setMasteredCards] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [activeTab, setActiveTab] = useState("flashcards");
  const [cardStates, setCardStates] = useState<Record<string, CardState>>({});
  const [reviewQueue, setReviewQueue] = useState<string[]>([]);
  const [sessionMode, setSessionMode] = useState<"normal" | "review">("normal");

  // Custom card creation
  const [newCardFront, setNewCardFront] = useState("");
  const [newCardBack, setNewCardBack] = useState("");
  const [newCardHint, setNewCardHint] = useState("");
  const [newCardCategory, setNewCardCategory] = useState("Custom");
  const [dialogOpen, setDialogOpen] = useState(false);

  // Notes
  const [expandedNotes, setExpandedNotes] = useState<string[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<string>("All");
  const [expandedSections, setExpandedSections] = useState<Record<string, string[]>>({});

  // AI flashcard generation
  const [aiTopic, setAiTopic] = useState("");
  const [aiCategory, setAiCategory] = useState("Math");
  const [aiCount, setAiCount] = useState("10");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPreview, setGeneratedPreview] = useState<Flashcard[]>([]);
  const { toast } = useToast();

  const categories = ["All", "Math", "Physics", "Chemistry", "Biology", "SAT", "AP", "Custom"];
  const apSubjects = ["All", "AP Calculus", "AP Physics", "AP Chemistry", "AP Biology"];

  const filteredCards = selectedCategory === "All"
    ? cards.filter(c => !masteredCards.includes(c.id))
    : cards.filter(c => c.category === selectedCategory && !masteredCards.includes(c.id));

  const filteredNotes = selectedSubject === "All"
    ? apNotes
    : apNotes.filter(n => n.subject === selectedSubject);

  const currentCard = filteredCards[currentIndex];
  const totalAttempts = score.correct + score.incorrect + score.hard;
  const accuracy = totalAttempts > 0 ? Math.round((score.correct / totalAttempts) * 100) : 0;
  const dueReviewCount = Object.values(cardStates).filter(s => s.dueDate <= Date.now()).length;

  // SM-2 spaced repetition algorithm
  const updateCardState = (cardId: string, rating: CardDifficulty) => {
    const ratingMap: Record<CardDifficulty, number> = { again: 1, hard: 2, good: 4, easy: 5 };
    const q = ratingMap[rating];
    
    const prev = cardStates[cardId] || { interval: 1, easeFactor: 2.5, dueDate: 0, repetitions: 0, id: cardId };
    let { interval, easeFactor, repetitions } = prev;

    if (q < 3) {
      repetitions = 0;
      interval = 1;
    } else {
      if (repetitions === 0) interval = 1;
      else if (repetitions === 1) interval = 6;
      else interval = Math.round(interval * easeFactor);
      repetitions += 1;
    }

    easeFactor = Math.max(1.3, easeFactor + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
    const dueDate = Date.now() + interval * 86400000;

    setCardStates(prev => ({
      ...prev,
      [cardId]: { id: cardId, interval, easeFactor, dueDate, repetitions },
    }));

    return interval;
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleDifficultyRating = (rating: CardDifficulty) => {
    if (!currentCard) return;
    const interval = updateCardState(currentCard.id, rating);

    const newStreak = rating === "good" || rating === "easy" ? streak + 1 : 0;
    setStreak(newStreak);
    if (newStreak > bestStreak) setBestStreak(newStreak);
    if (newStreak > 0 && newStreak % 5 === 0) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2500);
    }

    if (rating === "again") {
      setScore(s => ({ ...s, incorrect: s.incorrect + 1 }));
      setReviewQueue(q => [...q, currentCard.id]);
    } else if (rating === "hard") {
      setScore(s => ({ ...s, hard: s.hard + 1 }));
    } else if (rating === "good") {
      setScore(s => ({ ...s, correct: s.correct + 1 }));
    } else {
      setScore(s => ({ ...s, correct: s.correct + 1 }));
      setMasteredCards(prev => [...prev, currentCard.id]);
      toast({ title: `✅ Card mastered! Next review in ${interval} day${interval > 1 ? 's' : ''}.` });
    }

    goNext();
  };

  const goNext = () => {
    setIsFlipped(false);
    setShowHint(false);
    setTimeout(() => {
      setCurrentIndex(prev => (prev + 1) % Math.max(filteredCards.length, 1));
    }, 200);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setShowHint(false);
    setTimeout(() => {
      setCurrentIndex(prev => (prev - 1 + filteredCards.length) % Math.max(filteredCards.length, 1));
    }, 150);
  };

  const handleShuffle = () => {
    setCards([...cards].sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
    setIsFlipped(false);
    setShowHint(false);
    toast({ title: "Cards shuffled! 🔀" });
  };

  const resetScore = () => {
    setScore({ correct: 0, incorrect: 0, hard: 0 });
    setCurrentIndex(0);
    setIsFlipped(false);
    setStreak(0);
    setMasteredCards([]);
    setShowHint(false);
    setReviewQueue([]);
  };

  const addCustomCard = () => {
    if (newCardFront.trim() && newCardBack.trim()) {
      const newCard: Flashcard = {
        id: `custom-${Date.now()}`,
        front: newCardFront,
        back: newCardBack,
        hint: newCardHint || undefined,
        category: newCardCategory,
        isCustom: true,
      };
      setCards(prev => [...prev, newCard]);
      setNewCardFront("");
      setNewCardBack("");
      setNewCardHint("");
      setDialogOpen(false);
      toast({ title: "Card added! ✨" });
    }
  };

  const toggleNoteExpand = (noteId: string) => {
    setExpandedNotes(prev =>
      prev.includes(noteId) ? prev.filter(id => id !== noteId) : [...prev, noteId]
    );
  };

  const toggleSection = (noteId: string, section: string) => {
    setExpandedSections(prev => {
      const current = prev[noteId] || [];
      return {
        ...prev,
        [noteId]: current.includes(section) ? current.filter(s => s !== section) : [...current, section],
      };
    });
  };

  const generateAIFlashcards = async () => {
    if (!aiTopic.trim()) {
      toast({ title: "Enter a topic first!", variant: "destructive" });
      return;
    }
    setIsGenerating(true);
    setGeneratedPreview([]);
    try {
      const { data, error } = await supabase.functions.invoke("generate-flashcards", {
        body: { topic: aiTopic, category: aiCategory, count: parseInt(aiCount) },
      });
      if (error) throw error;
      if (data.cards?.length > 0) {
        setGeneratedPreview(data.cards);
        toast({ title: `${data.cards.length} AI flashcards generated! ✨`, description: "Review them below and add to your deck." });
      }
    } catch (err: any) {
      const msg = err?.message || "";
      if (msg.includes("429")) {
        toast({ title: "Rate limit hit", description: "Wait a moment and try again.", variant: "destructive" });
      } else if (msg.includes("402")) {
        toast({ title: "AI limits reached", description: "Please contact support.", variant: "destructive" });
      } else {
        toast({ title: "Generation failed", description: "Couldn't generate flashcards. Try again!", variant: "destructive" });
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const addGeneratedCards = () => {
    setCards(prev => [...prev, ...generatedPreview]);
    setGeneratedPreview([]);
    setAiTopic("");
    toast({ title: `${generatedPreview.length} cards added to your deck! 🎉` });
    setActiveTab("flashcards");
  };

  const getDifficultyColor = (rating: CardDifficulty) => {
    const map = { again: "bg-destructive/10 text-destructive border-destructive/30 hover:bg-destructive/20", hard: "bg-orange-500/10 text-orange-500 border-orange-500/30 hover:bg-orange-500/20", good: "bg-primary/10 text-primary border-primary/30 hover:bg-primary/20", easy: "bg-green-500/10 text-green-500 border-green-500/30 hover:bg-green-500/20" };
    return map[rating];
  };

  const getCardState = (id: string) => cardStates[id];

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {Array.from({ length: 60 }).map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{ left: `${Math.random() * 100}%`, top: `-5%`, animationDelay: `${Math.random() * 0.6}s`, animationDuration: `${0.8 + Math.random() * 0.8}s` }}
            >
              <Sparkles className={`w-4 h-4 ${['text-yellow-500','text-primary','text-green-500','text-pink-500','text-blue-500'][i % 5]}`} />
            </div>
          ))}
        </div>
      )}

      <nav className="border-b border-border bg-background/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <Link to="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <ArrowLeft className="w-5 h-5" />
            <Trophy className="w-6 h-6 text-primary" />
            <span className="text-lg font-bold text-foreground">OlympiadOS</span>
          </Link>
          <div className="flex items-center gap-3">
            {dueReviewCount > 0 && (
              <Badge variant="destructive" className="gap-1 animate-pulse">
                <Brain className="w-3 h-3" /> {dueReviewCount} due
              </Badge>
            )}
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="gap-2">
                  <Plus className="w-4 h-4" /> Add Card
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create Custom Flashcard</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Question (Front)</label>
                    <Textarea placeholder="Enter your question... (supports LaTeX: $x^2$)" value={newCardFront} onChange={(e) => setNewCardFront(e.target.value)} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Answer (Back)</label>
                    <Textarea placeholder="Enter the answer..." value={newCardBack} onChange={(e) => setNewCardBack(e.target.value)} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Hint (Optional)</label>
                    <Input placeholder="Add a helpful hint..." value={newCardHint} onChange={(e) => setNewCardHint(e.target.value)} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Category</label>
                    <Select value={newCardCategory} onValueChange={setNewCardCategory}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={addCustomCard} className="w-full">Add Flashcard</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Study Center</h1>
          <p className="text-muted-foreground">{cards.length} flashcards • {apNotes.length} deep-dive AP notes • Spaced repetition</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="flashcards" className="gap-2">
              <Sparkles className="w-4 h-4" /> Flashcards
            </TabsTrigger>
            <TabsTrigger value="ai-generate" className="gap-2 relative">
              <Wand2 className="w-4 h-4" /> AI Generate
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-primary animate-pulse" />
            </TabsTrigger>
            <TabsTrigger value="notes" className="gap-2">
              <BookOpen className="w-4 h-4" /> AP Notes
            </TabsTrigger>
          </TabsList>

          {/* ── FLASHCARDS TAB ── */}
          <TabsContent value="flashcards" className="mt-6">
            {/* Stats Row */}
            <div className="grid grid-cols-4 gap-3 mb-6">
              {[
                { icon: Check, value: score.correct, label: "Correct", color: "text-green-500" },
                { icon: X, value: score.incorrect, label: "Again", color: "text-destructive" },
                { icon: Flame, value: streak, label: "Streak", color: "text-orange-500" },
                { icon: Target, value: `${accuracy}%`, label: "Accuracy", color: "text-primary" },
              ].map(({ icon: Icon, value, label, color }) => (
                <Card key={label} className="p-3 text-center hover:shadow-md hover:scale-105 transition-all duration-200">
                  <div className={`flex items-center justify-center gap-1.5 mb-1 ${color}`}>
                    <Icon className="w-4 h-4" />
                    <span className="font-bold text-lg">{value}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </Card>
              ))}
            </div>

            {/* Category pills */}
            <div className="flex flex-wrap gap-2 mb-5">
              {categories.map(cat => {
                const count = cat === "All" ? cards.filter(c => !masteredCards.includes(c.id)).length : cards.filter(c => c.category === cat && !masteredCards.includes(c.id)).length;
                return (
                  <button
                    key={cat}
                    onClick={() => { setSelectedCategory(cat); setCurrentIndex(0); setIsFlipped(false); setShowHint(false); }}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105 ${
                      selectedCategory === cat ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" : "bg-muted text-muted-foreground hover:bg-muted/70"
                    }`}
                  >
                    {cat} <span className="opacity-60 text-xs">({count})</span>
                  </button>
                );
              })}
            </div>

            {/* Mastery progress */}
            <div className="mb-6">
              <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                <span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-500" /> Mastered</span>
                <span>{masteredCards.length} / {cards.length}</span>
              </div>
              <Progress value={(masteredCards.length / cards.length) * 100} className="h-2" />
            </div>

            {filteredCards.length > 0 && currentCard ? (
              <div className="mb-4">
                {/* Card */}
                <div
                  onClick={handleFlip}
                  className="cursor-pointer select-none"
                  style={{ perspective: '1000px' }}
                >
                  <div
                    style={{
                      transformStyle: 'preserve-3d',
                      transition: 'transform 0.45s cubic-bezier(0.4,0,0.2,1)',
                      transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                      position: 'relative',
                      minHeight: '340px',
                    }}
                  >
                    {/* Front */}
                    <Card
                      className="absolute inset-0 p-8 flex flex-col items-center justify-center text-center hover:shadow-xl hover:shadow-primary/10 transition-shadow"
                      style={{ backfaceVisibility: 'hidden' }}
                    >
                      <div className="flex items-center gap-2 mb-4">
                        <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                          currentCard.category === "Math" ? "bg-blue-500/15 text-blue-600 dark:text-blue-400" :
                          currentCard.category === "Physics" ? "bg-orange-500/15 text-orange-600 dark:text-orange-400" :
                          currentCard.category === "Chemistry" ? "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400" :
                          currentCard.category === "Biology" ? "bg-green-500/15 text-green-600 dark:text-green-400" :
                          currentCard.category === "SAT" ? "bg-purple-500/15 text-purple-600 dark:text-purple-400" :
                          currentCard.category === "AP" ? "bg-pink-500/15 text-pink-600 dark:text-pink-400" :
                          "bg-yellow-500/15 text-yellow-600 dark:text-yellow-400"
                        }`}>
                          {currentCard.category} {currentCard.isCustom && "• Custom"} {currentCard.isAIGenerated && "• AI"}
                        </span>
                        <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Question</span>
                      </div>
                      <div className="min-h-[160px] flex items-center justify-center w-full">
                        <div className="text-xl leading-relaxed">
                          <LatexRenderer content={currentCard.front} />
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-6 animate-pulse">Tap to reveal answer →</p>
                    </Card>

                    {/* Back */}
                    <Card
                      className="absolute inset-0 p-8 flex flex-col items-center justify-center text-center bg-gradient-to-br from-primary/5 to-accent/5 border-primary/30 hover:shadow-xl hover:shadow-primary/10 transition-shadow"
                      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                    >
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Answer</span>
                      </div>
                      <div className="min-h-[160px] flex items-center justify-center w-full">
                        <div className="text-xl leading-relaxed">
                          <LatexRenderer content={currentCard.back} />
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-6">How well did you know this?</p>
                    </Card>
                  </div>
                </div>

                {/* Hint */}
                {currentCard.hint && !isFlipped && (
                  <div className="mt-4">
                    {showHint ? (
                      <Card className="p-3 bg-amber-500/8 border-amber-500/25">
                        <div className="flex items-start gap-2 text-amber-600 dark:text-amber-400">
                          <Lightbulb className="w-4 h-4 mt-0.5 shrink-0" />
                          <span className="text-sm">
                            <LatexRenderer content={currentCard.hint} />
                          </span>
                        </div>
                      </Card>
                    ) : (
                      <div className="text-center">
                        <Button variant="ghost" size="sm" onClick={() => setShowHint(true)} className="text-amber-600 dark:text-amber-400 gap-2">
                          <Lightbulb className="w-4 h-4" /> Show Hint
                        </Button>
                      </div>
                    )}
                  </div>
                )}

                {/* Navigation */}
                <div className="flex items-center justify-between mt-5 mb-3">
                  <Button variant="ghost" size="icon" onClick={handlePrev} className="hover:scale-110 transition-transform">
                    <ChevronLeft className="w-5 h-5" />
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    {currentIndex + 1} / {filteredCards.length}
                    {getCardState(currentCard.id)?.interval && (
                      <span className="ml-2 text-xs text-primary">· review in {getCardState(currentCard.id).interval}d</span>
                    )}
                  </span>
                  <Button variant="ghost" size="icon" onClick={() => goNext()} className="hover:scale-110 transition-transform">
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>

                {/* Spaced repetition rating buttons — shown after flip */}
                {isFlipped ? (
                  <div className="space-y-3">
                    <p className="text-center text-sm text-muted-foreground font-medium">Rate your recall:</p>
                    <div className="grid grid-cols-4 gap-2">
                      {([
                        { rating: "again" as CardDifficulty, label: "Again", sub: "< 1d", icon: RotateCcw },
                        { rating: "hard" as CardDifficulty, label: "Hard", sub: "~3d", icon: X },
                        { rating: "good" as CardDifficulty, label: "Good", sub: "~1w", icon: Check },
                        { rating: "easy" as CardDifficulty, label: "Easy", sub: "~2w", icon: Star },
                      ]).map(({ rating, label, sub, icon: Icon }) => (
                        <button
                          key={rating}
                          onClick={() => handleDifficultyRating(rating)}
                          className={`py-3 px-2 rounded-xl border text-center transition-all duration-200 hover:scale-105 active:scale-95 ${getDifficultyColor(rating)}`}
                        >
                          <Icon className="w-4 h-4 mx-auto mb-1" />
                          <div className="text-xs font-bold">{label}</div>
                          <div className="text-xs opacity-60">{sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-center gap-4 mt-2">
                    <Button variant="outline" size="sm" onClick={handleShuffle} className="gap-2 text-xs">
                      <Shuffle className="w-3 h-3" /> Shuffle
                    </Button>
                    <Button variant="ghost" size="sm" onClick={resetScore} className="text-muted-foreground gap-2 text-xs">
                      <RotateCcw className="w-3 h-3" /> Reset
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <Star className="w-16 h-16 text-yellow-500 mx-auto mb-4 animate-bounce" />
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {masteredCards.length > 0 ? "All Cards Mastered! 🎉" : "No Cards Found"}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {masteredCards.length > 0 ? `You've mastered all ${selectedCategory === "All" ? "" : selectedCategory + " "}flashcards!` : "Try a different category or add cards."}
                </p>
                <Button onClick={resetScore}><RotateCcw className="w-4 h-4 mr-2" /> Start Over</Button>
              </Card>
            )}
          </TabsContent>

          {/* ── AI GENERATE TAB ── */}
          <TabsContent value="ai-generate" className="mt-6">
            <Card className="p-6 mb-6 border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                  <Wand2 className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">AI Flashcard Generator</h2>
                  <p className="text-sm text-muted-foreground">Type any topic — get custom cards with hints instantly</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Topic</label>
                  <Input
                    placeholder="e.g. Quantum mechanics, Organic chemistry mechanisms, Taylor series, Mendelian genetics..."
                    value={aiTopic}
                    onChange={(e) => setAiTopic(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && generateAIFlashcards()}
                    className="bg-background text-base"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Category</label>
                    <Select value={aiCategory} onValueChange={setAiCategory}>
                      <SelectTrigger className="bg-background"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {["Math", "Physics", "Chemistry", "Biology", "SAT", "AP", "Custom"].map(cat => (
                          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Number of Cards</label>
                    <Select value={aiCount} onValueChange={setAiCount}>
                      <SelectTrigger className="bg-background"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {["5", "10", "15", "20"].map(n => <SelectItem key={n} value={n}>{n} cards</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button
                  onClick={generateAIFlashcards}
                  disabled={isGenerating || !aiTopic.trim()}
                  className="w-full gap-2 bg-gradient-to-r from-primary to-accent text-primary-foreground h-11"
                >
                  {isGenerating ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Generating your cards...</>
                  ) : (
                    <><Wand2 className="w-4 h-4" /> Generate AI Flashcards</>
                  )}
                </Button>
              </div>
            </Card>

            {generatedPreview.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground">{generatedPreview.length} Cards Ready</h3>
                  <Button onClick={addGeneratedCards} className="gap-2">
                    <Plus className="w-4 h-4" /> Add All to Deck
                  </Button>
                </div>
                <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
                  {generatedPreview.map((card, idx) => (
                    <Card key={card.id} className="p-4 border-primary/20 hover:border-primary/50 transition-colors">
                      <div className="flex items-start gap-3">
                        <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-full shrink-0">#{idx + 1}</span>
                        <div className="flex-1 min-w-0 space-y-2">
                          <div>
                            <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Question</span>
                            <div className="text-sm font-medium text-foreground mt-0.5">
                              <LatexRenderer content={card.front} />
                            </div>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Answer</span>
                            <div className="text-sm text-foreground mt-0.5">
                              <LatexRenderer content={card.back} />
                            </div>
                          </div>
                          {card.hint && (
                            <div className="flex items-start gap-1.5 text-xs text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-1.5 rounded-lg">
                              <Lightbulb className="w-3 h-3 mt-0.5 shrink-0" />
                              <LatexRenderer content={card.hint} />
                            </div>
                          )}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          {/* ── AP NOTES TAB ── */}
          <TabsContent value="notes" className="mt-6">
            <div className="flex flex-wrap gap-2 mb-6">
              {apSubjects.map(subject => (
                <button
                  key={subject}
                  onClick={() => setSelectedSubject(subject)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105 ${
                    selectedSubject === subject ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" : "bg-muted text-muted-foreground hover:bg-muted/70"
                  }`}
                >
                  {subject}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {filteredNotes.map(note => (
                <Collapsible key={note.id} open={expandedNotes.includes(note.id)}>
                  <Card className="overflow-hidden border hover:border-primary/30 transition-colors">
                    <CollapsibleTrigger
                      className="w-full p-5 flex items-start justify-between hover:bg-muted/30 transition-colors text-left"
                      onClick={() => toggleNoteExpand(note.id)}
                    >
                      <div className="flex-1 pr-4">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                            note.subject === "AP Calculus" ? "bg-blue-500/15 text-blue-600 dark:text-blue-400" :
                            note.subject === "AP Physics" ? "bg-orange-500/15 text-orange-600 dark:text-orange-400" :
                            note.subject === "AP Chemistry" ? "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400" :
                            "bg-green-500/15 text-green-600 dark:text-green-400"
                          }`}>
                            {note.subject}
                          </span>
                          <span className="text-xs text-muted-foreground">{note.unit.split(':')[0]}</span>
                        </div>
                        <h3 className="font-semibold text-foreground text-base">{note.unit.includes(':') ? note.unit.split(':')[1].trim() : note.unit}</h3>
                        <p className="text-sm text-muted-foreground mt-0.5">{note.title}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 mt-1">
                        <span className="text-xs text-muted-foreground">{note.keyPoints.length} key concepts</span>
                        {expandedNotes.includes(note.id) ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                      </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <div className="px-5 pb-5 border-t border-border">
                        {/* Overview */}
                        <div className="py-4 mb-4">
                          <div className="flex items-center gap-2 mb-2">
                            <Info className="w-4 h-4 text-primary" />
                            <h4 className="font-semibold text-sm text-foreground">Overview</h4>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">{note.content}</p>
                        </div>

                        {/* Key Concepts */}
                        <div className="mb-4">
                          <div className="flex items-center gap-2 mb-3">
                            <Target className="w-4 h-4 text-primary" />
                            <h4 className="font-semibold text-sm text-foreground">Key Concepts & Formulas</h4>
                          </div>
                          <div className="space-y-2">
                            {note.keyPoints.map((point, idx) => (
                              <div key={idx} className="flex items-start gap-2.5 p-3 rounded-lg bg-muted/40 border border-border/50 hover:border-primary/30 transition-colors">
                                <span className="text-xs font-bold text-primary bg-primary/15 rounded-full w-5 h-5 flex items-center justify-center shrink-0 mt-0.5">{idx + 1}</span>
                                <div className="text-sm text-foreground leading-relaxed">
                                  <LatexRenderer content={point} />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Deep Dive sections if available */}
                        {note.deepDive && note.deepDive.length > 0 && (
                          <div>
                            <div className="flex items-center gap-2 mb-3">
                              <Brain className="w-4 h-4 text-primary" />
                              <h4 className="font-semibold text-sm text-foreground">Deep Dive</h4>
                            </div>
                            <div className="space-y-2">
                              {note.deepDive.map((section, idx) => (
                                <Collapsible key={idx} open={(expandedSections[note.id] || []).includes(section.title)}>
                                  <CollapsibleTrigger
                                    className="w-full flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/20 hover:bg-primary/10 transition-colors text-left"
                                    onClick={() => toggleSection(note.id, section.title)}
                                  >
                                    <span className="text-sm font-medium text-foreground">{section.title}</span>
                                    {(expandedSections[note.id] || []).includes(section.title)
                                      ? <ChevronUp className="w-4 h-4 text-primary" />
                                      : <ChevronDown className="w-4 h-4 text-primary" />}
                                  </CollapsibleTrigger>
                                  <CollapsibleContent>
                                    <div className="p-3 pt-2 border border-t-0 border-primary/20 rounded-b-lg bg-primary/3">
                                      <div className="text-sm text-muted-foreground leading-relaxed">
                                        <LatexRenderer content={section.content} />
                                      </div>
                                    </div>
                                  </CollapsibleContent>
                                </Collapsible>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Exam tips */}
                        {note.examTips && note.examTips.length > 0 && (
                          <div className="mt-4 p-3 rounded-lg bg-amber-500/8 border border-amber-500/25">
                            <div className="flex items-center gap-2 mb-2">
                              <Lightbulb className="w-4 h-4 text-amber-500" />
                              <h4 className="text-sm font-semibold text-amber-600 dark:text-amber-400">AP Exam Tips</h4>
                            </div>
                            <ul className="space-y-1">
                              {note.examTips.map((tip, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-xs text-amber-600 dark:text-amber-400">
                                  <span className="mt-0.5 shrink-0">→</span>
                                  <span>{tip}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </CollapsibleContent>
                  </Card>
                </Collapsible>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Flashcards;
