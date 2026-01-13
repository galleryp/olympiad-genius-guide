import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Trophy, Heart, Users, Target } from "lucide-react";
import { motion } from "framer-motion";
import gowriImage from "@/assets/gowri-paliwal.jpg";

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
      <header className="max-w-4xl mx-auto px-6 pt-16 pb-8 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-6 text-foreground"
        >
          About OlympiadOS
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg text-muted-foreground max-w-2xl mx-auto"
        >
          Making olympiad preparation easy and accessible for everyone, everywhere.
        </motion.p>
      </header>

      {/* Creator Section - Moved to Top */}
      <section className="bg-muted/30 py-12">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-6"
          >
            <p className="text-lg text-muted-foreground">Created with ❤️ by</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col md:flex-row items-center gap-8 bg-background rounded-2xl p-8 border border-border shadow-lg"
          >
            <img 
              src={gowriImage} 
              alt="Gowri Paliwal" 
              className="w-44 h-44 rounded-full object-cover object-top border-4 border-primary/20 shadow-md"
            />
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-foreground mb-2">Gowri Paliwal</h3>
              <p className="text-primary font-semibold mb-3">
                President & Co-Founder of{" "}
                <a 
                  href="https://sjsanjoseai.weebly.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="underline hover:text-primary/80 transition-colors"
                >
                  SanJoseAI
                </a>
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Hi! I'm Gowri, and I'm passionate about all things STEM—from chemistry and physics to coding and math. Ever since I was young, I've been fascinated by how math works like a puzzle waiting to be solved. I've competed in MOEMS, AMC 8/10/12, Science Bowl, and ACSL, which fueled my love for problem-solving. I truly believe that everyone has the potential to achieve greatness—they just need the right resources and mindset. That's exactly why I created OlympiadOS: to help students everywhere unlock their full potential.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm bg-muted/50 p-3 rounded-lg">
                🚀 <strong>Check out SanJoseAI!</strong> We're a student-led organization dedicated to making AI education accessible to everyone. Visit{" "}
                <a 
                  href="https://sjsanjoseai.weebly.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary underline hover:text-primary/80 transition-colors"
                >
                  sjsanjoseai.weebly.com
                </a>{" "}
                to learn more and join our community!
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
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
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-primary/10 rounded-2xl p-8 border border-primary/20"
          >
            <Target className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-2xl font-bold mb-3 text-foreground">Our Vision</h3>
            <p className="text-muted-foreground">
              To be the go-to platform for olympiad preparation globally, empowering millions 
              of students to compete at the highest levels—all without spending a single dollar.
            </p>
          </motion.div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Heart, title: "Free Forever", desc: "Zero paywalls, zero subscriptions. Quality education should never be behind a paywall." },
            { icon: Users, title: "Community-Driven", desc: "Built by students, for students. We listen to our community and continuously improve." },
            { icon: Trophy, title: "Excellence", desc: "Official problems, expert solutions, and AI-powered tutoring to help you succeed." }
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="text-center p-6"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-foreground">{item.title}</h3>
              <p className="text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="bg-gradient-to-r from-primary to-primary-glow py-16"
      >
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
      </motion.section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-8">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} OlympiadOS. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AboutUs;
