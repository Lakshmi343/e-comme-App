import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useCartStore } from '@/stores/cartStore';
import { useToast } from '@/hooks/use-toast';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    paymentMethod: 'card',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    if (items.length === 0) {
      navigate('/cart');
    }
  }, [items, navigate]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 10;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (step === 1) {
      setStep(2);
      window.scrollTo(0, 0);
    } else if (step === 2) {
      setStep(3);
      window.scrollTo(0, 0);
    } else {
      const orderId = Math.random().toString(36).substring(2, 9).toUpperCase();
      clearCart();
      toast({
        title: 'Order placed successfully!',
        description: `Your order #${orderId} has been confirmed.`,
      });
      navigate(`/order-confirmation/${orderId}`);
    }
  };

  const progressSteps = [
    { number: 1, label: 'Shipping' },
    { number: 2, label: 'Payment' },
    { number: 3, label: 'Review' },
  ];

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="container mx-auto px-8 lg:px-16 py-12">
        <h1 className="text-3xl lg:text-4xl font-heading font-bold mb-8 text-foreground">Checkout</h1>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-center">
            {progressSteps.map((s, index) => (
              <div key={s.number} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-all ease-in duration-150 ${
                      step >= s.number
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {s.number}
                  </div>
                  <span className="text-sm mt-2 text-foreground">{s.label}</span>
                </div>
                {index < progressSteps.length - 1 && (
                  <div
                    className={`w-24 h-1 mx-4 transition-all ease-in duration-150 ${
                      step > s.number ? 'bg-primary' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              {/* Step 1: Shipping Information */}
              {step === 1 && (
                <Card className="bg-card border-border">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-heading font-bold mb-6 text-foreground">
                      Shipping Information
                    </h2>

                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="email" className="text-foreground">Email</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          className="bg-background text-foreground border-border"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName" className="text-foreground">First Name</Label>
                          <Input
                            id="firstName"
                            name="firstName"
                            required
                            value={formData.firstName}
                            onChange={handleInputChange}
                            className="bg-background text-foreground border-border"
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName" className="text-foreground">Last Name</Label>
                          <Input
                            id="lastName"
                            name="lastName"
                            required
                            value={formData.lastName}
                            onChange={handleInputChange}
                            className="bg-background text-foreground border-border"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="address" className="text-foreground">Address</Label>
                        <Input
                          id="address"
                          name="address"
                          required
                          value={formData.address}
                          onChange={handleInputChange}
                          className="bg-background text-foreground border-border"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="city" className="text-foreground">City</Label>
                          <Input
                            id="city"
                            name="city"
                            required
                            value={formData.city}
                            onChange={handleInputChange}
                            className="bg-background text-foreground border-border"
                          />
                        </div>
                        <div>
                          <Label htmlFor="state" className="text-foreground">State</Label>
                          <Input
                            id="state"
                            name="state"
                            required
                            value={formData.state}
                            onChange={handleInputChange}
                            className="bg-background text-foreground border-border"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="zipCode" className="text-foreground">ZIP Code</Label>
                          <Input
                            id="zipCode"
                            name="zipCode"
                            required
                            value={formData.zipCode}
                            onChange={handleInputChange}
                            className="bg-background text-foreground border-border"
                          />
                        </div>
                        <div>
                          <Label htmlFor="country" className="text-foreground">Country</Label>
                          <Input
                            id="country"
                            name="country"
                            required
                            value={formData.country}
                            onChange={handleInputChange}
                            className="bg-background text-foreground border-border"
                          />
                        </div>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full mt-6 bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-normal"
                    >
                      Continue to Payment
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Step 2: Payment Information */}
              {step === 2 && (
                <Card className="bg-card border-border">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-heading font-bold mb-6 text-foreground">
                      Payment Information
                    </h2>

                    <RadioGroup
                      value={formData.paymentMethod}
                      onValueChange={(value) =>
                        setFormData({ ...formData, paymentMethod: value })
                      }
                      className="mb-6"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="card" id="card" />
                        <Label htmlFor="card" className="text-foreground">Credit/Debit Card</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="paypal" id="paypal" />
                        <Label htmlFor="paypal" className="text-foreground">PayPal</Label>
                      </div>
                    </RadioGroup>

                    {formData.paymentMethod === 'card' && (
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="cardNumber" className="text-foreground">Card Number</Label>
                          <Input
                            id="cardNumber"
                            name="cardNumber"
                            required
                            placeholder="1234 5678 9012 3456"
                            value={formData.cardNumber}
                            onChange={handleInputChange}
                            className="bg-background text-foreground border-border"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="cardExpiry" className="text-foreground">Expiry Date</Label>
                            <Input
                              id="cardExpiry"
                              name="cardExpiry"
                              required
                              placeholder="MM/YY"
                              value={formData.cardExpiry}
                              onChange={handleInputChange}
                              className="bg-background text-foreground border-border"
                            />
                          </div>
                          <div>
                            <Label htmlFor="cardCvc" className="text-foreground">CVC</Label>
                            <Input
                              id="cardCvc"
                              name="cardCvc"
                              required
                              placeholder="123"
                              value={formData.cardCvc}
                              onChange={handleInputChange}
                              className="bg-background text-foreground border-border"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex gap-4 mt-6">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setStep(1)}
                        className="flex-1 bg-background text-foreground hover:bg-accent hover:text-foreground border-border font-normal"
                      >
                        Back
                      </Button>
                      <Button
                        type="submit"
                        className="flex-1 bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-normal"
                      >
                        Review Order
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 3: Review Order */}
              {step === 3 && (
                <Card className="bg-card border-border">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-heading font-bold mb-6 text-foreground">Review Your Order</h2>

                    <div className="space-y-6">
                      <div>
                        <h3 className="font-medium mb-2 text-foreground">Shipping Address</h3>
                        <p className="text-sm text-muted-foreground">
                          {formData.firstName} {formData.lastName}<br />
                          {formData.address}<br />
                          {formData.city}, {formData.state} {formData.zipCode}<br />
                          {formData.country}
                        </p>
                      </div>

                      <Separator />

                      <div>
                        <h3 className="font-medium mb-2 text-foreground">Payment Method</h3>
                        <p className="text-sm text-muted-foreground">
                          {formData.paymentMethod === 'card'
                            ? `Card ending in ${formData.cardNumber.slice(-4)}`
                            : 'PayPal'}
                        </p>
                      </div>

                      <Separator />

                      <div>
                        <h3 className="font-medium mb-4 text-foreground">Order Items</h3>
                        <div className="space-y-3">
                          {items.map((item) => (
                            <div key={item.id} className="flex justify-between text-sm">
                              <span className="text-foreground">
                                {item.name} x {item.quantity}
                              </span>
                              <span className="font-medium text-foreground">
                                ${(item.price * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4 mt-6">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setStep(2)}
                        className="flex-1 bg-background text-foreground hover:bg-accent hover:text-foreground border-border font-normal"
                      >
                        Back
                      </Button>
                      <Button
                        type="submit"
                        className="flex-1 bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-normal"
                      >
                        Place Order
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </form>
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

                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <div className="w-16 h-16 bg-neutral rounded overflow-hidden flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-contain p-1"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{item.name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
