import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CheckCircle2, XCircle, ArrowRight, Trophy, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import type { Problem } from "@/data/problems";

interface PracticeSessionProps {
  problems: Problem[];
  olympiadId: string;
  olympiadName: string;
}

const PracticeSession = ({ problems, olympiadId, olympiadName }: PracticeSessionProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const currentProblem = problems[currentIndex];
  const progress = ((currentIndex + 1) / problems.length) * 100;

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
      title: isCorrect ? "Correct! 🎉" : "Incorrect",
      description: isCorrect 
        ? "Great job! Keep it up!" 
        : "Don't worry, learning from mistakes is part of the process!",
      variant: isCorrect ? "default" : "destructive",
    });
  };

  const nextQuestion = () => {
    if (currentIndex < problems.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer("");
      setIsAnswered(false);
      setShowExplanation(false);
    } else {
      // Session complete
      const score = Math.round((correctAnswers / problems.length) * 100);
      toast({
        title: "Practice Session Complete! 🎊",
        description: `You got ${correctAnswers} out of ${problems.length} correct (${score}%)`,
      });
      navigate("/dashboard");
    }
  };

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
                Question {currentIndex + 1} of {problems.length}
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">{correctAnswers}</div>
              <div className="text-sm opacity-90">Correct</div>
            </div>
          </div>
          <Progress value={progress} className="h-2 bg-white/20" />
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 mt-8 space-y-6">
        {/* Problem Card */}
        <Card className="p-6 shadow-medium bg-card">
          <div className="flex items-center gap-2 mb-4">
            <Badge className="bg-primary/10 text-primary">
              {currentProblem.difficulty}
            </Badge>
            <Badge variant="outline" className="border-primary text-primary">
              {currentProblem.topic}
            </Badge>
            <Badge variant="outline">
              {currentProblem.year} #{currentProblem.number}
            </Badge>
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

        {/* Explanation */}
        {showExplanation && (
          <Card className="p-6 bg-accent/5 border-accent shadow-soft animate-in fade-in slide-in-from-bottom-4">
            <h3 className="text-lg font-bold text-foreground mb-3">
              Solution Explanation
            </h3>
            <p className="text-foreground whitespace-pre-wrap">{currentProblem.solution}</p>
          </Card>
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
            {currentIndex < problems.length - 1 ? (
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
