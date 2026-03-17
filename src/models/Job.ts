import mongoose from 'mongoose';

const JobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, required: true },
  type: { type: String, required: true }, // e.g., Full-time, Part-time, Remote
  category: { type: String, required: true }, // e.g., Engineering, Design, Marketing
  description: { type: String, required: true },
  salary: { type: String },
  employerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  postedAt: { type: Date, default: Date.now },
});

export default mongoose.models.Job || mongoose.model('Job', JobSchema);
