import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Trophy, ArrowLeft, Calendar, Target, Clock, Zap, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const StudyPlan = () => {
  const [selectedOlympiads, setSelectedOlympiads] = useState<string[]>([]);
  const [hoursPerWeek, setHoursPerWeek] = useState(10);
  const [weeks, setWeeks] = useState(8);
  const [plan, setPlan] = useState<any[]>([]);

  const olympiads = [
    { id: "amc8", name: "AMC 8", color: "bg-blue-500" },
    { id: "amc10", name: "AMC 10", color: "bg-indigo-500" },
    { id: "amc12", name: "AMC 12", color: "bg-purple-500" },
    { id: "aime", name: "AIME", color: "bg-pink-500" },
    { id: "uspho", name: "USAPhO", color: "bg-orange-500" },
    { id: "usabo", name: "USABO", color: "bg-green-500" },
    { id: "usnco", name: "USNCO", color: "bg-cyan-500" },
    { id: "sciencebowl", name: "Science Bowl", color: "bg-yellow-500" },
  ];

  const generatePlan = () => {
    if (selectedOlympiads.length === 0) {
      toast.error("Please select at least one olympiad");
      return;
    }

    const hoursPerOlympiad = hoursPerWeek / selectedOlympiads.length;
    const newPlan = [];

    for (let week = 1; week <= weeks; week++) {
      const weekPlan = {
        week,
        tasks: selectedOlympiads.map(oid => {
          const olympiad = olympiads.find(o => o.id === oid);
          const problemCount = Math.floor(hoursPerOlympiad * 3); // ~3 problems per hour
          
          let focus = "";
          if (week <= weeks * 0.25) focus = "Fundamentals & Easy Problems";
          else if (week <= weeks * 0.5) focus = "Medium Problems & Concepts";
          else if (week <= weeks * 0.75) focus = "Hard Problems & Strategies";
          else focus = "Mock Tests & Review";

          return {
            olympiad: olympiad?.name,
            color: olympiad?.color,
            problems: problemCount,
            hours: hoursPerOlympiad.toFixed(1),
            focus,
          };
        }),
      };
      newPlan.push(weekPlan);
    }

    setPlan(newPlan);
    toast.success("Study plan generated!");
  };

  const toggleOlympiad = (id: string) => {
    setSelectedOlympiads(prev =>
      prev.includes(id) ? prev.filter(o => o !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-background sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <Link to="/dashboard" className="flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            <Trophy className="w-6 h-6 text-primary" />
            <span className="text-lg font-bold text-foreground">OlympiadOS</span>
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground mb-2">Study Plan Generator</h1>
          <p className="text-muted-foreground">Create a personalized study plan based on your goals</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <Card className="p-6 animate-fade-in">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" /> Select Olympiads
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {olympiads.map(olympiad => (
                  <button
                    key={olympiad.id}
                    onClick={() => toggleOlympiad(olympiad.id)}
                    className={`p-3 rounded-lg border transition-all text-sm font-medium ${
                      selectedOlympiads.includes(olympiad.id)
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {olympiad.name}
                  </button>
                ))}
              </div>
            </Card>

            <Card className="p-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" /> Time Commitment
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground">Hours per week: {hoursPerWeek}</label>
                  <input
                    type="range"
                    min="5"
                    max="40"
                    value={hoursPerWeek}
                    onChange={e => setHoursPerWeek(Number(e.target.value))}
                    className="w-full mt-2"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Study duration: {weeks} weeks</label>
                  <input
                    type="range"
                    min="4"
                    max="24"
                    value={weeks}
                    onChange={e => setWeeks(Number(e.target.value))}
                    className="w-full mt-2"
                  />
                </div>
              </div>
            </Card>

            <Button onClick={generatePlan} className="w-full" size="lg">
              <Zap className="w-4 h-4 mr-2" /> Generate Study Plan
            </Button>
          </div>

          <div className="lg:col-span-2">
            {plan.length > 0 ? (
              <div className="space-y-4">
                {plan.map((weekPlan, idx) => (
                  <Card key={idx} className="p-4 animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                    <div className="flex items-center gap-2 mb-3">
                      <Calendar className="w-5 h-5 text-primary" />
                      <h3 className="font-bold text-foreground">Week {weekPlan.week}</h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {weekPlan.tasks.map((task: any, tIdx: number) => (
                        <div key={tIdx} className="p-3 rounded-lg bg-muted/50 border border-border">
                          <div className="flex items-center gap-2 mb-2">
                            <div className={`w-3 h-3 rounded-full ${task.color}`} />
                            <span className="font-semibold text-sm">{task.olympiad}</span>
                          </div>
                          <p className="text-xs text-muted-foreground mb-1">{task.focus}</p>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" /> {task.problems} problems
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" /> {task.hours}h
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-12 text-center animate-fade-in">
                <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No Plan Generated Yet</h3>
                <p className="text-muted-foreground text-sm">
                  Select your olympiads and time commitment, then generate your personalized study plan
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyPlan;
