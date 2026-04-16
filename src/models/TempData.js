import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const TempDataSchema = new Schema(
  {
    name: { type: String, uniqiue: true, required: true },
    value: { type: String, required: true },
  },
  { timestamps: true }
);

export const TempData = model('Temp', TempDataSchema);
