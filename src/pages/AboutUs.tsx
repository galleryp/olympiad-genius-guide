import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Trophy, Heart, Users, Target } from "lucide-react";

const AboutUs = () => {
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

      {/* Hero Section */}
      <header className="max-w-4xl mx-auto px-6 pt-16 pb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
          About OlympiadOS
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Making olympiad preparation easy and accessible for everyone, everywhere.
        </p>
      </header>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold mb-4 text-foreground">Our Mission</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              We believe that every student, regardless of their background or financial situation, 
              deserves access to world-class olympiad preparation resources. That's why we created 
              OlympiadOS—a completely free platform that removes all barriers to academic excellence.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our mission is to democratize olympiad education and help students worldwide achieve 
              their full potential in mathematics, physics, chemistry, and biology competitions.
            </p>
          </div>
          <div className="bg-primary/10 rounded-2xl p-8 border border-primary/20">
            <Target className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-2xl font-bold mb-3 text-foreground">Our Vision</h3>
            <p className="text-muted-foreground">
              To be the go-to platform for olympiad preparation globally, empowering millions 
              of students to compete at the highest levels—all without spending a single dollar.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-foreground">Free Forever</h3>
            <p className="text-muted-foreground">
              Zero paywalls, zero subscriptions. Quality education should never be behind a paywall.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-foreground">Community-Driven</h3>
            <p className="text-muted-foreground">
              Built by students, for students. We listen to our community and continuously improve.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-foreground">Excellence</h3>
            <p className="text-muted-foreground">
              Official problems, expert solutions, and AI-powered tutoring to help you succeed.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary to-primary-glow py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Join Our Community
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Start your journey to olympiad success today—completely free.
          </p>
          <Link to="/auth">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90">
              Get Started
            </Button>
          </Link>
        </div>
      </section>

      {/* Creator Credit */}
      <footer className="bg-background border-t border-border py-8">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-muted-foreground text-sm">
            Created with ❤️ by <span className="font-semibold text-foreground">Gowri Paliwal</span>
          </p>
          <p className="text-muted-foreground text-xs mt-2">
            AMC 12 Participant • AIME Qualifier
          </p>
          <p className="text-muted-foreground text-xs mt-2">
            © {new Date().getFullYear()} OlympiadOS. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AboutUs;
