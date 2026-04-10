import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, RotateCcw, CheckCircle2, AlertTriangle, Star } from "lucide-react";

const scenarios = [
  {
    id: "deadline-conflict",
    title: "The Missed Deadline",
    description: "A teammate has missed an important deadline, and it's affecting the whole team's progress. How do you address the situation?",
    steps: [
      {
        situation: "Your teammate Alex missed the project report deadline by two days. The team is now behind schedule, and your manager has asked for an update. You need to talk to Alex about it.",
        question: "How do you approach Alex?",
        options: [
          {
            text: "Send a group message calling out Alex for missing the deadline",
            result: "poor",
            feedback: "Public criticism can damage trust and make Alex defensive. Conflict resolution works best in private, one-on-one conversations.",
          },
          {
            text: "Have a private conversation with Alex to understand what happened",
            result: "great",
            feedback: "Excellent choice! Speaking privately shows respect and creates a safe space for honest communication. This reflects strong conflict resolution skills.",
          },
          {
            text: "Ignore it and just do Alex's work yourself",
            result: "poor",
            feedback: "Avoiding the issue doesn't solve it and may lead to resentment. Assertive communication means addressing problems directly and respectfully.",
          },
        ],
      },
      {
        situation: "You've decided to talk to Alex privately. When you sit down, Alex immediately gets defensive and says, 'I've been dealing with a lot lately.'",
        question: "How do you respond?",
        options: [
          {
            text: "'I understand things can get tough. Can you tell me more about what's been going on?'",
            result: "great",
            feedback: "Great active listening! By showing empathy and asking open-ended questions, you're creating space for Alex to share and feel heard.",
          },
          {
            text: "'We all have stuff going on, but deadlines are deadlines.'",
            result: "okay",
            feedback: "While the point about deadlines is valid, this response dismisses Alex's experience. A more empathetic approach would build better understanding first.",
          },
          {
            text: "'That's not really my problem. I need you to get this done.'",
            result: "poor",
            feedback: "This aggressive response shuts down communication. Effective teamwork requires understanding each other's challenges, not just demanding results.",
          },
        ],
      },
      {
        situation: "Alex explains that they've been overwhelmed with multiple assignments and didn't feel comfortable asking for help. You want to help resolve this going forward.",
        question: "What solution do you propose?",
        options: [
          {
            text: "Suggest that Alex email the manager to ask for an extension",
            result: "okay",
            feedback: "This puts the burden entirely on Alex. A collaborative approach would be more effective.",
          },
          {
            text: "Offer to help redistribute some tasks and suggest the team establish clearer check-in points",
            result: "great",
            feedback: "This demonstrates constructive feedback and collaborative problem-solving. You're addressing the root cause while strengthening team processes.",
          },
          {
            text: "Tell Alex they need to manage their time better",
            result: "poor",
            feedback: "This comes across as dismissive and judgmental. It doesn't offer support or address the systemic issue of workload distribution.",
          },
        ],
      },
    ],
  },
  {
    id: "idea-dismissed",
    title: "The Overlooked Idea",
    description: "You've shared an idea in a team meeting, but it was quickly dismissed. Later, a colleague presents a similar idea and gets praised. How do you handle it?",
    steps: [
      {
        situation: "During a team meeting, you suggested a new approach to the project, but the team leader moved on quickly. Ten minutes later, your colleague Jordan presented a very similar idea and received enthusiastic support.",
        question: "What do you do in the moment?",
        options: [
          {
            text: "Interrupt and say, 'That's exactly what I just said!'",
            result: "poor",
            feedback: "While your frustration is understandable, interrupting aggressively can create tension. There are more assertive ways to claim your contribution.",
          },
          {
            text: "Stay quiet and feel resentful",
            result: "poor",
            feedback: "Passive responses lead to built-up frustration. Not speaking up means your contributions continue to be overlooked.",
          },
          {
            text: "Say, 'I'm glad Jordan expanded on that — it connects to what I mentioned earlier. Could we combine both perspectives?'",
            result: "great",
            feedback: "Excellent assertive communication! You're respectfully claiming credit while being collaborative. This shows confidence without creating conflict.",
          },
        ],
      },
      {
        situation: "After the meeting, you want to ensure this doesn't keep happening. You decide to talk to your team leader.",
        question: "How do you bring it up?",
        options: [
          {
            text: "'I noticed my idea was skipped over in the meeting. I want to make sure my contributions are being heard.'",
            result: "great",
            feedback: "This uses assertive 'I' statements to express your feelings without blaming. It opens the door for a productive conversation about inclusion.",
          },
          {
            text: "'You always ignore my ideas and play favorites.'",
            result: "poor",
            feedback: "Using 'always' and 'favorites' makes this feel like an attack. The team leader is likely to become defensive rather than receptive.",
          },
          {
            text: "Send an email to the whole team about how ideas should be credited properly",
            result: "okay",
            feedback: "While raising awareness is good, a public approach might embarrass the team leader. A direct, private conversation would be more effective.",
          },
        ],
      },
    ],
  },
  {
    id: "remote-miscommunication",
    title: "The Remote Misunderstanding",
    description: "Working remotely, a text message from a colleague comes across as rude. Is it really, or is the tone getting lost in digital communication?",
    steps: [
      {
        situation: "You're working remotely and receive a Slack message from your colleague Sam that reads: 'The report you sent has issues. Fix it.' The message feels blunt and rude to you.",
        question: "What's your first reaction?",
        options: [
          {
            text: "Reply immediately: 'That's a pretty rude way to ask.'",
            result: "poor",
            feedback: "Reacting emotionally to text messages often escalates misunderstandings. Digital communication lacks tone cues, and Sam may not have intended to be rude.",
          },
          {
            text: "Take a breath and consider that tone is hard to read in text, then ask for clarification",
            result: "great",
            feedback: "Excellent approach! Pausing before responding and seeking clarification prevents unnecessary conflict. This is a key skill for remote team communication.",
          },
          {
            text: "Ignore the message and avoid Sam",
            result: "poor",
            feedback: "Avoidance doesn't resolve the issue and may delay important work. The report still needs attention regardless of how the message landed.",
          },
        ],
      },
      {
        situation: "You decide to ask Sam for more details. You want to respond in a way that's professional and opens up better communication.",
        question: "What do you write?",
        options: [
          {
            text: "'Thanks for flagging this, Sam. Could you point me to the specific issues? I want to make sure I address everything.'",
            result: "great",
            feedback: "This response is professional, constructive, and keeps the focus on the work. It also subtly models a warmer communication style.",
          },
          {
            text: "'What issues???'",
            result: "poor",
            feedback: "Multiple question marks can come across as aggressive in text. This continues the cycle of tone-deaf digital communication.",
          },
          {
            text: "'K.'",
            result: "okay",
            feedback: "While this avoids conflict, it's equally terse and doesn't address the communication gap. It also doesn't help you understand what needs fixing.",
          },
        ],
      },
      {
        situation: "Sam responds with detailed, friendly feedback and adds a smiley face. It turns out their first message was just rushed, not rude. You realize this is a pattern in remote work.",
        question: "What do you suggest to the team going forward?",
        options: [
          {
            text: "Propose that the team establish communication norms, like using emojis for tone and scheduling video calls for complex feedback",
            result: "great",
            feedback: "Building team communication guidelines is a proactive and professional approach. This helps prevent future misunderstandings for everyone.",
          },
          {
            text: "Mention it casually but don't follow up",
            result: "okay",
            feedback: "Raising awareness is good, but without concrete action, the pattern will likely continue. Following through is key to real change.",
          },
          {
            text: "Just move on and hope it doesn't happen again",
            result: "poor",
            feedback: "Without addressing the systemic issue, similar misunderstandings are likely to keep happening across the team.",
          },
        ],
      },
    ],
  },
];

const resultConfig = {
  great: { icon: Star, color: "text-green-600 bg-green-50 border-green-200", label: "Great Choice!" },
  okay: { icon: AlertTriangle, color: "text-amber-600 bg-amber-50 border-amber-200", label: "Could Be Better" },
  poor: { icon: AlertTriangle, color: "text-red-600 bg-red-50 border-red-200", label: "Not Ideal" },
};

export default function Scenarios() {
  const [activeScenario, setActiveScenario] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const startScenario = (scenario) => {
    setActiveScenario(scenario);
    setCurrentStep(0);
    setSelectedOption(null);
    setScore(0);
    setCompleted(false);
  };

  const handleSelect = (option, index) => {
    setSelectedOption(index);
    if (option.result === "great") setScore((s) => s + 2);
    else if (option.result === "okay") setScore((s) => s + 1);
  };

  const nextStep = () => {
    if (currentStep < activeScenario.steps.length - 1) {
      setCurrentStep((s) => s + 1);
      setSelectedOption(null);
    } else {
      setCompleted(true);
    }
  };

  const maxScore = activeScenario ? activeScenario.steps.length * 2 : 0;

  if (!activeScenario) {
    return (
      <div className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Interactive Scenarios
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Step into real-world workplace situations and practice making communication decisions. See how different approaches lead to different outcomes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {scenarios.map((scenario, i) => (
              <motion.div
                key={scenario.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl border border-border/50 p-6 hover:shadow-lg hover:shadow-primary/5 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                  <span className="text-xl">🎭</span>
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">{scenario.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{scenario.description}</p>
                <p className="text-xs text-muted-foreground mb-4">{scenario.steps.length} decision points</p>
                <Button
                  onClick={() => startScenario(scenario)}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl"
                >
                  Start Scenario <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const step = activeScenario.steps[currentStep];

  if (completed) {
    return (
      <div className="py-16 lg:py-24">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-secondary" />
            </div>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-3">Scenario Complete!</h2>
            <p className="text-lg text-muted-foreground mb-6">
              You scored <strong className="text-foreground">{score}</strong> out of <strong className="text-foreground">{maxScore}</strong> points in "{activeScenario.title}"
            </p>
            <div className="w-full bg-muted rounded-full h-3 mb-8">
              <div
                className="bg-secondary h-3 rounded-full transition-all"
                style={{ width: `${(score / maxScore) * 100}%` }}
              />
            </div>
            <p className="text-muted-foreground mb-8">
              {score === maxScore
                ? "Perfect score! You demonstrated excellent communication skills throughout."
                : score >= maxScore * 0.6
                ? "Good work! You showed solid communication instincts. Review the feedback to refine your approach."
                : "There's room to grow. Review the communication principles in our Topics section to strengthen your skills."}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                onClick={() => startScenario(activeScenario)}
                variant="outline"
                className="rounded-xl"
              >
                <RotateCcw className="w-4 h-4 mr-2" /> Try Again
              </Button>
              <Button
                onClick={() => setActiveScenario(null)}
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl"
              >
                Choose Another Scenario
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => setActiveScenario(null)}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to Scenarios
          </button>
          <span className="text-sm text-muted-foreground">
            Step {currentStep + 1} of {activeScenario.steps.length}
          </span>
        </div>

        <div className="w-full bg-muted rounded-full h-1.5 mb-8">
          <div
            className="bg-secondary h-1.5 rounded-full transition-all"
            style={{ width: `${((currentStep + 1) / activeScenario.steps.length) * 100}%` }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
          >
            <h2 className="font-heading text-2xl font-bold text-foreground mb-2">{activeScenario.title}</h2>
            <div className="bg-muted/50 rounded-xl p-5 mb-6">
              <p className="text-foreground leading-relaxed">{step.situation}</p>
            </div>
            <h3 className="font-semibold text-foreground mb-4">{step.question}</h3>
            <div className="space-y-3">
              {step.options.map((option, i) => {
                const isSelected = selectedOption === i;
                const config = resultConfig[option.result];
                return (
                  <div key={i}>
                    <button
                      onClick={() => selectedOption === null && handleSelect(option, i)}
                      disabled={selectedOption !== null}
                      className={`w-full text-left p-4 rounded-xl border transition-all ${
                        isSelected
                          ? `${config.color} border`
                          : selectedOption !== null
                          ? "bg-muted/30 border-border/30 text-muted-foreground"
                          : "bg-card border-border hover:border-secondary/50 hover:bg-secondary/5"
                      }`}
                    >
                      <span className="text-sm">{option.text}</span>
                    </button>
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mt-2 p-4 rounded-xl bg-card border border-border/50"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <config.icon className="w-4 h-4" />
                          <span className="text-sm font-semibold">{config.label}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{option.feedback}</p>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>

            {selectedOption !== null && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 text-right"
              >
                <Button onClick={nextStep} className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl">
                  {currentStep < activeScenario.steps.length - 1 ? "Next Step" : "See Results"}{" "}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}