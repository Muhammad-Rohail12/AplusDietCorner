import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import heroBanner from '@/assets/hero-banner.jpg';

const Hero = () => {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBanner})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-2xl animate-float" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-secondary/10 rounded-full blur-2xl animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-accent/10 rounded-full blur-xl animate-float" style={{ animationDelay: '0.5s' }} />

      {/* Content */}
      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-3xl space-y-6 animate-fade-in-up">
          <div className="inline-block">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary ring-1 ring-inset ring-primary/20 animate-bounce-in">
              🎓 Student-Friendly Pricing
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Fresh <span className="text-primary">Fruits</span>,{' '}
            <span className="text-success">Salad</span> &{' '}
            <span className="text-accent">Dry Fruits</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl">
            Quick pickup at <span className="font-semibold text-foreground">FAST University Campus</span> in just{' '}
            <span className="text-primary font-bold">7 pm</span>! Perfect for hostel students.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link to="/shop">
              <Button size="lg" className="gradient-primary hover:opacity-90 text-lg px-8 shadow-glow">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/deals">
              <Button size="lg" variant="outline" className="text-lg px-8 border-2 hover-lift">
                View Student Deals 🎉
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-8 pt-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-success animate-pulse" />
              <span className="text-muted-foreground">Fresh Daily</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-warning animate-pulse" style={{ animationDelay: '0.5s' }} />
              <span className="text-muted-foreground">10% Student Discount</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-info animate-pulse" style={{ animationDelay: '1s' }} />
              <span className="text-muted-foreground">Quick Pickup</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
