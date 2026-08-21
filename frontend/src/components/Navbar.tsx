import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCartIcon, UserIcon, SearchIcon, MenuIcon, XIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, } from '@/components/ui/navigation-menu';
import { useCartStore } from '@/stores/cartStore';
import { useUIStore } from '@/stores/uiStore';
import { useAuthStore } from '@/stores/authStore';
import { useContentStore } from '@/stores/contentStore';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [showNavbar, setShowNavbar] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const cartItems = useCartStore((state) => state.items);
  const toggleCartDrawer = useUIStore((state) => state.toggleCartDrawer);
  const { user, isAuthenticated, logout } = useAuthStore();
  const { categories, fetchCategories } = useContentStore();
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    fetchCategories();
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, fetchCategories]);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/category/all?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300 ease-in-out bg-background text-foreground border-b border-border',
        isScrolled && 'shadow-sm',
        !showNavbar && '-translate-y-full'
      )}
    >
      <div className="container mx-auto px-8 lg:px-16">
        <div className="flex items-center justify-between h-20 lg:h-24">

          <Link to="/" className="flex items-center">
            <span className="text-2xl font-heading font-bold text-primary">ShopHub</span>
          </Link>
          <nav className="hidden lg:flex items-center space-x-8">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <Link
                    to="/"
                    className={cn(
                      'px-4 py-2 text-base font-normal transition-all ease-in duration-150 hover:text-primary cursor-pointer',
                      isActive('/') && 'text-primary font-medium'
                    )}
                  >
                    Home
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-base font-normal bg-transparent hover:bg-transparent hover:text-primary data-[state=open]:bg-transparent">
                    Categories
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 bg-background">
                      {categories.map((category) => (
                        <li key={category._id}>
                          <NavigationMenuLink asChild>
                            <Link
                              to={`/category/${category._id}`}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-all ease-in duration-150 hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <div className="text-sm font-medium leading-none text-foreground">{category.name}</div>
                              <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                {category.description || 'Browse our collection'}
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                      <li>
                        <NavigationMenuLink asChild>
                          <Link
                            to="/category/all"
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-all ease-in duration-150 hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                          >
                            <div className="text-sm font-medium leading-none text-foreground">All Categories</div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              View all available products
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link
                    to="/account"
                    className={cn(
                      'px-4 py-2 text-base font-normal transition-all ease-in duration-150 hover:text-primary cursor-pointer',
                      isActive('/account') && 'text-primary font-medium'
                    )}
                  >
                    Account
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </nav>


          <form onSubmit={handleSearch} className="hidden lg:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background text-foreground border-border"
              />
            </div>
          </form>


          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleCartDrawer}
              className="relative bg-transparent hover:bg-accent text-foreground hover:text-foreground"
              aria-label="Shopping cart"
            >
              <ShoppingCartIcon className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Button>

            {isAuthenticated() ? (
              <div className="hidden lg:flex items-center space-x-2">
                <span className="text-sm text-foreground">{user?.name}</span>
                <Link to="/account">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="bg-transparent hover:bg-accent text-foreground hover:text-foreground"
                    aria-label="User account"
                  >
                    <UserIcon className="w-6 h-6" />
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => logout()}
                  className="text-sm"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <div className="hidden lg:flex items-center space-x-2">
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
            <Link to="/account" className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="bg-transparent hover:bg-accent text-foreground hover:text-foreground"
                aria-label="User account"
              >
                <UserIcon className="w-6 h-6" />
              </Button>
            </Link>


            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden bg-transparent hover:bg-accent text-foreground hover:text-foreground"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </Button>
          </div>
        </div>


        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border bg-background">
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-background text-foreground border-border"
                />
              </div>
            </form>

            <nav className="flex flex-col space-y-2">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'px-4 py-3 text-base font-normal transition-all ease-in duration-150 hover:bg-accent rounded-md text-foreground',
                  isActive('/') && 'bg-accent text-primary font-medium'
                )}
              >
                Home
              </Link>
              {categories.map((category) => (
                <Link
                  key={category._id}
                  to={`/category/${category._id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 text-base font-normal transition-all ease-in duration-150 hover:bg-accent rounded-md text-foreground"
                >
                  {category.name}
                </Link>
              ))}
              <Link
                to="/account"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'px-4 py-3 text-base font-normal transition-all ease-in duration-150 hover:bg-accent rounded-md text-foreground',
                  isActive('/account') && 'bg-accent text-primary font-medium'
                )}
              >
                Account
              </Link>
              {isAuthenticated() ? (
                <>
                  <div className="px-4 py-2 text-sm text-muted-foreground">
                    Logged in as {user?.name}
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="px-4 py-3 text-base font-normal transition-all ease-in duration-150 hover:bg-accent rounded-md text-foreground text-left w-full"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-3 text-base font-normal transition-all ease-in duration-150 hover:bg-accent rounded-md text-foreground"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-3 text-base font-normal transition-all ease-in duration-150 hover:bg-accent rounded-md text-foreground"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
