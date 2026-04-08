import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useNavigate } from "react-router-dom";
import { CalendarDays, Clock, MapPin, DollarSign, Plus, LogOut, Settings, User } from "lucide-react";
import { toast } from "sonner";

interface Booking {
  id: string;
  status: string;
  bedrooms: number;
  bathrooms: number;
  address: string;
  suburb: string | null;
  scheduled_date: string;
  scheduled_time: string;
  total_price: number;
  created_at: string;
  services: { name: string } | null;
}

export default function Dashboard() {
  const { user, signOut, userRole } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      const [bookingsRes, profileRes] = await Promise.all([
        supabase
          .from("bookings")
          .select("*, services(name)")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false }),
        supabase.from("profiles").select("*").eq("user_id", user.id).maybeSingle(),
      ]);
      if (bookingsRes.data) setBookings(bookingsRes.data as any);
      if (profileRes.data) setProfile(profileRes.data);
      setLoading(false);
    };
    fetchData();
  }, [user]);

  const handleCancel = async (bookingId: string) => {
    const { error } = await supabase
      .from("bookings")
      .update({ status: "cancelled" as any })
      .eq("id", bookingId);
    if (error) {
      toast.error("Failed to cancel booking");
    } else {
      toast.success("Booking cancelled");
      setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: "cancelled" } : b));
    }
  };

  const statusColor: Record<string, string> = {
    pending: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
    confirmed: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    in_progress: "bg-purple-500/10 text-purple-600 border-purple-500/20",
    completed: "bg-green-500/10 text-green-600 border-green-500/20",
    cancelled: "bg-red-500/10 text-red-600 border-red-500/20",
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-28 pb-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-heading font-bold">My Dashboard</h1>
              <p className="text-muted-foreground">Welcome, {profile?.full_name || user?.email}</p>
            </div>
            <div className="flex gap-2">
              {userRole === "admin" && (
                <Button variant="outline" onClick={() => navigate("/admin")}>
                  <Settings className="h-4 w-4 mr-1" /> Admin Panel
                </Button>
              )}
              <Button variant="outline" onClick={() => navigate("/booking")}>
                <Plus className="h-4 w-4 mr-1" /> New Booking
              </Button>
              <Button variant="ghost" onClick={() => { signOut(); navigate("/"); }}>
                <LogOut className="h-4 w-4 mr-1" /> Sign Out
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Total Bookings", value: bookings.length, icon: CalendarDays },
              { label: "Active", value: bookings.filter(b => ["pending", "confirmed", "in_progress"].includes(b.status)).length, icon: Clock },
              { label: "Completed", value: bookings.filter(b => b.status === "completed").length, icon: MapPin },
              { label: "Total Spent", value: `$${bookings.filter(b => b.status !== "cancelled").reduce((s, b) => s + b.total_price, 0).toFixed(0)}`, icon: DollarSign },
            ].map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <Card className="glass">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <stat.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <p className="text-2xl font-bold">{stat.value}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Bookings */}
          <Card className="glass">
            <CardHeader>
              <CardTitle className="font-heading">My Bookings</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
                </div>
              ) : bookings.length === 0 ? (
                <div className="text-center py-12">
                  <CalendarDays className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground mb-4">No bookings yet</p>
                  <Button onClick={() => navigate("/booking")}>Book Your First Clean</Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {bookings.map((booking, i) => (
                    <motion.div
                      key={booking.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center justify-between p-4 rounded-xl border border-border/50 hover:border-primary/20 transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div>
                          <p className="font-medium">{(booking as any).services?.name ?? "Service"}</p>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                            <span className="flex items-center gap-1">
                              <CalendarDays className="h-3 w-3" /> {booking.scheduled_date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" /> {booking.scheduled_time}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" /> {booking.address}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-bold">${booking.total_price}</span>
                        <Badge className={statusColor[booking.status] || ""}>{booking.status}</Badge>
                        {booking.status === "pending" && (
                          <Button variant="ghost" size="sm" onClick={() => handleCancel(booking.id)} className="text-destructive">
                            Cancel
                          </Button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
}
