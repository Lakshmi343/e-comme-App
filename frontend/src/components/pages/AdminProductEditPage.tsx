import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeftIcon } from 'lucide-react';

interface Category {
    _id: string;
    name: string;
}

export default function AdminProductEditPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { adminToken, isAdminAuthenticated } = useAuthStore();
    const { toast } = useToast();

    const isEditing = id && id !== 'new';

    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(false); // Global loading for submit
    const [initialLoading, setInitialLoading] = useState(true);

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        category: '',
        image: '',
        stock: '',
    });

    useEffect(() => {
        if (!isAdminAuthenticated()) {
            navigate('/admin/login');
            return;
        }

        const fetchData = async () => {
            try {
                // Fetch categories first
                const catRes = await fetch('http://localhost:5000/api/categories');
                const catData = await catRes.json();
                setCategories(catData);

                // If editing, fetch product
                if (isEditing) {
                    const prodRes = await fetch(`http://localhost:5000/api/products/${id}`);
                    if (!prodRes.ok) throw new Error('Product not found');
                    const prodData = await prodRes.json();

                    setFormData({
                        name: prodData.name,
                        description: prodData.description,
                        price: prodData.price.toString(),
                        category: prodData.category?._id || prodData.category || '', // Handle populated or unpopulated
                        image: prodData.image,
                        stock: prodData.stock.toString(),
                    });
                }
            } catch (error) {
                toast({
                    title: 'Error',
                    description: 'Failed to load data',
                    variant: 'destructive',
                });
                navigate('/admin/products');
            } finally {
                setInitialLoading(false);
            }
        };

        fetchData();
    }, [id, isAdminAuthenticated, navigate, isEditing, toast]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const url = isEditing
                ? `http://localhost:5000/api/products/${id}`
                : 'http://localhost:5000/api/products';

            const method = isEditing ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${adminToken}`,
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) throw new Error('Failed to save product');

            toast({
                title: 'Success',
                description: `Product ${isEditing ? 'updated' : 'created'} successfully`,
            });
            navigate('/admin/products');
        } catch (error) {
            toast({
                title: 'Error',
                description: 'Failed to save product',
                variant: 'destructive',
            });
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    if (initialLoading) return <div className="p-8 text-center">Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="mb-6 flex items-center">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigate('/admin/products')}
                        className="mr-4"
                    >
                        <ArrowLeftIcon className="h-4 w-4 mr-2" />
                        Back
                    </Button>
                    <h1 className="text-3xl font-bold text-gray-900">
                        {isEditing ? 'Edit Product' : 'Add New Product'}
                    </h1>
                </div>

                <div className="bg-white shadow rounded-lg p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <Label htmlFor="name">Product Name</Label>
                            <Input
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <Label htmlFor="description">Description</Label>
                            <textarea
                                id="description"
                                name="description"
                                rows={4}
                                className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                value={formData.description}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <Label htmlFor="price">Price ($)</Label>
                                <Input
                                    id="price"
                                    name="price"
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    value={formData.price}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div>
                                <Label htmlFor="stock">Stock Quantity</Label>
                                <Input
                                    id="stock"
                                    name="stock"
                                    type="number"
                                    min="0"
                                    value={formData.stock}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="category">Category</Label>
                            <select
                                id="category"
                                name="category"
                                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select a category</option>
                                {categories.map((cat) => (
                                    <option key={cat._id} value={cat._id}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <Label htmlFor="image">Image URL</Label>
                            <Input
                                id="image"
                                name="image"
                                value={formData.image}
                                onChange={handleChange}
                                placeholder="https://example.com/product.jpg"
                                required
                            />
                        </div>

                        <div className="flex justify-end pt-4">
                            <Button type="button" variant="outline" onClick={() => navigate('/admin/products')} className="mr-4">
                                Cancel
                            </Button>
                            <Button type="submit" disabled={loading}>
                                {loading ? 'Saving...' : (isEditing ? 'Update Product' : 'Create Product')}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
