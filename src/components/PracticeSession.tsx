import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, XCircle, ArrowRight, Trophy, ArrowLeft, Lightbulb, MessageSquare, Send, Filter, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import type { Problem } from "@/data/problems";

interface PracticeSessionProps {
  problems: Problem[];
  olympiadId: string;
  olympiadName: string;
}

const PracticeSession = ({ problems, olympiadId, olympiadName }: PracticeSessionProps) => {
  const [allProblems, setAllProblems] = useState<Problem[]>(problems);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [revealedHints, setRevealedHints] = useState(0);
  const [showAIHelper, setShowAIHelper] = useState(false);
  const [aiMessage, setAiMessage] = useState("");
  const [aiChat, setAiChat] = useState<Array<{ role: string; content: string }>>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");
  const [selectedTopic, setSelectedTopic] = useState<string>("all");
  const [isGeneratingProblem, setIsGeneratingProblem] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  const difficulties = ["Easy", "Medium", "Hard", "Very Hard"];
  const topics = [...new Set(allProblems.map(p => p.topic))];
  
  const filteredProblems = allProblems.filter(problem => {
    const matchesDifficulty = selectedDifficulty === "all" || problem.difficulty === selectedDifficulty;
    const matchesTopic = selectedTopic === "all" || problem.topic === selectedTopic;
    return matchesDifficulty && matchesTopic;
  });

  const currentProblem = filteredProblems[currentIndex];
  const progress = ((currentIndex + 1) / filteredProblems.length) * 100;
  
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
    setShowAIHelper(false);
    setAiChat([]);
    setCorrectAnswers(0);
  }, [selectedDifficulty, selectedTopic]);

  // Track when problem is viewed (on mount)
  useEffect(() => {
    const trackProblemView = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          // Check if problem was already viewed
          const { data: existing } = await supabase
            .from("problem_attempts")
            .select("id")
            .eq("user_id", user.id)
            .eq("problem_id", currentProblem.id)
            .single();

          // Only insert if not already viewed
          if (!existing) {
            await supabase.from("problem_attempts").insert({
              user_id: user.id,
              problem_id: currentProblem.id,
              olympiad_id: olympiadId,
              correct: false, // Will be updated when answered
            });
          }
        }
      } catch (error) {
        console.error("Error tracking problem view:", error);
      }
    };

    trackProblemView();
  }, [currentProblem.id, olympiadId]);

  const checkAnswer = async () => {
    if (!selectedAnswer) {
      toast({
        title: "Please select an answer",
        variant: "destructive",
      });
      return;
    }

    const isCorrect = selectedAnswer === currentProblem.answer;
    setIsAnswered(true);
    setShowExplanation(true);

    if (isCorrect) {
      setCorrectAnswers(prev => prev + 1);
    }

    // Update attempt with answer
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase
          .from("problem_attempts")
          .update({ correct: isCorrect })
          .eq("user_id", user.id)
          .eq("problem_id", currentProblem.id);
      }
    } catch (error) {
      console.error("Error updating attempt:", error);
    }

    toast({
      title: isCorrect ? "Correct! 🎉" : "Incorrect - Let's practice more!",
      description: isCorrect 
        ? "Great job! Keep it up!" 
        : "Don't worry! The AI will generate a similar problem for you to practice.",
      variant: isCorrect ? "default" : "destructive",
    });

    // Auto-generate new problem if incorrect
    if (!isCorrect) {
      setTimeout(() => generateSimilarProblem(), 1500);
    }
  };

  const generateSimilarProblem = async () => {
    setIsGeneratingProblem(true);
    
    try {
      const { data, error } = await supabase.functions.invoke("adaptive-practice", {
        body: {
          generateNewProblem: true,
          problem: currentProblem.problem,
          userAnswer: selectedAnswer,
          correctAnswer: currentProblem.answer,
          conceptTags: currentProblem.conceptTags || [currentProblem.topic],
          olympiadId
        }
      });

      if (error) throw error;

      if (data.newProblem) {
        // Add new AI-generated problem to the list
        setAllProblems(prev => [...prev, data.newProblem]);
        
        toast({
          title: "New Practice Problem Generated! ✨",
          description: "The AI created a similar problem for you to practice. It's been added to your queue!",
        });
      }
    } catch (error) {
      console.error("Problem generation error:", error);
      toast({
        title: "Generation Error",
        description: "Couldn't generate new problem. Try the AI helper instead!",
        variant: "destructive",
      });
    } finally {
      setIsGeneratingProblem(false);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < filteredProblems.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer("");
      setIsAnswered(false);
      setShowExplanation(false);
      setShowHints(false);
      setRevealedHints(0);
      setShowAIHelper(false);
      setAiChat([]);
      setAiMessage("");
    } else {
      // Session complete
      const score = Math.round((correctAnswers / filteredProblems.length) * 100);
      toast({
        title: "Practice Session Complete! 🎊",
        description: `You got ${correctAnswers} out of ${filteredProblems.length} correct (${score}%)`,
      });
      navigate("/dashboard");
    }
  };

  const sendAIMessage = async () => {
    if (!aiMessage.trim() || isAiLoading) return;

    const userMessage = aiMessage;
    setAiMessage("");
    setAiChat(prev => [...prev, { role: "user", content: userMessage }]);
    setIsAiLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("adaptive-practice", {
        body: {
          messages: [
            ...aiChat,
            { role: "user", content: userMessage }
          ],
          problem: currentProblem.problem,
          hints: currentProblem.hints,
          userAnswer: selectedAnswer,
          correctAnswer: currentProblem.answer,
          conceptTags: currentProblem.conceptTags || [currentProblem.topic]
        }
      });

      if (error) {
        if (error.message?.includes('Rate limit') || error.message?.includes('429')) {
          toast({
            title: "Rate Limit Reached",
            description: "Too many requests. Please wait a moment and try again.",
            variant: "destructive",
          });
        } else if (error.message?.includes('Payment') || error.message?.includes('402')) {
          toast({
            title: "AI Limits Reached",
            description: "AI usage limits reached. Please contact support.",
            variant: "destructive",
          });
        } else {
          throw error;
        }
        return;
      }

      setAiChat(prev => [...prev, { role: "assistant", content: data.response }]);
      
      // Track weak concepts for adaptive learning
      if (data.weakConcepts && data.weakConcepts.length > 0) {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          for (const concept of data.weakConcepts) {
            await supabase.from("weak_concepts").upsert({
              user_id: user.id,
              olympiad_id: olympiadId,
              concept_tag: concept,
              incorrect_count: 1,
              total_attempts: 1
            }, {
              onConflict: 'user_id,olympiad_id,concept_tag',
              ignoreDuplicates: false
            });
          }
        }
      }
      
      // Scroll to bottom
      setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch (error) {
      console.error("AI Helper error:", error);
      toast({
        title: "AI Helper Error",
        description: "Failed to get response. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAiLoading(false);
    }
  };

  const revealNextHint = () => {
    if (revealedHints < currentProblem.hints.length) {
      setRevealedHints(prev => prev + 1);
    }
  };
  
  if (filteredProblems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-subtle">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 text-center bg-gradient-card shadow-medium">
              <p className="text-muted-foreground">No problems match the selected filters. Try adjusting your difficulty or topic selection.</p>
              <Button onClick={() => { setSelectedDifficulty("all"); setSelectedTopic("all"); }} className="mt-4">
                Reset Filters
              </Button>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-subtle pb-20">
      {/* Header */}
      <header className="bg-gradient-hero text-primary-foreground px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <Button 
            variant="ghost" 
            className="mb-4 text-primary-foreground hover:bg-white/20"
            onClick={() => navigate("/dashboard")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Exit Practice
          </Button>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">{olympiadName}</h1>
              <p className="text-sm opacity-90 mt-1">
                Question {currentIndex + 1} of {filteredProblems.length}
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold flex items-center gap-2">
                <Sparkles className="w-6 h-6" />
                {correctAnswers}
              </div>
              <div className="text-sm opacity-90">Correct</div>
            </div>
          </div>
          <Progress value={progress} className="h-2 bg-white/20" />
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 mt-8 space-y-6">
        {/* Filters */}
        <Card className="p-6 bg-gradient-card shadow-soft border-2">
          <div className="flex items-center gap-4 mb-4">
            <Filter className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-lg">Filters</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="difficulty-filter" className="text-sm font-medium">
                Difficulty
              </Label>
              <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                <SelectTrigger id="difficulty-filter" className="bg-background border-2">
                  <SelectValue placeholder="All Difficulties" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Difficulties</SelectItem>
                  {difficulties.map(diff => (
                    <SelectItem key={diff} value={diff}>{diff}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="topic-filter" className="text-sm font-medium">
                Topic
              </Label>
              <Select value={selectedTopic} onValueChange={setSelectedTopic}>
                <SelectTrigger id="topic-filter" className="bg-background border-2">
                  <SelectValue placeholder="All Topics" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Topics</SelectItem>
                  {topics.map(topic => (
                    <SelectItem key={topic} value={topic}>{topic}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>
        {/* Problem Card */}
        <Card className="p-6 shadow-xl bg-gradient-card border-2">
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <Badge className="bg-primary text-primary-foreground shadow-soft">
              {currentProblem.difficulty}
            </Badge>
            <Badge variant="outline" className="border-2 border-accent text-accent">
              {currentProblem.topic}
            </Badge>
            <Badge variant="secondary">
              {currentProblem.year} #{currentProblem.number}
            </Badge>
            {currentProblem.source && (
              <Badge variant="outline" className="border-2 border-muted text-muted-foreground">
                {currentProblem.source}
              </Badge>
            )}
            {isGeneratingProblem && (
              <Badge className="bg-accent text-accent-foreground animate-pulse">
                <Sparkles className="w-3 h-3 mr-1" />
                Generating similar problem...
              </Badge>
            )}
          </div>
          <h2 className="text-xl font-bold text-foreground mb-4">Problem</h2>
          <p className="text-lg text-foreground leading-relaxed mb-6">
            {currentProblem.problem}
          </p>

          {/* Answer Options */}
          <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer} disabled={isAnswered}>
            <div className="space-y-3">
              {currentProblem.choices.map((choice, index) => {
                const optionLetter = String.fromCharCode(65 + index);
                const isCorrect = optionLetter === currentProblem.answer;
                const isSelected = selectedAnswer === optionLetter;
                
                let cardClass = "p-4 border-2 rounded-lg cursor-pointer transition-all";
                if (isAnswered) {
                  if (isCorrect) {
                    cardClass += " border-success bg-success/10";
                  } else if (isSelected && !isCorrect) {
                    cardClass += " border-destructive bg-destructive/10";
                  } else {
                    cardClass += " border-border";
                  }
                } else {
                  cardClass += isSelected 
                    ? " border-primary bg-primary/5" 
                    : " border-border hover:border-primary/50";
                }

                return (
                  <div key={index} className={cardClass}>
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value={optionLetter} id={`option-${index}`} />
                      <Label 
                        htmlFor={`option-${index}`} 
                        className="flex-1 cursor-pointer text-base"
                      >
                        <span className="font-semibold mr-2">{optionLetter}.</span>
                        {choice}
                      </Label>
                      {isAnswered && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-success" />
                      )}
                      {isAnswered && isSelected && !isCorrect && (
                        <XCircle className="w-5 h-5 text-destructive" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </RadioGroup>
        </Card>

        {/* Hints */}
        {showHints && (
          <Card className="p-6 bg-warning/5 border-2 border-warning/30 shadow-medium animate-in fade-in slide-in-from-bottom-4">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-5 h-5 text-warning" />
              <h3 className="text-lg font-bold text-foreground">Hints</h3>
            </div>
            <div className="space-y-3">
              {currentProblem.hints.slice(0, revealedHints).map((hint, idx) => (
                <div key={idx} className="p-3 bg-background rounded-lg border-2 border-warning/20">
                  <p className="text-sm text-warning font-semibold mb-1">Hint {idx + 1}</p>
                  <p className="text-foreground">{hint}</p>
                </div>
              ))}
              {revealedHints < currentProblem.hints.length && (
                <Button 
                  onClick={revealNextHint}
                  variant="outline"
                  className="w-full border-2 border-warning text-warning hover:bg-warning/10"
                  size="sm"
                >
                  Reveal Next Hint ({revealedHints + 1}/{currentProblem.hints.length})
                </Button>
              )}
            </div>
          </Card>
        )}

        {/* AI Helper - Always Visible */}
        <Card className="p-6 bg-accent/5 border-2 border-accent/30 shadow-medium">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="w-5 h-5 text-accent" />
            <h3 className="text-lg font-bold text-foreground">AI Helper</h3>
            <span className="text-xs text-muted-foreground ml-auto">Always here to help!</span>
          </div>
          <div className="space-y-4">
            {aiChat.length > 0 && (
              <div className="max-h-64 overflow-y-auto space-y-3 mb-4 p-3 bg-background rounded-lg border-2 border-accent/10">
                {aiChat.map((msg, idx) => (
                  <div key={idx} className={`p-3 rounded-lg ${
                    msg.role === "user" 
                      ? "bg-primary/10 ml-8" 
                      : "bg-accent/10 mr-8"
                  }`}>
                    <p className="text-sm font-semibold mb-1 text-muted-foreground">
                      {msg.role === "user" ? "You" : "AI Helper"}
                    </p>
                    <p className="text-foreground">{msg.content}</p>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>
            )}
            <div className="flex gap-2">
              <Textarea 
                value={aiMessage}
                onChange={(e) => setAiMessage(e.target.value)}
                placeholder="Ask for help with this problem..."
                className="resize-none border-2"
                rows={2}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendAIMessage();
                  }
                }}
              />
              <Button 
                onClick={sendAIMessage}
                disabled={isAiLoading || !aiMessage.trim()}
                className="bg-accent text-accent-foreground shadow-medium"
                size="icon"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Explanation */}
        {showExplanation && (
          <Card className="p-6 bg-success/5 border-success shadow-soft animate-in fade-in slide-in-from-bottom-4">
            <h3 className="text-lg font-bold text-foreground mb-3">
              Solution Explanation
            </h3>
            <p className="text-foreground whitespace-pre-wrap">{currentProblem.solution}</p>
          </Card>
        )}

        {/* Help Buttons */}
        {!isAnswered && (
          <div className="grid grid-cols-1 gap-4">
            <Button 
              onClick={() => setShowHints(!showHints)}
              variant="outline"
              className="border-2 border-warning text-warning hover:bg-warning/10 shadow-soft"
              size="lg"
            >
              <Lightbulb className="w-4 h-4 mr-2" />
              {showHints ? "Hide Hints" : "Show Hints"}
            </Button>
          </div>
        )}

        {/* Action Button */}
        {!isAnswered ? (
          <Button 
            onClick={checkAnswer}
            className="w-full bg-gradient-hero text-primary-foreground shadow-medium hover:shadow-glow"
            size="lg"
          >
            Submit Answer
          </Button>
        ) : (
          <Button 
            onClick={nextQuestion}
            className="w-full bg-gradient-accent text-accent-foreground shadow-medium hover:shadow-glow"
            size="lg"
          >
            {currentIndex < filteredProblems.length - 1 ? (
              <>
                Next Question
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            ) : (
              <>
                Finish Session
                <Trophy className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
};

export default PracticeSession;
