import { useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export interface Testimonial {
    id: string | number;
    name: string;
    business?: string;
    role?: string;
    content: string;
    rating: number;
    created_at?: string;
    date?: string;
    image?: string;
}

export const useTestimonials = () => {
    const queryClient = useQueryClient();

    const { data: testimonials = [], isLoading } = useQuery({
        queryKey: ['testimonials'],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('testimonials')
                .select('*')
                .order('created_at', { ascending: false });
            
            if (error) {
                console.error('Error fetching testimonials:', error);
                throw error;
            }
            return data.map(t => ({
                ...t,
                date: t.date || (t.created_at ? new Date(t.created_at).toISOString().split('T')[0] : '')
            })) as Testimonial[];
        }
    });

    useEffect(() => {
        const channel = supabase
            .channel('testimonials-changes')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'testimonials' }, () => {
                queryClient.invalidateQueries({ queryKey: ['testimonials'] });
            })
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [queryClient]);

    const addMutation = useMutation({
        mutationFn: async (newT: Omit<Testimonial, 'id'>) => {
            const { data, error } = await supabase
                .from('testimonials')
                .insert([newT])
                .select()
                .single();
            if (error) throw error;
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['testimonials'] });
            toast.success("Testimonial added");
        },
        onError: (error: any) => toast.error(error.message)
    });

    const updateMutation = useMutation({
        mutationFn: async (updatedT: Testimonial) => {
            const { id, ...updateData } = updatedT;
            const { data, error } = await supabase
                .from('testimonials')
                .update(updateData)
                .eq('id', id)
                .select()
                .single();
            if (error) throw error;
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['testimonials'] });
            toast.success("Testimonial updated");
        },
        onError: (error: any) => toast.error(error.message)
    });

    const deleteMutation = useMutation({
        mutationFn: async (id: number | string) => {
            const { error } = await supabase
                .from('testimonials')
                .delete()
                .eq('id', id);
            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['testimonials'] });
            toast.success("Testimonial deleted");
        },
        onError: (error: any) => toast.error(error.message)
    });

    return {
        testimonials,
        isLoading,
        addTestimonial: addMutation.mutate,
        updateTestimonial: updateMutation.mutate,
        deleteTestimonial: deleteMutation.mutate
    };
};
