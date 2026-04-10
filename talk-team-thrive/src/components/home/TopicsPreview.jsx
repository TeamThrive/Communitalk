import { Link } from "react-router-dom";
import { ArrowRight, Ear, MessageSquare, Shield, Volume2 } from "lucide-react";
import { motion } from "framer-motion";

const topics = [
  {
    slug: "active-listening",
    title: "Active Listening",
    description: "Learn to fully engage with speakers, understand their message, and respond thoughtfully to build trust and clarity.",
    icon: Ear,
    color: "bg-blue-50 text-blue-600 border-blue-100",
    image: "https://media.base44.com/images/public/69d520ec948241f87fe11db3/d740e9e52_generated_79157025.png",
  },
  {
    slug: "constructive-feedback",
    title: "Constructive Feedback",
    description: "Master the art of giving and receiving feedback that promotes growth, learning, and continuous improvement.",
    icon: MessageSquare,
    color: "bg-amber-50 text-amber-600 border-amber-100",
    image: "https://media.base44.com/images/public/69d520ec948241f87fe11db3/52822e1cf_generated_4f6de664.png",
  },
  {
    slug: "conflict-resolution",
    title: "Conflict Resolution",
    description: "Develop strategies to navigate disagreements productively and maintain healthy team relationships.",
    icon: Shield,
    color: "bg-emerald-50 text-emerald-600 border-emerald-100",
    image: "https://media.base44.com/images/public/69d520ec948241f87fe11db3/f7835df22_generated_6edce6e0.png",
  },
  {
    slug: "assertive-communication",
    title: "Assertive Communication",
    description: "Express your needs clearly and respectfully while maintaining positive professional relationships.",
    icon: Volume2,
    color: "bg-rose-50 text-rose-600 border-rose-100",
    image: "https://media.base44.com/images/public/69d520ec948241f87fe11db3/5d1561a55_generated_87545970.png",
  },
];

export default function TopicsPreview() {
  return (
    <section className="py-20 lg:py-28 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Core Communication Topics
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore essential skills that form the foundation of effective teamwork and professional collaboration.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {topics.map((topic, i) => (
            <motion.div
              key={topic.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={`/topics/${topic.slug}`}
                className="group block h-full bg-card rounded-2xl border border-border/50 overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={topic.image}
                    alt={topic.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border mb-3 ${topic.color}`}>
                    <topic.icon className="w-3 h-3" />
                    {topic.title}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {topic.description}
                  </p>
                  <span className="inline-flex items-center text-sm font-medium text-secondary group-hover:gap-2 gap-1 transition-all">
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}