import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { studentCombos } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Tag } from 'lucide-react';
import { toast } from 'sonner';

const StudentDeals = () => {
  const { getItemCount } = useCart();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartCount={getItemCount()} />
      
      <main className="flex-1 container px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in-up">
            <Badge className="mb-4 text-lg px-6 py-2 bg-warning text-warning-foreground">
              🎓 Exclusive Student Offers
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Student <span className="text-gradient">Specials</span>!
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Healthy combo deals designed for busy students. Save up to 30% on essential items!
            </p>
          </div>

          {/* Promo Code Banner */}
          <Card className="mb-12 bg-gradient-to-r from-primary/10 to-accent/10 border-2 border-primary/20 animate-bounce-in">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center gap-3 mb-2">
                <Tag className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-bold">Special Promo Code</h3>
              </div>
              <p className="text-muted-foreground mb-3">Use this code at checkout for an extra discount</p>
              <div className="inline-flex items-center gap-2 bg-background px-6 py-3 rounded-lg border-2 border-dashed border-primary">
                <span className="text-3xl font-bold text-gradient">STUDENT10</span>
              </div>
            </CardContent>
          </Card>

          {/* Combo Deals */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {studentCombos.map((combo, index) => (
              <Card
                key={combo.id}
                className="overflow-hidden hover-lift animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={combo.image}
                    alt={combo.name}
                    className="h-full w-full object-cover"
                  />
                  <Badge className="absolute top-4 right-4 bg-secondary text-secondary-foreground text-lg px-4 py-2">
                    Save Rs. {combo.originalPrice - combo.price}
                  </Badge>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{combo.name}</h3>
                  <p className="text-muted-foreground mb-4">{combo.description}</p>
                  
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-muted-foreground mb-2">
                      Includes:
                    </p>
                    <ul className="space-y-1">
                      {combo.items.map((item, i) => (
                        <li key={i} className="text-sm flex items-center gap-2">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-bold text-primary">
                      Rs. {combo.price}
                    </span>
                    <span className="text-xl text-muted-foreground line-through">
                      Rs. {combo.originalPrice}
                    </span>
                  </div>
                </CardContent>

                <CardFooter className="p-6 pt-0">
                  <Button
                    className="w-full gradient-primary text-lg py-6"
                    onClick={() => {
                      toast.success('Combo added to cart!', {
                        description: combo.name,
                      });
                    }}
                  >
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Add Combo to Cart
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* Additional Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <Card className="text-center p-6 border-border/50 hover-lift">
              <div className="text-4xl mb-3">💰</div>
              <h3 className="font-bold mb-2">Save More</h3>
              <p className="text-sm text-muted-foreground">
                Up to 30% off on combo deals
              </p>
            </Card>
            <Card className="text-center p-6 border-border/50 hover-lift">
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="font-bold mb-2">Quick Pickup</h3>
              <p className="text-sm text-muted-foreground">
                Ready in 1 hr at University Main Gate
              </p>
            </Card>
            <Card className="text-center p-6 border-border/50 hover-lift">
              <div className="text-4xl mb-3">🎓</div>
              <h3 className="font-bold mb-2">Student Verified</h3>
              <p className="text-sm text-muted-foreground">
                Designed specifically for students
              </p>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default StudentDeals;
