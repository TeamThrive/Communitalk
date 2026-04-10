import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-6">
              <BookOpen className="w-4 h-4" />
              Free Educational Resource
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Communication Strategies for{" "}
              <span className="text-secondary">Effective Teamwork</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
              CommuniTalk provides practical tools and strategies to help you navigate communication challenges, resolve conflicts, and build stronger, more collaborative teams.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/topics" className="inline-flex items-center gap-2 h-10 px-8 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
                Explore Topics <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/scenarios" className="inline-flex items-center gap-2 h-10 px-8 rounded-xl border border-input bg-transparent text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                Try a Scenario
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/10">
              <img
                src="https://media.base44.com/images/public/69d520ec948241f87fe11db3/12bf1a618_generated_51c4e6d3.png"
                alt="Team collaborating and communicating effectively in a modern workspace"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-secondary/20 rounded-2xl blur-2xl" />
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-accent/20 rounded-2xl blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}