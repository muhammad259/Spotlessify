import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Check, ChevronLeft, ChevronRight, Home, Bath, CalendarDays, Plus, UserIcon, CreditCard } from "lucide-react";

interface ServiceOption {
  id: string;
  name: string;
  base_price: number;
  description: string | null;
}

interface ExtraOption {
  id: string;
  name: string;
  price: number;
  description: string | null;
}

const STEPS = ["Service", "Property", "Date & Time", "Extras", "Details", "Confirm"];

export function BookingWizard() {
  const [step, setStep] = useState(0);
  const [services, setServices] = useState<ServiceOption[]>([]);
  const [extras, setExtras] = useState<ExtraOption[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  // Form state
  const [selectedService, setSelectedService] = useState<string>("");
  const [bedrooms, setBedrooms] = useState(2);
  const [bathrooms, setBathrooms] = useState(1);
  const [address, setAddress] = useState("");
  const [suburb, setSuburb] = useState("");
  const [postcode, setPostcode] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState("09:00");
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    supabase.from("services").select("id, name, base_price, description").eq("is_active", true).then(({ data }) => {
      if (data) setServices(data);
    });
    supabase.from("extras").select("id, name, price, description").eq("is_active", true).then(({ data }) => {
      if (data) setExtras(data);
    });
  }, []);

  const selectedServiceData = services.find(s => s.id === selectedService);
  const bedroomRate = 30;
  const bathroomRate = 25;
  const basePrice = selectedServiceData?.base_price ?? 0;
  const extrasTotal = selectedExtras.reduce((sum, id) => {
    const ex = extras.find(e => e.id === id);
    return sum + (ex?.price ?? 0);
  }, 0);
  const totalPrice = basePrice + (bedrooms - 1) * bedroomRate + (bathrooms - 1) * bathroomRate + extrasTotal;

  const timeSlots = ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"];

  const canProceed = () => {
    switch (step) {
      case 0: return !!selectedService;
      case 1: return address.length > 0;
      case 2: return !!selectedDate;
      case 3: return true;
      case 4: return fullName.length > 0 && phone.length > 0;
      default: return true;
    }
  };

  const handleSubmit = async () => {
    if (!user || !selectedDate) return;
    setLoading(true);
    try {
      const { data: booking, error } = await supabase.from("bookings").insert({
        user_id: user.id,
        service_id: selectedService,
        bedrooms,
        bathrooms,
        address,
        suburb,
        postcode,
        scheduled_date: selectedDate.toISOString().split("T")[0],
        scheduled_time: selectedTime,
        total_price: totalPrice,
        notes,
        status: "pending" as const,
      }).select().single();

      if (error) throw error;

      // Insert booking extras
      if (selectedExtras.length > 0 && booking) {
        const extrasData = selectedExtras.map(extraId => ({
          booking_id: booking.id,
          extra_id: extraId,
          quantity: 1,
          price: extras.find(e => e.id === extraId)?.price ?? 0,
        }));
        await supabase.from("booking_extras").insert(extrasData);
      }

      // Update profile
      await supabase.from("profiles").update({ full_name: fullName, phone }).eq("user_id", user.id);

      toast.success("Booking created successfully! 🎉");
      navigate("/dashboard");
    } catch (err: any) {
      toast.error(err.message || "Failed to create booking");
    } finally {
      setLoading(false);
    }
  };

  const stepIcons = [Home, Bath, CalendarDays, Plus, UserIcon, CreditCard];

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="flex items-center justify-between mb-8">
        {STEPS.map((s, i) => {
          const Icon = stepIcons[i];
          return (
            <div key={s} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                i < step ? "bg-primary text-primary-foreground" :
                i === step ? "bg-primary text-primary-foreground ring-4 ring-primary/20" :
                "bg-muted text-muted-foreground"
              }`}>
                {i < step ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
              </div>
              {i < STEPS.length - 1 && (
                <div className={`h-0.5 w-8 mx-1 ${i < step ? "bg-primary" : "bg-muted"}`} />
              )}
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <Card className="glass border-border/50">
            <CardHeader>
              <CardTitle className="font-heading">{STEPS[step]}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {step === 0 && (
                <div className="grid gap-3">
                  {services.map(service => (
                    <button
                      key={service.id}
                      onClick={() => setSelectedService(service.id)}
                      className={`p-4 rounded-xl text-left transition-all border ${
                        selectedService === service.id
                          ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                          : "border-border hover:border-primary/40"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">{service.name}</p>
                          <p className="text-sm text-muted-foreground mt-1">{service.description}</p>
                        </div>
                        <span className="text-lg font-bold text-primary">${service.base_price}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {step === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Bedrooms</Label>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" onClick={() => setBedrooms(Math.max(1, bedrooms - 1))} type="button">-</Button>
                        <span className="w-8 text-center font-medium">{bedrooms}</span>
                        <Button variant="outline" size="icon" onClick={() => setBedrooms(bedrooms + 1)} type="button">+</Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Bathrooms</Label>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" onClick={() => setBathrooms(Math.max(1, bathrooms - 1))} type="button">-</Button>
                        <span className="w-8 text-center font-medium">{bathrooms}</span>
                        <Button variant="outline" size="icon" onClick={() => setBathrooms(bathrooms + 1)} type="button">+</Button>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Address</Label>
                    <Input placeholder="123 Main Street" value={address} onChange={e => setAddress(e.target.value)} required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Suburb</Label>
                      <Input placeholder="Sydney" value={suburb} onChange={e => setSuburb(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Postcode</Label>
                      <Input placeholder="2000" value={postcode} onChange={e => setPostcode(e.target.value)} />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div className="flex justify-center">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => date < new Date() || date.getDay() === 0}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Preferred Time</Label>
                    <div className="grid grid-cols-5 gap-2">
                      {timeSlots.map(time => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`px-3 py-2 text-sm rounded-lg border transition-all ${
                            selectedTime === time
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border hover:border-primary/40"
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-3">
                  {extras.map(extra => (
                    <label
                      key={extra.id}
                      className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                        selectedExtras.includes(extra.id)
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/40"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Checkbox
                          checked={selectedExtras.includes(extra.id)}
                          onCheckedChange={(checked) => {
                            setSelectedExtras(prev =>
                              checked ? [...prev, extra.id] : prev.filter(id => id !== extra.id)
                            );
                          }}
                        />
                        <div>
                          <p className="font-medium">{extra.name}</p>
                          <p className="text-sm text-muted-foreground">{extra.description}</p>
                        </div>
                      </div>
                      <span className="font-bold text-primary">+${extra.price}</span>
                    </label>
                  ))}
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input placeholder="John Doe" value={fullName} onChange={e => setFullName(e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone Number</Label>
                    <Input placeholder="0400 000 000" value={phone} onChange={e => setPhone(e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label>Special Notes (optional)</Label>
                    <Input placeholder="Any special instructions..." value={notes} onChange={e => setNotes(e.target.value)} />
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-4">
                  <div className="bg-muted/50 rounded-xl p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Service</span>
                      <span className="font-medium">{selectedServiceData?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Bedrooms / Bathrooms</span>
                      <span className="font-medium">{bedrooms} bed / {bathrooms} bath</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date</span>
                      <span className="font-medium">{selectedDate?.toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Time</span>
                      <span className="font-medium">{selectedTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Address</span>
                      <span className="font-medium">{address}, {suburb} {postcode}</span>
                    </div>
                    {selectedExtras.length > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Extras</span>
                        <span className="font-medium">{selectedExtras.map(id => extras.find(e => e.id === id)?.name).join(", ")}</span>
                      </div>
                    )}
                    <hr className="border-border" />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-primary">${totalPrice.toFixed(2)}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground text-center">
                    By confirming, you agree to our terms of service. Payment will be collected after service completion.
                  </p>
                </div>
              )}

              {/* Price preview */}
              {step < 5 && selectedService && (
                <div className="bg-primary/5 rounded-xl p-3 flex justify-between items-center mt-4">
                  <span className="text-sm text-muted-foreground">Estimated Total</span>
                  <span className="text-lg font-bold text-primary">${totalPrice.toFixed(2)}</span>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between mt-6">
        <Button variant="outline" onClick={() => setStep(s => s - 1)} disabled={step === 0}>
          <ChevronLeft className="h-4 w-4 mr-1" /> Back
        </Button>
        {step < 5 ? (
          <Button onClick={() => setStep(s => s + 1)} disabled={!canProceed()}>
            Next <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        ) : (
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Submitting..." : "Confirm Booking ✓"}
          </Button>
        )}
      </div>
    </div>
  );
}
