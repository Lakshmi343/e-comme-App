import { Link } from 'react-router-dom';
import { FacebookIcon, InstagramIcon, TwitterIcon } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-tertiary text-tertiary-foreground">
      <div className="container mx-auto px-8 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-heading font-bold mb-4 text-tertiary-foreground">ShopHub</h3>
            <p className="text-sm text-tertiary-foreground opacity-90">
              Your trusted destination for quality products and exceptional service.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-heading font-semibold mb-4 text-tertiary-foreground">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-sm text-tertiary-foreground opacity-90 hover:opacity-100 transition-all ease-in duration-150">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/category/all" className="text-sm text-tertiary-foreground opacity-90 hover:opacity-100 transition-all ease-in duration-150">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/account" className="text-sm text-tertiary-foreground opacity-90 hover:opacity-100 transition-all ease-in duration-150">
                  My Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-base font-heading font-semibold mb-4 text-tertiary-foreground">Customer Service</h4>
            <ul className="space-y-3">
              <li>
                <a href="#contact" className="text-sm text-tertiary-foreground opacity-90 hover:opacity-100 transition-all ease-in duration-150">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#faq" className="text-sm text-tertiary-foreground opacity-90 hover:opacity-100 transition-all ease-in duration-150">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#returns" className="text-sm text-tertiary-foreground opacity-90 hover:opacity-100 transition-all ease-in duration-150">
                  Returns & Exchanges
                </a>
              </li>
              <li>
                <a href="#shipping" className="text-sm text-tertiary-foreground opacity-90 hover:opacity-100 transition-all ease-in duration-150">
                  Shipping Info
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Social */}
          <div>
            <h4 className="text-base font-heading font-semibold mb-4 text-tertiary-foreground">Connect With Us</h4>
            <div className="flex space-x-4 mb-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-tertiary-foreground opacity-90 hover:opacity-100 transition-all ease-in duration-150"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-6 h-6" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-tertiary-foreground opacity-90 hover:opacity-100 transition-all ease-in duration-150"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-6 h-6" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-tertiary-foreground opacity-90 hover:opacity-100 transition-all ease-in duration-150"
                aria-label="Twitter"
              >
                <TwitterIcon className="w-6 h-6" />
              </a>
            </div>
            <ul className="space-y-3">
              <li>
                <a href="#privacy" className="text-sm text-tertiary-foreground opacity-90 hover:opacity-100 transition-all ease-in duration-150">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="text-sm text-tertiary-foreground opacity-90 hover:opacity-100 transition-all ease-in duration-150">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-tertiary-foreground/20 mt-12 pt-8 text-center">
          <p className="text-sm text-tertiary-foreground opacity-80">
            © {new Date().getFullYear()} ShopHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
