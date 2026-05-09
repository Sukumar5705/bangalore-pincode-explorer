const mongoose = require("mongoose");

const pincodeSchema = new mongoose.Schema(
  {
    pincode: {
      type: String,
      required: true,
      unique: true,
      index: true,
      match: [/^\d{6}$/, "Pincode must be exactly 6 digits"],
    },
    area: {
      type: String,
      required: true,
      trim: true,
    },
    locality: {
      type: String,
      trim: true,
    },
    district: {
      type: String,
      required: true,
      trim: true,
    },
    state: {
      type: String,
      required: true,
      trim: true,
    },
    branchType: {
      type: String,
      enum: ["Head Post Office", "Sub Post Office", "Branch Post Office"],
      default: "Sub Post Office",
    },
    deliveryStatus: {
      type: String,
      enum: ["Delivery", "Non-Delivery"],
      default: "Delivery",
    },
  },
  { timestamps: true }
);

pincodeSchema.index({ area: "text", locality: "text" });

module.exports = mongoose.model("Pincode", pincodeSchema);
