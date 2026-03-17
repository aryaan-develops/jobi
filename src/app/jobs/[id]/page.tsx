"use client";

import { useEffect, useState, use } from "react";
import Navbar from "@/components/Navbar";
import { MapPin, Clock, DollarSign, Briefcase, Calendar, ChevronLeft, Send, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";

export default function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    fetch(`/api/jobs/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setJob(data);
        setLoading(false);
      });
      
    // Check if already applied
    if (session) {
        fetch(`/api/applications/check?jobId=${id}`)
          .then(res => res.json())
          .then(data => setApplied(data.applied));
    }
  }, [id, session]);

  const handleApply = async () => {
    if (!session) {
      window.location.href = "/login";
      return;
    }

    setApplying(true);
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId: id, employerId: job.employerId }),
      });

      if (res.ok) {
        setApplied(true);
      }
    } catch (error) {
      console.error("Application error:", error);
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!job) return <div>Job not found</div>;

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-32 pb-20 max-w-5xl mx-auto px-4">
        <Link href="/jobs" className="inline-flex items-center gap-2 text-secondary hover:text-primary font-bold mb-8 transition-colors">
          <ChevronLeft size={20} />
          Back to Jobs
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-8 md:p-12 rounded-3xl relax-shadow"
            >
              <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
                <div className="flex gap-6">
                  <div className="w-20 h-20 rounded-2xl bg-accent/5 flex items-center justify-center text-accent font-bold text-3xl border border-accent/10">
                    {job.company[0]}
                  </div>
                  <div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-2">{job.title}</h1>
                    <p className="text-xl text-primary font-bold">{job.company}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                {[
                  { icon: MapPin, label: "Location", value: job.location },
                  { icon: Clock, label: "Job Type", value: job.type },
                  { icon: DollarSign, label: "Salary", value: job.salary },
                  { icon: Calendar, label: "Posted", value: new Date(job.postedAt).toLocaleDateString() },
                ].map((item, i) => (
                  <div key={i} className="bg-muted/30 p-4 rounded-2xl border border-muted/50">
                    <item.icon size={18} className="text-primary mb-2" />
                    <p className="text-[10px] uppercase font-bold text-secondary tracking-widest">{item.label}</p>
                    <p className="font-bold text-foreground text-sm">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground">Job Description</h3>
                <div className="text-secondary leading-relaxed space-y-4 font-medium whitespace-pre-wrap">
                  {job.description}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card p-8 rounded-3xl relax-shadow border-2 border-primary/5"
            >
              <h4 className="text-xl font-bold text-foreground mb-2">Interested in this role?</h4>
              <p className="text-sm text-secondary font-medium mb-8">
                Make sure your profile is up to date before submitting your application.
              </p>

              {applied ? (
                <div className="w-full bg-accent/10 text-accent py-4 rounded-xl font-bold flex items-center justify-center gap-2">
                  <CheckCircle size={20} />
                  <span>Application Sent</span>
                </div>
              ) : (
                <button
                  onClick={handleApply}
                  disabled={applying || job.employerId === session?.user?.id}
                  className="w-full bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all relax-shadow disabled:opacity-50"
                >
                  <Send size={20} />
                  {applying ? "Applying..." : "Apply Now"}
                </button>
              )}
              
              {job.employerId === session?.user?.id && (
                <p className="mt-4 text-center text-xs text-secondary font-medium italic">
                  This is your job listing.
                </p>
              )}
            </motion.div>

            <div className="bg-accent/5 p-8 rounded-3xl border border-accent/10 space-y-4">
              <h4 className="font-bold text-foreground">Tips for Applying</h4>
              <ul className="text-sm text-secondary space-y-3 font-medium">
                <li className="flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5" />
                  Tailor your CV to the specific role.
                </li>
                <li className="flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5" />
                  Research the company culture.
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
