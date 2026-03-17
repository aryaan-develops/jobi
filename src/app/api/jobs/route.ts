import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Job from '@/models/Job';
import { seedJobs } from '@/lib/seed';

import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';

export async function GET(req: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const type = searchParams.get('type');
    const search = searchParams.get('search');

    let query: any = {};
    if (category) query.category = category;
    if (type) query.type = type;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    let jobs = await Job.find(query).sort({ postedAt: -1 });
    
    // If no results and it's a general search, seed the database
    if (jobs.length === 0 && !category && !type && !search) {
      await seedJobs();
      jobs = await Job.find({}).sort({ postedAt: -1 });
    }
    
    return NextResponse.json(jobs);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch jobs' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'employer') {
      return NextResponse.json({ error: 'Unauthorized. Only employers can post jobs.' }, { status: 401 });
    }

    await dbConnect();
    const data = await req.json();

    const newJob = await Job.create({
      ...data,
      employerId: session.user.id,
    });

    return NextResponse.json(newJob, { status: 201 });
  } catch (error) {
    console.error('Post job error:', error);
    return NextResponse.json({ error: 'Failed to post job' }, { status: 500 });
  }
}
