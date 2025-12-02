import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CategoryCard from '@/components/CategoryCard';
import Footer from '@/components/Footer';
import { useCart } from '@/contexts/CartContext';
import appleImg from '@/assets/apple-red.jpg';
import lettuceImg from '@/assets/lettuce.jpg';
import almondsImg from '@/assets/almonds.jpg';
import studentDealImg from '@/assets/student-deal.jpg';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp } from 'lucide-react';

const Index = () => {
  const { getItemCount } = useCart();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartCount={getItemCount()} />
      
      <Hero />

      <main className="flex-1 container px-4 py-12">
        {/* Categories Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Shop by <span className="text-gradient">Category</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Handpicked fresh items from Imtiaz Super Market
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <CategoryCard
              title="Fresh Fruits 🍎"
              description="Sweet, juicy, and packed with vitamins"
              image={appleImg}
              link="/shop?category=fruits"
              gradient="bg-gradient-to-br from-secondary/60 to-accent/60"
            />
            <CategoryCard
              title="Salad Greens 🥗"
              description="Crisp, fresh vegetables for healthy meals"
              image={lettuceImg}
              link="/shop?category=salad"
              gradient="bg-gradient-to-br from-primary/60 to-success/60"
            />
            <CategoryCard
              title="Dry Fruits 🌰"
              description="Premium quality nuts for brain power"
              image={almondsImg}
              link="/shop?category=dryfruits"
              gradient="bg-gradient-to-br from-accent/60 to-warning/60"
            />
          </div>
        </section>

        {/* Student Deal Banner */}
        <section className="mb-20">
          <Card className="relative overflow-hidden border-2 border-warning/30 hover-lift">
            <div className="absolute inset-0 bg-gradient-to-r from-warning/20 to-accent/20" />
            <CardContent className="relative p-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="p-8 md:p-12">
                  <div className="inline-block bg-warning text-warning-foreground px-4 py-2 rounded-full text-sm font-bold mb-4 animate-bounce-in">
                    🎓 STUDENT SPECIAL
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Combo Meals Starting at{' '}
                    <span className="text-gradient">Rs. 249</span>
                  </h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    Brain-boosting combos designed for exam season. Save up to 30%!
                  </p>
                  <a href="/deals" className="inline-block">
                    <div className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
                      View All Deals →
                    </div>
                  </a>
                </div>
                <div className="relative h-64 md:h-full">
                  <img
                    src={studentDealImg}
                    alt="Student studying with healthy snacks"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Stats Section */}
        <section className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <Card className="border-border/50 hover-lift">
              <CardContent className="p-6">
                <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-3xl font-bold text-primary mb-1">500+</div>
                <div className="text-sm text-muted-foreground">Daily Customers</div>
              </CardContent>
            </Card>
            <Card className="border-border/50 hover-lift">
              <CardContent className="p-6">
                <div className="text-4xl mb-2">⚡</div>
                <div className="text-3xl font-bold text-primary mb-1">1 hr</div>
                <div className="text-sm text-muted-foreground">Quick Pickup</div>
              </CardContent>
            </Card>
            <Card className="border-border/50 hover-lift">
              <CardContent className="p-6">
                <div className="text-4xl mb-2">💰</div>
                <div className="text-3xl font-bold text-primary mb-1">10%</div>
                <div className="text-sm text-muted-foreground">Student Discount</div>
              </CardContent>
            </Card>
            <Card className="border-border/50 hover-lift">
              <CardContent className="p-6">
                <div className="text-4xl mb-2">🎓</div>
                <div className="text-3xl font-bold text-primary mb-1">100%</div>
                <div className="text-sm text-muted-foreground">Student-Friendly</div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
