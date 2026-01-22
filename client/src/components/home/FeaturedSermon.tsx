import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Play, Calendar, User, ArrowRight } from "lucide-react";

const featuredSermon = {
  title: "Finding Peace in Uncertain Times",
  speaker: "Pastor John Anderson",
  date: "January 19, 2025",
  series: "Faith Over Fear",
  description: "In this powerful message, Pastor John explores how we can find lasting peace and hope even when the world around us feels uncertain and chaotic.",
  thumbnail: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=800&h=450&fit=crop",
};

export function FeaturedSermon() {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <p className="text-accent font-body text-sm uppercase tracking-widest mb-4">
            Latest Message
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            Featured Sermon
          </h2>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center bg-card rounded-2xl shadow-card overflow-hidden border border-border/50">
            {/* Video Thumbnail */}
            <div className="relative aspect-video md:aspect-auto md:h-full group cursor-pointer">
              <img
                src={featuredSermon.thumbnail}
                alt={featuredSermon.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/40 flex items-center justify-center group-hover:bg-primary/50 transition-colors">
                <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center shadow-elevated group-hover:scale-110 transition-transform">
                  <Play className="h-8 w-8 text-accent-foreground ml-1" />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 lg:p-10">
              <div className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium font-body mb-4">
                {featuredSermon.series}
              </div>
              <h3 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-4">
                {featuredSermon.title}
              </h3>
              <p className="text-muted-foreground font-body leading-relaxed mb-6">
                {featuredSermon.description}
              </p>
              
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground font-body mb-8">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-accent" />
                  {featuredSermon.speaker}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-accent" />
                  {featuredSermon.date}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button variant="hero" className="gap-2">
                  <Play className="h-4 w-4" />
                  Watch Now
                </Button>
                <Link to="/sermons">
                  <Button variant="outline" className="gap-2">
                    All Sermons
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

