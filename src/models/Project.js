import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const ProjectSchema = new Schema(
  {
    title: { type: String, required: true },
    client: { type: String, default: 'Confidential' },
    serviceType: {
      type: Schema.Types.ObjectId,
      ref: 'Service',
      required: true,
    },
    description: { type: String, required: true },
    images: { type: [String], required: true, default: [] },
    tags: { type: [String], default: [] },
    isHighlight: { type: Boolean, default: false },
    externalLink: { type: String, default: '' },
  },
  { timestamps: true }
);

export const Project = model('Project', ProjectSchema);
