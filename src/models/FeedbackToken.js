import mongoose from 'mongoose';

const FeedbackTokenSchema = new mongoose.Schema(
  {
    token: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true },
    isUsed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Index for automatic deletion after expiry
FeedbackTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const FeedbackToken = mongoose.model(
  'FeedbackToken',
  FeedbackTokenSchema
);
