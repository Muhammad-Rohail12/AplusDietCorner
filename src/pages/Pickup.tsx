import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCart } from '@/contexts/CartContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, MapPin, MessageCircle, Navigation } from 'lucide-react';

const Pickup = () => {
  const { getItemCount } = useCart();

  const pickupSlots = [
    '12:00 PM - 1:30 PM',
    '5:00 PM - 6:00 PM',
    '7:00 PM - 7:30 PM',
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartCount={getItemCount()} />
      
      <main className="flex-1 container px-4 py-12">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Pickup</span> Location
            </h1>
            <p className="text-xl text-muted-foreground">
              Quick pickup right at University Main Gate for hostel students
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Map */}
            <Card className="overflow-hidden animate-fade-in-up">
              <CardContent className="p-0">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.346819399157!2d73.05874631512153!3d31.472450781381534!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x392242c2e6b6e6e7%3A0x7b1b1e7e7b1b1e7e!2sFAST%20University%20Faisalabad!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-[400px]"
                  title="FAST University Pickup Location"
                />
              </CardContent>
            </Card>

            {/* Details */}
            <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              {/* Address Card */}
              <Card className="border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-lg mb-2">Pickup Address</h3>
                      <p className="text-muted-foreground">
                       University Campus
                                <br />
                        Main Gate Entrance
                        <br />
                        Faisalabad, Pakistan
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Timing Card */}
              <Card className="border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Clock className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-3">Pickup Slots</h3>
                      <div className="grid grid-cols-2 gap-2">
                        {pickupSlots.map((slot) => (
                          <div
                            key={slot}
                            className="text-sm bg-muted px-3 py-2 rounded-md text-center"
                          >
                            {slot}
                          </div>
                        ))}
                      </div>
                      <p className="text-sm text-primary font-medium mt-3">
                        ⚡ Your order will be ready in 1 hr!
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Button
                  className="w-full gradient-primary text-lg py-6"
                  onClick={() => {
                    window.open('https://www.google.com/maps/dir/?api=1&destination=FAST+University+Faisalabad', '_blank');
                  }}
                >
                  <Navigation className="mr-2 h-5 w-5" />
                  Get Directions
                </Button>
                <Button
                  variant="outline"
                  className="w-full text-lg py-6 hover-lift"
                  onClick={() => {
                    window.open('https://wa.me/923001234567?text=Hi! I want to confirm my pickup time.', '_blank');
                  }}
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Chat on WhatsApp
                </Button>
              </div>

              {/* Info */}
              <div className="bg-muted/50 rounded-lg p-4 text-sm">
                <p className="text-muted-foreground">
                  <strong className="text-foreground">Note:</strong> Free pickup service. No delivery charges.
                  Please bring your order confirmation when collecting your items.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Pickup;
