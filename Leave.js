const mongoose = require("mongoose");

const leaveSchema = new mongoose.Schema({

  studentName: {
    type: String,
    required: true
  },

  leaveType: {
    type: String,
    required: true
  },

  startDate: {
    type: Date,
    required: true
  },

  endDate: {
    type: Date,
    required: true
  },

  reason: {
    type: String
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Leave", leaveSchema);