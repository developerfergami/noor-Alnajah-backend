import jwt from 'jsonwebtoken';
import ApiResponse from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';
import User from '../models/BaseUser.js';

const protect = asyncHandler(async (req, res, next) => {
  let token = req.cookies.accessToken;

  if (!token) {
    return ApiResponse.error(res, 'Not authorized, token missing', 401);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).populate('role', 'name');
    next();
  } catch (error) {
    return ApiResponse.error(res, 'Token expired or invalid', 401);
  }
});

export default protect;
