import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const InquirySchema = new Schema(
  {
    name: { type: String, default: 'Guest user' },
    email: { type: String, required: true },
    phone: { type: String },
    subject: { type: String, required: true, default: 'General Inquiry' },
    message: { type: String, required: true },
    inquiryStatus: {
      type: String,
      enum: ['pending', 'negotiating', 'accepting'],
      default: 'pending',
    },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Inquiry = model('Inquiry', InquirySchema);
