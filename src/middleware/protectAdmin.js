import ApiResponse from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

const protectAdmin = asyncHandler(async (req, res, next) => {
  const roleName =
    typeof req.user?.role === 'string' ? req.user.role : req.user?.role?.name;

  if (roleName !== 'admin') {
    return ApiResponse.error(res, 'Unauthorized access', 403);
  }

  return next();
});

export default protectAdmin;
