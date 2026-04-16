import { NewsSubscriber } from '../models/NewsSubscriber.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import factory from '../crud/factory.js';

export const subscribeNews = asyncHandler(async (req, res) => {
  const { email } = req.body;

  const isSubscribedUser = await NewsSubscriber.findOne({ email });

  if (!isSubscribedUser) {
    const subscribedUser = await NewsSubscriber.create({ email });

    return ApiResponse.success(res, 'Subscribed Successfully.', {
      subscribedUser,
    });
  }

  return ApiResponse.error(res, 'You are already Registered.', 400);
});

export default factory(NewsSubscriber);
