import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Trophy, ArrowLeft, TrendingUp, TrendingDown, Target, AlertTriangle, 
  CheckCircle2, BarChart3, PieChart, Activity, Calendar, Clock, 
  Zap, Award, Flame, Brain, Sparkles
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Progress } from "@/components/ui/progress";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart as RechartsPieChart, Cell, Pie, Legend } from 'recharts';

interface AttemptStats {
  total: number;
  correct: number;
  byOlympiad: Record<string, { total: number; correct: number }>;
  byTopic: Record<string, { total: number; correct: number }>;
  recentTrend: { day: string; accuracy: number; attempts: number }[];
  timeSpent: number;
  streakDays: number;
}

const Analytics = () => {
  const [stats, setStats] = useState<AttemptStats>({
    total: 0,
    correct: 0,
    byOlympiad: {},
    byTopic: {},
    recentTrend: [],
    timeSpent: 0,
    streakDays: 0,
  });
  const [loading, setLoading] = useState(true);
  const [weakConcepts, setWeakConcepts] = useState<any[]>([]);
  const [selectedTimeRange, setSelectedTimeRange] = useState<'week' | 'month' | 'all'>('week');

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

      const { data: attempts } = await supabase
        .from("problem_attempts")
        .select("*")
        .eq("user_id", user.id)
        .order("attempted_at", { ascending: false });

      const { data: weak } = await supabase
        .from("weak_concepts")
        .select("*")
        .eq("user_id", user.id)
        .order("incorrect_count", { ascending: false })
        .limit(10);

      if (attempts) {
        const byOlympiad: Record<string, { total: number; correct: number }> = {};
        const byTopic: Record<string, { total: number; correct: number }> = {};
        let totalTimeSpent = 0;
        
        attempts.forEach(a => {
          if (!byOlympiad[a.olympiad_id]) {
            byOlympiad[a.olympiad_id] = { total: 0, correct: 0 };
          }
          byOlympiad[a.olympiad_id].total++;
          if (a.correct) byOlympiad[a.olympiad_id].correct++;
          if (a.time_spent_seconds) totalTimeSpent += a.time_spent_seconds;
        });

        // Calculate daily trend for last 7 days
        const dailyData: Record<string, { correct: number; total: number }> = {};
        const today = new Date();
        for (let i = 6; i >= 0; i--) {
          const date = new Date(today);
          date.setDate(date.getDate() - i);
          const dateStr = date.toISOString().split('T')[0];
          dailyData[dateStr] = { correct: 0, total: 0 };
        }

        attempts.forEach(a => {
          const dateStr = new Date(a.attempted_at).toISOString().split('T')[0];
          if (dailyData[dateStr]) {
            dailyData[dateStr].total++;
            if (a.correct) dailyData[dateStr].correct++;
          }
        });

        const recentTrend = Object.entries(dailyData).map(([day, data]) => ({
          day: new Date(day).toLocaleDateString('en-US', { weekday: 'short' }),
          accuracy: data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0,
          attempts: data.total,
        }));

        // Calculate streak
        let streakDays = 0;
        const sortedDates = [...new Set(attempts.map(a => new Date(a.attempted_at).toISOString().split('T')[0]))].sort().reverse();
        const todayStr = new Date().toISOString().split('T')[0];
        
        for (let i = 0; i < sortedDates.length; i++) {
          const expectedDate = new Date();
          expectedDate.setDate(expectedDate.getDate() - i);
          const expectedStr = expectedDate.toISOString().split('T')[0];
          if (sortedDates[i] === expectedStr || (i === 0 && sortedDates[0] === new Date(new Date().setDate(new Date().getDate() - 1)).toISOString().split('T')[0])) {
            streakDays++;
          } else {
            break;
          }
        }

        setStats({
          total: attempts.length,
          correct: attempts.filter(a => a.correct).length,
          byOlympiad,
          byTopic,
          recentTrend,
          timeSpent: totalTimeSpent,
          streakDays,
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
  const avgTimePerProblem = stats.total > 0 ? Math.round(stats.timeSpent / stats.total / 60) : 0;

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

  const olympiadColors: Record<string, string> = {
    amc8: "#3B82F6",
    amc10: "#6366F1",
    amc12: "#8B5CF6",
    aime: "#EC4899",
    uspho: "#F97316",
    usabo: "#22C55E",
    usnco: "#06B6D4",
    sciencebowl: "#EAB308",
    sciencebee: "#EF4444",
  };

  const pieData = Object.entries(stats.byOlympiad).map(([id, data]) => ({
    name: olympiadNames[id] || id,
    value: data.total,
    color: olympiadColors[id] || "#888888",
  }));

  const barData = Object.entries(stats.byOlympiad).map(([id, data]) => ({
    name: olympiadNames[id] || id,
    accuracy: data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0,
    attempts: data.total,
    color: olympiadColors[id] || "#888888",
  }));

  const getLevel = (total: number) => {
    if (total >= 500) return { name: "Grandmaster", icon: "👑", color: "text-yellow-500" };
    if (total >= 200) return { name: "Master", icon: "🏆", color: "text-purple-500" };
    if (total >= 100) return { name: "Expert", icon: "⭐", color: "text-blue-500" };
    if (total >= 50) return { name: "Advanced", icon: "🔥", color: "text-orange-500" };
    if (total >= 20) return { name: "Intermediate", icon: "📚", color: "text-green-500" };
    return { name: "Beginner", icon: "🌱", color: "text-gray-500" };
  };

  const level = getLevel(stats.total);

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-background/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <Link to="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <ArrowLeft className="w-5 h-5" />
            <Trophy className="w-6 h-6 text-primary" />
            <span className="text-lg font-bold text-foreground">OlympiadOS</span>
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Performance Analytics
          </h1>
          <p className="text-muted-foreground">Track your progress and identify areas for improvement</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : (
          <>
            {/* Level & Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
              <Card className="p-4 col-span-2 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 animate-fade-in hover:scale-105 transition-transform">
                <div className="flex items-center gap-4">
                  <div className="text-4xl">{level.icon}</div>
                  <div>
                    <p className={`text-xl font-bold ${level.color}`}>{level.name}</p>
                    <p className="text-sm text-muted-foreground">{stats.total} problems solved</p>
                    <div className="mt-2">
                      <Progress value={(stats.total % 50) * 2} className="h-1" />
                      <p className="text-xs text-muted-foreground mt-1">{50 - (stats.total % 50)} to next level</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-4 text-center animate-fade-in hover:scale-105 transition-transform" style={{ animationDelay: "50ms" }}>
                <Target className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold">{accuracy}%</p>
                <p className="text-xs text-muted-foreground">Accuracy</p>
              </Card>

              <Card className="p-4 text-center animate-fade-in hover:scale-105 transition-transform" style={{ animationDelay: "100ms" }}>
                <Flame className="w-6 h-6 text-orange-500 mx-auto mb-2" />
                <p className="text-2xl font-bold">{stats.streakDays}</p>
                <p className="text-xs text-muted-foreground">Day Streak</p>
              </Card>

              <Card className="p-4 text-center animate-fade-in hover:scale-105 transition-transform" style={{ animationDelay: "150ms" }}>
                <Clock className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <p className="text-2xl font-bold">{Math.round(stats.timeSpent / 60)}</p>
                <p className="text-xs text-muted-foreground">Minutes Total</p>
              </Card>

              <Card className="p-4 text-center animate-fade-in hover:scale-105 transition-transform" style={{ animationDelay: "200ms" }}>
                <Brain className="w-6 h-6 text-purple-500 mx-auto mb-2" />
                <p className="text-2xl font-bold">{avgTimePerProblem}</p>
                <p className="text-xs text-muted-foreground">Min/Problem</p>
              </Card>
            </div>

            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="mb-6 flex-wrap h-auto gap-2">
                <TabsTrigger value="overview" className="flex items-center gap-2 transition-all hover:scale-105">
                  <BarChart3 className="w-4 h-4" /> Overview
                </TabsTrigger>
                <TabsTrigger value="trends" className="flex items-center gap-2 transition-all hover:scale-105">
                  <Activity className="w-4 h-4" /> Trends
                </TabsTrigger>
                <TabsTrigger value="strengths" className="flex items-center gap-2 transition-all hover:scale-105">
                  <CheckCircle2 className="w-4 h-4" /> Strengths
                </TabsTrigger>
                <TabsTrigger value="weaknesses" className="flex items-center gap-2 transition-all hover:scale-105">
                  <AlertTriangle className="w-4 h-4" /> Areas to Improve
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Accuracy by Olympiad Bar Chart */}
                  <Card className="p-6 animate-fade-in">
                    <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-primary" /> Accuracy by Olympiad
                    </h3>
                    {barData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={barData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                          <XAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} />
                          <YAxis tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: 'hsl(var(--card))', 
                              border: '1px solid hsl(var(--border))',
                              borderRadius: '8px'
                            }} 
                          />
                          <Bar dataKey="accuracy" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                        No data yet. Start practicing!
                      </div>
                    )}
                  </Card>

                  {/* Problem Distribution Pie Chart */}
                  <Card className="p-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
                    <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      <PieChart className="w-5 h-5 text-primary" /> Problem Distribution
                    </h3>
                    {pieData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <RechartsPieChart>
                          <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={2}
                            dataKey="value"
                          >
                            {pieData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </RechartsPieChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                        No data yet. Start practicing!
                      </div>
                    )}
                  </Card>

                  {/* Detailed Stats */}
                  <Card className="p-6 lg:col-span-2 animate-fade-in" style={{ animationDelay: "200ms" }}>
                    <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Award className="w-5 h-5 text-primary" /> Detailed Performance
                    </h3>
                    <div className="space-y-4">
                      {Object.entries(stats.byOlympiad).map(([id, data], idx) => {
                        const olympiadAccuracy = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
                        return (
                          <div key={id} className="animate-fade-in" style={{ animationDelay: `${(idx + 3) * 50}ms` }}>
                            <div className="flex justify-between items-center mb-2">
                              <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: olympiadColors[id] }} />
                                <span className="font-medium text-foreground">{olympiadNames[id] || id}</span>
                              </div>
                              <div className="flex items-center gap-4">
                                <span className="text-sm text-muted-foreground">
                                  {data.correct}/{data.total} correct
                                </span>
                                <span className={`text-sm font-bold ${olympiadAccuracy >= 70 ? 'text-green-500' : olympiadAccuracy >= 50 ? 'text-yellow-500' : 'text-red-500'}`}>
                                  {olympiadAccuracy}%
                                </span>
                              </div>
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
                </div>
              </TabsContent>

              <TabsContent value="trends">
                <Card className="p-6 animate-fade-in">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-primary" /> Weekly Performance Trend
                  </h3>
                  {stats.recentTrend.some(d => d.attempts > 0) ? (
                    <ResponsiveContainer width="100%" height={400}>
                      <AreaChart data={stats.recentTrend}>
                        <defs>
                          <linearGradient id="colorAccuracy" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="day" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                        <YAxis tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'hsl(var(--card))', 
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="accuracy" 
                          stroke="hsl(var(--primary))" 
                          fillOpacity={1} 
                          fill="url(#colorAccuracy)" 
                          strokeWidth={3}
                        />
                        <Line type="monotone" dataKey="attempts" stroke="hsl(var(--accent))" strokeWidth={2} dot={{ fill: 'hsl(var(--accent))' }} />
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-[400px] flex flex-col items-center justify-center text-muted-foreground">
                      <Calendar className="w-16 h-16 mb-4 opacity-50" />
                      <p>No recent activity. Start practicing to see trends!</p>
                    </div>
                  )}
                </Card>
              </TabsContent>

              <TabsContent value="strengths">
                <Card className="p-6 animate-fade-in">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-500" /> Your Strengths
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(stats.byOlympiad)
                      .filter(([_, data]) => data.total >= 3 && (data.correct / data.total) >= 0.7)
                      .sort((a, b) => (b[1].correct / b[1].total) - (a[1].correct / a[1].total))
                      .map(([id, data], idx) => {
                        const olympiadAccuracy = Math.round((data.correct / data.total) * 100);
                        return (
                          <div 
                            key={id} 
                            className="p-4 rounded-lg bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20 animate-fade-in hover:scale-105 transition-transform" 
                            style={{ animationDelay: `${idx * 50}ms` }}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-green-500" />
                                <span className="font-medium text-foreground">{olympiadNames[id] || id}</span>
                              </div>
                              <span className="text-green-500 font-bold text-xl">{olympiadAccuracy}%</span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {data.correct} correct out of {data.total} attempts
                            </p>
                            <div className="mt-2 flex items-center gap-1">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <div 
                                  key={i} 
                                  className={`w-2 h-2 rounded-full ${i < Math.floor(olympiadAccuracy / 20) ? 'bg-green-500' : 'bg-muted'}`} 
                                />
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    {Object.entries(stats.byOlympiad).filter(([_, data]) => data.total >= 3 && (data.correct / data.total) >= 0.7).length === 0 && (
                      <div className="col-span-2 text-center py-12">
                        <Award className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                        <p className="text-muted-foreground">
                          Keep practicing! Your strengths will appear here once you achieve 70%+ accuracy with at least 3 attempts.
                        </p>
                      </div>
                    )}
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="weaknesses">
                <Card className="p-6 animate-fade-in">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <TrendingDown className="w-5 h-5 text-red-500" /> Areas to Improve
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {weakConcepts.map((concept, idx) => {
                      const conceptAccuracy = concept.total_attempts > 0 
                        ? Math.round(((concept.total_attempts - concept.incorrect_count) / concept.total_attempts) * 100)
                        : 0;
                      return (
                        <div 
                          key={concept.id} 
                          className="p-4 rounded-lg bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/20 animate-fade-in hover:scale-105 transition-transform" 
                          style={{ animationDelay: `${idx * 50}ms` }}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <span className="font-medium text-foreground">{concept.concept_tag}</span>
                              <span className="text-xs text-muted-foreground ml-2">
                                ({olympiadNames[concept.olympiad_id] || concept.olympiad_id})
                              </span>
                            </div>
                            <span className="text-red-500 font-bold">{conceptAccuracy}%</span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            {concept.incorrect_count} incorrect out of {concept.total_attempts} attempts
                          </p>
                          <Link to={`/problems/${concept.olympiad_id}`}>
                            <Button size="sm" className="w-full">
                              <Zap className="w-4 h-4 mr-2" /> Practice Now
                            </Button>
                          </Link>
                        </div>
                      );
                    })}
                    {weakConcepts.length === 0 && (
                      <div className="col-span-2 text-center py-12">
                        <Brain className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                        <p className="text-muted-foreground">
                          No weak areas identified yet. Keep practicing and we'll help you improve!
                        </p>
                      </div>
                    )}
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </>
        )}
      </div>
    </div>
  );
};

export default Analytics;
