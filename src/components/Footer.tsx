import { Link } from 'react-router-dom';
import { Instagram, Mail, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-border/40 bg-muted/30 mt-20">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">
              <span className="text-gradient">A+</span>{' '}
              <span className="text-primary">DIET CORNER</span>
            </h3>
            <p className="text-sm text-muted-foreground">
              Fresh fruits, salad vegetables, and premium dry fruits for students in Faisalabad.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-muted-foreground hover:text-primary transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/deals" className="text-muted-foreground hover:text-primary transition-colors">
                  Student Deals
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/shop?category=fruits" className="text-muted-foreground hover:text-primary transition-colors">
                  Fresh Fruits
                </Link>
              </li>
              <li>
                <Link to="/shop?category=salad" className="text-muted-foreground hover:text-primary transition-colors">
                  Salad Greens
                </Link>
              </li>
              <li>
                <Link to="/shop?category=dryfruits" className="text-muted-foreground hover:text-primary transition-colors">
                  Dry Fruits
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Connect With Us</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://wa.me/923001234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/apdietcorner"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Instagram className="h-4 w-4" />
                  @apdietcorner
                </a>
              </li>
              <li>
                <a
                  href="mailto:a+dietcorner@gmailcom"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  a+dietcorner@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
          <p>© 2025 A+ Diet Corner. All rights reserved. Built for students, by students. 🎓</p>
          <p className="mt-2">Pickup Location:University main gate, Faisalabad</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
