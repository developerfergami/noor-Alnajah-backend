import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const TeamSchema = new Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  bio: { type: String, default: '' },
  photo: { type: String, default: 'default-avatar.png' },
  socials: {
    linkedin: { type: String, default: '' },
    twitter: { type: String, default: '' },
  },
});

export const Team = model('Team', TeamSchema);
