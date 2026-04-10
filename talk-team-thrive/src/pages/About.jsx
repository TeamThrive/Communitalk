import { motion } from "framer-motion";
import { Target, BookOpen, Users, Lightbulb } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const objectives = [
  {
    icon: Lightbulb,
    title: "Practical Skill Building",
    description: "Translating communication and teamwork theories into actionable strategies that can be applied in real workplace settings.",
  },
  {
    icon: BookOpen,
    title: "Course Concept Application",
    description: "Deepening understanding of conflict resolution, feedback, and interpersonal communication through realistic scenario application.",
  },
  {
    icon: Users,
    title: "Professional Collaboration",
    description: "Developing project management, task delegation, and shared accountability skills through collaborative development.",
  },
  {
    icon: Target,
    title: "Accessible Education",
    description: "Creating clear, engaging content that makes complex communication concepts approachable for diverse audiences.",
  },
];

const members = [
  {
    name: "Niha Islam",
    role: "4th Year Bachelor of Social Work, TMU",
    bio: "Currently working in a group home & day program for adults with various disabilities.",
    image: "https://media.base44.com/images/public/69d520ec948241f87fe11db3/bb0b5c9e2_838ae05c-98cc-44f1-b355-9a2edc60384b.jpg",
  },
  {
    name: "Parama Bhattacharjee",
    role: "4th Year Biomedical Sciences, TMU",
    bio: "Health & Wellbeing Promoter at TMU and research assistant for a nonprofit focused on health management experiences of individuals with type 2 diabetes.",
    image: "https://media.base44.com/images/public/69d520ec948241f87fe11db3/b41a870b0_8263d8c1-cd0b-47b1-98b2-8d558a5b3f46.jpg",
  },
  {
    name: "Hasan Khambaty",
    role: "4th Year Computer Science, TMU",
    bio: "Loves coding and nitpicking problems to solve. In his free time enjoys watching movies, playing squash, and swimming.",
    image: "https://media.base44.com/images/public/69d520ec948241f87fe11db3/5a01535c5_5b345f77-c1cc-4988-a358-076a93cab678.JPG",
  },
  {
    name: "Faduma Ahmed",
    role: "4th Year Disability Studies, TMU",
    bio: "Previously completed a Bachelor's in Computer Engineering at the University of Waterloo. Interested in rehabilitation engineering and Human-Computer Interaction. In her free time she enjoys writing poetry, running, and making music.",
    image: "https://media.base44.com/images/public/69d520ec948241f87fe11db3/565a4ae08_IMG_0523.jpg",
  },
];

export default function About() {
  return (
    <div className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mb-16">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-foreground mb-6">
            About CommuniTalk
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-4">
            CommuniTalk is a practical, real-world resource designed to support effective communication and collaboration within workplace teams. It was created to help individuals recognize, navigate, and resolve common communication challenges that arise in team-based environments.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Research shows that strong communication practices are a key factor in building successful and high-performing teams, particularly in collaborative work environments (Forbes Human Resources Council, 2020). CommuniTalk aims to bridge the gap between academic theory and practical application by providing clear, accessible strategies anyone can use.
          </p>
        </motion.div>

        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary rounded-2xl p-8 sm:p-12 mb-16"
        >
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-primary-foreground mb-4">
            Our Mission
          </h2>
          <p className="text-primary-foreground/80 text-lg leading-relaxed max-w-3xl">
            To provide a centralized, publicly accessible digital hub that offers educational resources focused on improving communication and collaboration. By translating teamwork and collaboration concepts into practical tools, we offer actionable guidance that individuals can apply directly in real-world workplace and team settings.
          </p>
        </motion.div>

        {/* Learning Objectives */}
        <div className="mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-2xl sm:text-3xl font-bold text-foreground mb-8"
          >
            Learning Objectives
          </motion.h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {objectives.map((obj, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl border border-border/50 p-6"
              >
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                  <obj.icon className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{obj.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{obj.description}</p>
              </motion.div>
            ))}
          </div>
        </div>


        {/* Team Members */}
        <div className="mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-2xl sm:text-3xl font-bold text-foreground mb-8"
          >
            Meet the Team
          </motion.h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl border border-border/50 overflow-hidden"
              >
                <div className="aspect-square overflow-hidden bg-muted flex items-center justify-center">
                  {member.image ? (
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-4xl font-heading font-bold text-muted-foreground">{member.name.charAt(0)}</span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-foreground text-lg mb-1">{member.name}</h3>
                  <p className="text-sm text-secondary font-medium mb-2">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-muted/50 rounded-2xl p-8 sm:p-12 text-center"
        >
          <h2 className="font-heading text-2xl font-bold text-foreground mb-3">
            Start Exploring
          </h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Ready to strengthen your communication skills? Dive into our topics, try an interactive scenario, or browse our collection of practical resources.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl px-6">
              <Link to="/topics">Browse Topics</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-xl px-6">
              <Link to="/scenarios">Try Scenarios</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}