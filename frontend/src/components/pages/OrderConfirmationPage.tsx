import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircleIcon } from 'lucide-react';

export default function OrderConfirmationPage() {
  const { orderId } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="container mx-auto px-8 lg:px-16 py-16">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-card border-border">
            <CardContent className="p-12 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-success/10 rounded-full mb-6">
                <CheckCircleIcon className="w-12 h-12 text-success" />
              </div>

              <h1 className="text-3xl lg:text-4xl font-heading font-bold mb-4 text-foreground">
                Order Confirmed!
              </h1>

              <p className="text-lg text-muted-foreground mb-2">
                Thank you for your purchase
              </p>

              <p className="text-base text-foreground mb-8">
                Order Number: <span className="font-heading font-bold text-primary">#{orderId}</span>
              </p>

              <div className="bg-neutral rounded-lg p-6 mb-8">
                <img
                  src="https://c.animaapp.com/mi2ob0u2vJztbg/img/ai_5.png"
                  alt="order confirmation context"
                  className="w-full h-64 object-cover rounded-lg mb-4"
                  loading="lazy"
                />
                <p className="text-sm text-foreground">
                  A confirmation email has been sent to your email address with order details and tracking information.
                </p>
              </div>

              <div className="space-y-3">
                <Link to="/account">
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-normal">
                    View Order History
                  </Button>
                </Link>
                <Link to="/">
                  <Button
                    variant="outline"
                    className="w-full bg-background text-foreground hover:bg-accent hover:text-foreground border-border font-normal"
                  >
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
