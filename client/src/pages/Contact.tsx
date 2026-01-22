import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    toast({
      title: "Message Sent",
      description: "We'll get back to you as soon as possible.",
    });
  };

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
              Get In Touch
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-primary-foreground/80 font-body leading-relaxed">
              We'd love to hear from you! Whether you have a question, need prayer, 
              or want to learn more about our church, we're here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 bg-warm-gradient">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-card rounded-2xl shadow-card p-8 lg:p-10 border border-border/50">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                    Message Sent!
                  </h2>
                  <p className="text-muted-foreground font-body mb-6">
                    Thank you for reaching out. We typically respond within 24-48 hours.
                  </p>
                  <Button onClick={() => setIsSubmitted(false)} variant="outline">
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                    Send Us a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2 font-body">
                          First Name *
                        </label>
                        <Input placeholder="Your first name" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2 font-body">
                          Last Name *
                        </label>
                        <Input placeholder="Your last name" required />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2 font-body">
                        Email *
                      </label>
                      <Input type="email" placeholder="your@email.com" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2 font-body">
                        Phone (optional)
                      </label>
                      <Input type="tel" placeholder="(555) 123-4567" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2 font-body">
                        Subject
                      </label>
                      <select className="w-full px-4 py-2 rounded-md border border-input bg-background text-foreground font-body focus:outline-none focus:ring-2 focus:ring-ring">
                        <option>General Inquiry</option>
                        <option>Plan a Visit</option>
                        <option>Prayer Request</option>
                        <option>Volunteer Opportunities</option>
                        <option>Facility Rental</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2 font-body">
                        Message *
                      </label>
                      <Textarea 
                        placeholder="How can we help you?"
                        rows={5}
                        required
                        className="resize-none"
                      />
                    </div>
                    <Button type="submit" variant="hero" size="lg" className="w-full gap-2">
                      <Send className="h-5 w-5" />
                      Send Message
                    </Button>
                  </form>
                </>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-card rounded-2xl shadow-card p-8 border border-border/50">
                <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                  Visit Us
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                      <MapPin className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground font-body mb-1">Address</h3>
                      <p className="text-muted-foreground font-body">
                        123 Faith Avenue<br />
                        Springfield, IL 62701
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                      <Phone className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground font-body mb-1">Phone</h3>
                      <p className="text-muted-foreground font-body">(555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                      <Mail className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground font-body mb-1">Email</h3>
                      <p className="text-muted-foreground font-body">info@gracecommunity.church</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-2xl shadow-card p-8 border border-border/50">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <Clock className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold text-foreground">Office Hours</h2>
                  </div>
                </div>
                <div className="space-y-3 text-sm font-body">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monday - Thursday</span>
                    <span className="text-foreground font-medium">9:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Friday</span>
                    <span className="text-foreground font-medium">9:00 AM - 3:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Saturday</span>
                    <span className="text-foreground font-medium">Closed</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sunday</span>
                    <span className="text-foreground font-medium">8:00 AM - 1:00 PM</span>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-card rounded-2xl shadow-card overflow-hidden border border-border/50 h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3098.7894467438457!2d-89.6501!3d39.7817!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDQ2JzU0LjEiTiA4OcKwMzknMDAuNCJX!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Church Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Staff Directory */}
      <section className="py-24 bg-background">
        <div className="container">
          <h2 className="font-display text-3xl font-bold text-foreground text-center mb-12">
            Staff Directory
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { name: "Pastor John Anderson", role: "Senior Pastor", email: "john@gracecommunity.church" },
              { name: "Sarah Mitchell", role: "Worship Director", email: "sarah@gracecommunity.church" },
              { name: "David Chen", role: "Youth Pastor", email: "david@gracecommunity.church" },
              { name: "Maria Rodriguez", role: "Children's Director", email: "maria@gracecommunity.church" },
            ].map((staff) => (
              <div key={staff.name} className="p-6 bg-card rounded-xl shadow-soft border border-border/50 text-center">
                <h3 className="font-display text-lg font-semibold text-foreground">{staff.name}</h3>
                <p className="text-accent text-sm font-body mb-2">{staff.role}</p>
                <a href={`mailto:${staff.email}`} className="text-sm text-muted-foreground font-body hover:text-accent transition-colors">
                  {staff.email}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
