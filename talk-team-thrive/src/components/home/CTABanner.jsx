import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function CTABanner() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl bg-primary overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-transparent to-accent/10" />
          <div className="relative px-8 py-16 sm:px-16 sm:py-20 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground/80 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Interactive Learning
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-foreground mb-4 max-w-2xl mx-auto">
              Ready to Practice Your Communication Skills?
            </h2>
            <p className="text-primary-foreground/70 text-lg mb-8 max-w-xl mx-auto">
              Try our interactive scenarios where you navigate real-world workplace challenges and discover the best communication strategies.
            </p>
            <Link to="/scenarios" className="inline-flex items-center gap-2 h-10 px-8 rounded-xl bg-secondary text-secondary-foreground text-sm font-medium hover:bg-secondary/90 transition-colors">
              Start a Scenario <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}