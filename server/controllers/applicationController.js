
const Application = require('../models/Application');

const allowedFields = [
  'companyName',
  'position',
  'description',
  'applicationDate',
  'jobLink',
  'status',
  'interviewDate',
  'notes',
];

const validateApplication = (data) => {
  if (!data.companyName || !data.companyName.trim()) {
    return 'Company name is required.';
  }

  if (!data.position || !data.position.trim()) {
    return 'Position is required.';
  }

  const validStatuses = [
    'Applied',
    'Interview',
    'Selected',
    'Rejected',
  ];

  if (!validStatuses.includes(data.status)) {
    return 'Please provide a valid application status.';
  }

  if (!data.applicationDate) {
    return 'Application date is required.';
  }

  const applicationDate = new Date(data.applicationDate);

  if (Number.isNaN(applicationDate.getTime())) {
    return 'Invalid application date.';
  }

  if (applicationDate > new Date()) {
    return 'Application date cannot be in the future.';
  }

  if (data.interviewDate) {
    const interviewDate = new Date(data.interviewDate);

    if (Number.isNaN(interviewDate.getTime())) {
      return 'Please provide a valid interview date.';
    }

    if (interviewDate < applicationDate) {
      return 'Interview date cannot be before application date.';
    }
  }

  if (data.jobLink) {
    try {
      const url = new URL(data.jobLink);

      if (
        !['http:', 'https:'].includes(url.protocol) ||
        !url.hostname.includes('.') ||
        url.hostname === 'localhost'
      ) {
        return 'Please provide a valid job URL.';
      }
    } catch {
      return 'Please provide a valid job URL.';
    }
  }

  return null;
};

const filterAllowedFields = (body) => {
  const filtered = {};

  allowedFields.forEach((field) => {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      filtered[field] = body[field];
    }
  });

  return filtered;
};

// GET all applications
const getApplications = async (req, res) => {
  const applications = await Application.find().sort({
    applicationDate: -1,
  });

  res.status(200).json({
    success: true,
    count: applications.length,
    data: applications,
  });
};

// GET application by ID
const getApplicationById = async (req, res) => {
  const application = await Application.findById(req.params.id);

  if (!application) {
    return res.status(404).json({
      success: false,
      message: 'Application not found.',
    });
  }

  res.status(200).json({
    success: true,
    data: application,
  });
};

// CREATE application
const createApplication = async (req, res) => {
  const data = filterAllowedFields(req.body);

  data.companyName = data.companyName?.trim();
  data.position = data.position?.trim();

  // Apply the model's default before manual validation.
  if (!data.status) {
    data.status = 'Applied';
  }

  if (data.interviewDate === '') {
    delete data.interviewDate;
  }

  const validationError = validateApplication(data);

  if (validationError) {
    return res.status(400).json({
      success: false,
      message: validationError,
    });
  }

  const application = await Application.create(data);

  res.status(201).json({
    success: true,
    message: 'Application created successfully.',
    data: application,
  });
};

// UPDATE application
const updateApplication = async (req, res) => {
  const updates = filterAllowedFields(req.body);
  const clearInterviewDate = updates.interviewDate === '';

  if (clearInterviewDate) {
    delete updates.interviewDate;
  }

  const existingApplication = await Application.findById(req.params.id);

  if (!existingApplication) {
    return res.status(404).json({
      success: false,
      message: 'Application not found.',
    });
  }

  const updatedData = {
    companyName: existingApplication.companyName,
    position: existingApplication.position,
    description: existingApplication.description,
    applicationDate: existingApplication.applicationDate,
    jobLink: existingApplication.jobLink,
    status: existingApplication.status,
    interviewDate: existingApplication.interviewDate,
    notes: existingApplication.notes,
    ...updates,
  };

  if (clearInterviewDate) {
    updatedData.interviewDate = undefined;
  }

  updatedData.companyName = updatedData.companyName?.trim();
  updatedData.position = updatedData.position?.trim();

  const validationError = validateApplication(updatedData);

  if (validationError) {
    return res.status(400).json({
      success: false,
      message: validationError,
    });
  }

  const updateOperations = {};

  if (Object.keys(updates).length > 0) {
    updateOperations.$set = updates;
  }

  if (clearInterviewDate) {
    updateOperations.$unset = {
      interviewDate: 1,
    };
  }

  const application = await Application.findByIdAndUpdate(
    req.params.id,
    updateOperations,
    {
      returnDocument: 'after',
      runValidators: true,
    }
  );

  res.status(200).json({
    success: true,
    message: 'Application updated successfully.',
    data: application,
  });
};

// DELETE application
const deleteApplication = async (req, res) => {
  const application = await Application.findByIdAndDelete(req.params.id);

  if (!application) {
    return res.status(404).json({
      success: false,
      message: 'Application not found.',
    });
  }

  res.status(200).json({
    success: true,
    message: 'Application deleted successfully.',
  });
};

// GET dashboard statistics
const getDashboardStats = async (req, res) => {
  const stats = await Application.aggregate([
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
      },
    },
  ]);

  const result = {
    total: 0,
    applied: 0,
    interview: 0,
    selected: 0,
    rejected: 0,
  };

  stats.forEach((item) => {
    result.total += item.count;
    const key = item._id.toLowerCase();

    if (Object.prototype.hasOwnProperty.call(result, key)) {
      result[key] = item.count;
    }
  });

  res.status(200).json({
    success: true,
    data: result,
  });
};

module.exports = {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
  getDashboardStats,
};
