import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Minus, Plus, Trash2, ShoppingBag, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getTotal, getItemCount, clearCart } = useCart();

  const handleCheckout = () => {
    const total = getTotal();
    const itemsList = cart
      .map((item) => `${item.name} x${item.quantity} (Rs. ${item.price}/${item.unit})`)
      .join('%0A');
    
    const message = `Hi! I want to place an order:%0A%0A${itemsList}%0A%0ATotal: Rs. ${total}%0A%0APickup at Imtiaz Mall in 30 minutes.`;
    
    window.open(`https://wa.me/923001234567?text=${message}`, '_blank');
    
    toast.success('Order sent via WhatsApp!', {
      description: 'We will confirm your order shortly.',
    });
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar cartCount={getItemCount()} />
        
        <main className="flex-1 container px-4 py-20">
          <div className="max-w-2xl mx-auto text-center">
            <ShoppingBag className="h-24 w-24 mx-auto text-muted-foreground mb-6" />
            <h2 className="text-3xl font-bold mb-4">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8">
              Add some fresh products to your cart and get them in 30 minutes!
            </p>
            <Link to="/shop">
              <Button size="lg" className="gradient-primary">
                Start Shopping
              </Button>
            </Link>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartCount={getItemCount()} />
      
      <main className="flex-1 container px-4 py-12">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <Card key={item.id} className="border-border/50">
                  <CardContent className="p-4 flex gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        Rs. {item.price}/{item.unit}
                        {item.studentDiscount && (
                          <span className="ml-2 text-warning">
                            (-{item.studentDiscount}% Student)
                          </span>
                        )}
                      </p>
                      <div className="flex items-center gap-3 mt-3">
                        <div className="flex items-center gap-2 border border-border rounded-md">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <Input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                            className="w-16 h-8 text-center border-0 focus-visible:ring-0"
                          />
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive"
                          onClick={() => {
                            removeFromCart(item.id);
                            toast.success('Item removed from cart');
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-primary">
                        Rs.{' '}
                        {(item.studentDiscount
                          ? item.price - (item.price * item.studentDiscount) / 100
                          : item.price) * item.quantity}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24 border-border/50">
                <CardContent className="p-6 space-y-6">
                  <div>
                    <h3 className="text-xl font-bold mb-4">Order Summary</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          Items ({getItemCount()})
                        </span>
                        <span>Rs. {getTotal()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Pickup Fee</span>
                        <span className="text-success font-medium">FREE</span>
                      </div>
                      <div className="border-t border-border pt-3 flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span className="text-primary">Rs. {getTotal()}</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    className="w-full gradient-primary text-lg py-6"
                    onClick={handleCheckout}
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Checkout via WhatsApp
                  </Button>

                  <div className="text-center text-sm text-muted-foreground">
                    <p>✅ Ready for pickup in 30 minutes</p>
                    <p>📍 Imtiaz Super Market, Faisalabad Mall</p>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      clearCart();
                      toast.success('Cart cleared');
                    }}
                  >
                    Clear Cart
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Cart;
