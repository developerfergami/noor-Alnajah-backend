import factory from '../crud/factory.js';
import { Application } from '../models/Application.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

const base = factory(Application);

export const getAll = base.getAll;
export const getOne = base.getOne;
export const updateOne = base.updateOne;
export const deleteOne = base.deleteOne;

export const createOne = asyncHandler(async (req, res, next) => {
  const data = {
    ...req.body,
    applicantName: req.body.fullName || req.body.applicantName,
    jobId: req.body.job || req.body.jobId,
  };

  if (req.file) {
    data.resumeUrl = `/uploads/cvs/${req.file.filename}`;
  }

  if (!data.resumeUrl && !req.file) {
    return ApiResponse.error(res, 'Resume file is required', 400);
  }

  const doc = await Application.create(data);

  return ApiResponse.success(
    res,
    'Application submitted successfully',
    doc,
    201
  );
});
