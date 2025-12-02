import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCart } from '@/contexts/CartContext';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Leaf, Clock, Users } from 'lucide-react';

const About = () => {
  const { getItemCount } = useCart();

  const values = [
    {
      icon: Leaf,
      title: 'Fresh Daily',
      description: 'We source the freshest fruits and vegetables daily for FAST University students.',
    },
    {
      icon: Clock,
      title: 'Quick Service',
      description: 'Your order is ready for pickup in just 1 hr After Uni Time. Perfect for busy students!',
    },
    {
      icon: Heart,
      title: 'Student-Friendly',
      description: 'Affordable prices with special student discounts on all items.',
    },
    {
      icon: Users,
      title: 'Built for Students',
      description: 'Created by students who understand the need for quick, healthy, and affordable food.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartCount={getItemCount()} />
      
      <main className="flex-1 container px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="text-gradient">A+ Diet Corner</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Your trusted source for fresh, healthy, and affordable produce in Faisalabad
            </p>
          </div>

          {/* Story */}
          <Card className="mb-12 border-border/50 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  A+ Diet Corner was born out of a simple need: FAST University students
                  wanted access to fresh, healthy food without the hassle of long shopping trips
                  or expensive delivery fees.
                </p>
                <p>
                  We bring you the freshest fruits, vegetables, and dry fruits right to FAST University campus.
                  Every item is carefully selected and ready for quick pickup at the main gate, so you can
                  focus on your studies while we handle your healthy eating needs.
                </p>
                <p className="text-foreground font-medium">
                  Built for FAST students, by students - we understand hostel life! 🎓
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {values.map((value, index) => (
              <Card
                key={index}
                className="border-border/50 hover-lift animate-fade-in-up"
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <value.icon className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Stats */}
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-2 border-primary/20 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">500+</div>
                  <div className="text-muted-foreground">Students Served Daily</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">1 hr After Uni time</div>
                  <div className="text-muted-foreground">Average Pickup Time</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">10%</div>
                  <div className="text-muted-foreground">Student Discount</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
