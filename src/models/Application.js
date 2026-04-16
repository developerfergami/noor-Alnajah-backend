import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const ApplicationSchema = new Schema(
  {
    jobId: { type: Schema.Types.ObjectId, ref: 'Job', required: true },
    applicantName: { type: String, required: true },
    email: { type: String, required: true },
    resumeUrl: { type: String, required: true },
    coverLetter: { type: String, default: '' },
    status: {
      type: String,
      default: 'Pending',
      enum: ['Pending', 'Reviewed', 'Interviewing', 'Rejected'],
    },
  },
  { timestamps: true }
);

export const Application = model('Application', ApplicationSchema);
