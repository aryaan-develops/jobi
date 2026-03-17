import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import JobCard from '@/components/JobCard';
import { Briefcase, TrendingUp, Users, Globe } from 'lucide-react';

async function getJobs() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/jobs`, {
      cache: 'no-store',
      next: { revalidate: 0 }
    });
    if (!res.ok) throw new Error('Failed to fetch');
    return res.json();
  } catch (error) {
    console.error('Fetch error, using mock data:', error);
    return [
      {
        _id: '1',
        title: 'Senior UX Designer',
        company: 'Minimalist Studio',
        location: 'Remote',
        type: 'Full-time',
        category: 'Design',
        salary: '$120k - $150k',
        postedAt: new Date(),
      },
      {
        _id: '2',
        title: 'Frontend Engineer',
        company: 'CloudNine Tech',
        location: 'Berlin, DE',
        type: 'Full-time',
        salary: '€80k - €100k',
        postedAt: new Date(),
      }
    ];
  }
}

export default async function Home() {
  const jobs = await getJobs();

  return (
    <main className="min-h-screen pb-20">
      <Navbar />
      <Hero />

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: Briefcase, label: 'Active Jobs', value: '12k+' },
            { icon: Users, label: 'Companies', value: '450+' },
            { icon: Globe, label: 'Countries', value: '80+' },
            { icon: TrendingUp, label: 'New Daily', value: '200+' },
          ].map((stat, i) => (
            <div key={i} className="text-center space-y-2">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto text-accent">
                <stat.icon size={24} />
              </div>
              <h4 className="text-3xl font-bold text-foreground">{stat.value}</h4>
              <p className="text-secondary text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-foreground tracking-tight">
              Featured <span className="text-primary italic">Opportunities</span>
            </h2>
            <p className="text-secondary max-w-xl font-medium">
              Hand-picked roles from top companies that value work-life balance and innovation.
            </p>
          </div>
          <button className="text-primary font-bold flex items-center gap-2 hover:underline group">
            View All Jobs 
            <TrendingUp size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job: any) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 pt-20">
        <div className="bg-primary rounded-3xl p-12 md:p-20 text-center relative overflow-hidden relax-shadow">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -ml-32 -mb-32" />
          
          <div className="relative z-10 space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white max-w-2xl mx-auto leading-tight">
              Ready to take the next step in your career journey?
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto font-medium">
              Join thousands of professionals finding meaningful work every day.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <button className="bg-white text-primary px-8 py-4 rounded-xl font-bold hover:bg-white/90 transition-all relax-shadow">
                Get Started Now
              </button>
              <button className="bg-primary-foreground/10 text-white border border-white/20 backdrop-blur-sm px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all">
                Post a Job
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="max-w-7xl mx-auto px-4 pt-32 pb-10 text-center border-t border-muted mt-20">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="bg-primary p-2 rounded-lg">
            <Briefcase className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold text-foreground">Jobster</span>
        </div>
        <p className="text-secondary text-sm font-medium">
          © 2026 Jobster. Helping you find peace in your professional life.
        </p>
      </footer>
    </main>
  );
}
