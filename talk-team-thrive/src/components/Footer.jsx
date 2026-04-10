import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                <MessageCircle className="w-4 h-4 text-secondary-foreground" />
              </div>
              <span className="font-heading font-bold text-lg">CommuniTalk</span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Practical communication strategies for effective teamwork. Building stronger teams through better communication.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Explore</h4>
            <div className="space-y-2">
              <Link to="/topics" className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Communication Topics</Link>
              <Link to="/scenarios" className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Interactive Scenarios</Link>
              <Link to="/resources" className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Resources & Downloads</Link>
              <Link to="/about" className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">About the Project</Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Key Topics</h4>
            <div className="space-y-2">
              <Link to="/topics/active-listening" className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Active Listening</Link>
              <Link to="/topics/constructive-feedback" className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Constructive Feedback</Link>
              <Link to="/topics/conflict-resolution" className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Conflict Resolution</Link>
              <Link to="/topics/assertive-communication" className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Assertive Communication</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-10 pt-6 text-center">
          <p className="text-xs text-primary-foreground/50">
            © {new Date().getFullYear()} CommuniTalk. Created as an educational resource for effective workplace communication.
          </p>
        </div>
      </div>
    </footer>
  );
}