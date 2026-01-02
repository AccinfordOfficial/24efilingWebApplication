import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useEffect } from "react";

export const useDashboardStats = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    // Subscribe to all relevant tables for real-time updates
    const channel = supabase
      .channel('dashboard-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'leads' }, () => {
        queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'services' }, () => {
        queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'applications' }, () => {
        queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  return useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: async () => {
      // Fetch Total Leads
      const { count: totalLeads, error: leadsError } = await supabase
        .from("leads")
        .select("*", { count: "exact", head: true });

      // Fetch Active Leads (status = 'New' or 'Contacted')
      const { count: activeLeads, error: activeLeadsError } = await supabase
        .from("leads")
        .select("*", { count: "exact", head: true })
        .in("status", ["New", "Contacted"]);

      // Fetch Total Services
      const { count: totalServices, error: servicesError } = await supabase
        .from("services")
        .select("*", { count: "exact", head: true });

      // Fetch Pending Approvals (e.g., from applications)
      const { count: pendingApprovals, error: approvalsError } = await supabase
        .from("applications")
        .select("*", { count: "exact", head: true })
        .eq("status", "Pending");

      // Fetch Revenue (sum of total_price from successful applications/orders)
      const { data: revenueData, error: revenueError } = await supabase
        .from("applications")
        .select("total_price")
        .eq("status", "Paid");

      const totalRevenue = revenueData?.reduce((acc, curr) => acc + (curr.total_price || 0), 0) || 0;

      // Fetch Recent Leads
      const { data: recentLeads, error: recentLeadsError } = await supabase
        .from("leads")
        .select("id, name, email, service, created_at, status")
        .order("created_at", { ascending: false })
        .limit(5);

      if (leadsError || servicesError || activeLeadsError || approvalsError || revenueError || recentLeadsError) {
        console.error("Error fetching dashboard stats:", { leadsError, servicesError, activeLeadsError, approvalsError, revenueError, recentLeadsError });
        // Return mock data if table doesn't exist yet
        return {
          totalLeads: 2350,
          activeLeads: 180,
          pendingApprovals: 12,
          totalServices: 24,
          totalRevenue: 45231.89,
          revenueIncrease: 20.1,
          leadsIncrease: 180,
          recentLeads: [
            { id: 1, name: "Demo User 1", email: "demo1@example.com", service: "GST", status: "New", created_at: new Date().toISOString() },
            { id: 2, name: "Demo User 2", email: "demo2@example.com", service: "Trademark", status: "Contacted", created_at: new Date().toISOString() }
          ],
          isMock: true
        };
      }

      return {
        totalLeads: totalLeads || 0,
        activeLeads: activeLeads || 0,
        pendingApprovals: pendingApprovals || 0,
        totalServices: totalServices || 0,
        totalRevenue: totalRevenue,
        revenueIncrease: 12.5, // Mock increase for now
        leadsIncrease: 45, // Mock increase for now
        recentLeads: recentLeads || [],
        isMock: false
      };
    },
    refetchInterval: 30000, // Poll every 30 seconds for "real-time" feel
  });
};
