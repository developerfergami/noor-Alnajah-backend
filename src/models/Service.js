import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const ServiceSchema = new Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  icon: { type: String, default: 'default-icon.png' },
  shortSummary: { type: String, required: true },
  fullDescription: { type: String, required: true },
  features: { type: [String], default: [] },
  order: { type: Number, default: 0 },
});

export const Service = model('Service', ServiceSchema);
