import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Lightbulb, Eye, MessageCircle, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Sample problem data - will be replaced with database
const problemData: Record<string, any> = {
  "1": {
    id: 1,
    title: "2023 AMC 8 Problem #1",
    difficulty: "Easy",
    topic: "Arithmetic",
    problem: "What is the value of 2 + 3 × 4 - 5?",
    hints: [
      "Remember the order of operations: PEMDAS (Parentheses, Exponents, Multiplication and Division, Addition and Subtraction)",
      "Multiplication comes before addition and subtraction",
    ],
    solution: "Following order of operations:\n1. First multiply: 3 × 4 = 12\n2. Then add: 2 + 12 = 14\n3. Finally subtract: 14 - 5 = 9\n\nAnswer: 9",
    answer: "9",
  },
};

const ProblemDetail = () => {
  const { problemId } = useParams();
  const { toast } = useToast();
  const problem = problemData[problemId || "1"];
  
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");

  const handleSubmitAnswer = () => {
    toast({
      title: "Answer submitted!",
      description: "This feature will track your progress once connected to the database.",
    });
  };

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;
    toast({
      title: "AI Chat",
      description: "AI chatbot will be connected soon to help you solve problems!",
    });
    setChatMessage("");
  };

  if (!problem) {
    return <div>Problem not found</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-subtle pb-20">
      {/* Header */}
      <header className="bg-gradient-hero text-primary-foreground px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <Link to="/problems/amc8">
            <Button variant="ghost" className="mb-4 text-primary-foreground hover:bg-white/20">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Problems
            </Button>
          </Link>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl md:text-3xl font-bold">{problem.title}</h1>
            <Badge className="bg-success text-success-foreground">
              {problem.difficulty}
            </Badge>
            <Badge variant="outline" className="border-white text-white">
              {problem.topic}
            </Badge>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 mt-8 space-y-6">
        {/* Problem Card */}
        <Card className="p-6 shadow-medium bg-card">
          <h2 className="text-xl font-bold text-foreground mb-4">Problem</h2>
          <p className="text-lg text-foreground leading-relaxed">{problem.problem}</p>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3 flex-wrap">
          <Button
            onClick={() => setShowHints(!showHints)}
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <Lightbulb className="w-4 h-4 mr-2" />
            {showHints ? "Hide Hints" : "Show Hints"}
          </Button>
          <Button
            onClick={() => setShowSolution(!showSolution)}
            variant="outline"
            className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
          >
            <Eye className="w-4 h-4 mr-2" />
            {showSolution ? "Hide Solution" : "Show Solution"}
          </Button>
          <Button
            onClick={() => setChatOpen(!chatOpen)}
            className="bg-gradient-accent text-accent-foreground shadow-soft hover:shadow-glow"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            AI Helper
          </Button>
        </div>

        {/* Hints */}
        {showHints && (
          <Card className="p-6 bg-primary/5 border-primary shadow-soft">
            <h3 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-primary" />
              Hints
            </h3>
            <ol className="space-y-2 list-decimal list-inside">
              {problem.hints.map((hint: string, index: number) => (
                <li key={index} className="text-foreground">{hint}</li>
              ))}
            </ol>
          </Card>
        )}

        {/* Solution */}
        {showSolution && (
          <Card className="p-6 bg-accent/5 border-accent shadow-soft">
            <h3 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
              <Eye className="w-5 h-5 text-accent" />
              Solution
            </h3>
            <pre className="text-foreground whitespace-pre-wrap font-sans">{problem.solution}</pre>
          </Card>
        )}

        {/* AI Chat */}
        {chatOpen && (
          <Card className="p-6 shadow-medium bg-card">
            <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-accent" />
              AI Helper Chat
            </h3>
            <div className="space-y-3">
              <div className="h-48 bg-muted rounded-lg p-4 overflow-y-auto">
                <p className="text-muted-foreground text-sm italic">
                  AI chat will be available once connected to Lovable Cloud...
                </p>
              </div>
              <div className="flex gap-2">
                <Textarea
                  placeholder="Ask the AI for help..."
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  className="flex-1 bg-background border-border"
                />
                <Button 
                  onClick={handleSendMessage}
                  className="bg-gradient-accent text-accent-foreground"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Submit Button */}
        <Button 
          onClick={handleSubmitAnswer}
          className="w-full bg-gradient-hero text-primary-foreground shadow-medium hover:shadow-glow"
          size="lg"
        >
          Mark as Complete
        </Button>
      </div>
    </div>
  );
};

export default ProblemDetail;
