const User = require("../models/userModel");
const statusCode = require("../helper/statusCode");
const bcryptjs = require("bcryptjs");
const sendmail = require("../utils/sendMail");
const crypto = require("crypto");

class managerController {
  async createEmployee(req, res) {
    try {
      const { name, email } = req.body;
      if (!email || !name) {
        return res.status(statusCode.NOT_FOUND).json({
          message: "all fields required",
        });
      }
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(statusCode.BAD_REQUEST).json({
          message: "user already exists",
        });
      }
      const generatedPassword = crypto.randomBytes(4).toString("hex");
      const hashPassword = await bcryptjs.hash(generatedPassword, 10);

      const employee = new User({
        name,
        email,
        password: hashPassword,
        role: "employee",
        managerId: req.user.id,
      });
      await employee.save();

      await sendmail(req, employee, generatedPassword);
      return res.status(statusCode.CREATED).json({
        success: true,
        message: "employee created and credential sent",
      });
    } catch (err) {
      return res.status(statusCode.SERVER_ERROR).json({
        success: false,
        message: `error creating employee: ${err.message}`,
      });
    }
  }
  async getEmployee(req, res) {
    try {
      const data = await User.find();
      return res.status(statusCode.OK).json({
        success: true,
        message: "get employee successfully",
        data: data,
      });
    } catch (err) {
      return res.status(statusCode.SERVER_ERROR).json({
        success: false,
        message: err.message,
      });
    }
  }
  async updateEmployee(req, res) {
    try {
      const id = req.params.id;
      const employee = await User.findByIdAndUpdate(
        id,
        { isActive },
        { new: true },
      );
      await employee.save();
      return res.status(statusCode.OK).json({
        success: true,
        message: "employee status update successfully",
      });
    } catch (err) {
      return res.status(statusCode.BAD_REQUEST).json({
        success: false,
        message: err.message,
      });
    }
  }
  async resetPassword(req, res) {
    try {
      const id = req.params.id;
      const employee = await User.findByIdAndUpdate(id, { new: true });
      if (!employee) {
        return res.status(statusCode.BAD_REQUEST).json({
          message: "employee not found",
        });
      }
      const generatedPassword = crypto.randomBytes(4).toString("hex");
      const hashPassword = await bcryptjs.hash(generatedPassword, 10);
      employee.password = hashPassword;
      await employee.save();
      await sendmail(req, employee, generatedPassword);
      return res.status(statusCode.OK).json({
        success: true,
        message: "employee password successfully reset",
      });
    } catch (err) {
      return res.status(statusCode.SERVER_ERROR).json({
        success: false,
        message: err.message,
      });
    }
  }
}

module.exports = new managerController();
