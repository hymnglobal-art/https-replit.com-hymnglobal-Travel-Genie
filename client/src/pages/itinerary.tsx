import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { MapPin, Clock, DollarSign, Navigation, ExternalLink, Share2, Download, Star, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import osakaImg from "@assets/generated_images/osaka_dotonbori_at_night.png";
import baliImg from "@assets/generated_images/bali_rice_terraces.png";
import { useState } from "react";

export default function ItineraryPage() {
  const { id } = useParams();
  const { toast } = useToast();
  const [isDownloading, setIsDownloading] = useState(false);
  
  // Mock Data
  const trip = {
    title: "Osaka Family Adventure",
    duration: "6 Days",
    destination: "Osaka, Japan",
    budget: "$2,400 est.",
    image: osakaImg,
    days: [
      {
        day: 1,
        title: "Arrival & Dotonbori Lights",
        activities: [
          { time: "14:00", title: "Check-in at Swissotel Nankai", type: "Stay", cost: "$0 (Pre-paid)", note: "Direct access from Namba Station." },
          { time: "16:00", title: "Explore Namba Yasaka Shrine", type: "Sightseeing", cost: "Free", note: "Famous lion head stage." },
          { time: "18:30", title: "Street Food Tour in Dotonbori", type: "Food", cost: "$40", note: "Try Takoyaki at Kukuru and Gyoza." },
        ]
      },
      {
        day: 2,
        title: "Castle History & Park Life",
        activities: [
          { time: "09:00", title: "Osaka Castle Main Keep", type: "Sightseeing", cost: "$12", note: "Take the elevator for accessibility." },
          { time: "12:00", title: "Picnic at Nishinomaru Garden", type: "Relax", cost: "$15", note: "Great views of the castle." },
          { time: "15:00", title: "River Cruise on Aqua-Liner", type: "Transport", cost: "$25", note: "See the city from the water." },
        ]
      },
      {
        day: 3,
        title: "Universal Studios Japan",
        activities: [
          { time: "08:00", title: "Entry & Express Pass", type: "Activity", cost: "$200", note: "Head straight to Mario World." },
          { time: "13:00", title: "Lunch at Three Broomsticks", type: "Food", cost: "$60", note: "Harry Potter themed dining." },
          { time: "19:00", title: "Parade & Night Show", type: "Entertainment", cost: "Free", note: "Find a spot 30 mins early." },
        ]
      },
      {
        day: 4,
        title: "Day Trip to Nara",
        activities: [
          { time: "09:00", title: "Train to Nara", type: "Transport", cost: "$10", note: "Kintetsu-Nara Line." },
          { time: "10:30", title: "Feed the Deer at Nara Park", type: "Activity", cost: "$5", note: "Buy crackers from vendors." },
          { time: "13:00", title: "Todai-ji Temple", type: "Sightseeing", cost: "$10", note: "See the Great Buddha." },
        ]
      },
      {
        day: 5,
        title: "Shopping & Modern Osaka",
        activities: [
          { time: "10:00", title: "Umeda Sky Building", type: "Sightseeing", cost: "$15", note: "Floating Garden Observatory." },
          { time: "13:00", title: "Shopping at Grand Front Osaka", type: "Shopping", cost: "Varies", note: "Huge mall complex." },
          { time: "18:00", title: "Dinner at Kitashinchi", type: "Food", cost: "$100", note: "Upscale dining district." },
        ]
      },
      {
        day: 6,
        title: "Departure",
        activities: [
          { time: "09:00", title: "Kuromon Ichiba Market", type: "Food", cost: "$30", note: "Last minute snacks." },
          { time: "12:00", title: "Rapi:t Train to Airport", type: "Transport", cost: "$15", note: "Reserved seat express." },
        ]
      }
    ]
  };

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      toast({
        title: "Itinerary Downloaded",
        description: "Your personalized PDF has been saved.",
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-muted/10 pb-20">
      {/* Header */}
      <div className="h-[40vh] relative">
        <img src={trip.image} className="w-full h-full object-cover" alt="Trip destination" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-8">
          <div className="container mx-auto">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="max-w-4xl"
            >
              <div className="flex gap-2 mb-4">
                <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">{trip.duration}</span>
                <span className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-sm font-medium border border-white/20">Family Friendly</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4 shadow-sm">{trip.title}</h1>
              <div className="flex flex-wrap gap-6 text-white/90">
                <div className="flex items-center gap-2"><MapPin className="h-5 w-5" /> {trip.destination}</div>
                <div className="flex items-center gap-2"><DollarSign className="h-5 w-5" /> {trip.budget}</div>
                <div className="flex items-center gap-2"><Star className="h-5 w-5 text-secondary fill-secondary" /> AI Curated</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-8 relative z-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Itinerary */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl shadow-sm border border-border/50 p-2">
              <Tabs defaultValue="day1" className="w-full">
                <TabsList className="w-full justify-start overflow-x-auto h-auto p-2 bg-muted/30 rounded-xl gap-2 sticky top-20 z-20 backdrop-blur-md">
                  {trip.days.map((day) => (
                    <TabsTrigger 
                      key={day.day} 
                      value={`day${day.day}`}
                      className="rounded-lg px-6 py-3 min-w-[100px] data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm"
                    >
                      Day {day.day}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {trip.days.map((day) => (
                  <TabsContent key={day.day} value={`day${day.day}`} className="p-4 md:p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <h2 className="text-2xl font-serif font-bold text-primary mb-6">{day.title}</h2>
                    <div className="space-y-8 relative pl-8 border-l-2 border-primary/20 ml-3">
                      {day.activities.map((activity, idx) => (
                        <div key={idx} className="relative">
                          <div className="absolute -left-[41px] top-0 bg-background border-2 border-primary rounded-full w-5 h-5" />
                          <div className="bg-muted/30 rounded-xl p-5 hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-border/50">
                            <div className="flex flex-wrap justify-between items-start gap-4 mb-2">
                              <div>
                                <div className="text-sm font-bold text-primary mb-1 flex items-center gap-2">
                                  <Clock className="h-4 w-4" /> {activity.time}
                                </div>
                                <h3 className="text-lg font-bold">{activity.title}</h3>
                              </div>
                              <div className="text-right">
                                <span className="inline-block bg-white px-2 py-1 rounded text-xs font-bold border border-border">{activity.type}</span>
                              </div>
                            </div>
                            <p className="text-muted-foreground text-sm mb-3">{activity.note}</p>
                            <div className="flex items-center gap-4 text-sm font-medium pt-3 border-t border-border/10">
                              <span className="text-secondary-foreground/80 flex items-center gap-1"><DollarSign className="h-4 w-4" /> {activity.cost}</span>
                              <a href="#" className="text-primary hover:underline flex items-center gap-1"><Navigation className="h-4 w-4" /> Directions</a>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-border/50 p-6 sticky top-24">
              <h3 className="text-xl font-bold mb-4 font-serif">Trip Actions</h3>
              <div className="space-y-3">
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={handleDownload}
                  disabled={isDownloading}
                >
                  {isDownloading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
                  {isDownloading ? "Generating PDF..." : "Download PDF Ticket"}
                </Button>
                <Button className="w-full justify-start" variant="outline"><Share2 className="mr-2 h-4 w-4" /> Share Itinerary</Button>
                <Button className="w-full justify-start bg-primary text-white hover:bg-primary/90"><ExternalLink className="mr-2 h-4 w-4" /> Book Hotels & Flights</Button>
              </div>

              <hr className="my-6 border-border" />

              <h3 className="text-lg font-bold mb-4 font-serif">Estimated Costs</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Accommodation</span>
                  <span className="font-medium">$1,200</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Activities</span>
                  <span className="font-medium">$600</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Food & Drink</span>
                  <span className="font-medium">$400</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Transport</span>
                  <span className="font-medium">$200</span>
                </div>
                <div className="flex justify-between pt-2 border-t font-bold text-lg text-primary">
                  <span>Total</span>
                  <span>$2,400</span>
                </div>
              </div>
            </div>

            <div className="bg-secondary/10 rounded-2xl p-6 border border-secondary/20">
              <h3 className="font-bold text-secondary-foreground mb-2">Need a local guide?</h3>
              <p className="text-sm text-muted-foreground mb-4">Book a trusted local expert for your Day 2 Castle tour.</p>
              <Button size="sm" variant="secondary" className="w-full">Find Guides</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
