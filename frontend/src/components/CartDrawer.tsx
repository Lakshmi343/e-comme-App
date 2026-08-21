import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { XIcon, MinusIcon, PlusIcon, Trash2Icon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/stores/cartStore';
import { useUIStore } from '@/stores/uiStore';
import { gsap } from 'gsap';

export default function CartDrawer() {
  const drawerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  
  const isCartDrawerOpen = useUIStore((state) => state.isCartDrawerOpen);
  const toggleCartDrawer = useUIStore((state) => state.toggleCartDrawer);
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    if (isCartDrawerOpen) {
      document.body.style.overflow = 'hidden';
      
      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
      });
      
      gsap.fromTo(
        drawerRef.current,
        { x: '100%' },
        {
          x: '0%',
          duration: 0.4,
          ease: 'power2.out',
        }
      );
    } else {
      document.body.style.overflow = 'unset';
      
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in',
      });
      
      gsap.to(drawerRef.current, {
        x: '100%',
        duration: 0.4,
        ease: 'power2.in',
      });
    }
  }, [isCartDrawerOpen]);

  if (!isCartDrawerOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 bg-gray-900/50 z-50 opacity-0"
        onClick={toggleCartDrawer}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className="fixed right-0 top-0 h-full w-full sm:w-[400px] bg-background shadow-xl z-50 flex flex-col translate-x-full"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-heading font-bold text-foreground">Shopping Cart</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleCartDrawer}
            className="bg-transparent hover:bg-accent text-foreground hover:text-foreground"
            aria-label="Close cart"
          >
            <XIcon className="w-6 h-6" />
          </Button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">Your cart is empty</p>
              <Button
                onClick={toggleCartDrawer}
                className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-normal"
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 bg-accent rounded-lg">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-contain rounded"
                    loading="lazy"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-sm text-foreground mb-1">{item.name}</h3>
                    <p className="text-primary font-medium text-sm mb-2">${item.price.toFixed(2)}</p>
                    
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="h-8 w-8 bg-background text-foreground hover:bg-accent hover:text-foreground border-border"
                        aria-label="Decrease quantity"
                      >
                        <MinusIcon className="w-4 h-4" />
                      </Button>
                      <span className="text-sm font-medium w-8 text-center text-foreground">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="h-8 w-8 bg-background text-foreground hover:bg-accent hover:text-foreground border-border"
                        aria-label="Increase quantity"
                      >
                        <PlusIcon className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeItem(item.id)}
                        className="h-8 w-8 ml-auto bg-transparent hover:bg-destructive/10 text-destructive hover:text-destructive"
                        aria-label="Remove item"
                      >
                        <Trash2Icon className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-base font-medium text-foreground">Subtotal:</span>
              <span className="text-xl font-heading font-bold text-primary">${subtotal.toFixed(2)}</span>
            </div>
            
            <Link to="/checkout" onClick={toggleCartDrawer}>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-normal">
                Proceed to Checkout
              </Button>
            </Link>
            
            <Link to="/cart" onClick={toggleCartDrawer}>
              <Button variant="outline" className="w-full bg-background text-foreground hover:bg-accent hover:text-foreground border-border font-normal">
                View Full Cart
              </Button>
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
