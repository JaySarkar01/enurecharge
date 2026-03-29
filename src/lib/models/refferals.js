import mongoose from "mongoose";

const RefferalsSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  mobileNumber: {
    type: String,
    required: true,
    unique: true,
    match: [/^\d{10}$/, "Enter a valid 10-digit mobile number"],
  },
  distributorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user", // ✅ match Distributor model name
    required: true,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user", // ✅ FIXED to match your Customer model
    required: true,
  },
  points: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

const Refferals = mongoose.models.refferals || mongoose.model("refferals", RefferalsSchema);
export default Refferals;
