import { useState } from 'react';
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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Trash2, Edit, Plus, Star, MessageSquare, Quote, Building2, Upload } from "lucide-react";
import { useTestimonials } from '@/hooks/useTestimonials';
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

const TestimonialsAdmin = () => {
  const { testimonials, isLoading, addTestimonial, updateTestimonial, deleteTestimonial } = useTestimonials();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<any>(null);
  const [uploading, setUploading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    business: '',
    comment: '',
    rating: 5,
    image: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'rating' ? Number(value) : value }));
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    try {
      let imageUrl = formData.image;
      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      }

      const payload = {
        ...formData,
        content: formData.comment,
        image: imageUrl
      };

      if (editingId) {
        updateTestimonial({ ...payload, id: editingId });
      } else {
        addTestimonial(payload);
      }
      setIsDialogOpen(false);
      resetForm();
    } catch (error: any) {
      alert('Error: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = (testimonial: any) => {
    setEditingId(testimonial.id);
    setFormData({
      name: testimonial.name,
      business: testimonial.business || '',
      comment: testimonial.content || testimonial.comment,
      rating: testimonial.rating,
      image: testimonial.image || ''
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: any) => {
    if (window.confirm('Are you sure you want to delete this testimonial?')) {
      deleteTestimonial(id);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setImageFile(null);
    setFormData({ name: '', business: '', comment: '', rating: 5, image: '' });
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
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">Testimonials</h2>
          <p className="text-gray-500">Manage client feedback and social proof displayed on the site.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="bg-blue-600 hover:bg-blue-700 shadow-md">
              <Plus className="mr-2 h-4 w-4" /> Add Testimonial
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[450px]">
            <DialogHeader>
              <DialogTitle>{editingId ? 'Edit Testimonial' : 'New Testimonial'}</DialogTitle>
              <DialogDescription>Capture customer appreciation to build trust with new visitors.</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="image">Profile Photo</Label>
                <div className="flex items-center gap-4">
                  {formData.image && !imageFile && (
                    <img src={formData.image} alt="Preview" className="h-12 w-12 object-cover rounded-full border" />
                  )}
                  {imageFile && (
                    <div className="h-12 w-12 bg-blue-50 flex items-center justify-center rounded-full border border-blue-200 text-blue-500 text-xs text-center">
                       New
                    </div>
                  )}
                  <div className="flex-1">
                    <Label htmlFor="t-file-upload" className="cursor-pointer bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-3 py-2 rounded-md inline-flex items-center gap-2 text-sm transition-all">
                      <Upload size={14} /> {imageFile ? 'Change File' : 'Upload Photo'}
                    </Label>
                    <Input 
                      id="t-file-upload" 
                      type="file" 
                      accept="image/*" 
                      onChange={handleFileChange} 
                      className="hidden" 
                    />
                    {imageFile && (
                       <span className="ml-2 text-xs text-gray-500">{imageFile.name}</span>
                    )}
                  </div>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="name">Client Name</Label>
                <Input id="name" name="name" value={formData.name} onChange={handleInputChange} placeholder="e.g. Ankit Sharma" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="business">Company / Role</Label>
                <Input id="business" name="business" value={formData.business} onChange={handleInputChange} placeholder="e.g. CEO, Sharma Textiles" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="comment">Testimonial Content</Label>
                <Textarea id="comment" name="comment" value={formData.comment} onChange={handleInputChange} placeholder="What did they say about your service?" required className="min-h-[120px]" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="rating">Star Rating</Label>
                <select 
                  id="rating" 
                  name="rating" 
                  value={formData.rating} 
                  onChange={handleInputChange}
                  className="flex h-11 w-full rounded-md border border-input bg-gray-50/50 px-3 py-2 text-sm focus:bg-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <option value="5">5 Stars (Excellent)</option>
                  <option value="4">4 Stars (Great)</option>
                  <option value="3">3 Stars (Good)</option>
                  <option value="2">2 Stars (Fair)</option>
                  <option value="1">1 Star (Poor)</option>
                </select>
              </div>
              <DialogFooter className="pt-4 border-t">
                 <Button variant="outline" type="button" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                 <Button type="submit" className="bg-blue-600 hover:bg-blue-700" disabled={uploading}>
                    {uploading ? 'Uploading...' : (editingId ? 'Update Feedback' : 'Save Testimonial')}
                 </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
        <div className="rounded-xl border border-gray-200 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50/80">
                <TableHead className="py-4 pl-6 font-semibold">Customer</TableHead>
                <TableHead className="font-semibold">Testimonial Content</TableHead>
                <TableHead className="font-semibold">Rating</TableHead>
                <TableHead className="font-semibold">Date</TableHead>
                <TableHead className="text-right pr-6 font-semibold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {testimonials.length === 0 ? (
                 <TableRow>
                   <TableCell colSpan={5} className="text-center py-12 text-gray-500">
                      <div className="flex flex-col items-center gap-2">
                         <Quote size={40} className="text-gray-200 rotate-180" />
                         <p>No testimonials yet. Your great service deserves recognition!</p>
                      </div>
                   </TableCell>
                 </TableRow>
              ) : (
                testimonials.map((t) => (
                  <TableRow key={t.id} className="hover:bg-blue-50/30 transition-colors border-b last:border-0">
                    <TableCell className="font-medium py-4 pl-6">
                      <div className="flex items-center gap-3">
                         {t.image ? (
                             <img src={t.image} alt={t.name} className="h-10 w-10 rounded-full object-cover border" />
                         ) : (
                             <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                                {t.name.charAt(0)}
                             </div>
                         )}
                         <div className="flex flex-col">
                           <span className="text-gray-900 font-bold">{t.name}</span>
                           <span className="text-xs text-gray-500 flex items-center gap-1">
                              <Building2 size={12} /> {t.business || t.role}
                           </span>
                         </div>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-md">
                       <p className="text-gray-700 text-sm leading-relaxed italic line-clamp-2">
                          "{t.content || t.comment}"
                       </p>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={14} 
                            fill={i < (Number(t.rating) || 0) ? "currentColor" : "none"} 
                            className={i < (Number(t.rating) || 0) ? "" : "text-gray-300"}
                          />
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-500 text-sm">
                      {new Date(t.date || t.created_at || '').toLocaleDateString('en-IN', {
                         day: '2-digit', month: 'short', year: 'numeric'
                      })}
                    </TableCell>
                    <TableCell className="text-right pr-6 space-x-2">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-9 w-9 p-0 hover:bg-blue-50 hover:text-blue-600 rounded-full transition-all"
                        onClick={() => handleEdit(t)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-9 w-9 p-0 hover:bg-red-50 hover:text-red-700 rounded-full transition-all"
                        onClick={() => handleDelete(t.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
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

export default TestimonialsAdmin;
