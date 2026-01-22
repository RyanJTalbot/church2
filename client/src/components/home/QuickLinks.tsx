import { Link } from "react-router-dom";
import { BookOpen, Users, Calendar, MessageSquare, Heart, Mail } from "lucide-react";

const links = [
  {
    icon: BookOpen,
    title: "Sermons",
    description: "Watch or listen to past messages",
    href: "/sermons",
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    icon: Users,
    title: "Ministries",
    description: "Find your place to serve",
    href: "/ministries",
    color: "bg-green-500/10 text-green-600",
  },
  {
    icon: Calendar,
    title: "Events",
    description: "See what's coming up",
    href: "/events",
    color: "bg-purple-500/10 text-purple-600",
  },
  {
    icon: MessageSquare,
    title: "Prayer",
    description: "Submit a prayer request",
    href: "/prayer",
    color: "bg-orange-500/10 text-orange-600",
  },
  {
    icon: Heart,
    title: "Give",
    description: "Support our mission",
    href: "/give",
    color: "bg-red-500/10 text-red-600",
  },
  {
    icon: Mail,
    title: "Contact",
    description: "Get in touch with us",
    href: "/contact",
    color: "bg-teal-500/10 text-teal-600",
  },
];

export function QuickLinks() {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <p className="text-accent font-body text-sm uppercase tracking-widest mb-4">
            Get Connected
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            Quick Links
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {links.map((link) => (
            <Link
              key={link.title}
              to={link.href}
              className="group p-6 bg-card rounded-xl shadow-soft border border-border/50 hover:shadow-card transition-all hover:-translate-y-1"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${link.color} mb-4`}>
                <link.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                {link.title}
              </h3>
              <p className="text-sm text-muted-foreground font-body">
                {link.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
