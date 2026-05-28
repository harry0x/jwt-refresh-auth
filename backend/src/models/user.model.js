const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String },
    email: { type: String },
    password: { type: String },
    refreshToken: { type: String },
  },
  { timestamps: true },
);

const UserModel = new mongoose.model('user', userSchema)

module.exports = UserModel
