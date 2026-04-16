import asyncHandler from '../utils/asyncHandler.js';
import { Client } from '../models/Client.js';
import { success, error } from '../utils/ApiResponse.js';

export const addClient = asyncHandler(async (req, res) => {
  const { name, email, phone, subject } = req.body;

  const existing = await Client.findOne({ email });
  if (existing) {
    return error(res, 'Client already exists with this email', 400);
  }

  const newClient = await Client.create({
    name,
    email,
    phone,
    subject: subject || 'General Inquiry',
  });

  return success(res, 'Client created successfully', newClient, 201);
});
