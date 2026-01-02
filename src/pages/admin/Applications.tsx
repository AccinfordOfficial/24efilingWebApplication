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
import { MoreHorizontal, Download, Eye, Trash2, CheckCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useApplications } from '@/hooks/useApplications';
import { Skeleton } from "@/components/ui/skeleton";

const Applications = () => {
  const { data: applications, isLoading, updateApplicationStatus, deleteApplication } = useApplications();

  const DisplayApps = applications || [];

  const handleStatusUpdate = (id: string | number, status: string) => {
    updateApplicationStatus.mutate({ id, status });
  };

  const handleDelete = (id: string | number) => {
    if (window.confirm("Are you sure you want to delete this application?")) {
      deleteApplication.mutate(id);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6 p-6">
        <Skeleton className="h-10 w-[200px]" />
        <Skeleton className="h-[400px] w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">Applications</h2>
          <p className="text-gray-500 text-sm">Monitor and process all service applications in real-time.</p>
        </div>
        <Button variant="outline" className="gap-2 shadow-sm border-gray-300">
          <Download size={16} /> Export All
        </Button>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50/80">
              <TableHead className="font-semibold py-4 pl-6">ID</TableHead>
              <TableHead className="font-semibold">Service</TableHead>
              <TableHead className="font-semibold">Applicant</TableHead>
              <TableHead className="font-semibold">Date Filed</TableHead>
              <TableHead className="font-semibold">Documents</TableHead>
              <TableHead className="font-semibold">Status</TableHead>
              <TableHead className="text-right font-semibold pr-6">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {DisplayApps.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center text-gray-500">
                  No applications found in the database.
                </TableCell>
              </TableRow>
            ) : (
              DisplayApps.map((app: any) => (
                <TableRow key={app.id} className="hover:bg-blue-50/30 transition-colors border-b last:border-0">
                  <TableCell className="font-medium text-blue-600 pl-6 py-4">
                    {typeof app.id === 'string' && app.id.length > 20 ? `#${app.id.substring(0, 8).toUpperCase()}` : app.id}
                  </TableCell>
                  <TableCell className="font-medium">{app.services?.name || app.service?.name}</TableCell>
                  <TableCell>{app.leads?.name || app.applicant}</TableCell>
                  <TableCell className="text-gray-600 font-sans">
                    {new Date(app.created_at || app.date).toLocaleDateString('en-IN', {
                      day: '2-digit', month: 'short', year: 'numeric'
                    })}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="bg-gray-100 text-gray-700 hover:bg-gray-200">
                      {Array.isArray(app.documents) ? app.documents.length : (app.documents || 0)} Files
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      className={`${
                        app.status === 'Pending' ? 'bg-amber-500 hover:bg-amber-600' :
                        app.status === 'Approved' ? 'bg-emerald-500 hover:bg-emerald-600' :
                        app.status === 'Rejected' ? 'bg-red-500 hover:bg-red-600' :
                        app.status === 'Paid' ? 'bg-blue-600 hover:bg-blue-700' :
                        'bg-gray-500 hover:bg-gray-600'
                      } text-white border-none shadow-sm px-3 py-1`}
                    >
                      {app.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-9 w-9 p-0 hover:bg-gray-200 rounded-full transition-colors">
                          <MoreHorizontal className="h-5 w-5" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-[200px] p-1 shadow-xl border-gray-100">
                        <DropdownMenuLabel className="text-xs text-gray-400 px-2 py-1">Management</DropdownMenuLabel>
                        <DropdownMenuItem className="gap-2 focus:bg-blue-50 cursor-pointer">
                          <Eye size={16} className="text-gray-400" /> View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem className="p-0">
                           <Select onValueChange={(val) => handleStatusUpdate(app.id, val)}>
                              <SelectTrigger className="border-none shadow-none h-9 w-full rounded-none focus:ring-0 px-2 justify-start gap-2">
                                <CheckCircle size={16} className="text-gray-400" />
                                <span className="text-sm">Change Status</span>
                              </SelectTrigger>
                              <SelectContent position="popper">
                                <SelectItem value="Pending">Pending</SelectItem>
                                <SelectItem value="In Review">In Review</SelectItem>
                                <SelectItem value="Approved">Approved</SelectItem>
                                <SelectItem value="Paid">Paid</SelectItem>
                                <SelectItem value="Rejected">Rejected</SelectItem>
                              </SelectContent>
                           </Select>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 focus:bg-blue-50 cursor-pointer">
                          <Download size={16} className="text-gray-400" /> Download Docs
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleDelete(app.id)}
                          className="gap-2 text-red-600 focus:bg-red-50 focus:text-red-700 cursor-pointer"
                        >
                          <Trash2 size={16} /> Delete Record
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              )
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Applications;
