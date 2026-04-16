import factory from '../crud/factory.js';
import { Setting } from '../models/Setting.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

const baseController = factory(Setting);

const updateMapLink = asyncHandler(async (req, res) => {
  const { googleMapsEmbedUrl } = req.body || {};

  if (typeof googleMapsEmbedUrl !== 'string') {
    return ApiResponse.error(res, 'googleMapsEmbedUrl must be a string.', 400);
  }

  const normalizedUrl = googleMapsEmbedUrl.trim();

  let setting = await Setting.findOne().sort({ createdAt: -1 });

  if (!setting) {
    setting = await Setting.create({
      companyName: 'Noor Alnajah',
      mission: 'Our mission statement...',
      vision: 'Our vision statement...',
      background: 'Company background',
      contactInfo: {
        email: 'info@nooralnajah.com',
        phone: '+971000000000',
        location: 'Dubai, UAE',
        googleMapsEmbedUrl: normalizedUrl,
      },
    });
  } else {
    setting.contactInfo = {
      ...setting.contactInfo,
      googleMapsEmbedUrl: normalizedUrl,
    };
    await setting.save();
  }

  return ApiResponse.success(res, 'Map link updated successfully.', setting);
});

export default {
  ...baseController,
  updateMapLink,
};
