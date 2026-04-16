import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const ClientSchema = new Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Users',
    },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    subject: { type: String, required: true, default: 'General Inquiry' },
  },
  { timestamps: true }
);

export const Client = model('Client', ClientSchema);
