const UserModel = require('../models/user.model');
const { successResponse, errorResponse, notFoundResponse } = require('../utils/response');
const logger = require('../utils/logger');
const mockData = require('../services/mockData.service');

exports.getMe = async (req, res, next) => {
  try {
    const users = await UserModel.getUsersAddress({ address: req.address });
    if (users.length === 0) {
      const { response, statusCode } = notFoundResponse('User not found');
      return res.status(statusCode).json(response);
    }

    const user = users[0];
    const { response, statusCode } = successResponse({
      id: user.id,
      address: user.address,
      token_balance: user.token_balance,
      MBUSD_balance: user.MBUSD_balance,
      referral_code: user.referral_code,
    });

    return res.status(statusCode).json(response);
  } catch (error) {
    logger.error('Get user error:', error);
    next(error);
  }
};

exports.updateMe = async (_req, res) => {
  const { response, statusCode } = errorResponse('Not implemented', 501);
  return res.status(statusCode).json(response);
};

exports.getUserStatistics = async (req, res) => {
  try {
    // get userId from url params
    const { userId } = req.params;
  
    if (!userId || typeof userId !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid userId parameter",
      });
    }
  
    const user = await mockData.getUserById(userId);
    if (!user) {
      const { response, statusCode } = notFoundResponse('User not found');
      return res.status(statusCode).json(response);
    }
  
    // get statistics of the user (Mock data service)
    const statistics = await mockData.getStatisticsByUserId(userId);
  
    // return statistics
    const { response, statusCode } = successResponse({
      userId,
      ...statistics,
    });

    return res.status(statusCode).json(response);
  } catch (error) {
    logger.error('Get user statistics error:', error);
    const { response, statusCode } = errorResponse('Get user statistics error', 500);
    return res.status(statusCode).json(response);
  }
};
