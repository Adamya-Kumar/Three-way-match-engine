const mongoose = require("mongoose");

const matchResultSchema = new mongoose.Schema(
  {
    poNumber: String,

    status: {
      type: String,
      enum: [
        "matched",
        "partially_matched",
        "mismatch",
        "insufficient_documents",
      ],
    },

    reasons: [String],

    summary: Object,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("MatchResult", matchResultSchema);