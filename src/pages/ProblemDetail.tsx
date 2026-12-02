import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Lightbulb, Eye, MessageCircle, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getProblemById } from "@/data/problems";

const ProblemDetail = () => {
  const { problemId } = useParams();
  const { toast } = useToast();
  const problem = getProblemById(problemId || "");
  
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
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Problem Not Found</h2>
          <Link to="/dashboard">
            <Button>Back to Dashboard</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-subtle pb-20">
      {/* Header */}
      <header className="bg-gradient-hero text-primary-foreground px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <Link to={`/problems/${problem.olympiadId}`}>
            <Button variant="ghost" className="mb-4 text-primary-foreground hover:bg-white/20">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Problems
            </Button>
          </Link>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl md:text-3xl font-bold">
              {problem.olympiadId.toUpperCase()} {problem.year} - Problem #{problem.number}
            </h1>
            <Badge className="bg-white/20 text-primary-foreground border-white/30">
              {problem.difficulty}
            </Badge>
            <Badge className="bg-white/20 text-primary-foreground border-white/30">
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
            className="border-accent text-primary hover:bg-accent hover:text-accent-foreground"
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
              {problem.hints.map((hint, index) => (
                <li key={index} className="text-foreground">{hint}</li>
              ))}
            </ol>
          </Card>
        )}

        {/* Solution */}
        {showSolution && (
          <Card className="p-6 bg-accent/5 border-accent shadow-soft">
            <h3 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
              <Eye className="w-5 h-5 text-primary" />
              Solution
            </h3>
            <pre className="text-foreground whitespace-pre-wrap font-sans">{problem.solution}</pre>
          </Card>
        )}

        {/* AI Chat */}
        {chatOpen && (
          <Card className="p-6 shadow-medium bg-card">
            <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-primary" />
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
