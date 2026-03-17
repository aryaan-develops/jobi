"use client";

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { 
  Briefcase, Users, CheckCircle, Clock, ChevronRight, 
  LayoutDashboard, FileText, Mail, ArrowUpRight, 
  XSquare, CheckSquare, Search, Filter, MapPin
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      fetchDashboardData();
    }
  }, [status, session]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      if (session?.user?.role === 'employer') {
        const [jobsRes, appsRes] = await Promise.all([
          fetch('/api/jobs/my'),
          fetch('/api/applications'),
        ]);
        const [jobsData, appsData] = await Promise.all([jobsRes.json(), appsRes.json()]);
        setJobs(jobsData);
        setApplications(appsData);
      } else {
        const appsRes = await fetch('/api/applications');
        const appsData = await appsRes.json();
        setApplications(appsData);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    setUpdating(id);
    try {
      const res = await fetch(`/api/applications/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setApplications((prev: any) => 
          prev.map((app: any) => app._id === id ? { ...app, status: newStatus } : app)
        );
      }
    } catch (error) {
      console.error('Status update failed:', error);
    } finally {
      setUpdating(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const isEmployer = session?.user?.role === 'employer';

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="pt-32 pb-20 max-w-7xl mx-auto px-4">
        {/* Header Section */}
        <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold flex items-center gap-4">
              <LayoutDashboard className="text-primary" />
              {isEmployer ? 'Employer Dashboard' : 'Your Applications'}
            </h1>
            <p className="text-secondary font-medium italic">
              {isEmployer 
                ? `Welcome back, ${session?.user?.name}. Manage your team growth here.` 
                : `Keep track of your job hunt, ${session?.user?.name}.`}
            </p>
          </div>
          
          {isEmployer && (
            <Link 
              href="/post" 
              className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-all relax-shadow flex items-center gap-2"
            >
              <Briefcase size={20} />
              Post New Job
            </Link>
          )}
        </header>

        {isEmployer ? (
          <EmployerDashboardView 
            jobs={jobs} 
            applications={applications} 
            updating={updating} 
            handleStatusUpdate={handleStatusUpdate} 
          />
        ) : (
          <SeekerDashboardView applications={applications} />
        )}
      </div>
    </main>
  );
}

function EmployerDashboardView({ jobs, applications, updating, handleStatusUpdate }: any) {
  return (
    <div className="space-y-12">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <StatCard label="Active Jobs" value={jobs.length} icon={Briefcase} color="text-primary" bg="bg-primary/5" delay={0.1} />
        <StatCard label="Total Applications" value={applications.length} icon={Users} color="text-accent" bg="bg-accent/5" delay={0.2} />
        <StatCard label="Pending Review" value={applications.filter((a: any) => a.status === 'pending').length} icon={Clock} color="text-orange-500" bg="bg-orange-50" delay={0.3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Jobs List */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            <FileText className="text-primary" size={24} />
            Your Job Listings
          </h3>
          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            {jobs.length > 0 ? jobs.map((job: any) => (
              <div key={job._id} className="glass-card p-6 rounded-2xl border border-muted/30 relax-shadow-hover flex justify-between items-center group">
                <div className="flex-1 min-w-0">
                  <h4 className="text-lg font-bold truncate group-hover:text-primary transition-colors">{job.title}</h4>
                  <p className="text-sm text-secondary font-medium truncate">
                    {job.type} • {job.location}
                  </p>
                  <p className="text-[10px] text-secondary/70 mt-1 uppercase font-bold tracking-widest">{new Date(job.postedAt).toLocaleDateString()}</p>
                </div>
                <Link href={`/jobs/${job._id}`} className="p-2 rounded-lg bg-muted/50 text-secondary hover:bg-primary hover:text-white transition-all ml-4">
                  <ArrowUpRight size={20} />
                </Link>
              </div>
            )) : (
              <EmptyState message="No jobs posted yet." />
            )}
          </div>
        </div>

        {/* Applications List with Management Actions */}
        <div className="lg:col-span-3 space-y-6">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            <Users className="text-accent" size={24} />
            Manage Applications
          </h3>
          <div className="space-y-4 max-h-[650px] overflow-y-auto pr-2 custom-scrollbar">
            {applications.length > 0 ? applications.map((app: any) => (
              <ApplicationManagementCard 
                key={app._id} 
                app={app} 
                updating={updating} 
                handleStatusUpdate={handleStatusUpdate} 
              />
            )) : (
              <EmptyState message="No applications received yet." />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SeekerDashboardView({ applications }: any) {
  return (
    <div className="space-y-8">
      {/* Search and Filters placeholder */}
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold">Your Job Hunt History</h3>
        <p className="text-sm text-secondary font-medium">Tracking {applications.length} applications</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {applications.length > 0 ? applications.map((app: any, i: number) => (
          <motion.div 
            key={app._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card p-8 rounded-3xl relax-shadow flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary font-bold text-2xl border border-primary/10">
                  {app.jobId?.company?.[0] || 'J'}
                </div>
                <StatusBadge status={app.status} />
              </div>
              <h4 className="text-xl font-bold text-foreground mb-1">{app.jobId?.title || 'Unknown Role'}</h4>
              <p className="text-primary font-bold text-sm mb-4">{app.jobId?.company || 'Company'}</p>
              
              <div className="flex flex-wrap gap-3 text-xs text-secondary font-bold mb-8">
                <div className="flex items-center gap-1 bg-muted/30 px-3 py-1.5 rounded-lg border border-muted/50">
                  <MapPin size={12} />
                  {app.jobId?.location || 'Remote'}
                </div>
                <div className="flex items-center gap-1 bg-muted/30 px-3 py-1.5 rounded-lg border border-muted/50">
                  <Clock size={12} />
                  {app.jobId?.type || 'Full-time'}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-muted/30 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-secondary/70 uppercase tracking-widest font-black">Applied On</p>
                <p className="text-xs font-bold text-foreground">{new Date(app.appliedAt).toLocaleDateString()}</p>
              </div>
              {app.jobId && (
                <Link 
                  href={`/jobs/${app.jobId._id}`} 
                  className="p-2.5 rounded-xl bg-primary/5 text-primary hover:bg-primary hover:text-white transition-all relax-shadow"
                >
                  <ArrowUpRight size={18} />
                </Link>
              )}
            </div>
          </motion.div>
        )) : (
          <div className="col-span-full py-20 text-center glass-card rounded-3xl border-2 border-dashed border-muted italic">
            You haven't applied for any jobs yet. Start discovery!
            <Link href="/jobs" className="block mt-4 text-primary font-bold hover:underline underline-offset-4 flex items-center justify-center gap-2">
              <Search size={18} /> Search Jobs
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

// Helper Components

// Helper Components

function StatCard({ label, value, icon: Icon, color, bg, delay }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`p-10 rounded-3xl ${bg} border border-muted/20 relax-shadow transition-transform hover:scale-[1.02] duration-300`}
    >
      <Icon className={`${color} mb-6`} size={36} />
      <p className="text-[10px] font-black text-secondary/70 uppercase tracking-[0.2em] mb-2">{label}</p>
      <h3 className="text-5xl font-black tracking-tight">{value}</h3>
    </motion.div>
  );
}

function ApplicationManagementCard({ app, updating, handleStatusUpdate }: any) {
  const isUpdating = updating === app._id;

  return (
    <div className="glass-card p-6 rounded-3xl border border-muted/30 relax-shadow group relative overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex gap-4 min-w-0 flex-1">
          <div className="w-14 h-14 rounded-full bg-accent/5 flex items-center justify-center text-accent font-bold text-xl border border-accent/10 flex-shrink-0">
            {app.applicantId?.name?.[0] || 'A'}
          </div>
          <div className="min-w-0">
            <h4 className="text-lg font-bold text-foreground truncate group-hover:text-primary transition-all decoration-2 group-hover:underline underline-offset-4 decoration-accent/30">
              {app.applicantId?.name || 'Applicant'}
            </h4>
            <p className="text-sm font-bold text-primary mb-1 truncate">{app.jobId?.title || 'Unknown Job'}</p>
            <div className="flex items-center gap-2 text-xs text-secondary/80 font-medium">
              <Mail size={12} className="text-secondary/50" />
              {app.applicantId?.email || 'N/A'}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-3 flex-shrink-0">
          <StatusBadge status={app.status} />
          
          <div className="flex gap-2">
            {[
              { status: 'reviewed', icon: Search, label: 'Mark Review', color: 'hover:text-blue-500 hover:bg-blue-50' },
              { status: 'accepted', icon: CheckSquare, label: 'Accept', color: 'hover:text-emerald-500 hover:bg-emerald-50' },
              { status: 'rejected', icon: XSquare, label: 'Reject', color: 'hover:text-rose-500 hover:bg-rose-50' },
            ].map((action) => (
              <button
                key={action.status}
                disabled={isUpdating || app.status === action.status}
                onClick={() => handleStatusUpdate(app._id, action.status)}
                className={cn(
                  "p-2.5 rounded-xl transition-all border border-muted/50 text-secondary disabled:opacity-30",
                  action.color,
                  app.status === action.status && "bg-muted/50 border-transparent opacity-100"
                )}
                title={action.label}
              >
                <action.icon size={18} />
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {isUpdating && (
        <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px] flex items-center justify-center z-10 transition-opacity">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: any = {
    pending: 'bg-orange-50 text-orange-600 border-orange-100',
    reviewed: 'bg-blue-50 text-blue-600 border-blue-100',
    accepted: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    rejected: 'bg-rose-50 text-rose-600 border-rose-100',
  };

  return (
    <span className={cn(
      "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider border",
      styles[status]
    )}>
      {status}
    </span>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="text-center py-20 bg-muted/10 rounded-3xl border-2 border-dashed border-muted italic text-secondary font-medium">
      {message}
    </div>
  );
}
