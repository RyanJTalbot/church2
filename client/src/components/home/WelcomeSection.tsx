import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Heart, BookOpen } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Authentic Community",
    description: "Connect with others in meaningful relationships built on faith and love.",
  },
  {
    icon: BookOpen,
    title: "Biblical Teaching",
    description: "Grow deeper in your understanding of Scripture through relevant, practical messages.",
  },
  {
    icon: Heart,
    title: "Compassionate Outreach",
    description: "Make a difference in our community and beyond through service and missions.",
  },
];

export function WelcomeSection() {
  return (
    <section className="py-24 bg-warm-gradient">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <p className="text-accent font-body text-sm uppercase tracking-widest mb-4">
              Welcome Home
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              A Place Where You Belong
            </h2>
            <p className="text-lg text-muted-foreground font-body leading-relaxed mb-8">
              At Grace Community Church, we believe everyone has a place at the table. 
              Whether you're exploring faith for the first time or looking for a church 
              family, you'll find a warm welcome and a community that cares.
            </p>
            <Link to="/about">
              <Button variant="default" size="lg" className="gap-2">
                Learn More About Us
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* Features */}
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className="flex gap-5 p-6 bg-card rounded-xl shadow-soft border border-border/50 hover:shadow-card transition-shadow"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
