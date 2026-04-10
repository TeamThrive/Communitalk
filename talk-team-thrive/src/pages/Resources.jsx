import { FileText, Download, BookOpen, Users, ClipboardList, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const resources = [
  {
    icon: ClipboardList,
    title: "Team Charter Template",
    description: "A structured template to help your team establish shared expectations, roles, communication norms, and goals from the very beginning.",
    type: "Template",
    details: [
      "Define team purpose and objectives",
      "Establish communication preferences",
      "Agree on decision-making processes",
      "Set expectations for meetings and deadlines",
    ],
  },
  {
    icon: MessageCircle,
    title: "Communication Style Assessment",
    description: "A self-assessment questionnaire to help you identify your primary communication style — passive, aggressive, passive-aggressive, or assertive.",
    type: "Assessment",
    details: [
      "15 scenario-based questions",
      "Identify your dominant style",
      "Tips to shift toward assertive communication",
      "Reflection prompts for personal growth",
    ],
  },
  {
    icon: Users,
    title: "Conflict Resolution Worksheet",
    description: "A step-by-step worksheet to guide you through resolving workplace conflicts using structured communication techniques.",
    type: "Worksheet",
    details: [
      "Identify the root cause of conflict",
      "Map each party's perspective",
      "Generate collaborative solutions",
      "Create an action plan and follow-up schedule",
    ],
  },
  {
    icon: FileText,
    title: "Feedback Framework Guide",
    description: "A practical guide to the SBI (Situation-Behavior-Impact) feedback model with examples and practice exercises.",
    type: "Guide",
    details: [
      "Understand the SBI framework",
      "Positive and constructive feedback examples",
      "Practice scenarios with sample responses",
      "Tips for receiving feedback gracefully",
    ],
  },
  {
    icon: BookOpen,
    title: "Active Listening Checklist",
    description: "A quick-reference checklist for practicing active listening skills in meetings, one-on-ones, and daily conversations.",
    type: "Checklist",
    details: [
      "Pre-conversation preparation steps",
      "During-conversation behaviors to practice",
      "Post-conversation reflection prompts",
      "Common pitfalls to avoid",
    ],
  },
];

const references = [
  "Biech, E. (Ed.). (2007). A model for building teamwork. In The Pfeiffer book of successful team-building tools (2nd ed., pp. 13–26). Jossey-Bass.",
  "Buckingham, M. (2013). Know your strengths, own your strengths. Lean In.",
  "Clark, A. M., Martins-Crane, L., Zhan, M., & Dellinger, J. T. (2020). Teamwork: An open access practical guide. Mavs Open Press.",
  "Emerson, M. (2021). Eight things you can do to improve your communication skills. Harvard Division of Continuing Education.",
  "Forbes Human Resources Council. (2020). 14 characteristics of high-performing teams. Forbes.",
  "Linabary, J. R., & Castro, M. (2021). Navigating group conflict. In Small group communication: Forming & sustaining teams.",
  "Pilette, P. C. (2017). Team charters: Mapping clearer communication. Nursing Management, 48(5), 52–55.",
  "Raypole, C. (2020). Assertive communication is healthy. Healthline.",
  "Walters, S. (2021). The success behind virtual teams: The ultimate guide. BetterUp.",
];

export default function Resources() {
  return (
    <div className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Resources & Tools
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Practical tools, templates, and guides you can use to strengthen communication in your team. All resources are designed for real-world application.
          </p>
        </motion.div>

        {/* Banner */}
        <div className="relative rounded-2xl overflow-hidden mb-16">
          <img
            src="https://media.base44.com/images/public/69d520ec948241f87fe11db3/55a7a539d_generated_26bb23ad.png"
            alt="Resources banner showing interconnected communication network"
            className="w-full h-48 sm:h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/40 flex items-center">
            <div className="px-8 sm:px-12">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-primary-foreground mb-2">
                Downloadable Resources
              </h2>
              <p className="text-primary-foreground/80 max-w-lg">
                Explore templates and guides designed to help you apply communication strategies in your daily teamwork.
              </p>
            </div>
          </div>
        </div>

        {/* Resource Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {resources.map((resource, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-card rounded-2xl border border-border/50 p-6 hover:shadow-lg hover:shadow-primary/5 transition-all flex flex-col"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <resource.icon className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{resource.type}</span>
                  <h3 className="font-semibold text-foreground">{resource.title}</h3>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{resource.description}</p>
              <ul className="space-y-2 mb-6 flex-1">
                {resource.details.map((detail, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 flex-shrink-0" />
                    {detail}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full rounded-xl gap-2">
                <Download className="w-4 h-4" /> View Resource
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="bg-muted/30 rounded-2xl p-8 sm:p-12 mb-20">
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6 text-center">
            Continue Learning
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <Link
              to="/topics"
              className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border/50 hover:border-secondary/30 transition-colors"
            >
              <BookOpen className="w-5 h-5 text-secondary" />
              <div>
                <p className="font-medium text-foreground text-sm">Explore Topics</p>
                <p className="text-xs text-muted-foreground">Deep-dive into core communication skills</p>
              </div>
            </Link>
            <Link
              to="/scenarios"
              className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border/50 hover:border-secondary/30 transition-colors"
            >
              <Users className="w-5 h-5 text-secondary" />
              <div>
                <p className="font-medium text-foreground text-sm">Try Scenarios</p>
                <p className="text-xs text-muted-foreground">Practice with interactive simulations</p>
              </div>
            </Link>
          </div>
        </div>

        {/* References */}
        <div>
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">References</h2>
          <div className="bg-card rounded-2xl border border-border/50 p-6">
            <ol className="space-y-3">
              {references.map((ref, i) => (
                <li key={i} className="text-sm text-muted-foreground leading-relaxed pl-6 relative">
                  <span className="absolute left-0 text-muted-foreground/50">{i + 1}.</span>
                  {ref}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}