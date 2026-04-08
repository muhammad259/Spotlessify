import { Navbar } from "@/components/Navbar";
import { BookingWizard } from "@/components/BookingWizard";
import { Footer } from "@/components/Footer";

export default function BookingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-28 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-heading font-bold text-center mb-2">Book Your Clean</h1>
          <p className="text-muted-foreground text-center mb-8">Complete the steps below to schedule your cleaning service</p>
          <BookingWizard />
        </div>
      </div>
      <Footer />
    </div>
  );
}
