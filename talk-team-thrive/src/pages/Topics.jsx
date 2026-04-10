import { Link } from "react-router-dom";
import { ArrowRight, Ear, MessageSquare, Shield, Volume2 } from "lucide-react";
import { motion } from "framer-motion";

const topics = [
  {
    slug: "active-listening",
    title: "Active Listening",
    subtitle: "The Foundation of Understanding",
    description: "Active listening means fully concentrating on what is being said rather than just passively hearing the message. It involves paying attention, showing that you're listening, providing feedback, deferring judgment, and responding appropriately.",
    icon: Ear,
    image: "https://media.base44.com/images/public/69d520ec948241f87fe11db3/d740e9e52_generated_79157025.png",
    color: "from-blue-500/10 to-blue-600/5",
  },
  {
    slug: "constructive-feedback",
    title: "Constructive Feedback",
    subtitle: "Growing Through Communication",
    description: "Constructive feedback is information-specific, issue-focused feedback that is based on observations. It helps team members understand what they're doing well and what areas could benefit from improvement, promoting a culture of continuous learning.",
    icon: MessageSquare,
    image: "https://media.base44.com/images/public/69d520ec948241f87fe11db3/52822e1cf_generated_4f6de664.png",
    color: "from-amber-500/10 to-amber-600/5",
  },
  {
    slug: "conflict-resolution",
    title: "Conflict Resolution",
    subtitle: "Turning Tension Into Progress",
    description: "Conflict is a common experience within group settings. Learning structured approaches to addressing it can help maintain healthy and productive team dynamics. Effective conflict resolution preserves relationships while addressing underlying issues.",
    icon: Shield,
    image: "https://media.base44.com/images/public/69d520ec948241f87fe11db3/f7835df22_generated_6edce6e0.png",
    color: "from-emerald-500/10 to-emerald-600/5",
  },
  {
    slug: "assertive-communication",
    title: "Assertive Communication",
    subtitle: "Confidence With Respect",
    description: "Assertive communication helps individuals express their needs, thoughts, and feelings clearly and respectfully while maintaining positive relationships with others. It's the balance between passive and aggressive communication styles.",
    icon: Volume2,
    image: "https://media.base44.com/images/public/69d520ec948241f87fe11db3/5d1561a55_generated_87545970.png",
    color: "from-rose-500/10 to-rose-600/5",
  },
];

export default function Topics() {
  return (
    <div className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Communication Topics
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore the core communication skills essential for effective teamwork and professional collaboration.
          </p>
        </motion.div>

        <div className="space-y-8">
          {topics.map((topic, i) => (
            <motion.div
              key={topic.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={`/topics/${topic.slug}`}
                className={`group flex flex-col md:flex-row ${i % 2 === 1 ? "md:flex-row-reverse" : ""} bg-card rounded-2xl border border-border/50 overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-300`}
              >
                <div className="md:w-2/5 aspect-video md:aspect-auto overflow-hidden">
                  <img
                    src={topic.image}
                    alt={topic.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className={`md:w-3/5 p-8 lg:p-12 flex flex-col justify-center bg-gradient-to-br ${topic.color}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-card flex items-center justify-center border border-border/50">
                      <topic.icon className="w-5 h-5 text-foreground" />
                    </div>
                    <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                      {topic.subtitle}
                    </span>
                  </div>
                  <h2 className="font-heading text-2xl lg:text-3xl font-bold text-foreground mb-3">
                    {topic.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {topic.description}
                  </p>
                  <span className="inline-flex items-center text-secondary font-medium group-hover:gap-3 gap-2 transition-all">
                    Explore this topic <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}