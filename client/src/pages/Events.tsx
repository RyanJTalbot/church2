import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, ArrowRight, Grid, List } from "lucide-react";

const events = [
  {
    id: 1,
    title: "Community Potluck Dinner",
    date: "January 26, 2025",
    time: "5:00 PM - 7:30 PM",
    location: "Fellowship Hall",
    category: "Fellowship",
    description: "Bring your favorite dish and join us for an evening of food, fun, and fellowship with your church family.",
    image: "https://images.unsplash.com/photo-1529543544277-0af43f26edf7?w=600&h=400&fit=crop",
  },
  {
    id: 2,
    title: "Youth Group Winter Retreat",
    date: "February 7-9, 2025",
    time: "All Day",
    location: "Camp Grace, Lake Geneva",
    category: "Youth",
    description: "A weekend getaway for our youth filled with worship, teaching, games, and making lifelong memories.",
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&h=400&fit=crop",
  },
  {
    id: 3,
    title: "Women's Bible Study: Rooted",
    date: "Every Tuesday",
    time: "10:00 AM & 7:00 PM",
    location: "Room 201",
    category: "Study",
    description: "A 10-week study exploring what it means to be rooted in Christ. Childcare available for morning session.",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop",
  },
  {
    id: 4,
    title: "Men's Prayer Breakfast",
    date: "February 1, 2025",
    time: "7:00 AM - 8:30 AM",
    location: "Café Grace",
    category: "Prayer",
    description: "Start your month with prayer, pancakes, and encouragement with other men of faith.",
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600&h=400&fit=crop",
  },
  {
    id: 5,
    title: "Family Movie Night",
    date: "February 14, 2025",
    time: "6:00 PM",
    location: "Worship Center",
    category: "Family",
    description: "Bring your blankets and pillows for a fun family movie night! Popcorn and drinks provided.",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&h=400&fit=crop",
  },
  {
    id: 6,
    title: "Volunteer Appreciation Dinner",
    date: "February 22, 2025",
    time: "6:00 PM - 9:00 PM",
    location: "Fellowship Hall",
    category: "Fellowship",
    description: "Celebrating our amazing volunteers who serve faithfully each week. Formal attire encouraged.",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&h=400&fit=crop",
  },
];

const categories = ["All", "Fellowship", "Youth", "Study", "Prayer", "Family"];

export default function Events() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredEvents = selectedCategory === "All" 
    ? events 
    : events.filter(e => e.category === selectedCategory);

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
              What's Happening
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Upcoming Events
            </h1>
            <p className="text-xl text-primary-foreground/80 font-body leading-relaxed">
              Find opportunities to connect, grow, and serve with our church family.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 bg-secondary border-b border-border">
        <div className="container">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-body transition-colors ${
                    selectedCategory === cat
                      ? "bg-accent text-accent-foreground"
                      : "bg-background text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-md ${viewMode === "grid" ? "bg-accent text-accent-foreground" : "bg-background text-muted-foreground"}`}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-md ${viewMode === "list" ? "bg-accent text-accent-foreground" : "bg-background text-muted-foreground"}`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="py-16 bg-warm-gradient">
        <div className="container">
          {viewMode === "grid" ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event) => (
                <div 
                  key={event.id}
                  className="bg-card rounded-xl shadow-soft border border-border/50 overflow-hidden hover:shadow-card transition-all group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium font-body">
                        {event.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-muted-foreground font-body text-sm mb-4 line-clamp-2">
                      {event.description}
                    </p>
                    <div className="space-y-2 text-sm text-muted-foreground font-body">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-accent" />
                        {event.date}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-accent" />
                        {event.time}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-accent" />
                        {event.location}
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="mt-4 gap-2">
                      Learn More
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {filteredEvents.map((event) => (
                <div 
                  key={event.id}
                  className="bg-card rounded-xl shadow-soft border border-border/50 overflow-hidden hover:shadow-card transition-all flex flex-col md:flex-row"
                >
                  <div className="md:w-64 h-48 md:h-auto overflow-hidden shrink-0">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium font-body">
                        {event.category}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground mb-2">
                      {event.title}
                    </h3>
                    <p className="text-muted-foreground font-body text-sm mb-4">
                      {event.description}
                    </p>
                    <div className="flex flex-wrap gap-6 text-sm text-muted-foreground font-body mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-accent" />
                        {event.date}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-accent" />
                        {event.time}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-accent" />
                        {event.location}
                      </div>
                    </div>
                    <Button variant="hero" size="sm" className="gap-2">
                      Register
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
