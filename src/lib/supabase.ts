import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types
export interface Category {
  id: string;
  name: string;
  description?: string;
  slug: string;
  parent_id?: string;
  image_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  original_price?: number;
  category_id: string;
  images: string[];
  sizes: string[];
  stock_quantity: number;
  is_active: boolean;
  is_featured: boolean;
  status: 'in-stock' | 'pre-order' | 'out-of-stock';
  sales_count: number;
  created_at: string;
  updated_at: string;
  category?: Category;
}

export interface HeroImage {
  id: string;
  url: string;
  alt_text?: string;
  order_index: number;
  is_active: boolean;
  created_at: string;
}

export interface AdminUser {
  id: string;
  email: string;
  full_name?: string;
  role: 'admin' | 'super_admin';
  is_active: boolean;
  created_at: string;
}

// API Functions
export const api = {
  // Categories
  categories: {
    getAll: async (): Promise<Category[]> => {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name');
      
      if (error) throw error;
      return data || [];
    },

    create: async (category: Omit<Category, 'id' | 'created_at' | 'updated_at'>): Promise<Category> => {
      const { data, error } = await supabase
        .from('categories')
        .insert(category)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },

    update: async (id: string, updates: Partial<Category>): Promise<Category> => {
      const { data, error } = await supabase
        .from('categories')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },

    delete: async (id: string): Promise<void> => {
      const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
    }
  },

  // Products
  products: {
    getAll: async (filters?: {
      category_id?: string;
      search?: string;
      is_featured?: boolean;
      is_active?: boolean;
      limit?: number;
      offset?: number;
      order_by?: string;
      order_direction?: 'asc' | 'desc';
    }): Promise<{ data: Product[]; count: number }> => {
      let query = supabase
        .from('products')
        .select(`
          *,
          category:categories(*)
        `, { count: 'exact' });

      if (filters?.category_id) {
        query = query.eq('category_id', filters.category_id);
      }

      if (filters?.search) {
        query = query.or(`name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
      }

      if (filters?.is_featured !== undefined) {
        query = query.eq('is_featured', filters.is_featured);
      }

      if (filters?.is_active !== undefined) {
        query = query.eq('is_active', filters.is_active);
      }

      const orderBy = filters?.order_by || 'created_at';
      const orderDirection = filters?.order_direction || 'desc';
      query = query.order(orderBy, { ascending: orderDirection === 'asc' });

      if (filters?.limit) {
        query = query.limit(filters.limit);
      }

      if (filters?.offset) {
        query = query.range(filters.offset, filters.offset + (filters.limit || 10) - 1);
      }

      const { data, error, count } = await query;
      
      if (error) throw error;
      return { data: data || [], count: count || 0 };
    },

    getById: async (id: string): Promise<Product> => {
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          category:categories(*)
        `)
        .eq('id', id)
        .single();
      
      if (error) throw error;
      return data;
    },

    create: async (product: Omit<Product, 'id' | 'created_at' | 'updated_at' | 'category'>): Promise<Product> => {
      const { data, error } = await supabase
        .from('products')
        .insert(product)
        .select(`
          *,
          category:categories(*)
        `)
        .single();
      
      if (error) throw error;
      return data;
    },

    update: async (id: string, updates: Partial<Product>): Promise<Product> => {
      const { data, error } = await supabase
        .from('products')
        .update(updates)
        .eq('id', id)
        .select(`
          *,
          category:categories(*)
        `)
        .single();
      
      if (error) throw error;
      return data;
    },

    delete: async (id: string): Promise<void> => {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
    }
  },

  // Hero Images
  heroImages: {
    getAll: async (): Promise<HeroImage[]> => {
      const { data, error } = await supabase
        .from('hero_images')
        .select('*')
        .order('order_index');
      
      if (error) throw error;
      return data || [];
    },

    create: async (heroImage: Omit<HeroImage, 'id' | 'created_at'>): Promise<HeroImage> => {
      const { data, error } = await supabase
        .from('hero_images')
        .insert(heroImage)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },

    update: async (id: string, updates: Partial<HeroImage>): Promise<HeroImage> => {
      const { data, error } = await supabase
        .from('hero_images')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },

    delete: async (id: string): Promise<void> => {
      const { error } = await supabase
        .from('hero_images')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
    },

    updateOrder: async (images: { id: string; order_index: number }[]): Promise<void> => {
      const { error } = await supabase.rpc('update_hero_images_order', {
        image_updates: images
      });
      
      if (error) throw error;
    }
  },

  // File Upload
  uploadFile: async (file: File, bucket: string, path: string): Promise<string> => {
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(path, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) throw error;

    const { data: { publicUrl } } = supabase.storage
      .from(bucket)
      .getPublicUrl(data.path);

    return publicUrl;
  },

  // Authentication
  auth: {
    signIn: async (email: string, password: string) => {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      
      if (error) throw error;
      return data;
    },

    signOut: async () => {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    },

    getCurrentUser: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      return user;
    },

    isAdmin: async (): Promise<boolean> => {
      const user = await api.auth.getCurrentUser();
      if (!user) return false;

      const { data, error } = await supabase
        .from('admin_users')
        .select('id')
        .eq('id', user.id)
        .eq('is_active', true)
        .single();

      return !error && !!data;
    }
  }
};