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
import { Trash2, Edit, Plus, Search, Newspaper, Clock, User, Tag, Upload, X } from "lucide-react";
import { useBlogs } from '@/hooks/useBlogs';
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

const BlogsAdmin = () => {
  const { blogs, isLoading, addBlog, deleteBlog, updateBlog } = useBlogs();
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<any>(null);
  const [uploading, setUploading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    author: '',
    category: '',
    image: '/hero-bg.jpg',
    readTime: '5 min read',
    date: new Date().toISOString().split('T')[0],
    trending: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    try {
      let imageUrl = formData.image;
      if (imageFile) {
          imageUrl = await uploadImage(imageFile);
      }

      if (editingBlog) {
        updateBlog({
            ...formData,
            image: imageUrl,
            id: editingBlog.id
        });
      } else {
        addBlog({
            ...formData,
            image: imageUrl
        });
      }
      setIsDialogOpen(false);
      resetForm();
    } catch (error: any) {
      console.error('Error uploading image:', error);
      // toast.error is handled in hooks, but upload error needs handling here
      alert('Error uploading image: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = (blog: any) => {
    setEditingBlog(blog);
    setFormData({
      title: blog.title,
      excerpt: blog.excerpt,
      content: blog.content || '',
      author: blog.author,
      category: blog.category,
      image: blog.image,
      readTime: blog.readTime,
      date: blog.date ? blog.date.split('T')[0] : new Date().toISOString().split('T')[0],
      trending: blog.trending
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number | string) => {
    if (window.confirm('Are you sure you want to delete this blog post?')) {
      deleteBlog(id);
    }
  };

  const resetForm = () => {
    setEditingBlog(null);
    setImageFile(null);
    setFormData({
      title: '',
      excerpt: '',
      content: '',
      author: '',
      category: '',
      image: '/hero-bg.jpg',
      readTime: '5 min read',
      date: new Date().toISOString().split('T')[0],
      trending: false
    });
  };

  const filteredBlogs = blogs.filter(blog =>
    (blog.title?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
    (blog.author?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
    (blog.category?.toLowerCase() || "").includes(searchTerm.toLowerCase())
  );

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
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">Blogs Management</h2>
          <p className="text-gray-500">Create and manage insightful blog posts for your audience.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="bg-blue-600 hover:bg-blue-700 shadow-md">
              <Plus className="mr-2 h-4 w-4" /> Add New Blog
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingBlog ? 'Edit Blog' : 'Create New Blog'}</DialogTitle>
              <DialogDescription>
                Fill in the publishing details for your blog post here.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="image">Banner Image</Label>
                <div className="flex items-center gap-4">
                  {formData.image && !imageFile && (
                    <img src={formData.image} alt="Preview" className="h-16 w-16 object-cover rounded-md" />
                  )}
                  {imageFile && (
                    <div className="h-16 w-16 bg-blue-50 flex items-center justify-center rounded-md border border-blue-200 text-blue-500 text-xs">
                       New
                    </div>
                  )}
                  <div className="flex-1">
                    <Label htmlFor="file-upload" className="cursor-pointer bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-md inline-flex items-center gap-2 transition-all">
                      <Upload size={16} /> {imageFile ? 'Change File' : 'Upload Image'}
                    </Label>
                    <Input 
                      id="file-upload" 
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
                {/* Fallback URL input just in case */}
                <div className="flex items-center gap-2 mt-1">
                   <span className="text-xs text-gray-400">OR</span>
                   <Input id="image-url" name="image" value={formData.image} onChange={handleInputChange} placeholder="Image URL" className="h-8 text-xs" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="title">Headline</Label>
                <Input id="title" name="title" value={formData.title} onChange={handleInputChange} placeholder="e.g. Navigating GST Registration" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="excerpt">Short Summary</Label>
                <Textarea id="excerpt" name="excerpt" value={formData.excerpt} onChange={handleInputChange} placeholder="Brief description to entice readers..." required className="min-h-[80px]" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="content">Full Article Content</Label>
                <Textarea id="content" name="content" value={formData.content} onChange={handleInputChange} placeholder="Write your full article here..." required className="min-h-[200px]" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="author">Author Name</Label>
                  <Input id="author" name="author" value={formData.author} onChange={handleInputChange} placeholder="Writer's name" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="category">Topic/Category</Label>
                  <Input id="category" name="category" value={formData.category} onChange={handleInputChange} placeholder="e.g. Law, GST, Tax" required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="date">Publish Date</Label>
                  <Input id="date" name="date" type="date" value={formData.date} onChange={handleInputChange} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="readTime">Read Time</Label>
                  <Input id="readTime" name="readTime" value={formData.readTime} onChange={handleInputChange} placeholder="e.g. 5 min read" />
                </div>
              </div>
              <div className="flex items-center space-x-2 pt-2">
                 <input 
                   type="checkbox" 
                   id="trending"
                   name="trending" 
                   checked={formData.trending}
                   onChange={(e) => setFormData(prev => ({ ...prev, trending: e.target.checked }))}
                   className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 border-gray-300 cursor-pointer" 
                  />
                 <Label htmlFor="trending" className="text-sm font-medium cursor-pointer">Mark as Featured / Trending</Label>
              </div>
              <DialogFooter className="pt-4 border-t">
                <Button variant="outline" type="button" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700" disabled={uploading}>
                  {uploading ? 'Uploading...' : (editingBlog ? 'Save Changes' : 'Publish Blog')}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
        <div className="flex gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-3 text-gray-400" size={16} />
            <Input
              placeholder="Search by title, author or category..."
              className="pl-9 h-11 bg-gray-50/50 focus:bg-white transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50/80">
                <TableHead className="py-4 pl-6 font-semibold">Article Details</TableHead>
                <TableHead className="font-semibold">Author</TableHead>
                <TableHead className="font-semibold">Category</TableHead>
                <TableHead className="font-semibold">Date Published</TableHead>
                <TableHead className="font-semibold">Visibility</TableHead>
                <TableHead className="text-right pr-6 font-semibold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBlogs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-gray-500">
                    <div className="flex flex-col items-center gap-2">
                       <Newspaper size={40} className="text-gray-200" />
                       <p>No blog posts found. Share your first insight!</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredBlogs.map((blog) => (
                  <TableRow key={blog.id} className="hover:bg-blue-50/30 transition-colors border-b last:border-0">
                    <TableCell className="max-w-md py-4 pl-6">
                      <div className="flex flex-col gap-1">
                        <span className="font-bold text-gray-900 leading-tight">{blog.title}</span>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                           <span className="flex items-center gap-1"><Clock size={12} /> {blog.readTime}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                       <div className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                          <User size={14} className="text-blue-500" />
                          {blog.author}
                       </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-100 hover:bg-blue-100 flex items-center gap-1 w-fit">
                        <Tag size={10} /> {blog.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-gray-600 text-sm">
                      {new Date(blog.date || '').toLocaleDateString('en-IN', {
                        day: '2-digit', month: 'short', year: 'numeric'
                      })}
                    </TableCell>
                    <TableCell>
                      {blog.trending && (
                        <Badge className="bg-emerald-500 text-white border-none shadow-sm animate-pulse">
                          Trending
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right pr-6 space-x-2">
                       <Button 
                         variant="ghost" 
                         size="icon" 
                         className="h-9 w-9 p-0 hover:bg-blue-50 hover:text-blue-600 rounded-full transition-all"
                         onClick={() => handleEdit(blog)}
                        >
                         <Edit className="h-4 w-4" />
                       </Button>
                       <Button 
                         variant="ghost" 
                         size="icon" 
                         className="h-9 w-9 p-0 hover:bg-red-50 hover:text-red-700 rounded-full transition-all"
                         onClick={() => handleDelete(blog.id)}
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

export default BlogsAdmin;
