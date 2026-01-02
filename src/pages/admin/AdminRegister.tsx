import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, UserPlus, ArrowRight, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const AdminRegister = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    // Aggressive sanitization: remove all whitespace, invisible chars, and lowercase
    // This regex removes all non-printable ASCII characters and whitespace
    const cleanEmail = email.replace(/[\x00-\x1F\x7F-\x9F\u200B]/g, '').replace(/\s/g, '').toLowerCase().trim();
    
    // Diagnostic logging for exact characters
    console.log('Final Email String:', `"${cleanEmail}"`);
    console.log('Email Length:', cleanEmail.length);
    console.log('Character Codes:', Array.from(cleanEmail).map(c => c.charCodeAt(0)));

    // Frontend validation regex
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(cleanEmail)) {
      toast.error('The email address format appears invalid in the frontend check.');
      return;
    }

    // Enforce @24efiling.com domain restriction
    if (!cleanEmail.endsWith('@24efiling.com')) {
      toast.error('Only @24efiling.com email addresses are authorized for admin registration.');
      return;
    }

    setLoading(true);

    try {
      console.log('Sending to Supabase:', cleanEmail);
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: {
            full_name: fullName,
            role: 'admin',
          },
        },
      });

      if (error) {
        console.error('Supabase Registration Error:', error);
        throw error;
      }

      if (data.user) {
        toast.success('Registration successful! Please check your email for verification.');
        navigate('/admin/login');
      }
    } catch (error: any) {
      console.error('Registration Catch:', error);
      toast.error(error.message || 'Failed to register');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 border border-gray-200">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
            <UserPlus size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Registration</h1>
          <p className="text-gray-500 mt-2">Create a new admin account for 24eFiling</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3.5 text-gray-400" size={18} />
              <Input
                type="text"
                placeholder="John Doe"
                className="pl-10 h-12 bg-gray-50 border-gray-200 focus:bg-white transition-all"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-gray-700">Email Address</label>
              <span className="text-[10px] text-blue-600 font-medium bg-blue-50 px-2 py-0.5 rounded">Required domain: @24efiling.com</span>
            </div>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
              <Input
                type="email"
                placeholder="yourname@24efiling.com"
                className="pl-10 h-12 bg-gray-50 border-gray-200 focus:bg-white transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
              <Input
                type="password"
                placeholder="••••••••"
                className="pl-10 h-12 bg-gray-50 border-gray-200 focus:bg-white transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            {loading ? 'Creating Account...' : 'Register Now'} <ArrowRight size={18} />
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/admin/login" className="text-blue-600 font-semibold hover:underline">
            Sign In
          </Link>
        </div>

        <div className="mt-8 text-center text-xs text-gray-400">
          Protected by AES-256 Encryption. System access is logged.
        </div>
      </div>
    </div>
  );
};

export default AdminRegister;
