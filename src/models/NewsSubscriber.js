import mongoose from 'mongoose';

const newsSubscriberSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      unique: true,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please fill a valid email address',
      ],
    },
  },
  { timestamps: true }
);

export const NewsSubscriber = mongoose.model(
  'NewsSubscriber',
  newsSubscriberSchema
);
