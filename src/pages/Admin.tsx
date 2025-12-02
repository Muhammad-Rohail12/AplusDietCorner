import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCart } from '@/contexts/CartContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Edit, Trash2, Lock, Package, DollarSign, ShoppingCart, LogOut } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import type { Database } from '@/integrations/supabase/types';

type ProductCategory = Database['public']['Enums']['product_category'];
type OrderStatus = Database['public']['Enums']['order_status'];

interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  category: ProductCategory;
  student_discount: number;
  image_path: string;
}

interface Deal {
  id: string;
  name: string;
  description: string;
  price: number;
  original_price: number;
  items: string;
  image_path: string | null;
}

interface Order {
  id: string;
  customer_name: string;
  customer_phone: string;
  items: any;
  total_amount: number;
  status: OrderStatus;
  pickup_time: string;
  created_at: string;
}

const Admin = () => {
  const { getItemCount } = useCart();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState<any>(null);

  // Products state
  const [products, setProducts] = useState<Product[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    unit: '',
    category: 'fruits' as ProductCategory,
    student_discount: '10',
    image_path: '',
  });

  // Deals state
  const [deals, setDeals] = useState<Deal[]>([]);
  const [editingDeal, setEditingDeal] = useState<Deal | null>(null);
  const [newDeal, setNewDeal] = useState({
    name: '',
    description: '',
    price: '',
    original_price: '',
    items: '',
    image_path: '/src/assets/student-deal.jpg',
  });

  // Orders state
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    checkAdminStatus();
  }, []);

  const checkAdminStatus = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate('/');
        return;
      }

      setUser(user);

      // Check if user has admin role
      const { data: hasAdminRole } = await supabase.rpc('has_role', {
        _user_id: user.id,
        _role: 'admin'
      });

      if (!hasAdminRole) {
        toast.error('Access denied. Admin privileges required.');
        navigate('/');
        return;
      }

      setIsAdmin(true);
      loadData();
    } catch (error) {
      console.error('Error checking admin status:', error);
      navigate('/');
    } finally {
      setIsLoading(false);
    }
  };

  const loadData = async () => {
    await Promise.all([
      loadProducts(),
      loadDeals(),
      loadOrders()
    ]);
  };

  const loadProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('name');

    if (error) {
      toast.error('Failed to load products');
      return;
    }

    setProducts(data || []);
  };

  const loadDeals = async () => {
    const { data, error } = await supabase
      .from('student_deals')
      .select('*')
      .order('name');

    if (error) {
      toast.error('Failed to load deals');
      return;
    }

    setDeals(data || []);
  };

  const loadOrders = async () => {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      toast.error('Failed to load orders');
      return;
    }

    setOrders(data || []);
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from('products').insert([{
      name: newProduct.name,
      price: parseFloat(newProduct.price),
      unit: newProduct.unit,
      category: newProduct.category,
      student_discount: parseInt(newProduct.student_discount),
      image_path: newProduct.image_path,
    }]);

    if (error) {
      toast.error('Failed to add product');
      return;
    }

    toast.success('Product added successfully!');
    setNewProduct({ name: '', price: '', unit: '', category: 'fruits' as ProductCategory, student_discount: '10', image_path: '' });
    loadProducts();
  };

  const handleUpdateProduct = async () => {
    if (!editingProduct) return;

    const { error } = await supabase
      .from('products')
      .update({
        name: editingProduct.name,
        price: editingProduct.price,
        unit: editingProduct.unit,
        category: editingProduct.category,
        student_discount: editingProduct.student_discount,
        image_path: editingProduct.image_path,
      })
      .eq('id', editingProduct.id);

    if (error) {
      toast.error('Failed to update product');
      return;
    }

    toast.success('Product updated successfully!');
    setEditingProduct(null);
    loadProducts();
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (error) {
      toast.error('Failed to delete product');
      return;
    }

    toast.success('Product deleted successfully!');
    loadProducts();
  };

  const handleAddDeal = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from('student_deals').insert([{
      name: newDeal.name,
      description: newDeal.description,
      price: parseFloat(newDeal.price),
      original_price: parseFloat(newDeal.original_price),
      items: newDeal.items,
      image_path: newDeal.image_path,
    }]);

    if (error) {
      toast.error('Failed to add deal');
      return;
    }

    toast.success('Deal added successfully!');
    setNewDeal({ name: '', description: '', price: '', original_price: '', items: '', image_path: '/src/assets/student-deal.jpg' });
    loadDeals();
  };

  const handleUpdateDeal = async () => {
    if (!editingDeal) return;

    const { error } = await supabase
      .from('student_deals')
      .update({
        name: editingDeal.name,
        description: editingDeal.description,
        price: editingDeal.price,
        original_price: editingDeal.original_price,
        items: editingDeal.items,
        image_path: editingDeal.image_path,
      })
      .eq('id', editingDeal.id);

    if (error) {
      toast.error('Failed to update deal');
      return;
    }

    toast.success('Deal updated successfully!');
    setEditingDeal(null);
    loadDeals();
  };

  const handleDeleteDeal = async (id: string) => {
    if (!confirm('Are you sure you want to delete this deal?')) return;

    const { error } = await supabase
      .from('student_deals')
      .delete()
      .eq('id', id);

    if (error) {
      toast.error('Failed to delete deal');
      return;
    }

    toast.success('Deal deleted successfully!');
    loadDeals();
  };

  const handleUpdateOrderStatus = async (orderId: string, newStatus: OrderStatus) => {
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', orderId);

    if (error) {
      toast.error('Failed to update order status');
      return;
    }

    toast.success('Order status updated!');
    loadOrders();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Lock className="h-12 w-12 mx-auto mb-4 text-muted-foreground animate-pulse" />
          <p className="text-muted-foreground">Checking access...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartCount={getItemCount()} />
      
      <main className="flex-1 container px-4 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-12 animate-fade-in-up">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">
                Admin <span className="text-gradient">Dashboard</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Manage products, deals, and orders
              </p>
            </div>
            <Button onClick={handleLogout} variant="outline" className="hover-lift">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>

          <Tabs defaultValue="products" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="products">
                <Package className="mr-2 h-4 w-4" />
                Products
              </TabsTrigger>
              <TabsTrigger value="deals">
                <DollarSign className="mr-2 h-4 w-4" />
                Deals
              </TabsTrigger>
              <TabsTrigger value="orders">
                <ShoppingCart className="mr-2 h-4 w-4" />
                Orders
              </TabsTrigger>
            </TabsList>

            {/* Products Tab */}
            <TabsContent value="products" className="space-y-6">
              {/* Add Product Form */}
              <Card className="animate-fade-in-up">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Add New Product
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="product-name">Product Name</Label>
                      <Input
                        id="product-name"
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                        placeholder="e.g., Fresh Mango"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="price">Price (Rs.)</Label>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        value={newProduct.price}
                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                        placeholder="350"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="unit">Unit</Label>
                      <Input
                        id="unit"
                        value={newProduct.unit}
                        onChange={(e) => setNewProduct({ ...newProduct, unit: e.target.value })}
                        placeholder="kg"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="category">Category</Label>
                      <Select
                        value={newProduct.category}
                        onValueChange={(value) => setNewProduct({ ...newProduct, category: value as ProductCategory })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="fruits">Fresh Fruits</SelectItem>
                          <SelectItem value="salad">Salad Greens</SelectItem>
                          <SelectItem value="dryfruits">Dry Fruits</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="discount">Student Discount (%)</Label>
                      <Input
                        id="discount"
                        type="number"
                        value={newProduct.student_discount}
                        onChange={(e) => setNewProduct({ ...newProduct, student_discount: e.target.value })}
                        placeholder="10"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="image">Image Path</Label>
                      <Input
                        id="image"
                        value={newProduct.image_path}
                        onChange={(e) => setNewProduct({ ...newProduct, image_path: e.target.value })}
                        placeholder="/src/assets/product.jpg"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Button type="submit" className="w-full gradient-primary">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Product
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>

              {/* Existing Products */}
              <Card>
                <CardHeader>
                  <CardTitle>Manage Products ({products.length})</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {products.map((product) => (
                      <div key={product.id} className="flex items-center justify-between p-4 border rounded-lg hover:border-primary transition-colors">
                        {editingProduct?.id === product.id ? (
                          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Input
                              value={editingProduct.name}
                              onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                              placeholder="Name"
                            />
                            <Input
                              type="number"
                              step="0.01"
                              value={editingProduct.price}
                              onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) })}
                              placeholder="Price"
                            />
                            <div className="flex gap-2">
                              <Button onClick={handleUpdateProduct} size="sm" className="gradient-primary">
                                Save
                              </Button>
                              <Button onClick={() => setEditingProduct(null)} size="sm" variant="outline">
                                Cancel
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="flex-1">
                              <h3 className="font-semibold">{product.name}</h3>
                              <p className="text-sm text-muted-foreground">
                                Rs. {product.price}/{product.unit} • {product.category} • {product.student_discount}% student discount
                              </p>
                            </div>
                            <div className="flex gap-2">
                              <Button onClick={() => setEditingProduct(product)} size="sm" variant="outline">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button onClick={() => handleDeleteProduct(product.id)} size="sm" variant="outline">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                    {products.length === 0 && (
                      <p className="text-center text-muted-foreground py-8">No products yet. Add your first product above!</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Deals Tab */}
            <TabsContent value="deals" className="space-y-6">
              {/* Add Deal Form */}
              <Card className="animate-fade-in-up">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Create Student Deal
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddDeal} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="deal-name">Deal Name</Label>
                      <Input
                        id="deal-name"
                        value={newDeal.name}
                        onChange={(e) => setNewDeal({ ...newDeal, name: e.target.value })}
                        placeholder="e.g., Study Power Pack"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Input
                        id="description"
                        value={newDeal.description}
                        onChange={(e) => setNewDeal({ ...newDeal, description: e.target.value })}
                        placeholder="Perfect for late night studies"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="deal-price">Deal Price (Rs.)</Label>
                      <Input
                        id="deal-price"
                        type="number"
                        step="0.01"
                        value={newDeal.price}
                        onChange={(e) => setNewDeal({ ...newDeal, price: e.target.value })}
                        placeholder="299"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="original-price">Original Price (Rs.)</Label>
                      <Input
                        id="original-price"
                        type="number"
                        step="0.01"
                        value={newDeal.original_price}
                        onChange={(e) => setNewDeal({ ...newDeal, original_price: e.target.value })}
                        placeholder="450"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Label htmlFor="items">Items (comma-separated)</Label>
                      <Textarea
                        id="items"
                        value={newDeal.items}
                        onChange={(e) => setNewDeal({ ...newDeal, items: e.target.value })}
                        placeholder="Almonds 250g, Dates 200g, Banana 6pcs"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Button type="submit" className="w-full gradient-primary">
                        <Plus className="mr-2 h-4 w-4" />
                        Create Deal
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>

              {/* Existing Deals */}
              <Card>
                <CardHeader>
                  <CardTitle>Manage Deals ({deals.length})</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {deals.map((deal) => (
                      <div key={deal.id} className="flex items-center justify-between p-4 border rounded-lg hover:border-primary transition-colors">
                        {editingDeal?.id === deal.id ? (
                          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Input
                              value={editingDeal.name}
                              onChange={(e) => setEditingDeal({ ...editingDeal, name: e.target.value })}
                              placeholder="Name"
                            />
                            <Input
                              type="number"
                              step="0.01"
                              value={editingDeal.price}
                              onChange={(e) => setEditingDeal({ ...editingDeal, price: parseFloat(e.target.value) })}
                              placeholder="Price"
                            />
                            <div className="flex gap-2">
                              <Button onClick={handleUpdateDeal} size="sm" className="gradient-primary">
                                Save
                              </Button>
                              <Button onClick={() => setEditingDeal(null)} size="sm" variant="outline">
                                Cancel
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="flex-1">
                              <h3 className="font-semibold">{deal.name}</h3>
                              <p className="text-sm text-muted-foreground">
                                Rs. {deal.price} (was Rs. {deal.original_price}) • {deal.description}
                              </p>
                            </div>
                            <div className="flex gap-2">
                              <Button onClick={() => setEditingDeal(deal)} size="sm" variant="outline">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button onClick={() => handleDeleteDeal(deal.id)} size="sm" variant="outline">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                    {deals.length === 0 && (
                      <p className="text-center text-muted-foreground py-8">No deals yet. Create your first deal above!</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Orders Tab */}
            <TabsContent value="orders" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Manage Orders ({orders.length})</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-semibold">{order.customer_name}</h3>
                            <p className="text-sm text-muted-foreground">{order.customer_phone}</p>
                            <p className="text-sm text-muted-foreground">Pickup: {order.pickup_time}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-lg">Rs. {order.total_amount}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(order.created_at).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Select
                            value={order.status}
                            onValueChange={(value) => handleUpdateOrderStatus(order.id, value as OrderStatus)}
                          >
                            <SelectTrigger className="w-40">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="confirmed">Confirmed</SelectItem>
                              <SelectItem value="ready">Ready</SelectItem>
                              <SelectItem value="completed">Completed</SelectItem>
                              <SelectItem value="cancelled">Cancelled</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    ))}
                    {orders.length === 0 && (
                      <p className="text-center text-muted-foreground py-8">No orders yet.</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Admin;
