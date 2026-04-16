import factory from '../crud/factory.js';
import { Blog } from '../models/Blog.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

const baseController = factory(Blog);

const slugify = text =>
  String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

const generateUniqueSlug = async (title, excludeId = null) => {
  const baseSlug = slugify(title) || `blog-${Date.now()}`;
  let slug = baseSlug;
  let counter = 1;

  while (true) {
    const existing = await Blog.findOne({
      slug,
      ...(excludeId ? { _id: { $ne: excludeId } } : {}),
    }).select('_id');

    if (!existing) return slug;
    slug = `${baseSlug}-${counter++}`;
  }
};

const createOne = asyncHandler(async (req, res) => {
  if (!req.user?._id) {
    return ApiResponse.error(res, 'Not authorized to create blog.', 401);
  }

  const slug = await generateUniqueSlug(req.body.title);

  const blog = await Blog.create({
    ...req.body,
    slug,
    author: req.user._id,
  });

  return ApiResponse.success(res, 'Resource created successfully', blog, 201);
});

const updateOne = asyncHandler(async (req, res) => {
  const updateData = { ...req.body };
  delete updateData.author;
  delete updateData.slug;

  if (updateData.title) {
    updateData.slug = await generateUniqueSlug(updateData.title, req.params.id);
  }

  const doc = await Blog.findByIdAndUpdate(req.params.id, updateData, {
    new: true,
    runValidators: true,
  });

  if (!doc) {
    return ApiResponse.error(res, 'No document found with that ID', 404);
  }

  return ApiResponse.success(res, 'Resource updated successfully', doc);
});

export default {
  ...baseController,
  createOne,
  updateOne,
};
