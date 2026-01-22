import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Heart, Send, Shield, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Prayer() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to the backend
    setIsSubmitted(true);
    toast({
      title: "Prayer Request Submitted",
      description: "Our prayer team will be lifting you up in prayer.",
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
              We're Here For You
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Prayer Requests
            </h1>
            <p className="text-xl text-primary-foreground/80 font-body leading-relaxed">
              Share your prayer needs with our caring community. We believe in the power of prayer 
              and would be honored to lift you up before the Lord.
            </p>
          </div>
        </div>
      </section>

      {/* Prayer Form */}
      <section className="py-24 bg-warm-gradient">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            {isSubmitted ? (
              <div className="bg-card rounded-2xl shadow-card p-12 text-center border border-border/50">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="h-10 w-10 text-green-600" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                  Thank You for Sharing
                </h2>
                <p className="text-muted-foreground font-body mb-8">
                  Your prayer request has been submitted. Our prayer team will be lifting you up in prayer. 
                  God hears every prayer, and so do we.
                </p>
                <Button onClick={() => setIsSubmitted(false)} variant="outline">
                  Submit Another Request
                </Button>
              </div>
            ) : (
              <div className="bg-card rounded-2xl shadow-card p-8 lg:p-12 border border-border/50">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Heart className="h-7 w-7 text-accent" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-foreground">
                      Share Your Prayer Request
                    </h2>
                    <p className="text-muted-foreground font-body text-sm">
                      All requests are kept confidential
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {!isAnonymous && (
                    <>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2 font-body">
                            First Name
                          </label>
                          <Input placeholder="Your first name" required={!isAnonymous} />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2 font-body">
                            Last Name
                          </label>
                          <Input placeholder="Your last name" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2 font-body">
                          Email (optional)
                        </label>
                        <Input type="email" placeholder="your@email.com" />
                        <p className="text-xs text-muted-foreground mt-1 font-body">
                          If you'd like us to follow up with you
                        </p>
                      </div>
                    </>
                  )}

                  <div className="flex items-center gap-2">
                    <Checkbox 
                      id="anonymous" 
                      checked={isAnonymous}
                      onCheckedChange={(checked) => setIsAnonymous(checked === true)}
                    />
                    <label htmlFor="anonymous" className="text-sm text-muted-foreground font-body cursor-pointer">
                      Submit anonymously
                    </label>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2 font-body">
                      Prayer Request *
                    </label>
                    <Textarea 
                      placeholder="Share what's on your heart..."
                      rows={6}
                      required
                      className="resize-none"
                    />
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-secondary rounded-lg">
                    <Shield className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                    <p className="text-sm text-muted-foreground font-body">
                      Your prayer request is kept confidential and shared only with our prayer team. 
                      We take your privacy seriously and will never share your information.
                    </p>
                  </div>

                  <Button type="submit" variant="hero" size="lg" className="w-full gap-2">
                    <Send className="h-5 w-5" />
                    Submit Prayer Request
                  </Button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Prayer Team */}
      <section className="py-24 bg-background">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-bold text-foreground mb-6">
            Our Prayer Ministry
          </h2>
          <p className="text-muted-foreground font-body max-w-2xl mx-auto mb-12">
            Our dedicated prayer team meets weekly to pray over every request we receive. 
            We believe that prayer changes things, and we're committed to standing with you in faith.
          </p>
          <div className="grid sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="p-6 bg-card rounded-xl shadow-soft border border-border/50">
              <p className="text-4xl font-display font-bold text-accent mb-2">500+</p>
              <p className="text-muted-foreground font-body text-sm">Prayers Prayed This Year</p>
            </div>
            <div className="p-6 bg-card rounded-xl shadow-soft border border-border/50">
              <p className="text-4xl font-display font-bold text-accent mb-2">24/7</p>
              <p className="text-muted-foreground font-body text-sm">Prayer Chain Active</p>
            </div>
            <div className="p-6 bg-card rounded-xl shadow-soft border border-border/50">
              <p className="text-4xl font-display font-bold text-accent mb-2">30+</p>
              <p className="text-muted-foreground font-body text-sm">Prayer Team Members</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
