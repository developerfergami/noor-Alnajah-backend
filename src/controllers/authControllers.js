import jwt from 'jsonwebtoken';
const { sign, verify } = jwt;

import User, { create, findOne, findById } from '../models/BaseUser.js';
import { Role } from '../models/Roles.js';
import Session from '../models/Session.js';
import { success, error } from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'Lax',
};

const setAccessTokenCookie = (user, res) => {
  const accessToken = sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '15m',
  });

  res.cookie('accessToken', accessToken, {
    ...cookieOptions,
    expires: new Date(Date.now() + 15 * 60 * 1000),
  });
};

const sendTokenResponse = async (user, statusCode, res, req = {}) => {
  setAccessTokenCookie(user, res);

  const refreshToken = sign({ id: user._id }, process.env.REFRESH_SECRET, {
    expiresIn: process.env.REFRESH_EXPIRE || '7d',
  });

  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  await Session.create({
    userId: user._id,
    refreshToken,
    device: req.get ? req.get('User-Agent') : 'Unknown',
    ip: req.ip || 'Unknown',
    expiresAt,
  });

  res.cookie('refreshToken', refreshToken, {
    ...cookieOptions,
    expires: expiresAt,
  });

  return success(
    res,
    'Authentication successful',
    {
      id: user._id,
      email: user.email,
    },
    statusCode
  );
};

export const signUp = asyncHandler(async (req, res, next) => {
  const user = await create(req.body);
  await sendTokenResponse(user, 201, res, req);
});

export const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return error(res, 'Please provide email and password', 400);
  }

  const user = await findOne({ email }).select('+password');

  if (!user || !(await user.comparePassword(password, user.password))) {
    return error(res, 'Invalid credentials', 401);
  }

  await sendTokenResponse(user, 200, res, req);
});

export const refresh = asyncHandler(async (req, res, next) => {
  const { refreshToken } = req.cookies;

  if (!refreshToken) {
    return error(res, 'No refresh token provided', 401);
  }

  const session = await Session.findOne({ refreshToken, isValid: true });
  if (!session) {
    return error(res, 'Invalid or expired session', 401);
  }

  const decoded = verify(refreshToken, process.env.REFRESH_SECRET);
  const user = await findById(decoded.id);

  if (!user) {
    return error(res, 'User no longer exists', 401);
  }

  // Keep refresh token/session stable to avoid accidental logout
  // when multiple requests or browser tabs refresh at similar times.
  setAccessTokenCookie(user, res);
  return success(
    res,
    'Access token refreshed successfully',
    {
      id: user._id,
      email: user.email,
    },
    200
  );
});

export const getMe = asyncHandler(async (req, res, next) => {
  const role = await Role.findById(req.user.role);
  const roleName = role.name;
  return success(res, 'User profile retrieved', {
    ...req.user,
    role: roleName,
  });
});

export const logout = asyncHandler(async (req, res, next) => {
  const { refreshToken } = req.cookies;

  if (refreshToken) {
    await Session.deleteOne({ refreshToken });
  }

  res.cookie('accessToken', 'none', {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true,
  });
  res.cookie('refreshToken', 'none', {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true,
  });

  return success(res, 'Logged out successfully');
});

export const getSessions = asyncHandler(async (req, res, next) => {
  const sessions = await Session.find({ userId: req.user._id, isValid: true })
    .select('-refreshToken')
    .sort('-createdAt');

  return success(res, 'Active sessions retrieved', sessions);
});

export const revokeSession = asyncHandler(async (req, res, next) => {
  const sessionId = req.params.id;

  const session = await Session.findOne({
    _id: sessionId,
    userId: req.user._id,
  });
  if (!session) {
    return error(res, 'Session not found', 404);
  }

  await session.deleteOne();
  return success(res, 'Session revoked successfully');
});

export function healthCheck(req, res) {
  res.status(200).json({
    status: 'success',
    message: 'Server is healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
}
