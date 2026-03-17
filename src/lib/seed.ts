import dbConnect from './db';
import Job from '../models/Job';
import mongoose from 'mongoose';

const employerId = new mongoose.Types.ObjectId();

const jobs = [
  {
    title: 'Senior UX Designer',
    company: 'Minimalist Studio',
    location: 'Remote',
    type: 'Full-time',
    category: 'Design',
    description: 'Lead the design of our next-gen platform with a focus on simplicity and user experience.',
    salary: '$120k - $150k',
    employerId,
    postedAt: new Date(),
  },
  {
    title: 'Frontend Engineer (React)',
    company: 'CloudNine Tech',
    location: 'Berlin, Germany',
    type: 'Full-time',
    category: 'Engineering',
    description: 'Build beautiful, performant web applications using React and Tailwind CSS.',
    salary: '€80k - €100k',
    employerId,
    postedAt: new Date(Date.now() - 86400000), // 1 day ago
  },
  {
    title: 'Marketing Specialist',
    company: 'NatureVibe',
    location: 'San Francisco, CA',
    type: 'Contract',
    category: 'Marketing',
    description: 'Help us grow our conscious community of nature lovers and wellness enthusiasts.',
    salary: '$60/hr',
    employerId,
    postedAt: new Date(Date.now() - 172800000), // 2 days ago
  },
  {
    title: 'Full-stack Developer',
    company: 'Jobster',
    location: 'Remote',
    type: 'Part-time',
    category: 'Engineering',
    description: 'Join the team building the most relaxing job board on the internet.',
    salary: '$50k - $70k',
    employerId,
    postedAt: new Date(),
  }
];

export async function seedJobs() {
  await dbConnect();
  await Job.deleteMany({});
  await Job.insertMany(jobs);
  console.log('Database seeded!');
}
