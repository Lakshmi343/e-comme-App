
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { MinusIcon, PlusIcon, Trash2Icon, ShoppingBagIcon } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 10;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="bg-background text-foreground min-h-screen">
        <div className="container mx-auto px-8 lg:px-16 py-16">
          <div className="text-center max-w-md mx-auto">
            <ShoppingBagIcon className="w-24 h-24 mx-auto mb-6 text-muted-foreground" />
            <h1 className="text-3xl font-heading font-bold mb-4 text-foreground">Your cart is empty</h1>
            <p className="text-muted-foreground mb-8">
              Looks like you haven't added anything to your cart yet.
            </p>
            <Link to="/category/all">
              <Button className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-normal">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="container mx-auto px-8 lg:px-16 py-12">
        <h1 className="text-3xl lg:text-4xl font-heading font-bold mb-8 text-foreground">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.id} className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    <div className="w-32 h-32 bg-neutral rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-contain p-2"
                        loading="lazy"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between mb-2">
                        <Link to={`/product/${item.id}`}>
                          <h3 className="text-lg font-medium text-foreground hover:text-primary transition-all ease-in duration-150">
                            {item.name}
                          </h3>
                        </Link>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeItem(item.id)}
                          className="bg-transparent hover:bg-destructive/10 text-destructive hover:text-destructive"
                          aria-label="Remove item"
                        >
                          <Trash2Icon className="w-5 h-5" />
                        </Button>
                      </div>

                      <p className="text-xl font-heading font-bold text-primary mb-4">
                        ${item.price.toFixed(2)}
                      </p>

                      <div className="flex items-center gap-4">
                        <span className="text-sm text-muted-foreground">Quantity:</span>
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
                          <span className="text-base font-medium w-12 text-center text-foreground">
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="h-8 w-8 bg-background text-foreground hover:bg-accent hover:text-foreground border-border"
                            aria-label="Increase quantity"
                          >
                            <PlusIcon className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <Card className="bg-card border-border sticky top-24">
              <CardContent className="p-6">
                <h2 className="text-xl font-heading font-bold mb-6 text-foreground">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-foreground">
                    <span>Subtotal:</span>
                    <span className="font-medium">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-foreground">
                    <span>Shipping:</span>
                    <span className="font-medium">
                      {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-foreground">
                    <span>Tax:</span>
                    <span className="font-medium">${tax.toFixed(2)}</span>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-lg font-heading font-bold">
                    <span className="text-foreground">Total:</span>
                    <span className="text-primary">${total.toFixed(2)}</span>
                  </div>
                </div>

                {subtotal < 50 && (
                  <p className="text-sm text-muted-foreground mb-4">
                    Add ${(50 - subtotal).toFixed(2)} more for free shipping!
                  </p>
                )}

                <Link to="/checkout">
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-normal mb-3">
                    Proceed to Checkout
                  </Button>
                </Link>

                <Link to="/category/all">
                  <Button
                    variant="outline"
                    className="w-full bg-background text-foreground hover:bg-accent hover:text-foreground border-border font-normal"
                  >
                    Continue Shopping
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
