import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useEffect } from "react";
import { toast } from "sonner";

export const useApplications = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const channel = supabase
      .channel('applications-realtime')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'applications' }, () => {
        queryClient.invalidateQueries({ queryKey: ["applications-list"] });
        queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  const query = useQuery({
    queryKey: ["applications-list"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("applications")
        .select(`
          *,
          leads (name),
          services (name)
        `)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching applications:", error);
        throw error;
      }
      return data;
    },
  });

  const updateApplicationStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string | number; status: string }) => {
      const { data, error } = await supabase
        .from("applications")
        .update({ status })
        .eq("id", id)
        .select();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["applications-list"] });
      toast.success("Application status updated successfully");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to update application status");
    }
  });

  const deleteApplication = useMutation({
    mutationFn: async (id: string | number) => {
      const { error } = await supabase
        .from("applications")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["applications-list"] });
      toast.success("Application deleted successfully");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to delete application");
    }
  });

  return {
    ...query,
    updateApplicationStatus,
    deleteApplication,
  };
};
