import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCart } from '@/contexts/CartContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MessageCircle, Instagram, Mail, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  const { getItemCount } = useCart();

  const contactMethods = [
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: '+92 300 1234567',
      link: 'https://wa.me/923001234567',
      color: 'text-success',
    },
    {
      icon: Instagram,
      title: 'Instagram',
      value: '@apdietcorner',
      link: 'https://instagram.com/apdietcorner',
      color: 'text-accent',
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'hello@apdietcorner.com',
      link: 'mailto:hello@apdietcorner.com',
      color: 'text-primary',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartCount={getItemCount()} />
      
      <main className="flex-1 container px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Get in <span className="text-gradient">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              We're here to help! Reach out to us anytime.
            </p>
          </div>

          {/* Contact Methods */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {contactMethods.map((method, index) => (
              <a
                key={index}
                href={method.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Card className="border-border/50 hover-lift h-full">
                  <CardContent className="p-6 text-center">
                    <method.icon className={`h-12 w-12 mx-auto mb-4 ${method.color}`} />
                    <h3 className="font-bold text-lg mb-2">{method.title}</h3>
                    <p className="text-sm text-muted-foreground">{method.value}</p>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>

          {/* Location & Hours */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <Card className="border-border/50 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <MapPin className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-xl mb-3">Location</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      FAST University Campus
                      <br />
                      Main Gate Entrance
                      <br />
                      Faisalabad, Punjab, Pakistan
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Clock className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-xl mb-3">Pickup Hours</h3>
                    <div className="space-y-2 text-muted-foreground">
                      <p>Monday - Saturday</p>
                      <p className="text-foreground font-semibold">12:00 AM - 3:00 PM</p>
                      <p className="text-sm">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-2 border-primary/20 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <CardContent className="p-8 text-center space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-2">Ready to Order?</h3>
                <p className="text-muted-foreground">
                  Start shopping now and pickup your fresh produce in 1 hr!
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="gradient-primary"
                  onClick={() => window.location.href = '/shop'}
                >
                  Browse Products
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="hover-lift"
                  onClick={() => window.open('https://wa.me/923001234567', '_blank')}
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Chat on WhatsApp
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* FAQ Preview */}
          <div className="mt-12 space-y-4">
            <h2 className="text-2xl font-bold text-center mb-6">Quick Questions?</h2>
            <Card className="border-border/50">
              <CardContent className="p-6">
                <h4 className="font-semibold mb-2">How long does pickup take?</h4>
                <p className="text-sm text-muted-foreground">
                  Your order will be ready in approximately 1 hr after confirmation.
                </p>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="p-6">
                <h4 className="font-semibold mb-2">Do you offer delivery?</h4>
                <p className="text-sm text-muted-foreground">
                  Currently, we only offer free pickup service at Uni Main Gate to keep prices student-friendly.
                </p>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="p-6">
                <h4 className="font-semibold mb-2">How do I get the student discount?</h4>
                <p className="text-sm text-muted-foreground">
                  Student discount is automatically applied to eligible items! Use promo code STUDENT10 for extra savings.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
