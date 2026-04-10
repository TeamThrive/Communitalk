import { useParams, Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Lightbulb, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const topicData = {
  "active-listening": {
    title: "Active Listening",
    subtitle: "The Foundation of Understanding",
    heroImage: "https://media.base44.com/images/public/69d520ec948241f87fe11db3/d740e9e52_generated_79157025.png",
    intro: "Active listening is one of the most important communication skills you can develop. It goes beyond simply hearing words — it requires full concentration, understanding, responding, and remembering what is being said. In team settings, active listening builds trust, reduces misunderstandings, and fosters a culture of respect.",
    keyPrinciples: [
      { title: "Pay Attention", description: "Give the speaker your undivided attention. Put away distractions, make eye contact, and focus on both verbal and nonverbal cues." },
      { title: "Show You're Listening", description: "Use body language and gestures to convey your attention. Nod occasionally, smile, and maintain an open posture." },
      { title: "Provide Feedback", description: "Reflect on what has been said by paraphrasing. Ask questions to clarify certain points and summarize the speaker's comments periodically." },
      { title: "Defer Judgment", description: "Allow the speaker to finish each point before asking questions. Don't interrupt with counter-arguments or jump to conclusions." },
      { title: "Respond Appropriately", description: "Be candid, open, and honest in your response. Assert your opinions respectfully and treat the other person in a way that you think they would want to be treated." },
    ],
    tips: [
      "Practice maintaining eye contact during conversations",
      "Repeat back key points to confirm understanding",
      "Ask open-ended questions to encourage deeper discussion",
      "Resist the urge to formulate your response while others are speaking",
      "Notice nonverbal cues like tone, posture, and facial expressions",
    ],
    quote: "Most people do not listen with the intent to understand; they listen with the intent to reply.",
    quoteAuthor: "Stephen R. Covey",
    reference: "Biech, E. (Ed.). (2007). A model for building teamwork. In The Pfeiffer book of successful team-building tools.",
  },
  "constructive-feedback": {
    title: "Constructive Feedback",
    subtitle: "Growing Through Communication",
    heroImage: "https://media.base44.com/images/public/69d520ec948241f87fe11db3/52822e1cf_generated_4f6de664.png",
    intro: "Giving and receiving feedback is essential for team growth and personal development. Constructive feedback is specific, actionable, and delivered with the intention of helping someone improve. When done well, it strengthens relationships, enhances performance, and creates a culture of continuous learning within teams.",
    keyPrinciples: [
      { title: "Be Specific", description: "Instead of vague comments, reference specific behaviors or actions. This helps the recipient understand exactly what to continue or change." },
      { title: "Focus on Behavior, Not Character", description: "Address what someone did, not who they are. This keeps feedback objective and prevents it from feeling like a personal attack." },
      { title: "Use the SBI Model", description: "Describe the Situation, the Behavior you observed, and the Impact it had. This structured approach keeps feedback clear and focused." },
      { title: "Balance Positive and Constructive", description: "Acknowledge strengths alongside areas for improvement. This creates a more receptive environment for growth." },
      { title: "Make It Timely", description: "Give feedback as close to the event as possible. Delayed feedback loses its impact and context." },
    ],
    tips: [
      "Always ask permission before giving feedback in informal settings",
      "Use 'I' statements to share your perspective without blaming",
      "Follow up after giving feedback to check in on progress",
      "When receiving feedback, listen fully before responding",
      "Thank people for their feedback, even when it's difficult to hear",
    ],
    quote: "Feedback is the breakfast of champions.",
    quoteAuthor: "Ken Blanchard",
    reference: "Clark, A. M., et al. (2020). Teamwork: An open access practical guide. Mavs Open Press.",
  },
  "conflict-resolution": {
    title: "Conflict Resolution",
    subtitle: "Turning Tension Into Progress",
    heroImage: "https://media.base44.com/images/public/69d520ec948241f87fe11db3/f7835df22_generated_6edce6e0.png",
    intro: "Conflict is a natural and inevitable part of working in teams. When handled well, it can lead to better ideas, stronger relationships, and improved outcomes. The key is not to avoid conflict but to develop structured approaches for addressing it constructively. Learning these skills helps maintain healthy team dynamics and prevents small issues from escalating.",
    keyPrinciples: [
      { title: "Address Issues Early", description: "Don't let small frustrations build up. Address concerns early before they become larger, more complex problems." },
      { title: "Separate People from Problems", description: "Focus on the issue at hand, not on personal differences. This helps keep discussions productive and respectful." },
      { title: "Listen to Understand", description: "Try to see the situation from the other person's perspective. Use active listening to fully understand their concerns before responding." },
      { title: "Find Common Ground", description: "Identify shared goals and interests. This creates a foundation for collaborative problem-solving rather than adversarial debate." },
      { title: "Agree on Solutions Together", description: "Work collaboratively to find solutions that address everyone's needs. This builds buy-in and commitment to the resolution." },
    ],
    tips: [
      "Choose an appropriate time and private setting for difficult conversations",
      "Use 'I feel' statements instead of 'You always' accusations",
      "Focus on interests rather than positions to find creative solutions",
      "Take a break if emotions are running high and revisit later",
      "Document agreements and follow up to ensure they're being maintained",
    ],
    quote: "Peace is not absence of conflict, it is the ability to handle conflict by peaceful means.",
    quoteAuthor: "Ronald Reagan",
    reference: "Linabary, J. R., & Castro, M. (2021). Navigating group conflict. In Small group communication: Forming & sustaining teams.",
  },
  "assertive-communication": {
    title: "Assertive Communication",
    subtitle: "Confidence With Respect",
    heroImage: "https://media.base44.com/images/public/69d520ec948241f87fe11db3/5d1561a55_generated_87545970.png",
    intro: "Assertive communication is the ability to express your needs, thoughts, and feelings clearly and respectfully while maintaining positive relationships. It sits between passive communication (where your needs go unmet) and aggressive communication (where others' needs are disregarded). Developing this skill helps you advocate for yourself while building mutual respect within your team.",
    keyPrinciples: [
      { title: "Know Your Rights", description: "You have the right to express your thoughts, say no, set boundaries, and be treated with respect. Recognizing this is the first step to assertive communication." },
      { title: "Use 'I' Statements", description: "Express your feelings and needs using 'I' statements. For example, 'I feel overwhelmed when deadlines change suddenly' instead of 'You keep changing deadlines.'" },
      { title: "Be Direct and Clear", description: "State your message clearly without being apologetic or aggressive. Being direct shows confidence and reduces the chance of misunderstanding." },
      { title: "Maintain Respectful Body Language", description: "Keep eye contact, use a calm and steady tone, and maintain an open posture. Nonverbal cues should match your verbal message." },
      { title: "Practice Saying No", description: "Setting boundaries is essential for managing workload and maintaining well-being. Saying no respectfully is a sign of professionalism, not rudeness." },
    ],
    tips: [
      "Start small by practicing assertiveness in low-stakes situations",
      "Prepare key points before difficult conversations",
      "Replace 'I can't' with 'I choose not to' to feel more in control",
      "Acknowledge the other person's perspective while stating your own",
      "Remember that assertiveness is a skill that improves with practice",
    ],
    quote: "Assertiveness is not what you do, it's who you are.",
    quoteAuthor: "Shakti Gawain",
    reference: "Raypole, C. (2020). Assertive communication is healthy. Healthline.",
  },
};

export default function TopicDetail() {
  const { slug } = useParams();
  const topic = topicData[slug];

  if (!topic) {
    return (
      <div className="py-20 text-center">
        <h2 className="font-heading text-2xl font-bold mb-4">Topic Not Found</h2>
        <Button asChild variant="outline">
          <Link to="/topics">Back to Topics</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="py-8 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Link
            to="/topics"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Topics
          </Link>

          <div className="rounded-2xl overflow-hidden mb-10">
            <img src={topic.heroImage} alt={topic.title} className="w-full h-64 sm:h-80 object-cover" />
          </div>

          <p className="text-sm font-medium text-secondary uppercase tracking-wider mb-2">
            {topic.subtitle}
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            {topic.title}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-12">
            {topic.intro}
          </p>

          {/* Quote */}
          <div className="bg-primary/5 border-l-4 border-secondary rounded-r-xl p-6 mb-12">
            <Quote className="w-8 h-8 text-secondary/40 mb-2" />
            <blockquote className="font-heading text-xl italic text-foreground mb-2">
              "{topic.quote}"
            </blockquote>
            <p className="text-sm text-muted-foreground">— {topic.quoteAuthor}</p>
          </div>

          {/* Key Principles */}
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Key Principles</h2>
          <div className="space-y-4 mb-12">
            {topic.keyPrinciples.map((principle, i) => (
              <div key={i} className="flex gap-4 p-5 rounded-xl bg-card border border-border/50">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold text-sm">
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{principle.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{principle.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Practical Tips */}
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
            <Lightbulb className="w-6 h-6 inline mr-2 text-accent" />
            Practical Tips
          </h2>
          <div className="bg-accent/5 rounded-xl p-6 mb-12">
            <ul className="space-y-3">
              {topic.tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Reference */}
          <div className="text-sm text-muted-foreground border-t border-border pt-6">
            <strong>Reference:</strong> {topic.reference}
          </div>

          {/* Navigation */}
          <div className="mt-12 flex justify-between items-center">
            <Button asChild variant="outline" className="rounded-xl">
              <Link to="/topics">
                <ArrowLeft className="w-4 h-4 mr-2" /> All Topics
              </Link>
            </Button>
            <Button asChild className="bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-xl">
              <Link to="/scenarios">
                Try a Scenario
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}