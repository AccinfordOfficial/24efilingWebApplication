import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useEffect } from "react";
import { toast } from "sonner";

export const useLeads = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const channel = supabase
      .channel('leads-realtime')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'leads' }, () => {
        queryClient.invalidateQueries({ queryKey: ["leads"] });
        queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  const query = useQuery({
    queryKey: ["leads"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("leads")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching leads:", error);
        throw error;
      }
      return data;
    },
  });

  const updateLeadStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string | number; status: string }) => {
      const { data, error } = await supabase
        .from("leads")
        .update({ status })
        .eq("id", id)
        .select();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      toast.success("Lead status updated successfully");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to update lead status");
    }
  });

  const deleteLead = useMutation({
    mutationFn: async (id: string | number) => {
      const { error } = await supabase
        .from("leads")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      toast.success("Lead deleted successfully");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to delete lead");
    }
  });

  const createLead = useMutation({
    mutationFn: async (newLead: { 
      name: string; 
      email: string; 
      phone: string; 
      service: string; 
      description?: string;
      status?: string;
    }) => {
      const { data, error } = await supabase
        .from("leads")
        .insert([{
          ...newLead,
          status: newLead.status || "Pending",
          created_at: new Date().toISOString()
        }])
        .select();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to submit lead");
    }
  });

  return {
    ...query,
    updateLeadStatus,
    deleteLead,
    createLead,
  };
};
