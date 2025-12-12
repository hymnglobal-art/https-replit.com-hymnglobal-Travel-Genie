import { TripPlanner } from "@/components/trip-planner";
import { Check, Star, Globe, Shield } from "lucide-react";
import osakaImg from "@assets/generated_images/osaka_dotonbori_at_night.png";
import jejuImg from "@assets/generated_images/jeju_island_cherry_blossoms.png";
import baliImg from "@assets/generated_images/bali_rice_terraces.png";
import vietnamImg from "@assets/generated_images/ha_long_bay_vietnam.png";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 pb-32 overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 z-0 grid grid-cols-2 grid-rows-2">
          <div className="relative">
            <img src={osakaImg} alt="Osaka" className="w-full h-full object-cover" />
          </div>
          <div className="relative">
            <img src={jejuImg} alt="Jeju Island" className="w-full h-full object-cover" />
          </div>
          <div className="relative">
            <img src={baliImg} alt="Bali" className="w-full h-full object-cover" />
          </div>
          <div className="relative">
            <img src={vietnamImg} alt="Vietnam" className="w-full h-full object-cover" />
          </div>
          
          {/* Unifying Overlay */}
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-linear-to-b from-background/0 via-background/20 to-background" />
        </div>

        <div className="container relative z-10 px-4 space-y-12">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-4">
              <Star className="h-4 w-4 text-secondary fill-secondary" />
              <span>Trusted by 50,000+ travelers</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight drop-shadow-lg">
              Personalized Itineraries.<br />
              <span className="text-secondary">Stress-Free Travels.</span>
            </h1>
            
            <p className="text-xl text-white/90 max-w-xl mx-auto leading-relaxed drop-shadow-md">
              Tell our AI where you want to go. We'll handle the rest—dining, transport, and hidden gems included.
            </p>
          </div>

          <div className="mt-12">
            <TripPlanner />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl font-serif font-bold text-primary">Why use WanderAI?</h2>
            <p className="text-muted-foreground text-lg">We combine local insights with AI precision to create trips that feel human-curated.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Globe className="h-8 w-8 text-primary" />}
              title="Global Coverage"
              description="From Osaka street food tours to Swiss Alps hiking, we cover destinations worldwide."
            />
            <FeatureCard 
              icon={<Star className="h-8 w-8 text-secondary" />}
              title="Personalized to You"
              description="Family trip? Solo adventure? Honeymoon? We adapt the pace and activities to your style."
            />
            <FeatureCard 
              icon={<Shield className="h-8 w-8 text-primary" />}
              title="Stress-Free Logistics"
              description="We calculate transport routes, estimate costs, and provide Google Maps links for everything."
            />
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif font-bold text-primary mb-12">Simple, Transparent Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Tier */}
            <div className="bg-white p-8 rounded-2xl shadow-xs border border-border/50">
              <h3 className="text-xl font-bold mb-2">Explorer</h3>
              <div className="text-4xl font-serif font-bold mb-6">$0</div>
              <ul className="space-y-3 text-left mb-8 text-sm text-muted-foreground">
                <li className="flex gap-2"><Check className="h-5 w-5 text-green-500" /> 1-Day Itinerary</li>
                <li className="flex gap-2"><Check className="h-5 w-5 text-green-500" /> Basic Recommendations</li>
                <li className="flex gap-2"><Check className="h-5 w-5 text-green-500" /> Export to PDF</li>
              </ul>
              <button className="w-full py-3 rounded-xl border border-primary text-primary font-medium hover:bg-primary/5 transition-colors">Start Free</button>
            </div>

            {/* Premium Tier */}
            <div className="bg-white p-8 rounded-2xl shadow-xl border-2 border-primary relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-bl-lg">POPULAR</div>
              <h3 className="text-xl font-bold mb-2 text-primary">Wanderer</h3>
              <div className="text-4xl font-serif font-bold mb-6">$15 <span className="text-base font-sans font-normal text-muted-foreground">/ trip</span></div>
              <ul className="space-y-3 text-left mb-8 text-sm">
                <li className="flex gap-2"><Check className="h-5 w-5 text-primary" /> Full Trip Itinerary (Up to 14 days)</li>
                <li className="flex gap-2"><Check className="h-5 w-5 text-primary" /> Transport & Cost Estimates</li>
                <li className="flex gap-2"><Check className="h-5 w-5 text-primary" /> Drag & Drop Ticket Integration</li>
                <li className="flex gap-2"><Check className="h-5 w-5 text-primary" /> Real-time Weather Adjustments</li>
              </ul>
              <button className="w-full py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">Get Premium</button>
            </div>

            {/* Partner Tier */}
            <div className="bg-white p-8 rounded-2xl shadow-xs border border-border/50">
              <h3 className="text-xl font-bold mb-2">Agency</h3>
              <div className="text-4xl font-serif font-bold mb-6">Custom</div>
              <ul className="space-y-3 text-left mb-8 text-sm text-muted-foreground">
                <li className="flex gap-2"><Check className="h-5 w-5 text-green-500" /> Whitelabel Solution</li>
                <li className="flex gap-2"><Check className="h-5 w-5 text-green-500" /> API Access</li>
                <li className="flex gap-2"><Check className="h-5 w-5 text-green-500" /> Dedicated Support</li>
              </ul>
              <button className="w-full py-3 rounded-xl border border-primary text-primary font-medium hover:bg-primary/5 transition-colors">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 rounded-2xl bg-muted/20 hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-border">
      <div className="mb-6 p-4 bg-white rounded-2xl inline-block shadow-sm text-primary">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
