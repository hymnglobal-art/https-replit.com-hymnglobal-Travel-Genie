import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Sparkles, ArrowRight, Loader2, UploadCloud, FileText, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { DateRange } from "react-day-picker";
import { addDays } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import aiPattern from "@assets/generated_images/subtle_topographic_map_pattern_texture.png";

type Step = "destination" | "details" | "preferences" | "generating";

export function TripPlanner() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [step, setStep] = useState<Step>("destination");
  const [date, setDate] = useState<DateRange | undefined>();
  const [isScanning, setIsScanning] = useState(false);
  
  // Mock Form State
  const [formData, setFormData] = useState({
    destination: "",
    pax: 2,
    budget: [1000],
    interests: [] as string[],
    files: [] as string[]
  });

  const handleNext = () => {
    if (step === "destination") setStep("details");
    else if (step === "details") setStep("preferences");
    else if (step === "preferences") {
      setStep("generating");
      // Simulate AI generation
      setTimeout(() => {
        setLocation("/itinerary/mock-123");
      }, 3000);
    }
  };

  const interests = ["Food & Dining", "Culture & History", "Nature & Hiking", "Nightlife", "Shopping", "Relaxation"];

  const toggleInterest = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest) 
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const fileName = e.target.files[0].name;
      setFormData(prev => ({...prev, files: [...prev.files, fileName]}));
      
      // Simulate scanning for dates
      setIsScanning(true);
      setTimeout(() => {
        setIsScanning(false);
        const today = new Date();
        // Mock finding a trip 3 weeks from now for 10 days
        setDate({
          from: addDays(today, 21),
          to: addDays(today, 31)
        });
        toast({
          title: "Dates Found!",
          description: `Found flight dates in ${fileName}. Calendar updated.`,
        });
      }, 2000);
    }
  };

  const removeFile = (index: number) => {
    setFormData(prev => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="w-full max-w-5xl mx-auto bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden relative">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{ backgroundImage: `url(${aiPattern})`, backgroundSize: 'cover' }}
      />

      <div className="relative z-10 p-8 md:p-12">
        {/* Progress Bar */}
        <div className="flex items-center justify-between mb-12 relative">
          <div className="absolute left-0 top-1/2 w-full h-1 bg-muted -z-10 rounded-full" />
          <div 
            className="absolute left-0 top-1/2 h-1 bg-primary transition-all duration-500 rounded-full" 
            style={{ width: step === "destination" ? "0%" : step === "details" ? "50%" : "100%" }}
          />
          
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step === "destination" || step === "details" || step === "preferences" ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}>1</div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step === "details" || step === "preferences" ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}>2</div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step === "preferences" ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}>3</div>
        </div>

        <AnimatePresence mode="wait">
          {step === "destination" && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-sans font-bold text-primary tracking-tight">Where is your next adventure?</h2>
                <p className="text-muted-foreground text-lg">Enter a country, city or area in Asia you are travelling to</p>
              </div>

              <div className="max-w-md mx-auto relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input 
                  className="pl-12 h-14 text-lg rounded-xl border-2 focus-visible:ring-primary/20 focus-visible:border-primary" 
                  placeholder="e.g. Osaka, Japan" 
                  value={formData.destination}
                  onChange={(e) => setFormData({...formData, destination: e.target.value})}
                  autoFocus
                />
              </div>

              <div className="flex justify-center pt-4">
                <Button onClick={handleNext} disabled={!formData.destination} size="lg" className="rounded-full px-8 text-lg h-12">
                  Next Step <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === "details" && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-serif font-bold text-primary">Trip Details</h2>
                <p className="text-muted-foreground">Customize your logistics and preferences.</p>
              </div>

              <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
                <div className="space-y-4">
                  <Label className="text-base font-medium">Travel Dates</Label>
                  <div className="border rounded-xl p-4 bg-white/50 flex justify-center">
                    <CalendarComponent
                      mode="range"
                      selected={date}
                      onSelect={setDate}
                      numberOfMonths={2}
                      className="rounded-md border-none shadow-none"
                    />
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="space-y-3">
                    <Label className="text-base font-medium">Number of Travelers</Label>
                    <div className="flex items-center gap-4">
                      <Button variant="outline" size="icon" className="h-12 w-12 rounded-full" onClick={() => setFormData(p => ({...p, pax: Math.max(1, p.pax - 1)}))}>-</Button>
                      <span className="text-2xl font-bold w-8 text-center">{formData.pax}</span>
                      <Button variant="outline" size="icon" className="h-12 w-12 rounded-full" onClick={() => setFormData(p => ({...p, pax: p.pax + 1}))}>+</Button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-base font-medium">Budget per Person ($)</Label>
                    <div className="pt-2">
                      <Slider 
                        value={formData.budget} 
                        onValueChange={(val) => setFormData({...formData, budget: val})} 
                        min={500}
                        max={5000} 
                        step={100} 
                        className="py-4"
                      />
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-muted-foreground">Min $500</span>
                        <div className="text-right font-mono font-medium text-primary text-lg">
                          ${formData.budget[0]} 
                          <span className="text-sm font-sans text-muted-foreground ml-2 font-normal">(excl. hotels)</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-base font-medium">Have tickets already?</Label>
                    <div className={`border-2 border-dashed border-muted-foreground/30 rounded-xl p-6 text-center hover:bg-muted/10 transition-colors relative cursor-pointer ${isScanning ? "animate-pulse bg-primary/5" : ""}`}>
                      <input 
                        type="file" 
                        accept=".pdf" 
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        onChange={handleFileUpload}
                        disabled={isScanning}
                      />
                      {isScanning ? (
                        <div className="flex flex-col items-center">
                          <Loader2 className="mx-auto h-8 w-8 text-primary mb-2 animate-spin" />
                          <p className="text-sm font-medium text-primary">Scanning for travel dates...</p>
                        </div>
                      ) : (
                        <>
                          <UploadCloud className="mx-auto h-8 w-8 text-primary mb-2" />
                          <p className="text-sm font-medium">Drop PDF tickets here</p>
                          <p className="text-xs text-muted-foreground">We'll scan them for dates & times</p>
                        </>
                      )}
                    </div>
                    {formData.files.length > 0 && (
                      <div className="space-y-2">
                        {formData.files.map((file, idx) => (
                          <div key={idx} className="flex items-center gap-2 bg-primary/5 p-2 rounded-lg text-sm">
                            <FileText className="h-4 w-4 text-primary" />
                            <span className="flex-1 truncate">{file}</span>
                            <button onClick={() => removeFile(idx)}><X className="h-4 w-4 text-muted-foreground hover:text-destructive" /></button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex justify-center gap-4 pt-4">
                <Button variant="ghost" onClick={() => setStep("destination")}>Back</Button>
                <Button onClick={handleNext} size="lg" className="rounded-full px-8 text-lg h-12">
                  Next Step <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === "preferences" && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-serif font-bold text-primary">Travel Style</h2>
                <p className="text-muted-foreground">Select what matters most to you.</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                {interests.map((interest) => (
                  <button
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    className={`p-4 rounded-xl border-2 transition-all text-left relative overflow-hidden group ${
                      formData.interests.includes(interest)
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-transparent bg-muted/50 hover:bg-muted"
                    }`}
                  >
                    <span className="font-medium relative z-10">{interest}</span>
                    {formData.interests.includes(interest) && (
                      <motion.div 
                        layoutId="active-bg"
                        className="absolute inset-0 bg-primary/5 -z-0"
                      />
                    )}
                  </button>
                ))}
              </div>
              
              <div className="max-w-2xl mx-auto pt-4">
                 <Label className="text-base font-medium mb-2 block">Special Requests (Optional)</Label>
                 <textarea 
                   className="w-full p-4 rounded-xl border bg-white/50 min-h-[100px] focus:ring-2 ring-primary/20 outline-none"
                   placeholder="e.g. Vegetarian food only, love hidden gems, avoiding tourist traps..."
                 />
              </div>

              <div className="flex justify-center gap-4 pt-4">
                <Button variant="ghost" onClick={() => setStep("details")}>Back</Button>
                <Button onClick={handleNext} size="lg" className="rounded-full px-8 text-lg h-12 bg-linear-to-r from-primary to-secondary hover:opacity-90 transition-opacity">
                  <Sparkles className="mr-2 h-5 w-5" /> Generate Itinerary
                </Button>
              </div>
            </motion.div>
          )}

          {step === "generating" && (
            <motion.div 
              key="generating"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-12 space-y-8"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse" />
                <Loader2 className="h-16 w-16 text-primary animate-spin relative z-10" />
              </div>
              <div className="text-center space-y-2">
                <h3 className="text-2xl font-serif font-bold text-primary">Crafting your perfect trip...</h3>
                <p className="text-muted-foreground animate-pulse">Finding hidden gems in {formData.destination}...</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
