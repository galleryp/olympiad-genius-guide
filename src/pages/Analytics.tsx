import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, ArrowLeft, TrendingUp, TrendingDown, Target, AlertTriangle, CheckCircle2, BarChart3, PieChart, Activity } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Progress } from "@/components/ui/progress";

interface AttemptStats {
  total: number;
  correct: number;
  byOlympiad: Record<string, { total: number; correct: number }>;
  byTopic: Record<string, { total: number; correct: number }>;
  recentTrend: number[];
}

const Analytics = () => {
  const [stats, setStats] = useState<AttemptStats>({
    total: 0,
    correct: 0,
    byOlympiad: {},
    byTopic: {},
    recentTrend: [],
  });
  const [loading, setLoading] = useState(true);
  const [weakConcepts, setWeakConcepts] = useState<any[]>([]);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }

      // Fetch attempts
      const { data: attempts } = await supabase
        .from("problem_attempts")
        .select("*")
        .eq("user_id", user.id)
        .order("attempted_at", { ascending: false });

      // Fetch weak concepts
      const { data: weak } = await supabase
        .from("weak_concepts")
        .select("*")
        .eq("user_id", user.id)
        .order("incorrect_count", { ascending: false })
        .limit(10);

      if (attempts) {
        const byOlympiad: Record<string, { total: number; correct: number }> = {};
        const byTopic: Record<string, { total: number; correct: number }> = {};
        
        attempts.forEach(a => {
          // By olympiad
          if (!byOlympiad[a.olympiad_id]) {
            byOlympiad[a.olympiad_id] = { total: 0, correct: 0 };
          }
          byOlympiad[a.olympiad_id].total++;
          if (a.correct) byOlympiad[a.olympiad_id].correct++;
        });

        // Calculate recent trend (last 7 days of accuracy)
        const last7Days = attempts.slice(0, Math.min(50, attempts.length));
        const recentTrend = [];
        for (let i = 0; i < 7; i++) {
          const dayAttempts = last7Days.filter((_, idx) => Math.floor(idx / 7) === i);
          const dayCorrect = dayAttempts.filter(a => a.correct).length;
          recentTrend.push(dayAttempts.length > 0 ? Math.round((dayCorrect / dayAttempts.length) * 100) : 0);
        }

        setStats({
          total: attempts.length,
          correct: attempts.filter(a => a.correct).length,
          byOlympiad,
          byTopic,
          recentTrend,
        });
      }

      if (weak) {
        setWeakConcepts(weak);
      }
    } catch (error) {
      console.error("Error fetching analytics:", error);
    }
    setLoading(false);
  };

  const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;

  const olympiadNames: Record<string, string> = {
    amc8: "AMC 8",
    amc10: "AMC 10",
    amc12: "AMC 12",
    aime: "AIME",
    uspho: "USAPhO",
    usabo: "USABO",
    usnco: "USNCO",
    sciencebowl: "Science Bowl",
    sciencebee: "Science Bee",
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
          <h1 className="text-3xl font-bold text-foreground mb-2">Performance Analytics</h1>
          <p className="text-muted-foreground">Track your progress and identify areas for improvement</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : (
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="mb-6">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" /> Overview
              </TabsTrigger>
              <TabsTrigger value="strengths" className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Strengths
              </TabsTrigger>
              <TabsTrigger value="weaknesses" className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> Areas to Improve
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="p-6 animate-fade-in">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Target className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Problems</p>
                      <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Correct</p>
                      <p className="text-2xl font-bold text-foreground">{stats.correct}</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 animate-fade-in" style={{ animationDelay: "200ms" }}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Activity className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Accuracy</p>
                      <p className="text-2xl font-bold text-foreground">{accuracy}%</p>
                    </div>
                  </div>
                  <Progress value={accuracy} className="h-2" />
                </Card>
              </div>

              {/* By Olympiad */}
              <Card className="p-6 animate-fade-in" style={{ animationDelay: "300ms" }}>
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-primary" /> Performance by Olympiad
                </h3>
                <div className="space-y-4">
                  {Object.entries(stats.byOlympiad).map(([id, data], idx) => {
                    const olympiadAccuracy = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
                    return (
                      <div key={id} className="animate-fade-in" style={{ animationDelay: `${(idx + 4) * 50}ms` }}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-foreground">{olympiadNames[id] || id}</span>
                          <span className="text-sm text-muted-foreground">
                            {data.correct}/{data.total} ({olympiadAccuracy}%)
                          </span>
                        </div>
                        <Progress value={olympiadAccuracy} className="h-2" />
                      </div>
                    );
                  })}
                  {Object.keys(stats.byOlympiad).length === 0 && (
                    <p className="text-muted-foreground text-center py-8">
                      No attempts yet. Start practicing to see your analytics!
                    </p>
                  )}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="strengths">
              <Card className="p-6 animate-fade-in">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-500" /> Your Strengths
                </h3>
                <div className="space-y-4">
                  {Object.entries(stats.byOlympiad)
                    .filter(([_, data]) => data.total >= 3 && (data.correct / data.total) >= 0.7)
                    .map(([id, data], idx) => {
                      const olympiadAccuracy = Math.round((data.correct / data.total) * 100);
                      return (
                        <div key={id} className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-foreground">{olympiadNames[id] || id}</span>
                            <span className="text-green-500 font-bold">{olympiadAccuracy}% accuracy</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {data.correct} correct out of {data.total} attempts
                          </p>
                        </div>
                      );
                    })}
                  {Object.entries(stats.byOlympiad).filter(([_, data]) => data.total >= 3 && (data.correct / data.total) >= 0.7).length === 0 && (
                    <p className="text-muted-foreground text-center py-8">
                      Keep practicing! Your strengths will appear here once you achieve 70%+ accuracy.
                    </p>
                  )}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="weaknesses">
              <Card className="p-6 animate-fade-in">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <TrendingDown className="w-5 h-5 text-red-500" /> Areas to Improve
                </h3>
                <div className="space-y-4">
                  {weakConcepts.map((concept, idx) => {
                    const accuracy = concept.total_attempts > 0 
                      ? Math.round(((concept.total_attempts - concept.incorrect_count) / concept.total_attempts) * 100)
                      : 0;
                    return (
                      <div key={concept.id} className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="font-medium text-foreground">{concept.concept_tag}</span>
                            <span className="text-xs text-muted-foreground ml-2">
                              ({olympiadNames[concept.olympiad_id] || concept.olympiad_id})
                            </span>
                          </div>
                          <span className="text-red-500 font-bold">{accuracy}% accuracy</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {concept.incorrect_count} incorrect out of {concept.total_attempts} attempts
                        </p>
                        <Link to={`/problems/${concept.olympiad_id}`}>
                          <Button size="sm" variant="outline" className="mt-2">
                            Practice Now
                          </Button>
                        </Link>
                      </div>
                    );
                  })}
                  {weakConcepts.length === 0 && (
                    <p className="text-muted-foreground text-center py-8">
                      No weak areas identified yet. Keep practicing and we'll help you improve!
                    </p>
                  )}
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
};

export default Analytics;
