import mongoose from "mongoose";
const schema = new mongoose.Schema({
  donorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  bloodGroup: { type: String, required: true }, units: { type: Number, default: 1 },
  bloodUnitCode: { type: String, required: true },
  status: { type: String, enum: ["Registered", "Tested", "Stored", "In transit", "Received by hospital", "Transfused", "Expired"], default: "Registered" },
  donationDate: { type: Date, default: Date.now }
}, { timestamps: true });
export default mongoose.model("Donation", schema);
