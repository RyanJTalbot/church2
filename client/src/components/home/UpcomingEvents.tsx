import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";

const events = [
  {
    id: 1,
    title: "Community Potluck Dinner",
    date: "Jan 26",
    time: "5:00 PM",
    location: "Fellowship Hall",
    category: "Fellowship",
  },
  {
    id: 2,
    title: "Youth Group Winter Retreat",
    date: "Feb 7-9",
    time: "All Day",
    location: "Camp Grace",
    category: "Youth",
  },
  {
    id: 3,
    title: "Women's Bible Study",
    date: "Every Tue",
    time: "10:00 AM",
    location: "Room 201",
    category: "Study",
  },
  {
    id: 4,
    title: "Men's Prayer Breakfast",
    date: "Feb 1",
    time: "7:00 AM",
    location: "Café Grace",
    category: "Prayer",
  },
];

export function UpcomingEvents() {
  return (
    <section className="py-24 bg-secondary">
      <div className="container">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
          <div>
            <p className="text-accent font-body text-sm uppercase tracking-widest mb-2">
              What's Happening
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
              Upcoming Events
            </h2>
          </div>
          <Link to="/events">
            <Button variant="outline" className="gap-2">
              View All Events
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-card rounded-xl p-6 shadow-soft border border-border/50 hover:shadow-card transition-all hover:-translate-y-1 group"
            >
              <div className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium font-body mb-4">
                {event.category}
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-4 group-hover:text-accent transition-colors">
                {event.title}
              </h3>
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
