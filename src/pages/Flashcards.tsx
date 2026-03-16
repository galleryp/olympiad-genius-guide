import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, ArrowLeft, RotateCcw, ChevronLeft, ChevronRight, Shuffle, Check, X, Sparkles, Flame, Target, Plus, Lightbulb, BookOpen, ChevronDown, ChevronUp, Wand2, Loader2 } from "lucide-react";
import LatexRenderer from "@/components/LatexRenderer";
import { Progress } from "@/components/ui/progress";
import { flashcardData, apNotes, Flashcard, APNote } from "@/data/flashcardData";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const Flashcards = () => {
  const [cards, setCards] = useState<Flashcard[]>(flashcardData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [score, setScore] = useState({ correct: 0, incorrect: 0 });
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [masteredCards, setMasteredCards] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [activeTab, setActiveTab] = useState("flashcards");
  
  // Custom card creation
  const [newCardFront, setNewCardFront] = useState("");
  const [newCardBack, setNewCardBack] = useState("");
  const [newCardHint, setNewCardHint] = useState("");
  const [newCardCategory, setNewCardCategory] = useState("Custom");
  const [dialogOpen, setDialogOpen] = useState(false);
  
  // Notes expansion
  const [expandedNotes, setExpandedNotes] = useState<string[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<string>("All");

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
  const totalAttempts = score.correct + score.incorrect;
  const accuracy = totalAttempts > 0 ? Math.round((score.correct / totalAttempts) * 100) : 0;

  const handleNext = () => {
    setIsFlipped(false);
    setShowHint(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % Math.max(filteredCards.length, 1));
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setShowHint(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % Math.max(filteredCards.length, 1));
    }, 150);
  };

  const handleShuffle = () => {
    setCards([...cards].sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
    setIsFlipped(false);
    setShowHint(false);
  };

  const handleKnow = () => {
    const newStreak = streak + 1;
    setStreak(newStreak);
    if (newStreak > bestStreak) {
      setBestStreak(newStreak);
    }
    if (newStreak > 0 && newStreak % 5 === 0) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }
    setScore(prev => ({ ...prev, correct: prev.correct + 1 }));
    
    if (currentCard) {
      setMasteredCards(prev => [...prev, currentCard.id]);
    }
    handleNext();
  };

  const handleDontKnow = () => {
    setStreak(0);
    setScore(prev => ({ ...prev, incorrect: prev.incorrect + 1 }));
    handleNext();
  };

  const resetScore = () => {
    setScore({ correct: 0, incorrect: 0 });
    setCurrentIndex(0);
    setIsFlipped(false);
    setStreak(0);
    setMasteredCards([]);
    setShowHint(false);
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
    }
  };

  const toggleNoteExpand = (noteId: string) => {
    setExpandedNotes(prev => 
      prev.includes(noteId) 
        ? prev.filter(id => id !== noteId)
        : [...prev, noteId]
    );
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
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-10%`,
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${1 + Math.random()}s`,
              }}
            >
              <Sparkles className={`w-4 h-4 ${['text-yellow-500', 'text-primary', 'text-green-500', 'text-pink-500'][i % 4]}`} />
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
                  <Textarea 
                    placeholder="Enter your question..."
                    value={newCardFront}
                    onChange={(e) => setNewCardFront(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Answer (Back)</label>
                  <Textarea 
                    placeholder="Enter the answer..."
                    value={newCardBack}
                    onChange={(e) => setNewCardBack(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Hint (Optional)</label>
                  <Input 
                    placeholder="Add a helpful hint..."
                    value={newCardHint}
                    onChange={(e) => setNewCardHint(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Category</label>
                  <Select value={newCardCategory} onValueChange={setNewCardCategory}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={addCustomCard} className="w-full">Add Flashcard</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Study Center
          </h1>
          <p className="text-muted-foreground">{cards.length} flashcards • {apNotes.length} AP unit notes</p>
        </div>

        {/* AI Feature Banner */}
        <div className="mb-4 p-4 rounded-xl bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/20">
            <Wand2 className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground">✨ AI Flashcard Generator</p>
            <p className="text-xs text-muted-foreground">Generate unlimited custom flashcards on ANY topic using AI — click the tab below!</p>
          </div>
          <button
            onClick={() => setActiveTab("ai-generate")}
            className="text-xs font-bold px-3 py-1.5 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Try it →
          </button>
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

          <TabsContent value="flashcards" className="mt-6">
            {/* Stats Bar */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              <Card className="p-4 text-center hover:scale-105 transition-transform">
                <div className="flex items-center justify-center gap-2 text-green-500 mb-1">
                  <Check className="w-4 h-4" />
                  <span className="font-bold text-xl">{score.correct}</span>
                </div>
                <p className="text-xs text-muted-foreground">Correct</p>
              </Card>
              <Card className="p-4 text-center hover:scale-105 transition-transform">
                <div className="flex items-center justify-center gap-2 text-red-500 mb-1">
                  <X className="w-4 h-4" />
                  <span className="font-bold text-xl">{score.incorrect}</span>
                </div>
                <p className="text-xs text-muted-foreground">Review</p>
              </Card>
              <Card className="p-4 text-center hover:scale-105 transition-transform">
                <div className="flex items-center justify-center gap-2 text-orange-500 mb-1">
                  <Flame className="w-4 h-4" />
                  <span className="font-bold text-xl">{streak}</span>
                </div>
                <p className="text-xs text-muted-foreground">Streak</p>
              </Card>
              <Card className="p-4 text-center hover:scale-105 transition-transform">
                <div className="flex items-center justify-center gap-2 text-primary mb-1">
                  <Target className="w-4 h-4" />
                  <span className="font-bold text-xl">{accuracy}%</span>
                </div>
                <p className="text-xs text-muted-foreground">Accuracy</p>
              </Card>
            </div>

            {/* Category selector */}
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => { setSelectedCategory(cat); setCurrentIndex(0); setIsFlipped(false); setShowHint(false); }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 ${
                    selectedCategory === cat 
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30" 
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {cat} ({cat === "All" 
                    ? cards.filter(c => !masteredCards.includes(c.id)).length 
                    : cards.filter(c => c.category === cat && !masteredCards.includes(c.id)).length})
                </button>
              ))}
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between text-xs text-muted-foreground mb-1">
                <span>Progress</span>
                <span>{masteredCards.length} / {cards.length} mastered</span>
              </div>
              <Progress value={(masteredCards.length / cards.length) * 100} className="h-2" />
            </div>

            {/* Flashcard */}
            {filteredCards.length > 0 && currentCard ? (
              <div className="mb-6">
                <div
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="cursor-pointer perspective-1000"
                >
                  <Card 
                    className={`p-8 min-h-[350px] flex flex-col items-center justify-center text-center transition-all duration-500 transform hover:shadow-2xl hover:shadow-primary/20 ${
                      isFlipped ? "bg-gradient-to-br from-primary/5 to-accent/5" : ""
                    }`}
                    style={{
                      transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0)',
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    <div 
                      className="text-xl w-full"
                      style={{
                        transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0)',
                      }}
                    >
                      <div className="flex items-center justify-center gap-2 mb-4">
                        <span className={`text-xs px-3 py-1 rounded-full ${
                          currentCard.category === "Math" ? "bg-blue-500/20 text-blue-500" :
                          currentCard.category === "Physics" ? "bg-orange-500/20 text-orange-500" :
                          currentCard.category === "Chemistry" ? "bg-cyan-500/20 text-cyan-500" :
                          currentCard.category === "Biology" ? "bg-green-500/20 text-green-500" :
                          currentCard.category === "SAT" ? "bg-purple-500/20 text-purple-500" :
                          currentCard.category === "AP" ? "bg-pink-500/20 text-pink-500" :
                          "bg-yellow-500/20 text-yellow-500"
                        }`}>
                          {currentCard.category} {currentCard.isCustom && "(Custom)"}
                        </span>
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">
                          {isFlipped ? "Answer" : "Question"}
                        </span>
                      </div>
                      <div className="min-h-[150px] flex items-center justify-center">
                        <LatexRenderer content={isFlipped ? currentCard.back : currentCard.front} />
                      </div>
                      <p className="text-xs text-muted-foreground mt-6 animate-pulse">
                        Click to {isFlipped ? "see question" : "reveal answer"}
                      </p>
                    </div>
                  </Card>
                </div>

                {/* Hint Section */}
                {currentCard.hint && !isFlipped && (
                  <div className="mt-4 text-center">
                    {showHint ? (
                      <Card className="p-4 bg-amber-500/10 border-amber-500/30">
                        <div className="flex items-center justify-center gap-2 text-amber-600 dark:text-amber-400">
                          <Lightbulb className="w-4 h-4" />
                          <span className="text-sm">{currentCard.hint}</span>
                        </div>
                      </Card>
                    ) : (
                      <Button variant="ghost" size="sm" onClick={() => setShowHint(true)} className="text-amber-600 dark:text-amber-400">
                        <Lightbulb className="w-4 h-4 mr-2" /> Show Hint
                      </Button>
                    )}
                  </div>
                )}

                <div className="mt-4 text-center text-sm text-muted-foreground">
                  Card {currentIndex + 1} of {filteredCards.length}
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center gap-4 mt-6">
                  <Button variant="outline" size="icon" onClick={handlePrev} className="hover:scale-110 transition-transform">
                    <ChevronLeft className="w-5 h-5" />
                  </Button>
                  <Button variant="outline" onClick={handleShuffle} className="hover:scale-105 transition-transform">
                    <Shuffle className="w-4 h-4 mr-2" /> Shuffle
                  </Button>
                  <Button variant="outline" size="icon" onClick={handleNext} className="hover:scale-110 transition-transform">
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>

                {/* Know/Don't Know buttons */}
                <div className="flex items-center justify-center gap-4 mt-4">
                  <Button 
                    variant="outline" 
                    className="text-red-500 border-red-500/50 hover:bg-red-500/10 hover:scale-105 transition-all" 
                    onClick={handleDontKnow}
                  >
                    <X className="w-4 h-4 mr-2" /> Need Review
                  </Button>
                  <Button 
                    variant="outline" 
                    className="text-green-500 border-green-500/50 hover:bg-green-500/10 hover:scale-105 transition-all" 
                    onClick={handleKnow}
                  >
                    <Check className="w-4 h-4 mr-2" /> Got It!
                  </Button>
                </div>

                <div className="text-center mt-4">
                  <Button variant="ghost" size="sm" onClick={resetScore} className="text-muted-foreground hover:text-foreground">
                    <RotateCcw className="w-4 h-4 mr-1" /> Reset Progress
                  </Button>
                </div>
              </div>
            ) : (
              <Card className="p-12 text-center">
                <Sparkles className="w-16 h-16 text-primary mx-auto mb-4 animate-bounce" />
                <h3 className="text-xl font-bold text-foreground mb-2">All Cards Mastered!</h3>
                <p className="text-muted-foreground mb-4">
                  You've completed all {selectedCategory === "All" ? "" : selectedCategory + " "}flashcards!
                </p>
                <Button onClick={resetScore}>
                  <RotateCcw className="w-4 h-4 mr-2" /> Start Over
                </Button>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="ai-generate" className="mt-6">
            <Card className="p-6 mb-6 border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                  <Wand2 className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">AI Flashcard Generator</h2>
                  <p className="text-sm text-muted-foreground">Type any topic — get 10 custom cards instantly</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1 block text-foreground">Topic</label>
                  <Input
                    placeholder="e.g. Quantum mechanics, Organic reaction mechanisms, Taylor series..."
                    value={aiTopic}
                    onChange={(e) => setAiTopic(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && generateAIFlashcards()}
                    className="bg-background"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block text-foreground">Category</label>
                    <Select value={aiCategory} onValueChange={setAiCategory}>
                      <SelectTrigger className="bg-background">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {["Math", "Physics", "Chemistry", "Biology", "SAT", "AP", "Custom"].map(cat => (
                          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block text-foreground">Number of Cards</label>
                    <Select value={aiCount} onValueChange={setAiCount}>
                      <SelectTrigger className="bg-background">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {["5", "10", "15", "20"].map(n => (
                          <SelectItem key={n} value={n}>{n} cards</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button
                  onClick={generateAIFlashcards}
                  disabled={isGenerating || !aiTopic.trim()}
                  className="w-full gap-2 bg-gradient-to-r from-primary to-accent text-primary-foreground"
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
                  <h3 className="font-semibold text-foreground">{generatedPreview.length} Cards Ready to Add</h3>
                  <Button onClick={addGeneratedCards} className="gap-2">
                    <Plus className="w-4 h-4" /> Add All to Deck
                  </Button>
                </div>
                <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                  {generatedPreview.map((card, idx) => (
                    <Card key={card.id} className="p-4 border-primary/20 hover:border-primary/50 transition-colors">
                      <div className="flex items-start gap-3">
                        <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-full shrink-0">#{idx + 1}</span>
                        <div className="flex-1 min-w-0">
                          <div className="mb-2">
                            <span className="text-xs text-muted-foreground uppercase tracking-wider">Question</span>
                            <p className="text-sm font-medium text-foreground mt-0.5">
                              <LatexRenderer content={card.front} />
                            </p>
                          </div>
                          <div className="mb-2">
                            <span className="text-xs text-muted-foreground uppercase tracking-wider">Answer</span>
                            <p className="text-sm text-foreground mt-0.5">
                              <LatexRenderer content={card.back} />
                            </p>
                          </div>
                          {card.hint && (
                            <div className="flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-1 rounded">
                              <Lightbulb className="w-3 h-3 shrink-0" />
                              <span>{card.hint}</span>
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

          <TabsContent value="notes" className="mt-6">
            {/* Subject Filter */}
            <div className="flex flex-wrap gap-2 mb-6">
              {apSubjects.map(subject => (
                <button
                  key={subject}
                  onClick={() => setSelectedSubject(subject)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 ${
                    selectedSubject === subject 
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30" 
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {subject}
                </button>
              ))}
            </div>

            {/* Notes List */}
            <div className="space-y-4">
              {filteredNotes.map(note => (
                <Collapsible key={note.id} open={expandedNotes.includes(note.id)}>
                  <Card className="overflow-hidden">
                    <CollapsibleTrigger 
                      className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                      onClick={() => toggleNoteExpand(note.id)}
                    >
                      <div className="text-left">
                        <span className={`text-xs px-2 py-1 rounded-full mb-2 inline-block ${
                          note.subject === "AP Calculus" ? "bg-blue-500/20 text-blue-500" :
                          note.subject === "AP Physics" ? "bg-orange-500/20 text-orange-500" :
                          note.subject === "AP Chemistry" ? "bg-cyan-500/20 text-cyan-500" :
                          "bg-green-500/20 text-green-500"
                        }`}>
                          {note.subject}
                        </span>
                        <h3 className="font-semibold text-foreground">{note.unit}</h3>
                        <p className="text-sm text-muted-foreground">{note.title}</p>
                      </div>
                      {expandedNotes.includes(note.id) ? (
                        <ChevronUp className="w-5 h-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                      )}
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <div className="px-4 pb-4 border-t border-border pt-4">
                        <p className="text-muted-foreground mb-4">{note.content}</p>
                        <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                          <Target className="w-4 h-4 text-primary" /> Key Points
                        </h4>
                        <ul className="space-y-2">
                          {note.keyPoints.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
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
