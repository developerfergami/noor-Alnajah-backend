import APIFeatures from './queryBuilder.js';
import ApiResponse from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

/**
 * Factory functions to handle standard CRUD operations
 * @param {import('mongoose').Model} Model - The Mongoose model to use
 */
const factory = (Model, searchFields = []) => ({
  getAll: asyncHandler(async (req, res, next) => {
    const features = new APIFeatures(Model.find(), req.query)
      .filter()
      .search(searchFields)
      .sort()
      .limitFields()
      .paginate();

    const docs = await features.query;

    const filterObj = new APIFeatures(Model.find(), req.query)
      .filter()
      .search(searchFields)
      .query.getFilter();
    const total = await Model.countDocuments(filterObj);

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    return ApiResponse.success(
      res,
      'Resources retrieved successfully',
      docs,
      200,
      {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      }
    );
  }),

  getOne: asyncHandler(async (req, res, next) => {
    const doc = await Model.findById(req.params.id);

    if (!doc) {
      return ApiResponse.error(res, 'No document found with that ID', 404);
    }

    return ApiResponse.success(res, 'Resource retrieved successfully', doc);
  }),

  createOne: asyncHandler(async (req, res, next) => {
    const doc = await Model.create(req.body);
    return ApiResponse.success(res, 'Resource created successfully', doc, 201);
  }),

  updateOne: asyncHandler(async (req, res, next) => {
    const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!doc) {
      return ApiResponse.error(res, 'No document found with that ID', 404);
    }

    return ApiResponse.success(res, 'Resource updated successfully', doc);
  }),

  deleteOne: asyncHandler(async (req, res, next) => {
    const doc = await Model.findByIdAndDelete(req.params.id);

    if (!doc) {
      return ApiResponse.error(res, 'No document found with that ID', 404);
    }

    return ApiResponse.success(res, 'Resource deleted successfully', null, 204);
  }),
});

export default factory;
