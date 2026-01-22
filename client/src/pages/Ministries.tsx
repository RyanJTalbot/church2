import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Users, Baby, Music, Heart, BookOpen, Globe } from "lucide-react";

const ministries = [
  {
    id: "youth",
    title: "Youth Ministry",
    description: "Helping teenagers discover their identity in Christ through community, worship, and service.",
    icon: Users,
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop",
    ages: "Grades 6-12",
    meetingTime: "Wednesdays 6:30 PM & Sundays 9:00 AM",
  },
  {
    id: "children",
    title: "Children's Ministry",
    description: "Age-appropriate Bible teaching and fun activities that help kids fall in love with Jesus.",
    icon: Baby,
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&h=400&fit=crop",
    ages: "Nursery - 5th Grade",
    meetingTime: "Sundays during services",
  },
  {
    id: "worship",
    title: "Worship Ministry",
    description: "Leading our congregation in authentic worship through music, tech, and creative arts.",
    icon: Music,
    image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&h=400&fit=crop",
    ages: "All ages",
    meetingTime: "Rehearsals Thursdays 7:00 PM",
  },
  {
    id: "women",
    title: "Women's Ministry",
    description: "Connecting women through Bible study, fellowship events, and mentoring relationships.",
    icon: Heart,
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop",
    ages: "Adult women",
    meetingTime: "Tuesdays 10:00 AM & 7:00 PM",
  },
  {
    id: "men",
    title: "Men's Ministry",
    description: "Equipping men to be godly leaders in their homes, workplaces, and communities.",
    icon: Users,
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600&h=400&fit=crop",
    ages: "Adult men",
    meetingTime: "Saturdays 7:00 AM breakfast",
  },
  {
    id: "small-groups",
    title: "Small Groups",
    description: "Life-changing community happens in circles, not rows. Find your group today.",
    icon: BookOpen,
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop",
    ages: "All ages",
    meetingTime: "Various times throughout the week",
  },
  {
    id: "missions",
    title: "Global Missions",
    description: "Partnering with missionaries and organizations to share God's love around the world.",
    icon: Globe,
    image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=600&h=400&fit=crop",
    ages: "All ages",
    meetingTime: "Mission trips throughout the year",
  },
  {
    id: "outreach",
    title: "Community Outreach",
    description: "Serving our neighbors through food pantry, tutoring, and community events.",
    icon: Heart,
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=400&fit=crop",
    ages: "All ages",
    meetingTime: "Various opportunities available",
  },
];

export default function Ministries() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 bg-primary text-primary-foreground">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="container relative">
          <div className="max-w-3xl">
            <p className="text-accent font-body text-sm uppercase tracking-widest mb-4">
              Get Involved
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Our Ministries
            </h1>
            <p className="text-xl text-primary-foreground/80 font-body leading-relaxed">
              Discover how you can connect, grow, and serve through our various ministry opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Ministries Grid */}
      <section className="py-24 bg-warm-gradient">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ministries.map((ministry) => (
              <div 
                key={ministry.id}
                className="bg-card rounded-2xl shadow-soft border border-border/50 overflow-hidden hover:shadow-card transition-all group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={ministry.image}
                    alt={ministry.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                      <ministry.icon className="h-5 w-5 text-accent-foreground" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {ministry.title}
                  </h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4">
                    {ministry.description}
                  </p>
                  <div className="space-y-2 text-sm text-muted-foreground font-body mb-4">
                    <p><span className="font-medium text-foreground">Who:</span> {ministry.ages}</p>
                    <p><span className="font-medium text-foreground">When:</span> {ministry.meetingTime}</p>
                  </div>
                  <Button variant="outline" size="sm" className="gap-2">
                    Learn More
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-secondary">
        <div className="container text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Not Sure Where to Start?
          </h2>
          <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto mb-10">
            We'd love to help you find the right place to connect. Reach out and let's chat!
          </p>
          <Link to="/contact">
            <Button variant="hero" size="xl" className="gap-2">
              Contact Us
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
