import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { BarChart3, Users, CalendarDays, DollarSign, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AdminPanel() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [profiles, setProfiles] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    const [b, p, s] = await Promise.all([
      supabase.from("bookings").select("*, services(name), profiles!bookings_user_id_fkey(full_name, phone)").order("created_at", { ascending: false }),
      supabase.from("profiles").select("*").order("created_at", { ascending: false }),
      supabase.from("services").select("*").order("name"),
    ]);
    if (b.data) setBookings(b.data);
    if (p.data) setProfiles(p.data);
    if (s.data) setServices(s.data);
    setLoading(false);
  };

  const updateBookingStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("bookings").update({ status: status as any }).eq("id", id);
    if (error) toast.error("Failed to update");
    else {
      toast.success("Status updated");
      setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
    }
  };

  const totalRevenue = bookings.filter(b => b.status === "completed").reduce((s, b) => s + b.total_price, 0);
  const pendingCount = bookings.filter(b => b.status === "pending").length;
  const completedCount = bookings.filter(b => b.status === "completed").length;

  const statusColor: Record<string, string> = {
    pending: "bg-yellow-500/10 text-yellow-600",
    confirmed: "bg-blue-500/10 text-blue-600",
    in_progress: "bg-purple-500/10 text-purple-600",
    completed: "bg-green-500/10 text-green-600",
    cancelled: "bg-red-500/10 text-red-600",
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-28 pb-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-heading font-bold">Admin Panel</h1>
              <p className="text-muted-foreground">Manage your cleaning business</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Total Bookings", value: bookings.length, icon: CalendarDays, color: "text-blue-500" },
              { label: "Revenue", value: `$${totalRevenue.toFixed(0)}`, icon: DollarSign, color: "text-green-500" },
              { label: "Pending", value: pendingCount, icon: BarChart3, color: "text-yellow-500" },
              { label: "Customers", value: profiles.length, icon: Users, color: "text-purple-500" },
            ].map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <Card className="glass">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <div className={`h-10 w-10 rounded-lg bg-muted flex items-center justify-center`}>
                        <stat.icon className={`h-5 w-5 ${stat.color}`} />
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

          <Tabs defaultValue="bookings">
            <TabsList className="mb-4">
              <TabsTrigger value="bookings">Bookings</TabsTrigger>
              <TabsTrigger value="customers">Customers</TabsTrigger>
              <TabsTrigger value="services">Services</TabsTrigger>
            </TabsList>

            <TabsContent value="bookings">
              <Card className="glass">
                <CardHeader>
                  <CardTitle className="font-heading">All Bookings</CardTitle>
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <div className="flex justify-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Customer</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Service</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Date</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Address</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Price</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Status</th>
                            <th className="text-left py-3 px-2 font-medium text-muted-foreground">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {bookings.map(booking => (
                            <tr key={booking.id} className="border-b border-border/50 hover:bg-muted/30">
                              <td className="py-3 px-2">{booking.profiles?.full_name || "N/A"}</td>
                              <td className="py-3 px-2">{booking.services?.name}</td>
                              <td className="py-3 px-2">{booking.scheduled_date} {booking.scheduled_time}</td>
                              <td className="py-3 px-2">{booking.address}</td>
                              <td className="py-3 px-2 font-medium">${booking.total_price}</td>
                              <td className="py-3 px-2">
                                <Badge className={statusColor[booking.status] || ""}>{booking.status}</Badge>
                              </td>
                              <td className="py-3 px-2">
                                <Select value={booking.status} onValueChange={(val) => updateBookingStatus(booking.id, val)}>
                                  <SelectTrigger className="w-32 h-8">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="pending">Pending</SelectItem>
                                    <SelectItem value="confirmed">Confirmed</SelectItem>
                                    <SelectItem value="in_progress">In Progress</SelectItem>
                                    <SelectItem value="completed">Completed</SelectItem>
                                    <SelectItem value="cancelled">Cancelled</SelectItem>
                                  </SelectContent>
                                </Select>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="customers">
              <Card className="glass">
                <CardHeader>
                  <CardTitle className="font-heading">Customers</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-3 px-2 font-medium text-muted-foreground">Name</th>
                          <th className="text-left py-3 px-2 font-medium text-muted-foreground">Phone</th>
                          <th className="text-left py-3 px-2 font-medium text-muted-foreground">Joined</th>
                        </tr>
                      </thead>
                      <tbody>
                        {profiles.map(p => (
                          <tr key={p.id} className="border-b border-border/50 hover:bg-muted/30">
                            <td className="py-3 px-2">{p.full_name || "N/A"}</td>
                            <td className="py-3 px-2">{p.phone || "N/A"}</td>
                            <td className="py-3 px-2">{new Date(p.created_at).toLocaleDateString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="services">
              <Card className="glass">
                <CardHeader>
                  <CardTitle className="font-heading">Services & Pricing</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {services.map(service => (
                      <div key={service.id} className="flex items-center justify-between p-4 rounded-xl border border-border/50">
                        <div>
                          <p className="font-medium">{service.name}</p>
                          <p className="text-sm text-muted-foreground">{service.category} • {service.is_active ? "Active" : "Inactive"}</p>
                        </div>
                        <span className="text-lg font-bold text-primary">${service.base_price}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      <Footer />
    </div>
  );
}
