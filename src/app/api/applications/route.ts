import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import Application from '@/models/Application';

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'job_seeker') {
      return NextResponse.json({ error: 'Only job seekers can apply.' }, { status: 401 });
    }

    await dbConnect();
    const { jobId, employerId } = await req.json();

    const existingApplication = await Application.findOne({
      jobId,
      applicantId: session.user.id
    });

    if (existingApplication) {
      return NextResponse.json({ error: 'You have already applied for this job.' }, { status: 400 });
    }

    const application = await Application.create({
      jobId,
      employerId,
      applicantId: session.user.id,
    });

    return NextResponse.json(application, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to submit application' }, { status: 500 });
  }
}

export async function GET(req: Request) {
    try {
      const session = await getServerSession(authOptions);
      if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  
      await dbConnect();
      
      let query: any = {};
      if (session.user.role === 'employer') {
        query.employerId = session.user.id;
      } else {
        query.applicantId = session.user.id;
      }
  
      const applications = await Application.find(query)
        .populate('jobId')
        .populate('applicantId', 'name email')
        .sort({ appliedAt: -1 });
  
      return NextResponse.json(applications);
    } catch (error) {
      return NextResponse.json({ error: 'Failed to fetch applications' }, { status: 500 });
    }
  }
