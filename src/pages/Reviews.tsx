import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Trophy, Star, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const reviews = [
  { name: "Sarah Chen", olympiad: "AMC 12 Qualifier", rating: 5, text: "OlympiadOS helped me qualify for AIME! The practice problems are exactly like the real exam, and the AI tutor explained concepts I struggled with for months. Best part? It's completely free!", date: "2 weeks ago" },
  { name: "Michael Rodriguez", olympiad: "USAPhO Participant", rating: 5, text: "As someone who couldn't afford expensive prep courses, OlympiadOS was a game-changer. The physics problems are challenging and the step-by-step solutions are incredibly detailed. I improved my score by 40%!", date: "1 month ago" },
  { name: "Emily Johnson", olympiad: "USABO Semifinalist", rating: 5, text: "The biology section is phenomenal! I love how the platform tracks my progress and suggests areas to focus on. The flashcards feature helped me memorize complex biological systems efficiently.", date: "3 weeks ago" },
  { name: "David Park", olympiad: "AIME Qualifier", rating: 5, text: "I tried other platforms but they all had paywalls. OlympiadOS gives me everything I need for free—12,000+ problems, hints, solutions, and even an AI tutor. This is the future of education!", date: "1 week ago" },
  { name: "Aisha Patel", olympiad: "USNCO Regional Winner", rating: 5, text: "The chemistry problems are top-notch! I especially love the personalized mock exams that adapt to my skill level. My chemistry teacher even recommends this to all her students now.", date: "2 months ago" },
  { name: "James Wilson", olympiad: "AMC 10 Perfect Score", rating: 5, text: "Scored a perfect 150 on AMC 10 thanks to consistent practice on OlympiadOS! The difficulty progression is perfect—starts easy and gradually gets harder.", date: "3 days ago" },
  { name: "Priya Sharma", olympiad: "Science Bowl Champion", rating: 5, text: "Our Science Bowl team uses OlympiadOS for practice and we just won regionals! The variety of subjects and quick-answer format perfectly mirrors the competition.", date: "1 month ago" },
  { name: "Alex Thompson", olympiad: "Math Olympiad Enthusiast", rating: 5, text: "I've been using OlympiadOS for 6 months and my problem-solving skills have skyrocketed. The community aspect and real-time leaderboard keep me motivated.", date: "4 weeks ago" },
  { name: "Jessica Liu", olympiad: "AIME Qualifier", rating: 5, text: "The AI tutor is incredible! It doesn't just give you answers—it teaches you how to think through problems step by step. I finally understand number theory!", date: "5 days ago" },
  { name: "Ryan Martinez", olympiad: "USAPhO Semifinalist", rating: 5, text: "Best physics prep platform I've ever used. The problems are at the perfect difficulty level and the explanations are crystal clear. Highly recommend!", date: "2 weeks ago" },
  { name: "Hannah Kim", olympiad: "AMC 8 Winner", rating: 5, text: "As a middle schooler, I was intimidated by competition math. OlympiadOS made it fun and approachable. I won my school's AMC 8 competition!", date: "1 month ago" },
  { name: "Tyler Brooks", olympiad: "Science Bee Finalist", rating: 5, text: "The Science Bee section is exactly what I needed. The questions cover everything from biology to earth science. Placed 3rd in my state!", date: "3 weeks ago" },
  { name: "Sophia Wang", olympiad: "USABO Bronze", rating: 5, text: "Won a bronze medal at USABO Open thanks to this platform! The biology content is comprehensive and the practice tests are incredibly realistic.", date: "2 months ago" },
  { name: "Daniel Lee", olympiad: "USNCO National", rating: 5, text: "Made it to USNCO Nationals! The chemistry problems here are challenging but the hints system helped me learn without giving away answers.", date: "6 weeks ago" },
  { name: "Emma Davis", olympiad: "AMC 12 Honor Roll", rating: 5, text: "From scoring 70 to making Honor Roll on AMC 12 in one year—all thanks to daily practice on OlympiadOS. The progress tracking is amazing!", date: "1 week ago" },
  { name: "Chris Anderson", olympiad: "Science Bowl Regional", rating: 5, text: "Our team went from last place to regional champions! OlympiadOS has the best Science Bowl practice questions I've found anywhere.", date: "4 weeks ago" },
  { name: "Isabella Garcia", olympiad: "AIME 10+", rating: 5, text: "Scored a 10 on AIME! The problem archive is massive and well-organized. I could target my weak areas and improve systematically.", date: "2 weeks ago" },
  { name: "Nathan Wright", olympiad: "USAPhO Qualifier", rating: 5, text: "Physics problems that actually challenge you to think. The video explanations are a huge bonus. Qualified for USAPhO on my first try!", date: "5 weeks ago" },
  { name: "Olivia Brown", olympiad: "USABO Semifinalist", rating: 5, text: "The flashcard system for biology terms is genius! I memorized 500+ terms in just a month. The spaced repetition really works.", date: "3 weeks ago" },
  { name: "Ethan Miller", olympiad: "AMC 10 DHR", rating: 5, text: "Distinguished Honor Roll on AMC 10! The mock exams simulate real test conditions perfectly. I felt totally prepared on test day.", date: "1 month ago" },
  { name: "Ava Wilson", olympiad: "USNCO Honors", rating: 5, text: "Chemistry was my weakest subject until I found OlympiadOS. Now it's my strongest! The explanations break down complex reactions beautifully.", date: "2 months ago" },
  { name: "Liam Taylor", olympiad: "Science Bee State Winner", rating: 5, text: "Won the state Science Bee championship! OlympiadOS covers all the obscure topics that come up in competition. Invaluable resource!", date: "4 weeks ago" },
  { name: "Mia Johnson", olympiad: "AMC 8 Perfect Score", rating: 5, text: "Got a perfect 25 on AMC 8 as a 6th grader! The problems start simple and gradually increase in difficulty. Perfect for young mathletes.", date: "2 weeks ago" },
  { name: "Jacob Thomas", olympiad: "USAPhO Silver", rating: 5, text: "Silver medal at USAPhO! The physics content here rivals expensive coaching programs. Can't believe it's free!", date: "6 weeks ago" },
  { name: "Charlotte Moore", olympiad: "USABO Gold", rating: 5, text: "Gold medal at USABO! This platform has everything—genetics, cell biology, ecology—all at the olympiad level. Life-changing!", date: "1 month ago" },
  { name: "Benjamin Clark", olympiad: "AIME 12+", rating: 5, text: "Scored a 12 on AIME using only OlympiadOS for prep! The AI breaks down complex problems into digestible steps. Amazing!", date: "3 weeks ago" },
  { name: "Amelia Scott", olympiad: "Science Bowl National", rating: 5, text: "Our team made it to Science Bowl Nationals! We practice exclusively on OlympiadOS. The buzzer-style questions are perfect prep.", date: "5 weeks ago" },
  { name: "William Adams", olympiad: "AMC 12 AIME Cutoff", rating: 5, text: "Made AIME cutoff on my first AMC 12 attempt! The strategy guides and problem-solving techniques are invaluable.", date: "2 weeks ago" },
  { name: "Evelyn Baker", olympiad: "USNCO Camp", rating: 5, text: "Made it to USNCO Study Camp! The chemistry content is university-level but explained accessibly. Thank you OlympiadOS!", date: "2 months ago" },
  { name: "Lucas Green", olympiad: "USAPhO Bronze", rating: 5, text: "Bronze medal at USAPhO Semifinal! The mechanics and E&M problems are exactly what you need for competition prep.", date: "4 weeks ago" },
  { name: "Harper Young", olympiad: "Science Bee National Top 10", rating: 5, text: "Finished top 10 at National Science Bee! The breadth of content on OlympiadOS is unmatched. Every topic is covered!", date: "1 month ago" },
  { name: "Mason Hill", olympiad: "AMC 10 Perfect Score", rating: 5, text: "150/150 on AMC 10! Used OlympiadOS every single day for 6 months. The consistency paid off. Best free resource out there!", date: "3 weeks ago" },
  { name: "Aria Nelson", olympiad: "USABO Top 50", rating: 5, text: "Top 50 nationally at USABO! The ecology and evolution sections are particularly strong. Prepared me for everything!", date: "6 weeks ago" },
  { name: "Elijah Carter", olympiad: "AIME 8+", rating: 5, text: "Went from AIME 3 to AIME 8 in one year! The difficulty progression is perfect. You can feel yourself improving daily.", date: "2 weeks ago" },
  { name: "Luna Mitchell", olympiad: "USNCO State Winner", rating: 5, text: "Won my state's USNCO competition! The organic chemistry section is comprehensive and the practice tests are spot-on.", date: "5 weeks ago" },
  { name: "Oliver Roberts", olympiad: "Science Bowl State", rating: 5, text: "State Science Bowl champions! OlympiadOS helped our entire team improve. The question variety is incredible.", date: "1 month ago" },
  { name: "Chloe Turner", olympiad: "AMC 8 DHR", rating: 5, text: "Distinguished Honor Roll on AMC 8! As a 7th grader, I'm now confident for AMC 10 next year. Thank you OlympiadOS!", date: "4 weeks ago" },
  { name: "Henry Phillips", olympiad: "USAPhO Qualifier", rating: 5, text: "Qualified for USAPhO! The thermodynamics and waves sections are incredibly well-designed. Exactly what I needed.", date: "2 months ago" },
  { name: "Zoey Campbell", olympiad: "USABO Semifinalist", rating: 5, text: "USABO Semifinalist! The molecular biology and genetics content is comprehensive. Better than my AP Bio class!", date: "3 weeks ago" },
  { name: "Jack Parker", olympiad: "AIME Qualifier", rating: 5, text: "First-time AIME qualifier! The geometry problems on OlympiadOS are especially strong. Highly recommend for anyone preparing.", date: "1 week ago" },
  { name: "Lily Evans", olympiad: "Science Bee Regional", rating: 5, text: "Regional Science Bee champion! The earth science and astronomy sections filled gaps my school didn't cover.", date: "6 weeks ago" },
  { name: "Sebastian Collins", olympiad: "USNCO Honors", rating: 5, text: "USNCO Honors! The inorganic chemistry content is excellent. Problems range from basic to olympiad-level seamlessly.", date: "4 weeks ago" },
  { name: "Grace Stewart", olympiad: "AMC 12 HR", rating: 5, text: "Honor Roll on AMC 12! Started using OlympiadOS 3 months before the test. The focused practice really works!", date: "2 weeks ago" },
  { name: "Owen Morris", olympiad: "USAPhO Semifinalist", rating: 5, text: "Made it to USAPhO Semifinal! The E&M problems here are challenging but fair. Exactly like the real exam.", date: "5 weeks ago" },
  { name: "Penelope Reed", olympiad: "USABO Bronze", rating: 5, text: "USABO Bronze! The anatomy and physiology sections are incredibly detailed. This platform is a hidden gem!", date: "1 month ago" },
  { name: "Leo Cooper", olympiad: "Science Bowl Finalist", rating: 5, text: "National Science Bowl finalist! Our secret weapon? Daily practice on OlympiadOS. The questions are perfect!", date: "3 weeks ago" },
  { name: "Victoria Bailey", olympiad: "AMC 10 AIME Cutoff", rating: 5, text: "Made AIME from AMC 10! The number theory and combinatorics sections are particularly strong. Love this platform!", date: "2 months ago" },
  { name: "Andrew Rogers", olympiad: "USNCO Qualifier", rating: 5, text: "Qualified for USNCO! The physical chemistry section helped me understand concepts I struggled with in class.", date: "4 weeks ago" },
  { name: "Stella Gray", olympiad: "USAPhO Honorable", rating: 5, text: "USAPhO Honorable Mention! The optics problems are excellent. This platform helped me develop real physical intuition.", date: "6 weeks ago" },
  { name: "Caleb Price", olympiad: "Science Bee Champion", rating: 5, text: "National Science Bee top 5! OlympiadOS covers every possible topic. I felt prepared for anything they threw at me!", date: "1 month ago" }
];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05
    }
  }
};

const Reviews = () => {
  const averageRating = 5.0;
  const totalReviews = reviews.length;

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <motion.div 
          className="absolute top-20 -left-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
          animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-20 -right-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
          animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b border-border/50 bg-background/80 backdrop-blur-xl sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <motion.div whileHover={{ scale: 1.1, rotate: 5 }}>
              <Trophy className="w-6 h-6 text-primary" />
            </motion.div>
            <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary-glow">OlympiadOS</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/auth">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                Login
              </Button>
            </Link>
            <Link to="/auth">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="sm" className="bg-gradient-to-r from-primary to-primary-glow text-primary-foreground">
                  Get Started
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </motion.div>
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Header */}
      <header className="max-w-4xl mx-auto px-6 pt-16 pb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Student <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary-glow">Reviews</span>
          </h1>
          <motion.div 
            className="flex items-center justify-center gap-2 mb-4"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <Star className="w-6 h-6 fill-primary text-primary" />
                </motion.div>
              ))}
            </div>
            <span className="text-2xl font-bold text-foreground">{averageRating}</span>
            <span className="text-muted-foreground">({totalReviews} reviews)</span>
          </motion.div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what students are saying about their success with OlympiadOS
          </p>
        </motion.div>
      </header>

      {/* Reviews Grid */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-6 bg-card/80 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all h-full">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">{review.date}</span>
                </div>
                <p className="text-foreground mb-4 leading-relaxed text-sm">{review.text}</p>
                <div className="border-t border-border/50 pt-4">
                  <p className="font-semibold text-foreground">{review.name}</p>
                  <p className="text-sm text-primary">{review.olympiad}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA */}
      <section className="relative py-16 mt-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-6"
        >
          <div className="bg-gradient-to-r from-primary to-primary-glow rounded-3xl p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yIDItNCAyLTRzLTItMi00LTJjLTIgMC00IDItNCAyczIgNCA0IDRjMiAwIDQtMiA0LTJzLTIgMi0yIDR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
            <div className="relative">
              <motion.h2 
                className="text-3xl md:text-4xl font-bold mb-4 text-white"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Ready to Join Them?
              </motion.h2>
              <p className="text-white/90 mb-8 max-w-2xl mx-auto">
                Start your journey to olympiad success today—completely free.
              </p>
              <Link to="/auth">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-block"
                >
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-xl px-8 font-semibold shadow-xl">
                    Get Started for Free
                    <ChevronRight className="w-5 h-5 ml-1" />
                  </Button>
                </motion.div>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-muted/30 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm text-muted-foreground">© 2025 OlympiadOS. Free for everyone.</p>
        </div>
      </footer>
    </div>
  );
};

export default Reviews;
