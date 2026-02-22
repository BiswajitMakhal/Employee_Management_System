const User = require('../models/userModel')
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");
const statusCode = require("../helper/statusCode");

class authController {
  async register(req, res) {
    try {
      const { name, email, password } = req.body;
      if (!name || !email || !password) {
        return res.status(statusCode.NOT_FOUND).json({
          success: true,
          message: "all fields are required",
        });
      }
      const existingUser = await User.findOne({ email });

      if (existingUser) {
        return res.status(statusCode.BAD_REQUEST).json({
          success: false,
          message: "user already exists",
        });
      }
      const salt = await bcryptjs.genSalt(10);
      const hashPassword = await bcryptjs.hash(password, salt);
      const data = new User({
        name,
        email,
        password: hashPassword,
        role: "manager"
      });
      await data.save();
      return res.status(statusCode.CREATED).json({
        success: true,
        message: "Manager register successfully",
      });
    } catch (err) {
      return res.status(statusCode.SERVER_ERROR).json({
        success: false,
        message: err.message,
      });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(statusCode.NOT_FOUND).json({
          message: "all field are required",
        });
      }
      const existingUser = await User.findOne({ email });
      if (!existingUser) {
        return res.status(statusCode.NOT_FOUND).json({
          message: "user not found",
        });
      }

      if (!existingUser.isActive) {
        return res.status(statusCode).json({
          message: "Account is inacitve, contact manager",
        });
      }

      const isMatch = await bcryptjs.compare(password, existingUser.password);
      if (!isMatch) {
        return res.status(statusCode.NOT_FOUND).json({
          message: "invalid credential",
        });
      }
      const token = jwt.sign(
        {
          id: existingUser._id,
          role: existingUser.role,
          name: existingUser.name,
          email: existingUser.email,
        },
        process.env.JWT_SECRET_KEY,
        { expiresIn: "1d" },
      );
      return res.status(statusCode.OK).json({
        success: true,
        message: "user login successfully",
        data: {
          id: existingUser._id,
          name: existingUser.name,
          email: existingUser.email,
          role: existingUser.role,
        },
        token: token
      });
    } catch (err) {
      return res.status(statusCode.SERVER_ERROR).json({
        success: false,
        message: err.message,
      });
    }
  }
}

module.exports = new authController();