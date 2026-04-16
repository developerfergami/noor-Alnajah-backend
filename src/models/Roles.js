import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const RolesSchema = new Schema(
  {
    name: {
      type: String,
      enum: ['admin', 'client'],
      default: 'client',
    },
  },
  { timestamps: true }
);

export const Role = model('Role', RolesSchema);
