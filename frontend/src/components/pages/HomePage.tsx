import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ShieldIcon, RotateCcwIcon, HeadphonesIcon, StarIcon } from 'lucide-react';
import { gsap } from 'gsap';
import { useCartStore } from '@/stores/cartStore';
import { useContentStore } from '@/stores/contentStore';
import { useToast } from '@/hooks/use-toast';

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const { toast } = useToast();
  const addItem = useCartStore((state) => state.addItem);
  const { categories, products, fetchCategories, fetchProducts, isLoading } = useContentStore();

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchCategories();
    fetchProducts();

    if (headlineRef.current) {
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          delay: 0.3,
        }
      );
    }
  }, [fetchCategories, fetchProducts]);

  const handleAddToCart = (product: any) => {
    addItem({
      id: product._id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
    });

    toast({
      title: 'Added to cart',
      description: `${product.name} has been added to your cart.`,
    });
  };

 
  const featuredProducts = products.slice(-6).reverse();

  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative h-[600px] lg:h-[700px] flex items-center justify-center overflow-hidden"
      >
        <img
          src="https://c.animaapp.com/mi2ob0u2vJztbg/img/ai_1.png"
          alt="hero product display"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 to-gray-900/40" />

        <div className="relative z-10 container mx-auto px-8 lg:px-16 text-center">
          <h1
            ref={headlineRef}
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 text-white"
          >
            Discover Premium Products
          </h1>
          <p className="text-lg md:text-xl mb-8 text-white max-w-2xl mx-auto">
            Shop the latest trends with confidence. Quality guaranteed.
          </p>
          <Link to="/category/all">
            <Button className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-normal text-base px-8 py-6">
              Shop Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 lg:py-24 px-8 lg:px-16 bg-gradient-2">
        <div className="container mx-auto">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-center mb-12 text-foreground">
            Shop by Category
          </h2>

          {isLoading ? (
            <div className="text-center">Loading categories...</div>
          ) : categories.length === 0 ? (
            <div className="text-center text-muted-foreground">No categories found. Admin can add them in the dashboard.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {categories.map((category) => (
                <Link
                  key={category._id}
                  to={`/category/${category._id}`}
                  className="group"
                >
                  <Card className="overflow-hidden transition-all ease-in duration-150 hover:scale-[1.03] bg-card border-border">
                    <CardContent className="p-0">
                      <div className="relative h-64">
                        <img
                          src={category.image || 'https://via.placeholder.com/400x300?text=No+Image'}
                          alt={category.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          <h3 className="text-2xl font-heading font-bold text-white">
                            {category.name}
                          </h3>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 lg:py-24 px-8 lg:px-16 bg-background">
        <div className="container mx-auto">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-center mb-12 text-foreground">
            Featured Products
          </h2>

          {isLoading ? (
            <div className="text-center">Loading products...</div>
          ) : featuredProducts.length === 0 ? (
            <div className="text-center text-muted-foreground">No products found. Admin can add them in the dashboard.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <Card
                  key={product._id}
                  className="overflow-hidden transition-all ease-in duration-150 hover:scale-[1.03] bg-card border-border"
                >
                  <CardContent className="p-0">
                    <Link to={`/product/${product._id}`}>
                      <div className="relative h-64 bg-neutral">
                        <img
                          src={product.image || 'https://via.placeholder.com/300?text=No+Image'}
                          alt={product.name}
                          className="w-full h-full object-contain p-4"
                          loading="lazy"
                        />
                      </div>
                    </Link>

                    <div className="p-6">
                      <Link to={`/product/${product._id}`}>
                        <h3 className="text-lg font-medium mb-2 text-foreground hover:text-primary transition-all ease-in duration-150">
                          {product.name}
                        </h3>
                      </Link>

                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center">
                          <StarIcon className="w-4 h-4 fill-warning text-warning" />
                          <span className="text-sm ml-1 text-foreground">{product.rating || 0}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-xl font-heading font-bold text-primary">
                          ${product.price.toFixed(2)}
                        </span>
                        <Button
                          onClick={() => handleAddToCart(product)}
                          className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-normal"
                        >
                          Add to Cart
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 lg:py-24 px-8 lg:px-16 bg-neutral">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <ShieldIcon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-2 text-foreground">Secure Payment</h3>
              <p className="text-muted-foreground">
                Your transactions are protected with industry-leading encryption
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <RotateCcwIcon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-2 text-foreground">Easy Returns</h3>
              <p className="text-muted-foreground">
                30-day return policy on all products, no questions asked
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <HeadphonesIcon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-2 text-foreground">24/7 Support</h3>
              <p className="text-muted-foreground">
                Our customer service team is always here to help you
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
