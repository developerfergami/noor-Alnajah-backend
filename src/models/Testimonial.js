import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const TestimonialSchema = new Schema(
  {
    clientName: { type: String, required: true },
    designation: { type: String, default: 'Client' },
    email: { type: String },
    phone: { type: String },
    feedback: { type: String, required: true },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    avatar: { type: String, default: 'quote-icon.png' },
    isApproved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Testimonial = model('Testimonial', TestimonialSchema);
