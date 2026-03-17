"use client";

import Link from 'next/link';
import { Briefcase, User, PlusCircle } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card mx-4 my-4 rounded-xl px-6 py-4 flex items-center justify-between relax-shadow">
      <Link href="/" className="flex items-center gap-2 group">
        <div className="bg-primary p-2 rounded-lg group-hover:bg-primary/90 transition-colors">
          <Briefcase className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-bold tracking-tight text-foreground">Jobster</span>
      </Link>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-secondary">
        <Link href="/jobs" className="hover:text-primary transition-colors">Find Jobs</Link>
        <Link href="/post" className="hover:text-primary transition-colors">Post a Job</Link>
        <Link href="/about" className="hover:text-primary transition-colors">How it works</Link>
      </div>

      <div className="flex items-center gap-4">
        <Link href="/post" className="hidden sm:flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-lg hover:bg-accent/20 transition-all font-semibold">
          <PlusCircle size={18} />
          <span>Post Job</span>
        </Link>
        <button className="flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-all font-semibold relax-shadow">
          <User size={18} />
          <span>Sign In</span>
        </button>
      </div>
    </nav>
  );
}
