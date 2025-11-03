import { useParams, Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2, Circle } from "lucide-react";
import { getProblemsByOlympiad } from "@/data/problems";


const olympiadNames: Record<string, string> = {
  amc8: "AMC 8",
  amc10: "AMC 10",
  amc12: "AMC 12",
  aime: "AIME",
  usamo: "USAMO",
  usajmo: "USAJMO",
  uspho: "USAPhO",
};

const ProblemList = () => {
  const { olympiadId } = useParams();
  const problems = getProblemsByOlympiad(olympiadId || "");

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-success text-success-foreground";
      case "Medium":
        return "bg-accent text-accent-foreground";
      case "Hard":
        return "bg-destructive text-destructive-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle pb-20">
      {/* Header */}
      <header className="bg-gradient-hero text-primary-foreground px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <Link to="/">
            <Button variant="ghost" className="mb-4 text-primary-foreground hover:bg-white/20">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">
            {olympiadNames[olympiadId || ""] || "Problems"}
          </h1>
          <p className="text-sm opacity-90 mt-2">Practice problems from past exams</p>
        </div>
      </header>

      {/* Problems List */}
      <div className="max-w-4xl mx-auto px-6 mt-8">
        <div className="space-y-3">
          {problems.map((problem) => (
            <Link key={problem.id} to={`/problem/${problem.id}`}>
              <Card className="p-5 hover:shadow-medium transition-all duration-300 cursor-pointer group bg-card border-border">
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0">
                    <Circle className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {problem.year} Problem #{problem.number}
                      </h3>
                      <Badge className={getDifficultyColor(problem.difficulty)}>
                        {problem.difficulty}
                      </Badge>
                      <Badge variant="outline" className="border-primary text-primary">
                        {problem.topic}
                      </Badge>
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProblemList;
