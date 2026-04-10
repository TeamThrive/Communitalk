import { GraduationCap, Briefcase, Users, UserCheck } from "lucide-react";
import { motion } from "framer-motion";

const audiences = [
  {
    icon: GraduationCap,
    title: "Students",
    description: "Undergraduate and graduate students preparing for collaborative professional environments.",
  },
  {
    icon: Briefcase,
    title: "Early-Career Professionals",
    description: "Individuals beginning their careers who want to strengthen workplace communication skills.",
  },
  {
    icon: UserCheck,
    title: "Entry-Level Managers",
    description: "New managers looking to lead teams effectively through clear, respectful communication.",
  },
  {
    icon: Users,
    title: "Team Members",
    description: "Anyone working in collaborative or team-based environments seeking practical communication tools.",
  },
];

export default function AudienceSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Who Is This For?
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-2">
              CommuniTalk is designed for anyone who wants to communicate more effectively within teams. Whether you're just starting out or looking to sharpen existing skills, these resources meet you where you are.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Research shows that many individuals enter the workplace with limited formal training in professional communication, leading to misunderstandings that impact productivity and relationships (Emerson, 2021).
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5">
            {audiences.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-5 rounded-xl bg-card border border-border/50 hover:border-secondary/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center mb-3">
                  <item.icon className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1.5">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}