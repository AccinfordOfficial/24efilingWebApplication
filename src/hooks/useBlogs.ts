import { useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export interface Blog {
    id: number | string;
    title: string;
    excerpt: string;
    author: string;
    date: string;
    category: string;
    image: string;
    readTime: string;
    trending: boolean;
    content?: string;
}

// Default mock blogs to seed the storage if database is empty
export const initialBlogs = [
    {
      id: 1,
      title: 'Complete Guide to Private Limited Company Registration in 2024',
      excerpt: 'Everything you need to know about registering a private limited company, from documentation to compliance requirements.',
      author: 'CA Priya Sharma',
      date: '2024-01-15',
      category: 'Company Registration',
      image: '/hero-bg.jpg',
      readTime: '5 min read',
      trending: true
    },
    {
      id: 2,
      title: 'GST Registration: Step-by-Step Process and Requirements',
      excerpt: 'Detailed walkthrough of GST registration process, required documents, and common mistakes to avoid.',
      author: 'CS Rajesh Kumar',
      date: '2024-01-12',
      category: 'GST',
      image: '/hero-bg.jpg',
      readTime: '7 min read',
      trending: true
    }
];

export const useBlogs = () => {
    const queryClient = useQueryClient();

    const { data: blogs = [], isLoading, error: fetchError } = useQuery({
        queryKey: ['blogs'],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('blogs')
                .select('*')
                .order('created_at', { ascending: false });
            
            if (error) {
                console.error('Error fetching blogs:', error);
                throw error;
            }

            // if (data.length === 0) {
            //     return initialBlogs;
            // }

            return data.map(blog => ({
                ...blog,
                date: blog.date || (blog.created_at ? new Date(blog.created_at).toISOString().split('T')[0] : ''),
            })) as Blog[];
        }
    });

    useEffect(() => {
        const channel = supabase
            .channel('blogs-changes')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'blogs' }, () => {
                queryClient.invalidateQueries({ queryKey: ['blogs'] });
            })
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [queryClient]);

    const addBlogMutation = useMutation({
        mutationFn: async (newBlog: Omit<Blog, 'id'>) => {
            const { data, error } = await supabase
                .from('blogs')
                .insert([newBlog])
                .select()
                .single();
            if (error) throw error;
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
            toast.success("Blog published successfully");
        },
        onError: (error: any) => {
            toast.error(`Error adding blog: ${error.message}`);
        }
    });

    const updateBlogMutation = useMutation({
        mutationFn: async (updatedBlog: Blog) => {
            const { id, ...updateData } = updatedBlog;
            const { data, error } = await supabase
                .from('blogs')
                .update(updateData)
                .eq('id', id)
                .select()
                .single();
            if (error) throw error;
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
            toast.success("Blog updated successfully");
        },
        onError: (error: any) => {
            toast.error(`Error updating blog: ${error.message}`);
        }
    });

    const deleteBlogMutation = useMutation({
        mutationFn: async (id: number | string) => {
            const { error } = await supabase
                .from('blogs')
                .delete()
                .eq('id', id);
            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
            toast.success("Blog deleted successfully");
        },
        onError: (error: any) => {
            toast.error(`Error deleting blog: ${error.message}`);
        }
    });

    return { 
        blogs, 
        isLoading,
        error: fetchError,
        addBlog: addBlogMutation.mutate, 
        deleteBlog: deleteBlogMutation.mutate, 
        updateBlog: updateBlogMutation.mutate 
    };
};
