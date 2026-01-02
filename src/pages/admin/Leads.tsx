import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Search, Download, MoreHorizontal, X, Trash2, CheckCircle2 } from "lucide-react";

import { useLeads } from '@/hooks/useLeads';
import { Skeleton } from "@/components/ui/skeleton";

const Leads = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [serviceFilter, setServiceFilter] = useState<string>("all");
  const navigate = useNavigate();
  
  const { data: leads, isLoading, updateLeadStatus, deleteLead } = useLeads();

  const DisplayLeads = leads || [];

  // Get unique services for filter
  const services = Array.from(new Set(DisplayLeads.map(l => l.service))).filter(Boolean);

  const filteredLeads = DisplayLeads.filter(lead => {
    const matchesSearch = 
      lead.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.service?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || lead.status === statusFilter;
    const matchesService = serviceFilter === "all" || lead.service === serviceFilter;

    return matchesSearch && matchesStatus && matchesService;
  });

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("all");
    setServiceFilter("all");
  };

  const handleUpdateStatus = (id: string | number, status: string) => {
    updateLeadStatus.mutate({ id, status });
  };

  const handleDeleteLead = (id: string | number) => {
    if (window.confirm("Are you sure you want to delete this lead?")) {
      deleteLead.mutate(id);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6 p-6">
        <Skeleton className="h-10 w-[250px]" />
        <Skeleton className="h-[400px] w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">Leads Management</h2>
          <p className="text-gray-500">Manage and track all incoming user inquiries in real-time.</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" className="flex items-center gap-2 shadow-sm border-gray-300">
             <Download size={16} /> Export
           </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 text-gray-400" size={16} />
            <Input 
              placeholder="Search by name, email or service..." 
              className="pl-9 h-11 bg-gray-50/50 focus:bg-white transition-all ring-offset-blue-500" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <div className="w-[160px]">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="h-11 bg-gray-50/50">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="New">New</SelectItem>
                  <SelectItem value="Contacted">Contacted</SelectItem>
                  <SelectItem value="Converted">Converted</SelectItem>
                  <SelectItem value="Closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="w-[180px]">
              <Select value={serviceFilter} onValueChange={setServiceFilter}>
                <SelectTrigger className="h-11 bg-gray-50/50">
                  <SelectValue placeholder="Service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Services</SelectItem>
                  {services.map((service) => (
                    <SelectItem key={service as string} value={service as string}>
                      {service as string}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {(searchTerm || statusFilter !== "all" || serviceFilter !== "all") && (
              <Button 
                variant="ghost" 
                onClick={clearFilters}
                className="h-11 px-3 text-gray-500 hover:text-gray-900 hover:bg-gray-100"
              >
                <X size={16} className="mr-2" />
                Clear
              </Button>
            )}
          </div>
        </div>


        <div className="rounded-xl border border-gray-200 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50/80">
                <TableHead className="w-[120px] font-semibold py-4">ID</TableHead>
                <TableHead className="font-semibold px-4">Customer</TableHead>
                <TableHead className="font-semibold">Service</TableHead>
                <TableHead className="font-semibold">Status</TableHead>
                <TableHead className="font-semibold">Date</TableHead>
                <TableHead className="text-right font-semibold pr-6">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeads.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center text-gray-500">
                    No leads found matching your filters.
                  </TableCell>
                </TableRow>
              ) : (
                filteredLeads.map((lead) => (
                  <TableRow 
                    key={lead.id} 
                    className="hover:bg-blue-50/30 transition-colors border-b last:border-0 cursor-pointer group"
                    onClick={() => navigate(`/admin/leads/${lead.id}`)}
                  >
                    <TableCell className="font-medium text-blue-600 pl-4 py-4 group-hover:text-blue-700">
                      #LD-{typeof lead.id === 'string' ? lead.id.substring(0, 5).toUpperCase() : lead.id}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-semibold text-gray-900">{lead.name}</span>
                        <span className="text-xs text-gray-500">{lead.email}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-white text-gray-700 border-gray-300 font-normal">
                        {lead.service}
                      </Badge>
                    </TableCell>
                    <TableCell>
                       <Badge 
                         className={`${
                           lead.status === 'New' ? 'bg-blue-600' :
                           lead.status === 'Contacted' ? 'bg-amber-500' :
                           lead.status === 'Converted' ? 'bg-emerald-500' :
                           'bg-gray-400'
                         } text-white hover:opacity-90 transition-all border-none shadow-sm`}
                       >
                         {lead.status}
                       </Badge>
                     </TableCell>
                    <TableCell className="text-gray-600">
                      {lead.created_at ? new Date(lead.created_at).toLocaleDateString('en-IN', {
                        day: '2-digit', month: 'short', year: 'numeric'
                      }) : lead.date}
                    </TableCell>
                    <TableCell className="text-right pr-6" onClick={(e) => e.stopPropagation()}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-9 w-9 p-0 hover:bg-gray-200 rounded-full transition-colors">
                            <MoreHorizontal className="h-5 w-5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-[180px] p-1 shadow-xl border-gray-100">
                          <DropdownMenuLabel className="text-xs text-gray-400 px-2 py-1">Management</DropdownMenuLabel>
                          <DropdownMenuItem className="gap-2 cursor-pointer focus:bg-blue-50 flex items-center">
                            <CheckCircle2 size={16} className="text-gray-400" /> View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem className="p-0">
                             <Select onValueChange={(val) => handleUpdateStatus(lead.id, val)}>
                                <SelectTrigger className="border-none shadow-none h-9 w-full rounded-none focus:ring-0 px-2">
                                  <span className="text-sm">Change Status</span>
                                </SelectTrigger>
                                <SelectContent position="popper">
                                  <SelectItem value="New">New</SelectItem>
                                  <SelectItem value="Contacted">Contacted</SelectItem>
                                  <SelectItem value="Converted">Converted</SelectItem>
                                  <SelectItem value="Closed">Closed</SelectItem>
                                </SelectContent>
                             </Select>
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleDeleteLead(lead.id)}
                            className="gap-2 text-red-600 cursor-pointer focus:bg-red-50 focus:text-red-700"
                          >
                            <Trash2 size={16} /> Delete Lead
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default Leads;
