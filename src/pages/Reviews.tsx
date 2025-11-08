import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Trophy, Star } from "lucide-react";

const reviews = [
  {
    name: "Sarah Chen",
    olympiad: "AMC 12 Qualifier",
    rating: 5,
    text: "OlympiadOS helped me qualify for AIME! The practice problems are exactly like the real exam, and the AI tutor explained concepts I struggled with for months. Best part? It's completely free!",
    date: "2 weeks ago"
  },
  {
    name: "Michael Rodriguez",
    olympiad: "USAPhO Participant",
    rating: 5,
    text: "As someone who couldn't afford expensive prep courses, OlympiadOS was a game-changer. The physics problems are challenging and the step-by-step solutions are incredibly detailed. I improved my score by 40%!",
    date: "1 month ago"
  },
  {
    name: "Emily Johnson",
    olympiad: "USABO Semifinalist",
    rating: 5,
    text: "The biology section is phenomenal! I love how the platform tracks my progress and suggests areas to focus on. The flashcards feature helped me memorize complex biological systems efficiently.",
    date: "3 weeks ago"
  },
  {
    name: "David Park",
    olympiad: "AIME Qualifier",
    rating: 5,
    text: "I tried other platforms but they all had paywalls. OlympiadOS gives me everything I need for free—12,000+ problems, hints, solutions, and even an AI tutor. This is the future of education!",
    date: "1 week ago"
  },
  {
    name: "Aisha Patel",
    olympiad: "USNCO Regional Winner",
    rating: 5,
    text: "The chemistry problems are top-notch! I especially love the personalized mock exams that adapt to my skill level. My chemistry teacher even recommends this to all her students now.",
    date: "2 months ago"
  },
  {
    name: "James Wilson",
    olympiad: "AMC 10 Perfect Score",
    rating: 5,
    text: "Scored a perfect 150 on AMC 10 thanks to consistent practice on OlympiadOS! The difficulty progression is perfect—starts easy and gradually gets harder. The hints system teaches you to think, not just memorize.",
    date: "3 days ago"
  },
  {
    name: "Priya Sharma",
    olympiad: "Science Bowl Champion",
    rating: 5,
    text: "Our Science Bowl team uses OlympiadOS for practice and we just won regionals! The variety of subjects and quick-answer format perfectly mirrors the competition. Couldn't have done it without this platform.",
    date: "1 month ago"
  },
  {
    name: "Alex Thompson",
    olympiad: "Math Olympiad Enthusiast",
    rating: 5,
    text: "I've been using OlympiadOS for 6 months and my problem-solving skills have skyrocketed. The community aspect and real-time leaderboard keep me motivated. Plus, the AI tutor is like having a personal coach 24/7!",
    date: "4 weeks ago"
  }
];

const Reviews = () => {
  const averageRating = 5.0;
  const totalReviews = reviews.length;

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-primary" />
            <span className="text-lg font-bold text-foreground">OlympiadOS</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/auth">
              <Button variant="ghost" size="sm" className="text-foreground hover:text-primary">
                Login
              </Button>
            </Link>
            <Link to="/auth">
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <header className="max-w-4xl mx-auto px-6 pt-16 pb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
          Student Reviews
        </h1>
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-primary text-primary" />
            ))}
          </div>
          <span className="text-2xl font-bold text-foreground">{averageRating}</span>
          <span className="text-muted-foreground">({totalReviews} reviews)</span>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          See what students are saying about their success with OlympiadOS
        </p>
      </header>

      {/* Reviews Grid */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <Card key={index} className="p-6 bg-card border-border hover:border-primary transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="flex">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">{review.date}</span>
              </div>
              <p className="text-foreground mb-4 leading-relaxed">{review.text}</p>
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-foreground">{review.name}</p>
                <p className="text-sm text-muted-foreground">{review.olympiad}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary to-primary-glow py-16 mt-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Ready to Join Them?
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Start your journey to olympiad success today—completely free.
          </p>
          <Link to="/auth">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90">
              Get Started for Free
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Reviews;
