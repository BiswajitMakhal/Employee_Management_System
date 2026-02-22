const User = require("../models/userModel");
const statusCode = require("../helper/statusCode");
const jwt = require("jsonwebtoken");

class employyeController {
  async getProfile(req, res) {
    try {
      return res.status(statusCode.OK).json({
        message: "get profile successfully",
        data: req.user,
      });
    } catch (err) {
      return res.status(statusCode.SERVER_ERROR).json({
        message: err.message,
      });
    }
  }
}

module.exports = new employyeController();

