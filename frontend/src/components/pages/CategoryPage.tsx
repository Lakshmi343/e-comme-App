import { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { StarIcon, SlidersHorizontalIcon, XIcon } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useContentStore } from '@/stores/contentStore';
import { useToast } from '@/hooks/use-toast';

export default function CategoryPage() {
  const { categoryId } = useParams();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 2000]); // Increased max price
  const [selectedRatings, setSelectedRatings] = useState<number[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);

  const { toast } = useToast();
  const addItem = useCartStore((state) => state.addItem);
  const { products, fetchProductsByCategory, isLoading } = useContentStore();

  useEffect(() => {
    if (categoryId) {
      fetchProductsByCategory(categoryId).then((data) => {
        // data is already fetched into state or returned? 
        // My store implementation returns the data.
        // But let's rely on the store 'products' state if I updated it, but I implemented fetchProductsByCategory to return data.
        // Let's check my implementation of contentStore...
        // Ah, fetchProductsByCategory in my store returns the data but doesn't set global products state if filtering?
        // Let's re-read contentStore to be safe.
        // It returns `allProducts.filter(...)`. It does NOT set `products` state.
        // So I should use the returned data here locally or update the store to hold "currentCategoryProducts".
        // Using local state `filteredProducts` from the returned data is fine for now.
        setFilteredProducts(data);
      });
    }
    window.scrollTo(0, 0);
  }, [categoryId, fetchProductsByCategory]);

  // Apply client-side filters (price, rating, search)
  const displayProducts = filteredProducts.filter((product) => {
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    const matchesRating = selectedRatings.length === 0 || selectedRatings.some(r => (product.rating || 0) >= r);
    const matchesSearch = searchQuery === '' || product.name.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesPrice && matchesRating && matchesSearch;
  });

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

  const toggleRating = (rating: number) => {
    setSelectedRatings((prev) =>
      prev.includes(rating) ? prev.filter((r) => r !== rating) : [...prev, rating]
    );
  };


  const categoryName = categoryId === 'all' ? 'All Products' : 'Products';

  if (isLoading) return <div className="p-12 text-center">Loading products...</div>;

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="container mx-auto px-8 lg:px-16 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-heading font-bold mb-2 text-foreground">
            {searchQuery ? `Search Results for "${searchQuery}"` : categoryName}
          </h1>
          <p className="text-muted-foreground">
            {displayProducts.length} {displayProducts.length === 1 ? 'product' : 'products'} found
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden">
            <Button
              onClick={() => setShowFilters(!showFilters)}
              variant="outline"
              className="w-full bg-background text-foreground hover:bg-accent hover:text-foreground border-border font-normal"
            >
              <SlidersHorizontalIcon className="w-5 h-5 mr-2" />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </Button>
          </div>

          {/* Filters Sidebar */}
          <aside
            className={`lg:block ${showFilters ? 'block' : 'hidden'
              } w-full lg:w-64 space-y-6`}
          >
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="text-lg font-heading font-bold mb-4 text-foreground">Filters</h3>

                {/* Price Range */}
                <div className="mb-6">
                  <Label className="text-sm font-medium mb-3 block text-foreground">
                    Price Range
                  </Label>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={2000}
                    step={10}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>

                {/* Rating Filter */}
                <div>
                  <Label className="text-sm font-medium mb-3 block text-foreground">
                    Minimum Rating
                  </Label>
                  <div className="space-y-3">
                    {[4.5, 4.0, 3.5].map((rating) => (
                      <div key={rating} className="flex items-center space-x-2">
                        <Checkbox
                          id={`rating-${rating}`}
                          checked={selectedRatings.includes(rating)}
                          onCheckedChange={() => toggleRating(rating)}
                        />
                        <Label
                          htmlFor={`rating-${rating}`}
                          className="text-sm cursor-pointer flex items-center text-foreground"
                        >
                          <StarIcon className="w-4 h-4 fill-warning text-warning mr-1" />
                          {rating}+ Stars
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                {(priceRange[0] !== 0 || priceRange[1] !== 2000 || selectedRatings.length > 0) && (
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setPriceRange([0, 2000]);
                      setSelectedRatings([]);
                    }}
                    className="w-full mt-4 bg-transparent hover:bg-accent text-foreground hover:text-foreground font-normal"
                  >
                    <XIcon className="w-4 h-4 mr-2" />
                    Clear Filters
                  </Button>
                )}
              </CardContent>
            </Card>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {displayProducts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground mb-4">No products found matching your criteria</p>
                <Button
                  onClick={() => {
                    setPriceRange([0, 2000]);
                    setSelectedRatings([]);
                  }}
                  className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-normal"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayProducts.map((product) => (
                  <Card
                    key={product._id}
                    className="overflow-hidden transition-all ease-in duration-150 hover:scale-[1.03] bg-card border-border"
                  >
                    <CardContent className="p-0">
                      <Link to={`/product/${product._id}`}>
                        <div className="relative h-64 bg-neutral">
                          <img
                            src={product.image || 'https://via.placeholder.com/300'}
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
        </div>
      </div>
    </div>
  );
}
