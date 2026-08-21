import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { PackageIcon, HeartIcon, UserIcon } from 'lucide-react';

const orderHistory = [
  {
    id: 'ORD001',
    date: '2024-01-15',
    status: 'Delivered',
    total: 299.99,
    items: [
      { name: 'Premium Wireless Headphones', quantity: 1, image: 'https://c.animaapp.com/mi2ob0u2vJztbg/img/ai_2.png' },
    ],
  },
  {
    id: 'ORD002',
    date: '2024-01-10',
    status: 'In Transit',
    total: 549.98,
    items: [
      { name: 'Smart Watch Pro', quantity: 1, image: 'https://c.animaapp.com/mi2ob0u2vJztbg/img/ai_3.png' },
      { name: 'Designer Backpack', quantity: 1, image: 'https://c.animaapp.com/mi2ob0u2vJztbg/img/ai_4.png' },
    ],
  },
];

const savedItems = [
  { id: '3', name: 'Designer Backpack', price: 149.99, image: 'https://c.animaapp.com/mi2ob0u2vJztbg/img/ai_4.png' },
  { id: '4', name: 'Portable Speaker', price: 129.99, image: 'https://c.animaapp.com/mi2ob0u2vJztbg/img/ai_5.png' },
];

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<'orders' | 'saved' | 'profile'>('orders');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="container mx-auto px-8 lg:px-16 py-12">
        <h1 className="text-3xl lg:text-4xl font-heading font-bold mb-8 text-foreground">My Account</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="space-y-2">
            <Button
              variant={activeTab === 'orders' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('orders')}
              className={`w-full justify-start font-normal ${
                activeTab === 'orders'
                  ? 'bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground'
                  : 'bg-transparent hover:bg-accent text-foreground hover:text-foreground'
              }`}
            >
              <PackageIcon className="w-5 h-5 mr-3" />
              Order History
            </Button>
            <Button
              variant={activeTab === 'saved' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('saved')}
              className={`w-full justify-start font-normal ${
                activeTab === 'saved'
                  ? 'bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground'
                  : 'bg-transparent hover:bg-accent text-foreground hover:text-foreground'
              }`}
            >
              <HeartIcon className="w-5 h-5 mr-3" />
              Saved Items
            </Button>
            <Button
              variant={activeTab === 'profile' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('profile')}
              className={`w-full justify-start font-normal ${
                activeTab === 'profile'
                  ? 'bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground'
                  : 'bg-transparent hover:bg-accent text-foreground hover:text-foreground'
              }`}
            >
              <UserIcon className="w-5 h-5 mr-3" />
              Profile Settings
            </Button>
          </aside>

          {/* Content */}
          <div className="lg:col-span-3">
            {/* Order History */}
            {activeTab === 'orders' && (
              <div>
                <h2 className="text-2xl font-heading font-bold mb-6 text-foreground">Order History</h2>
                <div className="space-y-4">
                  {orderHistory.map((order) => (
                    <Card key={order.id} className="bg-card border-border">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <p className="font-heading font-bold text-foreground">Order #{order.id}</p>
                            <p className="text-sm text-muted-foreground">{order.date}</p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                              order.status === 'Delivered'
                                ? 'bg-success/10 text-success'
                                : 'bg-warning/10 text-warning'
                            }`}
                          >
                            {order.status}
                          </span>
                        </div>

                        <Separator className="my-4" />

                        <div className="space-y-3 mb-4">
                          {order.items.map((item, index) => (
                            <div key={index} className="flex gap-4">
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
                                <p className="text-xs text-muted-foreground">Quantity: {item.quantity}</p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="flex justify-between items-center">
                          <span className="text-lg font-heading font-bold text-primary">
                            ${order.total.toFixed(2)}
                          </span>
                          <Button
                            variant="outline"
                            className="bg-background text-foreground hover:bg-accent hover:text-foreground border-border font-normal"
                          >
                            View Details
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Saved Items */}
            {activeTab === 'saved' && (
              <div>
                <h2 className="text-2xl font-heading font-bold mb-6 text-foreground">Saved Items</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {savedItems.map((item) => (
                    <Card key={item.id} className="bg-card border-border">
                      <CardContent className="p-0">
                        <div className="h-48 bg-neutral">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-contain p-4"
                            loading="lazy"
                          />
                        </div>
                        <div className="p-4">
                          <h3 className="text-base font-medium mb-2 text-foreground">{item.name}</h3>
                          <p className="text-lg font-heading font-bold text-primary mb-3">
                            ${item.price.toFixed(2)}
                          </p>
                          <Button className="w-full bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-normal">
                            Add to Cart
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Profile Settings */}
            {activeTab === 'profile' && (
              <div>
                <h2 className="text-2xl font-heading font-bold mb-6 text-foreground">Profile Settings</h2>
                <Card className="bg-card border-border">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm font-medium text-foreground mb-1">Name</p>
                        <p className="text-base text-muted-foreground">John Doe</p>
                      </div>
                      <Separator />
                      <div>
                        <p className="text-sm font-medium text-foreground mb-1">Email</p>
                        <p className="text-base text-muted-foreground">john.doe@example.com</p>
                      </div>
                      <Separator />
                      <div>
                        <p className="text-sm font-medium text-foreground mb-1">Phone</p>
                        <p className="text-base text-muted-foreground">+1 (555) 123-4567</p>
                      </div>
                      <Separator />
                      <Button className="w-full bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-normal">
                        Edit Profile
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
