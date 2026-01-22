import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight, Tag } from "lucide-react";

const posts = [
  {
    id: 1,
    title: "5 Ways to Start the New Year with Purpose",
    excerpt: "As we enter a new year, discover practical ways to align your goals with God's purpose for your life.",
    author: "Pastor John Anderson",
    date: "January 15, 2025",
    category: "Spiritual Growth",
    image: "https://images.unsplash.com/photo-1507692049790-de58290a4334?w=600&h=400&fit=crop",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "The Importance of Community in Faith",
    excerpt: "We were never meant to walk this journey alone. Learn why Christian community is essential for spiritual growth.",
    author: "Sarah Mitchell",
    date: "January 10, 2025",
    category: "Community",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop",
    readTime: "4 min read",
  },
  {
    id: 3,
    title: "Teaching Kids About Prayer",
    excerpt: "Practical tips for parents to help their children develop a meaningful prayer life from an early age.",
    author: "Maria Rodriguez",
    date: "January 5, 2025",
    category: "Family",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&h=400&fit=crop",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "Reflections on Our Christmas Outreach",
    excerpt: "See how God moved through our community this Christmas season as we served over 500 families in need.",
    author: "David Chen",
    date: "December 28, 2024",
    category: "Outreach",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=400&fit=crop",
    readTime: "3 min read",
  },
  {
    id: 5,
    title: "The Power of Gratitude",
    excerpt: "Discover how cultivating a grateful heart can transform your perspective and deepen your faith.",
    author: "Pastor John Anderson",
    date: "December 20, 2024",
    category: "Spiritual Growth",
    image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600&h=400&fit=crop",
    readTime: "5 min read",
  },
  {
    id: 6,
    title: "Youth Winter Retreat Recap",
    excerpt: "An amazing weekend at Camp Grace with 75 teenagers encountering God in powerful ways.",
    author: "David Chen",
    date: "December 15, 2024",
    category: "Youth",
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&h=400&fit=crop",
    readTime: "4 min read",
  },
];

const categories = ["All", "Spiritual Growth", "Community", "Family", "Outreach", "Youth"];

export default function Blog() {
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
              News & Updates
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Church Blog
            </h1>
            <p className="text-xl text-primary-foreground/80 font-body leading-relaxed">
              Stories, insights, and updates from our church community.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-warm-gradient">
        <div className="container">
          <div className="bg-card rounded-2xl shadow-card overflow-hidden border border-border/50">
            <div className="grid lg:grid-cols-2">
              <div className="h-64 lg:h-auto">
                <img
                  src={posts[0].image}
                  alt={posts[0].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium font-body">
                    Featured
                  </span>
                  <span className="px-3 py-1 rounded-full bg-secondary text-muted-foreground text-xs font-body">
                    {posts[0].category}
                  </span>
                </div>
                <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-4">
                  {posts[0].title}
                </h2>
                <p className="text-muted-foreground font-body mb-6">
                  {posts[0].excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground font-body mb-6">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    {posts[0].author}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {posts[0].date}
                  </div>
                </div>
                <Button variant="hero" className="w-fit gap-2">
                  Read More
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                className="px-4 py-2 rounded-full text-sm font-body bg-secondary text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.slice(1).map((post) => (
              <article 
                key={post.id}
                className="bg-card rounded-xl shadow-soft border border-border/50 overflow-hidden hover:shadow-card transition-all group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Tag className="h-4 w-4 text-accent" />
                    <span className="text-accent text-xs font-medium font-body">
                      {post.category}
                    </span>
                    <span className="text-muted-foreground text-xs font-body">
                      · {post.readTime}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground font-body text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground font-body">
                    <span>{post.author}</span>
                    <span>{post.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
