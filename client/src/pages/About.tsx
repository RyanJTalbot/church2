import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Users, Heart, BookOpen, Target, History, ArrowRight } from "lucide-react";

const leadership = [
  {
    name: "Pastor John Anderson",
    role: "Senior Pastor",
    bio: "Pastor John has been leading Grace Community for over 15 years with a heart for teaching and pastoral care.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Sarah Mitchell",
    role: "Worship Director",
    bio: "Sarah leads our worship ministry, creating spaces for authentic connection with God through music.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "David Chen",
    role: "Youth Pastor",
    bio: "David is passionate about helping teenagers discover their identity in Christ and develop as leaders.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Maria Rodriguez",
    role: "Children's Ministry Director",
    bio: "Maria creates engaging, faith-filled experiences for children from nursery through elementary school.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
  },
];

const beliefs = [
  { title: "The Bible", description: "We believe the Bible is the inspired, infallible Word of God and the ultimate authority for faith and life." },
  { title: "God", description: "We believe in one God, eternally existing in three persons: Father, Son, and Holy Spirit." },
  { title: "Jesus Christ", description: "We believe Jesus Christ is fully God and fully man, born of a virgin, lived a sinless life, died for our sins, and rose again." },
  { title: "Salvation", description: "We believe salvation is a gift of grace through faith in Jesus Christ, not by works." },
  { title: "The Church", description: "We believe the church is the body of Christ, called to worship, fellowship, discipleship, and mission." },
  { title: "Eternity", description: "We believe in the resurrection of both the saved and the lost—those who are saved to eternal life, and those who are lost to eternal separation from God." },
];

export default function About() {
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
              About Us
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Our Story & Mission
            </h1>
            <p className="text-xl text-primary-foreground/80 font-body leading-relaxed">
              For over 50 years, Grace Community Church has been a beacon of hope and faith in our community, 
              helping people discover and follow Jesus.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-warm-gradient">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-card p-8 lg:p-10 rounded-2xl shadow-card border border-border/50">
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                <Target className="h-7 w-7 text-accent" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-muted-foreground font-body leading-relaxed">
                To glorify God by making disciples of Jesus Christ who love God wholeheartedly, 
                love others sacrificially, and advance the Gospel locally and globally.
              </p>
            </div>
            <div className="bg-card p-8 lg:p-10 rounded-2xl shadow-card border border-border/50">
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                <Heart className="h-7 w-7 text-accent" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Our Vision</h2>
              <p className="text-muted-foreground font-body leading-relaxed">
                To be a vibrant, multigenerational community of Christ-followers who transform 
                lives and communities through authentic faith, radical love, and faithful service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                <History className="h-7 w-7 text-accent" />
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">Our History</h2>
              <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
                <p>
                  Grace Community Church was founded in 1974 by a small group of families who gathered 
                  for Bible study in a living room. What began as 15 people has grown into a thriving 
                  congregation of over 1,500 members.
                </p>
                <p>
                  Over the decades, we've been blessed to plant three daughter churches, send over 
                  50 missionaries around the world, and impact thousands of lives through our local 
                  outreach ministries.
                </p>
                <p>
                  Today, we continue our founding vision: to be a place where everyone can experience 
                  God's grace and grow in their faith journey.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=600&h=400&fit=crop"
                alt="Church history"
                className="rounded-2xl shadow-elevated w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 bg-secondary">
        <div className="container">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent/10 mb-6">
              <Users className="h-7 w-7 text-accent" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Our Leadership Team
            </h2>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto">
              Meet the dedicated team that serves and leads our church family.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((leader) => (
              <div key={leader.name} className="bg-card rounded-xl shadow-soft border border-border/50 overflow-hidden hover:shadow-card transition-shadow">
                <div className="aspect-square">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold text-foreground">{leader.name}</h3>
                  <p className="text-accent font-body text-sm mb-3">{leader.role}</p>
                  <p className="text-muted-foreground font-body text-sm">{leader.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beliefs */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent/10 mb-6">
              <BookOpen className="h-7 w-7 text-accent" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              What We Believe
            </h2>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto">
              Our faith is rooted in the timeless truths of Scripture.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {beliefs.map((belief) => (
              <div key={belief.title} className="p-6 bg-card rounded-xl shadow-soft border border-border/50">
                <h3 className="font-display text-lg font-semibold text-foreground mb-3">{belief.title}</h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">{belief.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6">
            We'd Love to Meet You
          </h2>
          <p className="text-xl text-primary-foreground/80 font-body max-w-2xl mx-auto mb-10">
            Whether you're exploring faith or looking for a church home, you're welcome here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button variant="hero" size="xl" className="gap-2">
                Plan Your Visit
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/events">
              <Button variant="heroOutline" size="xl">
                See Our Events
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
