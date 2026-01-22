import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Play, Calendar } from "lucide-react";
import heroImage from "@/assets/hero-church.jpeg";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-hero-gradient" />
      
      {/* Content */}
      <div className="relative container py-20 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <p className="text-accent font-body text-sm uppercase tracking-widest mb-4">
            Welcome to Grace Community Church
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-primary-foreground font-bold leading-tight mb-6">
            Experience God's Love.<br />
            <span className="text-gradient">Grow in Faith.</span>
          </h1>
          <p className="text-lg sm:text-xl text-primary-foreground/80 font-body max-w-2xl mx-auto mb-10">
            Join us every Sunday as we worship together, grow in community, and discover the transforming power of God's grace.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/about">
              <Button variant="hero" size="xl">
                <Play className="h-5 w-5" />
                Watch Latest Sermon
              </Button>
            </Link>
            <Link to="/events">
              <Button variant="heroOutline" size="xl">
                <Calendar className="h-5 w-5" />
                Plan Your Visit
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Service Times Banner */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="bg-card/10 backdrop-blur-md rounded-2xl p-6 border border-primary-foreground/10">
            <p className="text-primary-foreground/70 font-body text-sm mb-3">Join Us This Sunday</p>
            <div className="flex flex-wrap justify-center gap-8">
              <div className="text-center">
                <p className="text-2xl font-display font-semibold text-primary-foreground">9:00 AM</p>
                <p className="text-sm text-primary-foreground/70 font-body">Traditional Service</p>
              </div>
              <div className="w-px bg-primary-foreground/20 hidden sm:block" />
              <div className="text-center">
                <p className="text-2xl font-display font-semibold text-primary-foreground">11:00 AM</p>
                <p className="text-sm text-primary-foreground/70 font-body">Contemporary Service</p>
              </div>
              <div className="w-px bg-primary-foreground/20 hidden sm:block" />
              <div className="text-center">
                <p className="text-2xl font-display font-semibold text-primary-foreground">7:00 PM</p>
                <p className="text-sm text-primary-foreground/70 font-body">Wednesday Bible Study</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
