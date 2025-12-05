import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Trophy, ArrowLeft, Calendar, Target, Clock, Zap, CheckCircle2, 
  Play, Bell, BellOff, Sparkles, BookOpen, TrendingUp, AlertCircle,
  ChevronRight, Flame
} from "lucide-react";
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";

interface StudyTask {
  olympiad: string;
  color: string;
  problems: number;
  hours: string;
  focus: string;
  completed: boolean;
}

interface WeekPlan {
  week: number;
  tasks: StudyTask[];
}

const StudyPlan = () => {
  const navigate = useNavigate();
  const [selectedOlympiads, setSelectedOlympiads] = useState<string[]>([]);
  const [hoursPerWeek, setHoursPerWeek] = useState(10);
  const [weeks, setWeeks] = useState(8);
  const [plan, setPlan] = useState<WeekPlan[]>([]);
  const [isStudying, setIsStudying] = useState(false);
  const [currentWeek, setCurrentWeek] = useState(1);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [remindersEnabled, setRemindersEnabled] = useState(false);
  const [dailyGoal, setDailyGoal] = useState(2);
  const [streak, setStreak] = useState(0);

  const olympiads = [
    { id: "amc8", name: "AMC 8", color: "bg-blue-500", icon: "📐" },
    { id: "amc10", name: "AMC 10", color: "bg-indigo-500", icon: "📊" },
    { id: "amc12", name: "AMC 12", color: "bg-purple-500", icon: "📈" },
    { id: "aime", name: "AIME", color: "bg-pink-500", icon: "🧮" },
    { id: "uspho", name: "USAPhO", color: "bg-orange-500", icon: "⚛️" },
    { id: "usabo", name: "USABO", color: "bg-green-500", icon: "🧬" },
    { id: "usnco", name: "USNCO", color: "bg-cyan-500", icon: "🧪" },
    { id: "sciencebowl", name: "Science Bowl", color: "bg-yellow-500", icon: "🔬" },
    { id: "sciencebee", name: "Science Bee", color: "bg-red-500", icon: "🐝" },
  ];

  // Load saved state from localStorage
  useEffect(() => {
    const savedPlan = localStorage.getItem('studyPlan');
    const savedStudying = localStorage.getItem('isStudying');
    const savedWeek = localStorage.getItem('currentWeek');
    const savedCompleted = localStorage.getItem('completedTasks');
    const savedReminders = localStorage.getItem('remindersEnabled');
    const savedStreak = localStorage.getItem('studyStreak');

    if (savedPlan) setPlan(JSON.parse(savedPlan));
    if (savedStudying) setIsStudying(JSON.parse(savedStudying));
    if (savedWeek) setCurrentWeek(JSON.parse(savedWeek));
    if (savedCompleted) setCompletedTasks(JSON.parse(savedCompleted));
    if (savedReminders) setRemindersEnabled(JSON.parse(savedReminders));
    if (savedStreak) setStreak(JSON.parse(savedStreak));
  }, []);

  // Save state to localStorage
  useEffect(() => {
    if (plan.length > 0) {
      localStorage.setItem('studyPlan', JSON.stringify(plan));
    }
    localStorage.setItem('isStudying', JSON.stringify(isStudying));
    localStorage.setItem('currentWeek', JSON.stringify(currentWeek));
    localStorage.setItem('completedTasks', JSON.stringify(completedTasks));
    localStorage.setItem('remindersEnabled', JSON.stringify(remindersEnabled));
    localStorage.setItem('studyStreak', JSON.stringify(streak));
  }, [plan, isStudying, currentWeek, completedTasks, remindersEnabled, streak]);

  // Daily reminder notification
  useEffect(() => {
    if (remindersEnabled && isStudying) {
      const checkReminder = () => {
        const now = new Date();
        const hours = now.getHours();
        // Remind at 9 AM and 6 PM
        if ((hours === 9 || hours === 18) && now.getMinutes() === 0) {
          toast.info("📚 Time to study! Don't break your streak!", {
            description: `You have ${dailyGoal} problems to complete today.`,
            duration: 10000,
          });
        }
      };
      
      const interval = setInterval(checkReminder, 60000); // Check every minute
      return () => clearInterval(interval);
    }
  }, [remindersEnabled, isStudying, dailyGoal]);

  const generatePlan = () => {
    if (selectedOlympiads.length === 0) {
      toast.error("Please select at least one olympiad");
      return;
    }

    const hoursPerOlympiad = hoursPerWeek / selectedOlympiads.length;
    const newPlan: WeekPlan[] = [];

    for (let week = 1; week <= weeks; week++) {
      const weekPlan: WeekPlan = {
        week,
        tasks: selectedOlympiads.map(oid => {
          const olympiad = olympiads.find(o => o.id === oid);
          const problemCount = Math.floor(hoursPerOlympiad * 3);
          
          let focus = "";
          if (week <= weeks * 0.25) focus = "Fundamentals & Easy Problems";
          else if (week <= weeks * 0.5) focus = "Medium Problems & Concepts";
          else if (week <= weeks * 0.75) focus = "Hard Problems & Strategies";
          else focus = "Mock Tests & Review";

          return {
            olympiad: olympiad?.name || oid,
            color: olympiad?.color || "bg-gray-500",
            problems: problemCount,
            hours: hoursPerOlympiad.toFixed(1),
            focus,
            completed: false,
          };
        }),
      };
      newPlan.push(weekPlan);
    }

    setPlan(newPlan);
    setCompletedTasks([]);
    toast.success("Study plan generated! 🎉");
  };

  const startStudying = () => {
    setIsStudying(true);
    setCurrentWeek(1);
    setStreak(1);
    toast.success("Let's start your study journey! 🚀", {
      description: "Stay consistent and track your progress.",
    });
  };

  const toggleTaskComplete = (weekNum: number, taskIndex: number) => {
    const taskId = `${weekNum}-${taskIndex}`;
    const newCompleted = completedTasks.includes(taskId)
      ? completedTasks.filter(t => t !== taskId)
      : [...completedTasks, taskId];
    
    setCompletedTasks(newCompleted);
    
    if (!completedTasks.includes(taskId)) {
      toast.success("Task completed! Great job! 🎉");
    }
  };

  const getWeekProgress = (weekNum: number) => {
    const weekTasks = plan.find(w => w.week === weekNum)?.tasks.length || 0;
    const completed = completedTasks.filter(t => t.startsWith(`${weekNum}-`)).length;
    return weekTasks > 0 ? (completed / weekTasks) * 100 : 0;
  };

  const getTotalProgress = () => {
    const totalTasks = plan.reduce((acc, w) => acc + w.tasks.length, 0);
    return totalTasks > 0 ? (completedTasks.length / totalTasks) * 100 : 0;
  };

  const toggleOlympiad = (id: string) => {
    setSelectedOlympiads(prev =>
      prev.includes(id) ? prev.filter(o => o !== id) : [...prev, id]
    );
  };

  const goToPractice = (olympiadId: string) => {
    const olympiad = olympiads.find(o => o.name === olympiadId);
    if (olympiad) {
      navigate(`/problems/${olympiad.id}`);
    }
  };

  const toggleReminders = () => {
    setRemindersEnabled(!remindersEnabled);
    if (!remindersEnabled) {
      toast.success("Daily reminders enabled! 🔔", {
        description: "You'll get reminders at 9 AM and 6 PM.",
      });
    } else {
      toast.info("Daily reminders disabled");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-background/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <Link to="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <ArrowLeft className="w-5 h-5" />
            <Trophy className="w-6 h-6 text-primary" />
            <span className="text-lg font-bold text-foreground">OlympiadOS</span>
          </Link>
          {isStudying && (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-orange-500" />
                <span className="font-bold text-orange-500">{streak} day streak</span>
              </div>
              <div className="flex items-center gap-2">
                {remindersEnabled ? (
                  <Bell className="w-5 h-5 text-primary cursor-pointer" onClick={toggleReminders} />
                ) : (
                  <BellOff className="w-5 h-5 text-muted-foreground cursor-pointer" onClick={toggleReminders} />
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Study Plan Generator
          </h1>
          <p className="text-muted-foreground">Create a personalized study plan and track your daily goals</p>
        </div>

        {!isStudying ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              <Card className="p-6 animate-fade-in hover:shadow-lg transition-shadow">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" /> Select Olympiads
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {olympiads.map(olympiad => (
                    <button
                      key={olympiad.id}
                      onClick={() => toggleOlympiad(olympiad.id)}
                      className={`p-3 rounded-lg border transition-all text-sm font-medium hover:scale-105 ${
                        selectedOlympiads.includes(olympiad.id)
                          ? "border-primary bg-primary/10 text-primary shadow-lg shadow-primary/20"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <span className="mr-1">{olympiad.icon}</span> {olympiad.name}
                    </button>
                  ))}
                </div>
              </Card>

              <Card className="p-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" /> Time Commitment
                </h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm text-muted-foreground">Hours per week</label>
                      <span className="font-bold text-primary">{hoursPerWeek}h</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="40"
                      value={hoursPerWeek}
                      onChange={e => setHoursPerWeek(Number(e.target.value))}
                      className="w-full accent-primary"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm text-muted-foreground">Study duration</label>
                      <span className="font-bold text-primary">{weeks} weeks</span>
                    </div>
                    <input
                      type="range"
                      min="4"
                      max="24"
                      value={weeks}
                      onChange={e => setWeeks(Number(e.target.value))}
                      className="w-full accent-primary"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm text-muted-foreground">Daily goal (problems)</label>
                      <span className="font-bold text-primary">{dailyGoal}</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="20"
                      value={dailyGoal}
                      onChange={e => setDailyGoal(Number(e.target.value))}
                      className="w-full accent-primary"
                    />
                  </div>
                </div>
              </Card>

              <Card className="p-6 animate-fade-in" style={{ animationDelay: "150ms" }}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <Bell className="w-5 h-5 text-primary" /> Daily Reminders
                  </h3>
                  <Switch checked={remindersEnabled} onCheckedChange={toggleReminders} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Get reminded at 9 AM and 6 PM to complete your daily goals
                </p>
              </Card>

              <Button onClick={generatePlan} className="w-full hover:scale-105 transition-transform" size="lg">
                <Zap className="w-4 h-4 mr-2" /> Generate Study Plan
              </Button>
            </div>

            <div className="lg:col-span-2">
              {plan.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold">Your Personalized Plan</h2>
                    <Button onClick={startStudying} className="bg-green-500 hover:bg-green-600">
                      <Play className="w-4 h-4 mr-2" /> Start Studying
                    </Button>
                  </div>
                  {plan.slice(0, 4).map((weekPlan, idx) => (
                    <Card key={idx} className="p-4 animate-fade-in hover:shadow-lg transition-all" style={{ animationDelay: `${idx * 50}ms` }}>
                      <div className="flex items-center gap-2 mb-3">
                        <Calendar className="w-5 h-5 text-primary" />
                        <h3 className="font-bold text-foreground">Week {weekPlan.week}</h3>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {weekPlan.tasks.map((task, tIdx) => (
                          <div key={tIdx} className="p-3 rounded-lg bg-muted/50 border border-border hover:border-primary/50 transition-all">
                            <div className="flex items-center gap-2 mb-2">
                              <div className={`w-3 h-3 rounded-full ${task.color}`} />
                              <span className="font-semibold text-sm">{task.olympiad}</span>
                            </div>
                            <p className="text-xs text-muted-foreground mb-1">{task.focus}</p>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <BookOpen className="w-3 h-3" /> {task.problems} problems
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
                  {plan.length > 4 && (
                    <p className="text-center text-muted-foreground">+ {plan.length - 4} more weeks</p>
                  )}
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
        ) : (
          // Active Study Mode
          <div className="space-y-6">
            {/* Progress Overview */}
            <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 animate-fade-in">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Study Progress</h2>
                  <p className="text-muted-foreground">Week {currentWeek} of {plan.length}</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-primary">{Math.round(getTotalProgress())}%</p>
                    <p className="text-xs text-muted-foreground">Overall</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-green-500">{completedTasks.length}</p>
                    <p className="text-xs text-muted-foreground">Tasks Done</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-orange-500">{streak}</p>
                    <p className="text-xs text-muted-foreground">Day Streak</p>
                  </div>
                </div>
              </div>
              <Progress value={getTotalProgress()} className="h-3 mt-4" />
            </Card>

            {/* Daily Goal Reminder */}
            <Card className="p-4 border-yellow-500/30 bg-yellow-500/5 animate-fade-in">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-500" />
                <div>
                  <p className="font-medium">Today's Goal: Complete {dailyGoal} problems</p>
                  <p className="text-sm text-muted-foreground">Keep your streak alive by studying every day!</p>
                </div>
              </div>
            </Card>

            {/* Week Navigation */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {plan.map((w, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentWeek(w.week)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                    currentWeek === w.week
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : getWeekProgress(w.week) === 100
                      ? "bg-green-500/20 text-green-500 border border-green-500/30"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  Week {w.week} {getWeekProgress(w.week) === 100 && <CheckCircle2 className="w-3 h-3 inline ml-1" />}
                </button>
              ))}
            </div>

            {/* Current Week Tasks */}
            {plan.filter(w => w.week === currentWeek).map((weekPlan, idx) => (
              <Card key={idx} className="p-6 animate-fade-in">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    Week {weekPlan.week}
                  </h3>
                  <span className="text-sm text-muted-foreground">
                    {Math.round(getWeekProgress(weekPlan.week))}% complete
                  </span>
                </div>
                <Progress value={getWeekProgress(weekPlan.week)} className="h-2 mb-6" />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {weekPlan.tasks.map((task, tIdx) => {
                    const taskId = `${weekPlan.week}-${tIdx}`;
                    const isCompleted = completedTasks.includes(taskId);
                    const olympiad = olympiads.find(o => o.name === task.olympiad);
                    
                    return (
                      <Card 
                        key={tIdx} 
                        className={`p-4 transition-all hover:shadow-lg ${
                          isCompleted ? "bg-green-500/10 border-green-500/30" : "hover:border-primary/50"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className={`w-4 h-4 rounded-full ${task.color}`} />
                            <span className="font-semibold">{task.olympiad}</span>
                          </div>
                          <button
                            onClick={() => toggleTaskComplete(weekPlan.week, tIdx)}
                            className={`p-1 rounded-full transition-all ${
                              isCompleted 
                                ? "bg-green-500 text-white" 
                                : "bg-muted hover:bg-primary hover:text-primary-foreground"
                            }`}
                          >
                            <CheckCircle2 className="w-5 h-5" />
                          </button>
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-3">{task.focus}</p>
                        
                        <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
                          <span className="flex items-center gap-1">
                            <BookOpen className="w-4 h-4" /> {task.problems} problems
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" /> {task.hours}h
                          </span>
                        </div>

                        {!isCompleted && (
                          <Button 
                            size="sm" 
                            className="w-full"
                            onClick={() => goToPractice(task.olympiad)}
                          >
                            Start Practice <ChevronRight className="w-4 h-4 ml-1" />
                          </Button>
                        )}
                        
                        {isCompleted && (
                          <div className="flex items-center justify-center gap-2 text-green-500 py-2">
                            <Sparkles className="w-4 h-4" />
                            <span className="font-medium">Completed!</span>
                          </div>
                        )}
                      </Card>
                    );
                  })}
                </div>
              </Card>
            ))}

            {/* Stop Studying Button */}
            <div className="text-center">
              <Button 
                variant="outline" 
                onClick={() => {
                  setIsStudying(false);
                  toast.info("Study session paused. Come back soon!");
                }}
              >
                Pause Study Plan
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudyPlan;
