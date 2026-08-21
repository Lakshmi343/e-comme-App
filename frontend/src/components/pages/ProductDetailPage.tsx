import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { StarIcon, MinusIcon, PlusIcon, ShoppingCartIcon } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useToast } from '@/hooks/use-toast';

const productData: Record<string, any> = {
  '1': {
    id: '1',
    name: 'Premium Wireless Headphones',
    price: 299.99,
    rating: 4.8,
    reviews: 234,
    description: 'Experience superior sound quality with our premium wireless headphones. Featuring active noise cancellation, 30-hour battery life, and premium comfort padding.',
    images: [
      'https://c.animaapp.com/mi2ob0u2vJztbg/img/ai_2.png',
      'https://c.animaapp.com/mi2ob0u2vJztbg/img/ai_3.png',
      'https://c.animaapp.com/mi2ob0u2vJztbg/img/ai_4.png',
    ],
    colors: ['Black', 'Silver', 'Blue'],
    sizes: ['One Size'],
    specifications: [
      { label: 'Battery Life', value: '30 hours' },
      { label: 'Connectivity', value: 'Bluetooth 5.0' },
      { label: 'Weight', value: '250g' },
      { label: 'Warranty', value: '2 years' },
    ],
  },
  '2': {
    id: '2',
    name: 'Smart Watch Pro',
    price: 399.99,
    rating: 4.9,
    reviews: 456,
    description: 'Stay connected and track your fitness goals with our advanced smart watch. Features heart rate monitoring, GPS, and water resistance up to 50m.',
    images: [
      'https://c.animaapp.com/mi2ob0u2vJztbg/img/ai_3.png',
      'https://c.animaapp.com/mi2ob0u2vJztbg/img/ai_4.png',
      'https://c.animaapp.com/mi2ob0u2vJztbg/img/ai_5.png',
    ],
    colors: ['Black', 'Rose Gold', 'Silver'],
    sizes: ['40mm', '44mm'],
    specifications: [
      { label: 'Display', value: 'AMOLED 1.4"' },
      { label: 'Battery Life', value: '7 days' },
      { label: 'Water Resistance', value: '50m' },
      { label: 'Warranty', value: '1 year' },
    ],
  },
};

export default function ProductDetailPage() {
  const { productId } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [mainImage, setMainImage] = useState('');
  
  const { toast } = useToast();
  const addItem = useCartStore((state) => state.addItem);

  const product = productData[productId || '1'] || productData['1'];

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedColor(product.colors[0]);
    setSelectedSize(product.sizes[0]);
    setMainImage(product.images[0]);
  }, [productId, product]);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.images[0],
    });
    
    toast({
      title: 'Added to cart',
      description: `${quantity} ${product.name} added to your cart.`,
    });
  };

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="container mx-auto px-8 lg:px-16 py-12">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-primary transition-all ease-in duration-150">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link to="/category/all" className="hover:text-primary transition-all ease-in duration-150">
            Products
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <div className="mb-4 bg-neutral rounded-lg overflow-hidden">
              <img
                src={mainImage}
                alt={product.name}
                className="w-full h-[500px] object-contain p-8"
                loading="eager"
              />
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((image: string, index: number) => (
                <button
                  key={index}
                  onClick={() => setMainImage(image)}
                  className={`bg-neutral rounded-lg overflow-hidden transition-all ease-in duration-150 ${
                    mainImage === image ? 'ring-2 ring-primary' : 'hover:ring-2 hover:ring-gray-300'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full h-32 object-contain p-4"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-3xl lg:text-4xl font-heading font-bold mb-4 text-foreground">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <StarIcon
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'fill-warning text-warning'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <p className="text-3xl font-heading font-bold text-primary mb-6">
              ${product.price.toFixed(2)}
            </p>

            <p className="text-base text-foreground mb-8 leading-relaxed">
              {product.description}
            </p>

            <Separator className="my-6" />

            {/* Color Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-3 text-foreground">
                Color: <span className="text-primary">{selectedColor}</span>
              </label>
              <div className="flex gap-3">
                {product.colors.map((color: string) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-lg border-2 transition-all ease-in duration-150 text-foreground ${
                      selectedColor === color
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-3 text-foreground">
                Size: <span className="text-primary">{selectedSize}</span>
              </label>
              <div className="flex gap-3">
                {product.sizes.map((size: string) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-lg border-2 transition-all ease-in duration-150 text-foreground ${
                      selectedSize === size
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <label className="block text-sm font-medium mb-3 text-foreground">Quantity</label>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="bg-background text-foreground hover:bg-accent hover:text-foreground border-border"
                  aria-label="Decrease quantity"
                >
                  <MinusIcon className="w-5 h-5" />
                </Button>
                <span className="text-xl font-medium w-12 text-center text-foreground">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                  className="bg-background text-foreground hover:bg-accent hover:text-foreground border-border"
                  aria-label="Increase quantity"
                >
                  <PlusIcon className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Add to Cart */}
            <Button
              onClick={handleAddToCart}
              className="w-full bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground font-normal text-base py-6"
            >
              <ShoppingCartIcon className="w-5 h-5 mr-2" />
              Add to Cart
            </Button>

            {/* Product Details Accordion */}
            <Accordion type="single" collapsible className="mt-8">
              <AccordionItem value="specifications">
                <AccordionTrigger className="text-foreground">Specifications</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3">
                    {product.specifications.map((spec: any, index: number) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{spec.label}:</span>
                        <span className="font-medium text-foreground">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="shipping">
                <AccordionTrigger className="text-foreground">Shipping & Returns</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3 text-sm text-foreground">
                    <p>Free shipping on orders over $50.</p>
                    <p>Standard delivery: 5-7 business days.</p>
                    <p>Express delivery: 2-3 business days.</p>
                    <p>30-day return policy. Items must be unused and in original packaging.</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
}
