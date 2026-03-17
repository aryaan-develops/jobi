"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { User, Briefcase, Mail, Lock, UserPlus, FileText } from "lucide-react";
import { motion } from "framer-motion";

export default function RegisterPage() {
  const [role, setRole] = useState<'job_seeker' | 'employer'>('job_seeker');
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    companyName: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, role }),
      });

      if (res.ok) {
        router.push("/login");
      } else {
        const data = await res.json();
        setError(data.error || "Registration failed");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-20 max-w-xl mx-auto px-4">
        <header className="mb-8 text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Join Jobster</h1>
          <p className="text-secondary font-medium">Create an account to start your journey.</p>
        </header>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-8 rounded-3xl relax-shadow"
        >
          {/* Role Selection */}
          <div className="flex gap-4 mb-8 p-1 bg-muted/30 rounded-xl">
            <button
              onClick={() => setRole('job_seeker')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition-all ${
                role === 'job_seeker' ? 'bg-white text-primary shadow-sm' : 'text-secondary hover:text-primary'
              }`}
            >
              <User size={18} />
              <span>Job Seeker</span>
            </button>
            <button
              onClick={() => setRole('employer')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition-all ${
                role === 'employer' ? 'bg-white text-primary shadow-sm' : 'text-secondary hover:text-primary'
              }`}
            >
              <Briefcase size={18} />
              <span>Employer</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium">{error}</div>}
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-secondary uppercase tracking-wider flex items-center gap-2">
                <User size={14} /> Full Name
              </label>
              <input
                required
                type="text"
                placeholder="John Doe"
                className="w-full bg-background border border-muted rounded-xl px-4 py-3 font-medium text-foreground outline-none focus:border-primary/50 transition-all"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-secondary uppercase tracking-wider flex items-center gap-2">
                <Mail size={14} /> Email Address
              </label>
              <input
                required
                type="email"
                placeholder="john@example.com"
                className="w-full bg-background border border-muted rounded-xl px-4 py-3 font-medium text-foreground outline-none focus:border-primary/50 transition-all"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            {role === 'employer' && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-secondary uppercase tracking-wider flex items-center gap-2">
                  <FileText size={14} /> Company Name
                </label>
                <input
                  required
                  type="text"
                  placeholder="Acme Inc."
                  className="w-full bg-background border border-muted rounded-xl px-4 py-3 font-medium text-foreground outline-none focus:border-primary/50 transition-all"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-bold text-secondary uppercase tracking-wider flex items-center gap-2">
                <Lock size={14} /> Password
              </label>
              <input
                required
                type="password"
                placeholder="••••••••"
                className="w-full bg-background border border-muted rounded-xl px-4 py-3 font-medium text-foreground outline-none focus:border-primary/50 transition-all"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>

            <button
              disabled={loading}
              className="w-full bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all relax-shadow disabled:opacity-50"
            >
              <UserPlus size={20} />
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-secondary font-medium">
            Already have an account? <Link href="/login" className="text-primary hover:underline">Sign In</Link>
          </p>
        </motion.div>
      </div>
    </main>
  );
}
