"use client";

import Link from 'next/link';
import { Briefcase, User, PlusCircle, LogOut } from 'lucide-react';
import { useSession, signOut } from 'next-auth/react';

export default function Navbar() {
  const { data: session } = useSession();
  const isEmployer = session?.user?.role === 'employer';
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
        {session && (
          <Link href="/dashboard" className="hover:text-primary transition-colors">
            {isEmployer ? 'Dashboard' : 'My Applications'}
          </Link>
        )}
        <Link href="/post" className="hover:text-primary transition-colors">Post a Job</Link>
        <Link href="/about" className="hover:text-primary transition-colors">How it works</Link>
      </div>

      <div className="flex items-center gap-4">
        {session ? (
          <>
            {isEmployer && (
              <div className="flex items-center gap-2">
                <Link href="/dashboard" className="hidden lg:flex items-center gap-2 text-secondary px-4 py-2 rounded-lg hover:text-primary transition-all font-semibold">
                  Dashboard
                </Link>
                <Link href="/post" className="hidden sm:flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-lg hover:bg-accent/20 transition-all font-semibold">
                  <PlusCircle size={18} />
                  <span>Post Job</span>
                </Link>
              </div>
            )}
            {!isEmployer && (
              <Link href="/dashboard" className="hidden lg:flex items-center gap-2 text-secondary px-4 py-2 rounded-lg hover:text-primary transition-all font-semibold">
                My Applications
              </Link>
            )}
            <div className="flex items-center gap-4">
              <div className="hidden sm:block text-right">
                <p className="text-xs font-bold text-foreground">{session.user?.name}</p>
                <p className="text-[10px] text-secondary font-medium capitalize">{session.user?.role?.replace('_', ' ')}</p>
              </div>
              <button 
                onClick={() => signOut()}
                className="flex items-center gap-2 bg-muted text-secondary px-4 py-2 rounded-lg hover:bg-red-50 hover:text-red-500 transition-all font-semibold"
              >
                <LogOut size={18} />
                <span className="hidden md:inline">Sign Out</span>
              </button>
            </div>
          </>
        ) : (
          <>
            <Link href="/login" className="hidden sm:flex items-center gap-2 text-secondary px-4 py-2 rounded-lg hover:text-primary transition-all font-semibold">
              <span>Sign In</span>
            </Link>
            <Link href="/register" className="flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-all font-semibold relax-shadow">
              <User size={18} />
              <span>Get Started</span>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
