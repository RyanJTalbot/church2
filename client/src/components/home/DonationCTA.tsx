import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart, Gift, Users, Globe } from "lucide-react";

const impactStats = [
  { icon: Users, value: "500+", label: "Families Served" },
  { icon: Gift, value: "$125K", label: "Given to Missions" },
  { icon: Globe, value: "12", label: "Countries Reached" },
];

export function DonationCTA() {
  return (
    <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/20 mb-6">
            <Heart className="h-8 w-8 text-accent" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Make an Eternal Impact
          </h2>
          <p className="text-lg text-primary-foreground/80 font-body max-w-2xl mx-auto mb-12">
            Your generosity enables us to share God's love, serve our community, and support 
            missions around the world. Every gift makes a difference.
          </p>

          {/* Impact Stats */}
          <div className="grid grid-cols-3 gap-8 mb-12 max-w-2xl mx-auto">
            {impactStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="h-6 w-6 text-accent mx-auto mb-2" />
                <p className="text-3xl font-display font-bold text-accent">{stat.value}</p>
                <p className="text-sm text-primary-foreground/70 font-body">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/give">
              <Button variant="hero" size="xl" className="gap-2">
                <Heart className="h-5 w-5" />
                Give Now
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="heroOutline" size="xl">
                Learn How We Give Back
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
