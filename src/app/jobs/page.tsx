"use client";

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import JobCard from '@/components/JobCard';
import { Search, MapPin, SlidersHorizontal, Loader2 } from 'lucide-react';

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [type, setType] = useState('');

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (search) query.append('search', search);
      if (category) query.append('category', category);
      if (type) query.append('type', type);

      const res = await fetch(`/api/jobs?${query.toString()}`);
      const data = await res.json();
      setJobs(data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchJobs();
    }, 500); // Debounce search
    return () => clearTimeout(timer);
  }, [search, category, type]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="pt-32 pb-20 max-w-7xl mx-auto px-4">
        <header className="mb-12 space-y-4">
          <h1 className="text-4xl font-bold">Discover Opportunities</h1>
          <p className="text-secondary font-medium">Browse through the latest job openings in your area of interest.</p>
        </header>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 space-y-8">
            <div className="glass-card p-6 rounded-2xl space-y-6 relax-shadow">
              <div className="flex items-center gap-2 font-bold">
                <SlidersHorizontal size={20} className="text-primary" />
                <span>Filters</span>
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold text-secondary uppercase tracking-wider">Interest / Category</label>
                <div className="space-y-2">
                  {['Engineering', 'Design', 'Marketing', 'Sales', 'Product'].map((cat) => (
                    <label key={cat} className="flex items-center gap-3 cursor-pointer group text-sm font-medium">
                      <input 
                        type="radio" 
                        name="category"
                        checked={category === cat}
                        onChange={() => setCategory(category === cat ? '' : cat)}
                        className="w-4 h-4 rounded-full border-muted text-primary focus:ring-primary" 
                      />
                      <span className={category === cat ? 'text-primary font-bold' : 'text-secondary group-hover:text-primary transition-colors'}>{cat}</span>
                    </label>
                  ))}
                  {category && (
                    <button onClick={() => setCategory('')} className="text-xs text-primary font-bold hover:underline">Clear Category</button>
                  )}
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-muted/30">
                <label className="text-xs font-bold text-secondary uppercase tracking-wider">Job Type</label>
                <div className="space-y-2">
                  {['Full-time', 'Part-time', 'Remote', 'Contract'].map((t) => (
                    <label key={t} className="flex items-center gap-3 cursor-pointer group text-sm font-medium">
                      <input 
                        type="radio" 
                        name="type"
                        checked={type === t}
                        onChange={() => setType(type === t ? '' : t)}
                        className="w-4 h-4 rounded-full border-muted text-primary focus:ring-primary" 
                      />
                      <span className={type === t ? 'text-primary font-bold' : 'text-secondary group-hover:text-primary transition-colors'}>{t}</span>
                    </label>
                  ))}
                  {type && (
                    <button onClick={() => setType('')} className="text-xs text-primary font-bold hover:underline">Clear Type</button>
                  )}
                </div>
              </div>
            </div>
          </aside>

          {/* Job Listings Grid */}
          <div className="flex-1 space-y-6">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-white rounded-xl border border-muted/50 focus-within:border-primary/30 transition-all relax-shadow">
                <Search className="text-secondary" size={20} />
                <input 
                  type="text" 
                  placeholder="Title, keywords, or company..." 
                  className="w-full outline-none font-medium bg-transparent"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="md:w-64 flex items-center gap-3 px-4 py-3 bg-white rounded-xl border border-muted/50 focus-within:border-primary/30 transition-all relax-shadow">
                <MapPin className="text-secondary" size={20} />
                <input type="text" placeholder="Location..." className="w-full outline-none font-medium bg-transparent" />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-secondary font-medium mb-4 px-2">
              <span>{loading ? 'Searching...' : `Showing ${jobs.length} results`}</span>
              <div className="flex items-center gap-2">
                <span>Sort by:</span>
                <select className="bg-transparent font-bold text-foreground outline-none cursor-pointer">
                  <option>Newest</option>
                  <option>Oldest</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-4">
                <Loader2 className="animate-spin text-primary" size={40} />
                <p className="text-secondary font-medium italic">Finding your next peace...</p>
              </div>
            ) : jobs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {jobs.map((job: any) => (
                  <JobCard key={job._id} job={job} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-muted/20 rounded-3xl border-2 border-dashed border-muted">
                <p className="text-secondary font-bold text-xl">No jobs found matching your criteria.</p>
                <button 
                  onClick={() => { setSearch(''); setCategory(''); setType(''); }}
                  className="mt-4 text-primary font-bold hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
