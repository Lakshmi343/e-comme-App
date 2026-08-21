import { create } from 'zustand';

interface Category {
    _id: string;
    name: string;
    image: string;
    description?: string;
}

interface Product {
    _id: string;
    name: string;
    price: number;
    image: string;
    category: Category;
    description?: string;
    rating?: number;
    stock: number;
}

interface ContentState {
    categories: Category[];
    products: Product[];
    isLoading: boolean;
    error: string | null;
    fetchCategories: () => Promise<void>;
    fetchProducts: () => Promise<void>;
    fetchProductsByCategory: (categoryId: string) => Promise<Product[]>;
}

export const useContentStore = create<ContentState>((set, get) => ({
    categories: [],
    products: [],
    isLoading: false,
    error: null,

    fetchCategories: async () => {
        set({ isLoading: true });
        try {
            const response = await fetch('http://localhost:5000/api/categories');
            if (!response.ok) throw new Error('Failed to fetch categories');
            const data = await response.json();
            set({ categories: data, error: null });
        } catch (error: any) {
            set({ error: error.message });
            console.error('Error fetching categories:', error);
        } finally {
            set({ isLoading: false });
        }
    },

    fetchProducts: async () => {
        set({ isLoading: true });
        try {
            const response = await fetch('http://localhost:5000/api/products');
            if (!response.ok) throw new Error('Failed to fetch products');
            const data = await response.json();
            set({ products: data, error: null });
        } catch (error: any) {
            set({ error: error.message });
            console.error('Error fetching products:', error);
        } finally {
            set({ isLoading: false });
        }
    },

    fetchProductsByCategory: async (categoryId: string) => {
        set({ isLoading: true });
        try {
            // If fetching all, just use the products endpoint or filter locally if already fetched?
            // For now, let's fetch all and filter in memory to match the API structure which might not have filtering yet
            // Or better, let's implement a backend filter? 
            // For now, let's just fetch all products and filter client side if the API doesn't support it yet
            // Actually, standard REST would be /api/products?category=ID.
            // But my backend productController.js getProducts didn't seem to implement filtering.
            // So I will fetch all and filter client side for now.

            const response = await fetch('http://localhost:5000/api/products');
            if (!response.ok) throw new Error('Failed to fetch products');
            const allProducts = await response.json();

            if (categoryId === 'all') {
                return allProducts;
            }

            return allProducts.filter((p: any) =>
                (p.category?._id === categoryId) || (p.category === categoryId)
            );

        } catch (error: any) {
            console.error('Error fetching products by category:', error);
            return [];
        } finally {
            set({ isLoading: false });
        }
    }
}));
