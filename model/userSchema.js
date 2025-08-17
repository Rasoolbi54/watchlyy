import mongoose from "mongoose";

const userDetails = new mongoose.Schema({
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
  },
 { versionKey: false ,timestamps: true} );

export const UsersOfVS =
  mongoose.models.UsersOfVS || mongoose.model("UsersOfVS", userDetails);
