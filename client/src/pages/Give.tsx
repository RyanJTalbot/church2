import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, CreditCard, Calendar, Shield, CheckCircle } from "lucide-react";

export default function Give() {
  const [amount, setAmount] = useState("");
  const [isRecurring, setIsRecurring] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);

  const presetAmounts = [25, 50, 100, 250, 500, 1000];

  const handleAmountSelect = (value: number) => {
    setSelectedAmount(value);
    setAmount(value.toString());
  };

  const handleCustomAmount = (value: string) => {
    setSelectedAmount(null);
    setAmount(value);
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
              Generosity
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Give Online
            </h1>
            <p className="text-xl text-primary-foreground/80 font-body leading-relaxed">
              Your generosity enables us to share God's love, serve our community, and support 
              missions around the world. Thank you for your faithfulness.
            </p>
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-24 bg-warm-gradient">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="bg-card rounded-2xl shadow-card p-8 lg:p-12 border border-border/50">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Heart className="h-7 w-7 text-accent" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-foreground">
                    Make a Donation
                  </h2>
                  <p className="text-muted-foreground font-body text-sm">
                    Secure online giving
                  </p>
                </div>
              </div>

              {/* One-time vs Recurring Toggle */}
              <div className="flex bg-secondary rounded-lg p-1 mb-8">
                <button
                  onClick={() => setIsRecurring(false)}
                  className={`flex-1 py-3 rounded-md text-sm font-medium font-body transition-all ${
                    !isRecurring ? "bg-card shadow-soft text-foreground" : "text-muted-foreground"
                  }`}
                >
                  One-Time Gift
                </button>
                <button
                  onClick={() => setIsRecurring(true)}
                  className={`flex-1 py-3 rounded-md text-sm font-medium font-body transition-all ${
                    isRecurring ? "bg-card shadow-soft text-foreground" : "text-muted-foreground"
                  }`}
                >
                  <Calendar className="inline h-4 w-4 mr-2" />
                  Monthly Giving
                </button>
              </div>

              {/* Preset Amounts */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-3 font-body">
                  Select Amount
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {presetAmounts.map((preset) => (
                    <button
                      key={preset}
                      onClick={() => handleAmountSelect(preset)}
                      className={`py-4 rounded-lg font-body font-semibold transition-all ${
                        selectedAmount === preset
                          ? "bg-accent text-accent-foreground shadow-card"
                          : "bg-secondary text-foreground hover:bg-muted"
                      }`}
                    >
                      ${preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Amount */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-foreground mb-2 font-body">
                  Or Enter Custom Amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-body">
                    $
                  </span>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => handleCustomAmount(e.target.value)}
                    className="pl-8 text-lg"
                  />
                </div>
              </div>

              {/* Designation */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-foreground mb-2 font-body">
                  Fund Designation
                </label>
                <select className="w-full px-4 py-3 rounded-md border border-input bg-background text-foreground font-body focus:outline-none focus:ring-2 focus:ring-ring">
                  <option>General Fund</option>
                  <option>Missions</option>
                  <option>Building Fund</option>
                  <option>Youth Ministry</option>
                  <option>Benevolence</option>
                </select>
              </div>

              {/* Submit Button */}
              <Button variant="hero" size="xl" className="w-full gap-2 mb-6">
                <CreditCard className="h-5 w-5" />
                {isRecurring ? "Start Monthly Giving" : "Give Now"}
                {amount && ` - $${amount}`}
              </Button>

              {/* Security Note */}
              <div className="flex items-start gap-3 p-4 bg-secondary rounded-lg">
                <Shield className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                <p className="text-sm text-muted-foreground font-body">
                  Your payment information is encrypted and secure. We use Stripe for 
                  secure payment processing and never store your card details.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ways to Give */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              Other Ways to Give
            </h2>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto">
              In addition to online giving, there are several other ways you can support our mission.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <div className="p-6 bg-card rounded-xl shadow-soft border border-border/50 text-center">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <CreditCard className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">In Person</h3>
              <p className="text-sm text-muted-foreground font-body">
                Give during any of our Sunday services using the offering boxes.
              </p>
            </div>
            <div className="p-6 bg-card rounded-xl shadow-soft border border-border/50 text-center">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">By Check</h3>
              <p className="text-sm text-muted-foreground font-body">
                Mail checks to 123 Faith Avenue, Springfield, IL 62701.
              </p>
            </div>
            <div className="p-6 bg-card rounded-xl shadow-soft border border-border/50 text-center">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">Bank Transfer</h3>
              <p className="text-sm text-muted-foreground font-body">
                Set up automatic transfers through your bank.
              </p>
            </div>
            <div className="p-6 bg-card rounded-xl shadow-soft border border-border/50 text-center">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Heart className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">Stock Gifts</h3>
              <p className="text-sm text-muted-foreground font-body">
                Contact us to learn about donating appreciated securities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-bold mb-12">
            Your Generosity at Work
          </h2>
          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div>
              <p className="text-5xl font-display font-bold text-accent mb-2">35%</p>
              <p className="text-primary-foreground/80 font-body">Ministry Programs</p>
            </div>
            <div>
              <p className="text-5xl font-display font-bold text-accent mb-2">25%</p>
              <p className="text-primary-foreground/80 font-body">Missions & Outreach</p>
            </div>
            <div>
              <p className="text-5xl font-display font-bold text-accent mb-2">40%</p>
              <p className="text-primary-foreground/80 font-body">Operations & Staff</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
