import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  mobileNumber: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: "customer" },
  isPanVerified: { type: Boolean, default: false },
  isInsuranceVerified:{type:Boolean, default:false},
}, { timestamps: true });

const User = mongoose.models.user || mongoose.model("user", userSchema);
export default User;
