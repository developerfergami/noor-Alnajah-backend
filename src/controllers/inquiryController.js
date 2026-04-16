import factory from '../crud/factory.js';
import { Inquiry } from '../models/Inquiry.js';
import asyncHandler from '../utils/asyncHandler.js';
import { Client } from '../models/Client.js';
import User from '../models/BaseUser.js';
import bcrypt from 'bcryptjs/dist/bcrypt.js';
import { TempData } from '../models/TempData.js';
import ApiResponse from '../utils/ApiResponse.js';

export const updateInquiryStatus = asyncHandler(async (req, res) => {
  const user = req.user;
  const { id } = req.params;
  const { inquiryStatus } = req.body;

  const inquiry = await Inquiry.findById(id);

  const updatedInquiry = await Inquiry.findByIdAndUpdate(id, { inquiryStatus });

  const newUser = await User.findOne({ email: inquiry.email });

  if (!newUser) {
    const temporaryPassword = await TempData.findOne({
      name: 'temporaryPassword',
    });
    const newUser = await User.create({
      name: inquiry.name,
      email: inquiry.email,
      password: temporaryPassword,
    });
  }

  const client = await Client.create({
    name: updatedInquiry.name,
    email: updatedInquiry.email,
    phone: updateInquiryStatus.phone,
    subject: updateInquiryStatus.subject,
  });

  return { updatedInquiry, client };
});

export const checkClientByContact = asyncHandler(async (req, res) => {
  const email = req.query.email?.trim();
  const phone = req.query.phone?.trim();

  if (!email && !phone) {
    return ApiResponse.error(
      res,
      'Provide email or phone to check client.',
      400
    );
  }

  const client = await Client.findOne({
    ...(email || phone
      ? {
          $or: [...(email ? [{ email }] : []), ...(phone ? [{ phone }] : [])],
        }
      : {}),
  }).lean();

  return ApiResponse.success(res, 'Client lookup completed.', {
    exists: Boolean(client),
    client: client || null,
  });
});
export default factory(Inquiry);
