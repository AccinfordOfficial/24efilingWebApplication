import { useState } from "react";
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
import { Edit2, Trash2, Plus, LayoutGrid, Upload } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

import { useServices } from '@/hooks/useServices';
import { Skeleton } from "@/components/ui/skeleton";

const Services = () => {
  const { data: services, isLoading, createService, updateService, deleteService } = useServices();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState<any>(null);
  const [uploading, setUploading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    status: 'Active',
    image: ''
  });

  const DisplayServices = services || [];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const uploadImage = async (file: File) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('uploads')
      .upload(filePath, file);

    if (uploadError) {
      throw uploadError;
    }

    const { data } = supabase.storage.from('uploads').getPublicUrl(filePath);
    return data.publicUrl;
  };

  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    try {
      let imageUrl = formData.image;
      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      }

      createService.mutate({
        ...formData,
        image: imageUrl,
        price: parseFloat(formData.price) || 0
      }, {
        onSuccess: () => {
          setIsAddDialogOpen(false);
          setFormData({ name: '', category: '', price: '', status: 'Active', image: '' });
          setImageFile(null);
        },
        onError: () => {
           // Error toast handled in hook
        }
      });
    } catch (error: any) {
      alert('Error uploading image');
    } finally {
      setUploading(false);
    }
  };

  const handleEditService = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    try {
      let imageUrl = formData.image;
      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      }

      updateService.mutate({
        id: editingService.id,
        ...formData,
        image: imageUrl,
        price: parseFloat(formData.price) || 0
      }, {
        onSuccess: () => {
          setEditingService(null);
          setFormData({ name: '', category: '', price: '', status: 'Active', image: '' });
          setImageFile(null);
        }
      });
    } catch (error) {
       alert('Error updating service');
    } finally {
       setUploading(false);
    }
  };

  const openEditDialog = (service: any) => {
    setEditingService(service);
    setFormData({
      name: service.name,
      category: service.category,
      price: service.price?.toString() || '',
      price: service.price?.toString() || '',
      status: service.status,
      image: service.image || ''
    });
    setImageFile(null);
  };

  const handleDelete = (id: string | number) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      deleteService.mutate(id);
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
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">Services Catalog</h2>
          <p className="text-gray-500 text-sm">Manage the services offered on the platform in real-time.</p>
        </div>
        
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700 shadow-md gap-2">
               <Plus size={18} /> Add New Service
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Service</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddService} className="space-y-4 py-4">
               <div className="flex flex-col gap-2 items-center justify-center mb-4">
                  {imageFile ? (
                    <div className="text-sm text-blue-600 font-medium">{imageFile.name}</div>
                  ) : formData.image ? (
                    <img src={formData.image} className="h-16 w-16 object-cover rounded-md border" alt="Preview" />
                  ) : (
                    <div className="h-16 w-16 bg-gray-100 rounded-md border flex items-center justify-center text-gray-400">
                      <LayoutGrid size={24} />
                    </div>
                  )}
                  <Label htmlFor="s-file-upload" className="cursor-pointer text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-md hover:bg-blue-100 transition-colors flex items-center gap-1">
                    <Upload size={12} /> Upload Icon/Image
                  </Label>
                  <Input id="s-file-upload" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
               </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Name</Label>
                <Input id="name" name="name" value={formData.name} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="category" className="text-right">Category</Label>
                <Input id="category" name="category" value={formData.category} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="price" className="text-right">Price</Label>
                <Input id="price" name="price" type="number" value={formData.price} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <DialogFooter>
                <Button type="submit" disabled={createService.isPending || uploading}>
                  {createService.isPending || uploading ? 'Saving...' : 'Add Service'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50/80">
              <TableHead className="font-semibold py-4 pl-6">Service Name</TableHead>
              <TableHead className="font-semibold">Category</TableHead>
              <TableHead className="font-semibold">Base Price</TableHead>
              <TableHead className="font-semibold">Status</TableHead>
              <TableHead className="text-right font-semibold pr-6">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {DisplayServices.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-32 text-center text-gray-500">
                  No services found. Click "Add New Service" to get started.
                </TableCell>
              </TableRow>
            ) : (
              DisplayServices.map((service) => (
                <TableRow key={service.id} className="hover:bg-blue-50/30 transition-colors border-b last:border-0">
                  <TableCell className="font-semibold text-gray-900 py-4 pl-6 flex items-center gap-3">
                    {service.image ? (
                        <img src={service.image} alt={service.name} className="h-8 w-8 object-cover rounded shadow-sm" />
                    ) : (
                        <LayoutGrid size={16} className="text-blue-500" />
                    )}
                    {service.name}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-gray-50">{service.category}</Badge>
                  </TableCell>
                  <TableCell className="font-medium text-gray-900">
                    {typeof service.price === 'number' ? `₹${service.price.toLocaleString('en-IN')}` : service.price}
                  </TableCell>
                  <TableCell>
                    <Badge 
                      className={`${
                        service.status === 'Active' ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-amber-500 hover:bg-amber-600'
                      } text-white border-none shadow-sm px-3 py-1`}
                    >
                      {service.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right pr-6 space-x-2">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-9 w-9 p-0 hover:bg-blue-50 hover:text-blue-600 rounded-full transition-all"
                      onClick={() => openEditDialog(service)}
                    >
                      <Edit2 size={16} />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-9 w-9 p-0 hover:bg-red-50 hover:text-red-600 rounded-full transition-all"
                      onClick={() => handleDelete(service.id)}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!editingService} onOpenChange={() => setEditingService(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Service</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEditService} className="space-y-4 py-4">
               <div className="flex flex-col gap-2 items-center justify-center mb-4">
                  {imageFile ? (
                    <div className="text-sm text-blue-600 font-medium">{imageFile.name}</div>
                  ) : formData.image ? (
                    <img src={formData.image} className="h-16 w-16 object-cover rounded-md border" alt="Preview" />
                  ) : (
                    <div className="h-16 w-16 bg-gray-100 rounded-md border flex items-center justify-center text-gray-400">
                      <LayoutGrid size={24} />
                    </div>
                  )}
                  <Label htmlFor="edit-file-upload" className="cursor-pointer text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-md hover:bg-blue-100 transition-colors flex items-center gap-1">
                    <Upload size={12} /> Change Image
                  </Label>
                  <Input id="edit-file-upload" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
               </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-name" className="text-right">Name</Label>
              <Input id="edit-name" name="name" value={formData.name} onChange={handleInputChange} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-category" className="text-right">Category</Label>
              <Input id="edit-category" name="category" value={formData.category} onChange={handleInputChange} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-price" className="text-right">Price</Label>
              <Input id="edit-price" name="price" type="number" value={formData.price} onChange={handleInputChange} className="col-span-3" required />
            </div>
            <DialogFooter>
              <Button type="submit" disabled={updateService.isPending || uploading}>
                {updateService.isPending || uploading ? 'Saving...' : 'Update Service'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Services;
