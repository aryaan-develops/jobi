import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import Application from '@/models/Application';

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ applied: false });

    const { searchParams } = new URL(req.url);
    const jobId = searchParams.get('jobId');

    if (!jobId) return NextResponse.json({ applied: false });

    await dbConnect();
    const application = await Application.findOne({
      jobId,
      applicantId: session.user.id
    });

    return NextResponse.json({ applied: !!application });
  } catch (error) {
    return NextResponse.json({ applied: false });
  }
}
