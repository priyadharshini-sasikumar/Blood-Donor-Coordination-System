import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  role: { type: String, enum: ["donor", "hospital"], required: true },
  username: { type: String, required: true, trim: true, minlength: 3, maxlength: 80 },
  mobile: { type: String, trim: true, default: null },
  passwordHash: { type: String, required: true, select: false },
  bloodGroup: { type: String, enum: ["A+","A-","B+","B-","AB+","AB-","O+","O-", ""], default: "" },
  age: { type: Number, min: 18, max: 65, default: null },
  city: { type: String, default: "" },
  latitude: { type: Number, default: null },
  longitude: { type: Number, default: null },
  isVerified: { type: Boolean, default: false }
}, { timestamps: true });
userSchema.index({ username: 1 }, { unique: true });
userSchema.index({ mobile: 1 }, { unique: true, partialFilterExpression: { mobile: { $type: "string" } } });
export default mongoose.model("User", userSchema);
