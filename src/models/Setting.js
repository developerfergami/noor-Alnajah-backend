import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const SettingSchema = new Schema(
  {
    companyName: { type: String, required: true, default: 'My Company' },
    mission: {
      type: String,
      required: true,
      default: 'Our mission statement...',
    },
    vision: {
      type: String,
      required: true,
      default: 'Our vision statement...',
    },
    background: { type: String, required: true },
    contactInfo: {
      email: { type: String, required: true },
      phone: { type: String, required: true },
      location: { type: String, required: true },
      googleMapsEmbedUrl: { type: String, default: '' },
    },
    cta: {
      title: { type: String, default: 'Ready to start your project?' },
      buttonText: { type: String, default: 'Contact Us' },
      link: { type: String, default: '/contact' },
    },
  },
  { timestamps: true }
);

export const Setting = model('Setting', SettingSchema);
