import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const JobSchema = new Schema(
  {
    title: { type: String, required: true },
    department: { type: String, required: true },
    type: {
      type: String,
      required: true,
      enum: ['Full-time', 'Part-time', 'Contract', 'Remote'],
      default: 'Full-time',
    },
    description: { type: String, required: true },
    requirements: { type: [String], default: [] },
    isOpen: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Job = model('Job', JobSchema);
