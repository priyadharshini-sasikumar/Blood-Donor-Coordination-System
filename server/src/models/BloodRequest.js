import mongoose from "mongoose";
const schema = new mongoose.Schema({
  hospitalId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  hospitalName: { type: String, required: true },
  bloodGroup: { type: String, required: true },
  units: { type: Number, min: 1, max: 50, required: true },
  urgency: { type: String, enum: ["Normal", "Urgent", "Emergency"], default: "Normal" },
  patientNote: { type: String, maxlength: 500, default: "" },
  city: { type: String, default: "" },
  latitude: { type: Number, default: null }, longitude: { type: Number, default: null },
  status: { type: String, enum: ["Pending", "Donor contacted", "Accepted", "Collected", "Completed", "Cancelled"], default: "Pending" }
}, { timestamps: true });
export default mongoose.model("BloodRequest", schema);
