"use client";

import Link from 'next/link';
import { MapPin, Clock, DollarSign, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface Job {
  _id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  postedAt: Date;
}

export default function JobCard({ job }: { job: Job }) {
  return (
    <Link href={`/jobs/${job._id}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-card p-6 rounded-2xl relax-shadow relax-shadow-hover border border-muted/30 group cursor-pointer h-full"
      >
        <div className="flex justify-between items-start mb-4">
          <div className="flex gap-4">
            <div className="w-14 h-14 rounded-xl bg-accent/5 flex items-center justify-center text-accent font-bold text-xl border border-accent/10">
              {job.company[0]}
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{job.title}</h3>
              <p className="text-secondary font-medium">{job.company}</p>
            </div>
          </div>
          <button className="p-2 rounded-lg bg-muted/30 text-secondary group-hover:bg-primary group-hover:text-white transition-all">
            <ArrowUpRight size={20} />
          </button>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-secondary font-medium mb-6">
          <div className="flex items-center gap-1.5 bg-muted/20 px-3 py-1.5 rounded-lg">
            <MapPin size={16} className="text-primary/60" />
            {job.location}
          </div>
          <div className="flex items-center gap-1.5 bg-muted/20 px-3 py-1.5 rounded-lg">
            <Clock size={16} className="text-primary/60" />
            {job.type}
          </div>
          <div className="flex items-center gap-1.5 bg-accent/10 text-accent px-3 py-1.5 rounded-lg">
            <DollarSign size={16} />
            {job.salary}
          </div>
        </div>

        <div className="pt-4 border-t border-muted/30 flex justify-between items-center text-xs text-secondary/70">
          <span>Posted {new Date(job.postedAt).toLocaleDateString()}</span>
          <span className="text-primary font-bold hover:underline">View Details</span>
        </div>
      </motion.div>
    </Link>
  );
}
