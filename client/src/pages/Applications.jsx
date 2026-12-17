
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import ApplicationTable from '../components/ApplicationTable';
import ApplicationForm from '../components/ApplicationForm';

import {
  getApplications,
  deleteApplication,
} from '../services/api';

function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');

  const fetchApplications = async () => {
    try {
      const response = await getApplications();

      // Match the backend response structure
      setApplications(response.data.data || []);
    } catch (error) {
      toast.error('Unable to load applications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this application?'
    );

    if (!confirmed) return;

    try {
      await deleteApplication(id);
      toast.success('Application deleted');
      fetchApplications();
    } catch (error) {
      toast.error('Unable to delete application');
    }
  };

  const handleEdit = (application) => {
    setEditingApplication(application);
    setShowForm(true);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingApplication(null);
    fetchApplications();
  };

  const handleFormToggle = () => {
    if (showForm) {
      setShowForm(false);
      setEditingApplication(null);
    } else {
      setEditingApplication(null);
      setShowForm(true);
    }
  };

  const filteredApplications = applications
    .filter((application) => {
      const company = application.companyName || '';
      const position = application.position || '';

      const matchesSearch =
        company.toLowerCase().includes(search.toLowerCase()) ||
        position.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === 'All' ||
        application.status === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      const dateA = new Date(a.applicationDate);
      const dateB = new Date(b.applicationDate);

      return sortOrder === 'newest'
        ? dateB - dateA
        : dateA - dateB;
    });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Applications
          </h1>

          <p className="mt-2 text-gray-500">
            Manage your internship applications.
          </p>
        </div>

        <button
          onClick={handleFormToggle}
          className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
        >
          {showForm ? 'Close Form' : '+ Add Application'}
        </button>
      </div>

      {showForm && (
        <div className="mt-6">
          <ApplicationForm
            editData={editingApplication}
            onSuccess={handleFormSuccess}
          />
        </div>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <input
          type="text"
          placeholder="Search company or position..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white p-3"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white p-3"
        >
          <option value="All">All Statuses</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white p-3"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      <div className="mt-6">
        {loading ? (
          <p className="text-gray-500">
            Loading applications...
          </p>
        ) : (
          <ApplicationTable
            applications={filteredApplications}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}

export default Applications;
