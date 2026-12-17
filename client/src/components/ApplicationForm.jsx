
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Save, X, FilePlus2 } from 'lucide-react';

import {
  createApplication,
  updateApplication,
} from '../services/api';

function ApplicationForm({ onSuccess, editData }) {
  const initialForm = {
    companyName: '',
    position: '',
    applicationDate: new Date().toISOString().slice(0, 10),
    jobLink: '',
    status: 'Applied',
    description: '',
    interviewDate: '',
    notes: '',
  };

  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editData) {
      setFormData({
        companyName: editData.companyName || '',
        position: editData.position || '',
        applicationDate: editData.applicationDate
          ? editData.applicationDate.slice(0, 10)
          : '',
        jobLink: editData.jobLink || '',
        status: editData.status || 'Applied',
        description: editData.description || '',
        interviewDate: editData.interviewDate
          ? editData.interviewDate.slice(0, 10)
          : '',
        notes: editData.notes || '',
      });
    } else {
      setFormData(initialForm);
    }
  }, [editData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanedData = {
      ...formData,
      companyName: formData.companyName.trim(),
      position: formData.position.trim(),
      jobLink: formData.jobLink.trim(),
      description: formData.description.trim(),
      notes: formData.notes.trim(),
    };

    if (!cleanedData.companyName || !cleanedData.position) {
      toast.error('Company name and position are required.');
      return;
    }

    if (!cleanedData.applicationDate) {
      toast.error('Please select an application date.');
      return;
    }

    const today = new Date().toISOString().slice(0, 10);

    if (cleanedData.applicationDate > today) {
      toast.error('Application date cannot be in the future.');
      return;
    }

    if (
      cleanedData.interviewDate &&
      cleanedData.interviewDate < cleanedData.applicationDate
    ) {
      toast.error('Interview date cannot be before application date.');
      return;
    }

    if (cleanedData.jobLink !== '') {
  const urlPattern =
    /^https?:\/\/(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(?::\d{1,5})?(?:[/?#][^\s]*)?$/;

  if (!urlPattern.test(cleanedData.jobLink)) {
    toast.error(
      'Please enter a valid URL, such as https://example.com/job.'
    );
    return;
  }

  try {
    const url = new URL(cleanedData.jobLink);

    if (
      !['http:', 'https:'].includes(url.protocol) ||
      !url.hostname.includes('.')
    ) {
      throw new Error('Invalid URL');
    }
  } catch {
    toast.error('Please enter a valid job link.');
    return;
  }
}


    setLoading(true);

    try {
      if (editData) {
        await updateApplication(editData._id, cleanedData);
        toast.success('Application updated successfully!');
      } else {
        await createApplication(cleanedData);
        toast.success('Application added successfully!');
      }

      setFormData(initialForm);
      onSuccess?.();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        'Unable to save application. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100';

  const labelClass =
    'mb-2 block text-sm font-semibold text-gray-700';

  return (
    <form
      onSubmit={handleSubmit}
      className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
    >
      {/* Form Header */}
      <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-blue-100 p-2 text-blue-600">
            <FilePlus2 size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-800">
              {editData ? 'Edit Application' : 'Add New Application'}
            </h2>

            <p className="text-sm text-gray-500">
              {editData
                ? 'Update your application details.'
                : 'Enter the details of your internship application.'}
            </p>
          </div>
        </div>
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2">

        <div>
          <label className={labelClass}>
            Company Name <span className="text-red-500">*</span>
          </label>

          <input
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            required
            maxLength={100}
            className={inputClass}
            placeholder="e.g. Google"
          />
        </div>

        <div>
          <label className={labelClass}>
            Position <span className="text-red-500">*</span>
          </label>

          <input
            name="position"
            value={formData.position}
            onChange={handleChange}
            required
            maxLength={100}
            className={inputClass}
            placeholder="e.g. Software Developer Intern"
          />
        </div>

        <div>
          <label className={labelClass}>
            Application Date <span className="text-red-500">*</span>
          </label>

          <input
            type="date"
            name="applicationDate"
            value={formData.applicationDate}
            onChange={handleChange}
            max={new Date().toISOString().slice(0, 10)}
            required
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>
            Job Link
          </label>

          <input
            type="url"
            name="jobLink"
            value={formData.jobLink}
            onChange={handleChange}
            className={inputClass}
            placeholder="https://example.com/job"
          />
        </div>

        <div>
          <label className={labelClass}>
            Application Status
          </label>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>
            Interview Date
          </label>

          <input
            type="date"
            name="interviewDate"
            value={formData.interviewDate}
            min={formData.applicationDate || undefined}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div className="md:col-span-2">
          <label className={labelClass}>
            Job Description
          </label>

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            maxLength={2000}
            className={inputClass}
            placeholder="Enter a short description of the internship..."
          />
        </div>

        <div className="md:col-span-2">
          <label className={labelClass}>
            Additional Notes
          </label>

          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={3}
            maxLength={2000}
            className={inputClass}
            placeholder="Add reminders, interview feedback, or other notes..."
          />
        </div>

      </div>

      {/* Form Actions */}
      <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 bg-gray-50 px-6 py-4 sm:flex-row">
        <button
          type="button"
          onClick={() => onSuccess?.()}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
        >
          <X size={17} />
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Save size={17} />
          {loading
            ? 'Saving...'
            : editData
              ? 'Update Application'
              : 'Save Application'}
        </button>
      </div>
    </form>
  );
}

export default ApplicationForm;
