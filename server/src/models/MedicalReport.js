import mongoose from "mongoose";
const schema = new mongoose.Schema({
  donorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  originalName: { type: String, required: true }, storedName: { type: String, required: true },
  mimeType: { type: String, required: true }, size: { type: Number, required: true },
  status: { type: String, enum: ["Pending verification", "Verified", "Rejected"], default: "Pending verification" }
}, { timestamps: true });
export default mongoose.model("MedicalReport", schema);
