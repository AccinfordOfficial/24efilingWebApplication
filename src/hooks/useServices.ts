import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useEffect } from "react";
import { toast } from "sonner";

export const useServices = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const channel = supabase
      .channel('services-realtime')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'services' }, () => {
        queryClient.invalidateQueries({ queryKey: ["services-list"] });
        queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  const query = useQuery({
    queryKey: ["services-list"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .order("name", { ascending: true });

      if (error) {
        console.error("Error fetching services:", error);
        throw error;
      }
      return data;
    },
  });

  const createService = useMutation({
    mutationFn: async (newService: any) => {
      const { data, error } = await supabase
        .from("services")
        .insert([newService])
        .select();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["services-list"] });
      toast.success("Service created successfully");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to create service");
    }
  });

  const updateService = useMutation({
    mutationFn: async ({ id, ...updates }: any) => {
      const { data, error } = await supabase
        .from("services")
        .update(updates)
        .eq("id", id)
        .select();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["services-list"] });
      toast.success("Service updated successfully");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to update service");
    }
  });

  const deleteService = useMutation({
    mutationFn: async (id: string | number) => {
      const { error } = await supabase
        .from("services")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["services-list"] });
      toast.success("Service deleted successfully");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to delete service");
    }
  });

  return {
    ...query,
    createService,
    updateService,
    deleteService,
  };
};
