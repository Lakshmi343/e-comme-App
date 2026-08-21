import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/hooks/use-toast';
import { UsersIcon, PackageIcon, ShoppingBagIcon, LayersIcon } from 'lucide-react';

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const { admin, logoutAdmin, isAdminAuthenticated } = useAuthStore();
  const { toast } = useToast();

  useEffect(() => {
    if (!isAdminAuthenticated()) {
      toast({
        title: 'Access Denied',
        description: 'Please login as admin to access this page',
        variant: 'destructive',
      });
      navigate('/admin/login');
    }
  }, [isAdminAuthenticated, navigate, toast]);

  const handleLogout = () => {
    logoutAdmin();
    toast({
      title: 'Logged out',
      description: 'You have been logged out successfully',
    });
    navigate('/admin/login');
  };

  if (!isAdminAuthenticated()) {
    return null;
  }

  const cards = [
    {
      title: 'Users',
      description: 'Manage user accounts',
      icon: UsersIcon,
      action: () => navigate('/admin/users'),
      buttonText: 'View Users'
    },
    {
      title: 'Categories',
      description: 'Manage product categories',
      icon: LayersIcon,
      action: () => navigate('/admin/categories'),
      buttonText: 'View Categories'
    },
    {
      title: 'Products',
      description: 'Manage products and inventory',
      icon: PackageIcon,
      action: () => navigate('/admin/products'),
      buttonText: 'View Products'
    },
    {
      title: 'Orders',
      description: 'View and manage orders',
      icon: ShoppingBagIcon,
      action: () => navigate('/admin/orders'), // Placeholder
      buttonText: 'View Orders'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white shadow rounded-lg p-6 mb-6">
          <div className="flex justify-between items-center px-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="mt-2 text-gray-600">
                Welcome, {admin?.username || 'Admin'}!
              </p>
            </div>
            <Button onClick={handleLogout} variant="outline">
              Logout
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <div key={index} className="bg-white shadow rounded-lg p-6 flex flex-col items-center text-center">
              <div className="p-3 bg-blue-100 rounded-full mb-4">
                <card.icon className="h-8 w-8 text-blue-600" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{card.title}</h2>
              <p className="text-gray-600 mb-4">{card.description}</p>
              <Button onClick={card.action} variant="outline" className="w-full mt-auto">
                {card.buttonText}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
