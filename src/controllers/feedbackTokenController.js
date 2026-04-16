import { FeedbackToken } from '../models/FeedbackToken.js';
import crypto from 'crypto';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

const feedbackTokenController = {
  generateToken: asyncHandler(async (req, res) => {
    const expiresInHours = Number(req.body?.expiresInHours ?? 24);

    if (!Number.isFinite(expiresInHours) || expiresInHours <= 0) {
      return ApiResponse.error(
        res,
        'expiresInHours must be a positive number.',
        400
      );
    }

    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + expiresInHours * 60 * 60 * 1000);

    const newToken = await FeedbackToken.create({
      token,
      expiresAt,
    });

    return ApiResponse.success(
      res,
      'Feedback token generated successfully.',
      newToken,
      201
    );
  }),

  validateToken: asyncHandler(async (req, res) => {
    const { token } = req.params;
    const feedbackToken = await FeedbackToken.findOne({
      token,
      expiresAt: { $gt: new Date() },
      isUsed: false,
    });

    if (!feedbackToken) {
      return ApiResponse.error(
        res,
        'Invalid or expired invitation token.',
        404
      );
    }

    return ApiResponse.success(res, 'Token is valid.', {
      token: feedbackToken.token,
      expiresAt: feedbackToken.expiresAt,
    });
  }),

  getAllTokens: asyncHandler(async (req, res) => {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.max(Number(req.query.limit) || 10, 1);
    const skip = (page - 1) * limit;
    const now = new Date();

    const [tokens, total] = await Promise.all([
      FeedbackToken.find()
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      FeedbackToken.countDocuments(),
    ]);

    const normalized = tokens.map(item => ({
      ...item,
      isExpired: item.expiresAt <= now,
    }));

    return ApiResponse.success(
      res,
      'Feedback tokens retrieved successfully.',
      normalized,
      200,
      {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      }
    );
  }),

  invalidateToken: asyncHandler(async (req, res) => {
    const tokenDoc = await FeedbackToken.findByIdAndUpdate(
      req.params.id,
      { isUsed: true },
      { new: true, runValidators: true }
    );

    if (!tokenDoc) {
      return ApiResponse.error(res, 'Feedback token not found.', 404);
    }

    return ApiResponse.success(
      res,
      'Feedback token invalidated successfully.',
      tokenDoc
    );
  }),

  deleteToken: asyncHandler(async (req, res) => {
    const tokenDoc = await FeedbackToken.findByIdAndDelete(req.params.id);

    if (!tokenDoc) {
      return ApiResponse.error(res, 'Feedback token not found.', 404);
    }

    return ApiResponse.success(res, 'Feedback token deleted successfully.');
  }),
};

export default feedbackTokenController;
