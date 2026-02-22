const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const userSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ["manager", "employee"],
    default: "employee",
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  managerId:{
    type:Schema.Types.ObjectId,
    ref:"user",
    default: null
  }
},{
  timestamps: true,
});

const userModel = mongoose.model('user',userSchema);

module.exports = userModel;