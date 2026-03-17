"use client";

import Navbar from '@/components/Navbar';
import { Briefcase, MapPin, DollarSign, Type, FileText, Send, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function PostJobPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    salary: '',
    type: 'Full-time',
    category: 'Engineering',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (status === 'unauthenticated' || (status === 'authenticated' && session?.user?.role !== 'employer')) {
      router.push('/login');
    }
  }, [status, session, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push('/jobs');
      } else {
        const data = await res.json();
        setError(data.error || 'Failed to post job');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!session || session.user.role !== 'employer') {
    return null;
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-32 pb-20 max-w-3xl mx-auto px-4">
        <header className="mb-12 text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground">Post a New Opportunity</h1>
          <p className="text-secondary font-medium">Find the perfect candidate by sharing your company's mission and role details.</p>
        </header>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 md:p-12 rounded-3xl relax-shadow"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-secondary uppercase tracking-wider flex items-center gap-2">
                  <Type size={16} />
                  Job Title
                </label>
                <input 
                  required
                  name="title"
                  type="text" 
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Senior Frontend Developer" 
                  className="w-full bg-background border border-muted rounded-xl px-4 py-3 font-medium text-foreground outline-none focus:border-primary/50 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-secondary uppercase tracking-wider flex items-center gap-2">
                  <Briefcase size={16} />
                  Company Name
                </label>
                <input 
                  required
                  name="company"
                  type="text" 
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="e.g. Acme Corp" 
                  className="w-full bg-background border border-muted rounded-xl px-4 py-3 font-medium text-foreground outline-none focus:border-primary/50 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-secondary uppercase tracking-wider flex items-center gap-2">
                  <MapPin size={16} />
                  Location
                </label>
                <input 
                  required
                  name="location"
                  type="text" 
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Remote, San Francisco, CA" 
                  className="w-full bg-background border border-muted rounded-xl px-4 py-3 font-medium text-foreground outline-none focus:border-primary/50 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-secondary uppercase tracking-wider flex items-center gap-2">
                  <DollarSign size={16} />
                  Salary Range
                </label>
                <input 
                  required
                  name="salary"
                  type="text" 
                  value={formData.salary}
                  onChange={handleChange}
                  placeholder="e.g. $100k - $140k" 
                  className="w-full bg-background border border-muted rounded-xl px-4 py-3 font-medium text-foreground outline-none focus:border-primary/50 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-secondary uppercase tracking-wider">Job Type</label>
                <select 
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full bg-background border border-muted rounded-xl px-4 py-3 font-medium text-foreground outline-none focus:border-primary/50 transition-all"
                >
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Remote</option>
                  <option>Contract</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-secondary uppercase tracking-wider">Category</label>
                <select 
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full bg-background border border-muted rounded-xl px-4 py-3 font-medium text-foreground outline-none focus:border-primary/50 transition-all"
                >
                  <option>Engineering</option>
                  <option>Design</option>
                  <option>Marketing</option>
                  <option>Sales</option>
                  <option>Product</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-secondary uppercase tracking-wider flex items-center gap-2">
                <FileText size={16} />
                Job Description
              </label>
              <textarea 
                required
                name="description"
                rows={6} 
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the role, requirements, and what makes your company special..." 
                className="w-full bg-background border border-muted rounded-xl px-4 py-3 font-medium text-foreground outline-none focus:border-primary/50 transition-all resize-none"
              />
            </div>

            <button 
              disabled={loading}
              type="submit"
              className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-primary/90 transition-all relax-shadow disabled:opacity-50"
            >
              <Send size={24} />
              {loading ? 'Publishing...' : 'Publish Job Post'}
            </button>
          </form>
        </motion.div>
        
        <p className="mt-8 text-center text-sm text-secondary font-medium">
          By posting, you agree to our <span className="text-primary hover:underline cursor-pointer">Terms of Service</span> and <span className="text-primary hover:underline cursor-pointer">Privacy Policy</span>.
        </p>
      </div>
    </main>
  );
}
