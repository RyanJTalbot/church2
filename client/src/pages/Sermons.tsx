import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Play, Calendar, User, BookOpen, Search, Filter } from "lucide-react";

const sermons = [
  {
    id: 1,
    title: "Finding Peace in Uncertain Times",
    speaker: "Pastor John Anderson",
    date: "January 19, 2025",
    series: "Faith Over Fear",
    scripture: "Philippians 4:6-7",
    thumbnail: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=400&h=225&fit=crop",
    duration: "42:15",
  },
  {
    id: 2,
    title: "The Power of Prayer",
    speaker: "Pastor John Anderson",
    date: "January 12, 2025",
    series: "Faith Over Fear",
    scripture: "Matthew 6:9-13",
    thumbnail: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=400&h=225&fit=crop",
    duration: "38:22",
  },
  {
    id: 3,
    title: "Living with Purpose",
    speaker: "Sarah Mitchell",
    date: "January 5, 2025",
    series: "New Year, New You",
    scripture: "Jeremiah 29:11",
    thumbnail: "https://images.unsplash.com/photo-1507692049790-de58290a4334?w=400&h=225&fit=crop",
    duration: "35:48",
  },
  {
    id: 4,
    title: "God's Faithfulness",
    speaker: "Pastor John Anderson",
    date: "December 29, 2024",
    series: "Looking Back, Moving Forward",
    scripture: "Lamentations 3:22-23",
    thumbnail: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=400&h=225&fit=crop",
    duration: "40:10",
  },
  {
    id: 5,
    title: "The Gift of Emmanuel",
    speaker: "Pastor John Anderson",
    date: "December 24, 2024",
    series: "Christmas Series",
    scripture: "Matthew 1:23",
    thumbnail: "https://images.unsplash.com/photo-1512389142860-9c449e58a814?w=400&h=225&fit=crop",
    duration: "32:55",
  },
  {
    id: 6,
    title: "Joy to the World",
    speaker: "David Chen",
    date: "December 22, 2024",
    series: "Christmas Series",
    scripture: "Luke 2:10-11",
    thumbnail: "https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=400&h=225&fit=crop",
    duration: "28:30",
  },
];

const series = ["All Series", "Faith Over Fear", "New Year, New You", "Looking Back, Moving Forward", "Christmas Series"];
const speakers = ["All Speakers", "Pastor John Anderson", "Sarah Mitchell", "David Chen"];

export default function Sermons() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSeries, setSelectedSeries] = useState("All Series");
  const [selectedSpeaker, setSelectedSpeaker] = useState("All Speakers");

  const filteredSermons = sermons.filter((sermon) => {
    const matchesSearch = sermon.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sermon.scripture.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeries = selectedSeries === "All Series" || sermon.series === selectedSeries;
    const matchesSpeaker = selectedSpeaker === "All Speakers" || sermon.speaker === selectedSpeaker;
    return matchesSearch && matchesSeries && matchesSpeaker;
  });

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
              Messages
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Sermon Library
            </h1>
            <p className="text-xl text-primary-foreground/80 font-body leading-relaxed">
              Explore our collection of messages and dive deeper into God's Word.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="py-8 bg-secondary border-b border-border">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search sermons by title or scripture..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-4">
              <select
                value={selectedSeries}
                onChange={(e) => setSelectedSeries(e.target.value)}
                className="px-4 py-2 rounded-md border border-input bg-background text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {series.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <select
                value={selectedSpeaker}
                onChange={(e) => setSelectedSpeaker(e.target.value)}
                className="px-4 py-2 rounded-md border border-input bg-background text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {speakers.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Sermons Grid */}
      <section className="py-16 bg-warm-gradient">
        <div className="container">
          {filteredSermons.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground font-body">No sermons found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredSermons.map((sermon) => (
                <div 
                  key={sermon.id}
                  className="bg-card rounded-xl shadow-soft border border-border/50 overflow-hidden hover:shadow-card transition-all group cursor-pointer"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={sermon.thumbnail}
                      alt={sermon.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-primary/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center">
                        <Play className="h-6 w-6 text-accent-foreground ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-1 bg-primary/80 rounded text-xs text-primary-foreground font-body">
                      {sermon.duration}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium font-body mb-3">
                      {sermon.series}
                    </div>
                    <h3 className="font-display text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                      {sermon.title}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground font-body">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {sermon.speaker}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {sermon.date}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 mt-2 text-sm text-accent font-body">
                      <BookOpen className="h-4 w-4" />
                      {sermon.scripture}
                    </div>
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
