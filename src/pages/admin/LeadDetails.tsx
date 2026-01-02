import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Calendar, Mail, Phone, Tag, User, FileText, CheckCircle2, Send, X } from "lucide-react";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const LeadDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const [isEmailOpen, setIsEmailOpen] = useState(false);
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");

  const { data: lead, isLoading } = useQuery({
    queryKey: ["lead", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("leads")
        .select("*")
        .eq("id", id)
        .single();
      
      if (error) throw error;
      return data;
    },
    enabled: !!id
  });

  const updateLeadStatus = useMutation({
    mutationFn: async (status: string) => {
      const { error } = await supabase
        .from("leads")
        .update({ status })
        .eq("id", id);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      queryClient.invalidateQueries({ queryKey: ["lead", id] });
      toast.success("Lead status updated successfully");
    },
    onError: () => {
      toast.error("Failed to update status");
    }
  });

  const handleSendEmail = () => {
    if (!lead?.email) {
      toast.error("No email address available for this lead.");
      return;
    }
    
    // Construct mailto link
    const subject = encodeURIComponent(emailSubject || `Response to 24efiling Inquiry: ${lead.service}`);
    const body = encodeURIComponent(emailBody || `Dear ${lead.name},\n\nThank you for your inquiry regarding ${lead.service}.\n\nBest regards,\n24efiling Team`);
    
    window.location.href = `mailto:${lead.email}?subject=${subject}&body=${body}`;
    
    setIsEmailOpen(false);
    toast.success("Email client opened with your message.");
  };

  if (isLoading) {
    return (
      <div className="space-y-6 p-6">
        <div className="flex items-center gap-4">
          <Skeleton className="h-10 w-10 rounded-full" />
          <Skeleton className="h-8 w-64" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton className="h-64 w-full rounded-xl" />
          <Skeleton className="h-64 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  if (!lead) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Lead Not Found</h2>
        <p className="text-gray-500 mt-2">The lead you are looking for does not exist or has been deleted.</p>
        <Button onClick={() => navigate('/admin/leads')} className="mt-6">
          Back to Leads
        </Button>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'New': return 'bg-blue-600';
      case 'Contacted': return 'bg-amber-500';
      case 'Converted': return 'bg-emerald-500';
      case 'Closed': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans max-w-5xl mx-auto">
      <div className="flex items-center gap-4 border-b pb-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/admin/leads')}>
          <ArrowLeft size={20} />
        </Button>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            Lead Details 
            <Badge className={`${getStatusColor(lead.status)} text-white border-none`}>
              {lead.status}
            </Badge>
          </h2>
          <p className="text-sm text-gray-500">ID: {lead.id}</p>
        </div>
        <div className="ml-auto flex gap-3">
          <Select 
            defaultValue={lead.status} 
            onValueChange={(val) => updateLeadStatus.mutate(val)}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Update Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="New">New</SelectItem>
              <SelectItem value="Contacted">Contacted</SelectItem>
              <SelectItem value="Converted">Converted</SelectItem>
              <SelectItem value="Closed">Closed</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Customer Info Card */}
        <Card className="md:col-span-2 shadow-sm border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <User size={20} className="text-blue-600" />
              Customer Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-500">Full Name</label>
                <p className="text-base font-semibold text-gray-900">{lead.name}</p>
              </div>
              
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-500">Created Date</label>
                <div className="flex items-center gap-2 text-gray-900">
                  <Calendar size={16} className="text-gray-400" />
                  {new Date(lead.created_at).toLocaleString('en-IN', { 
                    dateStyle: 'medium', 
                    timeStyle: 'short' 
                  })}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-500">Email Address</label>
                <div className="flex items-center gap-2 text-gray-900">
                  <Mail size={16} className="text-gray-400" />
                  <a href={`mailto:${lead.email}`} className="hover:text-blue-600 hover:underline">
                    {lead.email}
                  </a>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-500">Phone Number</label>
                <div className="flex items-center gap-2 text-gray-900">
                  <Phone size={16} className="text-gray-400" />
                  <a href={`tel:${lead.phone}`} className="hover:text-blue-600 hover:underline">
                    {lead.phone || 'N/A'}
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <label className="text-sm font-medium text-gray-500 block mb-2">Description / Notes</label>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-gray-700 min-h-[100px] whitespace-pre-wrap">
                {lead.description || 'No description provided.'}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Service Info Card */}
        <Card className="shadow-sm border-gray-200 h-fit">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Tag size={20} className="text-blue-600" />
              Service Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
               <span className="text-sm text-blue-600 font-semibold uppercase tracking-wider">Requested Service</span>
               <p className="text-xl font-bold text-gray-900 mt-1">{lead.service}</p>
             </div>

             <div className="space-y-3 pt-2">
               <h4 className="text-sm font-medium text-gray-900">Quick Actions</h4>
               
               <Dialog open={isEmailOpen} onOpenChange={setIsEmailOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full justify-start gap-2 bg-blue-600 hover:bg-blue-700">
                      <Mail size={16} /> Send Email
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle>Compose Email</DialogTitle>
                      <DialogDescription>
                        Send an email to {lead.name} ({lead.email})
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Input 
                          id="subject" 
                          placeholder="Regarding your inquiry..."
                          value={emailSubject}
                          onChange={(e) => setEmailSubject(e.target.value)}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="body">Message</Label>
                        <Textarea 
                          id="body" 
                          placeholder="Type your message here..." 
                          className="min-h-[150px]"
                          value={emailBody}
                          onChange={(e) => setEmailBody(e.target.value)}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsEmailOpen(false)}>Cancel</Button>
                      <Button onClick={handleSendEmail} className="gap-2">
                        <Send size={16} /> Open Mail Client
                      </Button>
                    </DialogFooter>
                  </DialogContent>
               </Dialog>

               <Button variant="outline" className="w-full justify-start gap-2" onClick={() => window.location.href=`tel:${lead.phone}`}>
                 <Phone size={16} /> Call Customer
               </Button>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LeadDetails;
