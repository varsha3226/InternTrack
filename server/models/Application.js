const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },

    position: {
      type: String,
      required: [true, 'Position is required'],
      trim: true,
    },

    description: {
      type: String,
      trim: true,
    },

    applicationDate: {
      type: Date,
      required: [true, 'Application date is required'],
      default: Date.now,
    },

    jobLink: {
      type: String,
      trim: true,
    },

    status: {
      type: String,
      enum: ['Applied', 'Interview', 'Selected', 'Rejected'],
      default: 'Applied',
    },

    interviewDate: {
      type: Date,
    },

    notes: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Application', applicationSchema);