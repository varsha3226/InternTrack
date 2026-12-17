
import {
  Pencil,
  Trash2,
  BriefcaseBusiness,
  CalendarDays,
} from 'lucide-react';

function ApplicationTable({ applications = [], onEdit, onDelete }) {
  const getStatusStyle = (status) => {
    const styles = {
      Applied: 'bg-blue-100 text-blue-700',
      Interview: 'bg-amber-100 text-amber-700',
      Selected: 'bg-green-100 text-green-700',
      Rejected: 'bg-red-100 text-red-700',
    };

    return styles[status] || 'bg-gray-100 text-gray-700';
  };

  const formatDate = (date) => {
    if (!date) return '—';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return '—';
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-gray-100 p-5">
        <div>
          <h2 className="text-lg font-bold text-gray-800">
            Internship Applications
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Track and manage your applications.
          </p>
        </div>

        <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
          {applications.length} Records
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] text-left">
          <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-500">
            <tr>
              <th className="px-6 py-4">Company</th>
              <th className="px-6 py-4">Position</th>
              <th className="px-6 py-4">Applied Date</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {applications.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-6 py-16 text-center">
                  <BriefcaseBusiness
                    size={40}
                    className="mx-auto mb-3 text-gray-300"
                  />

                  <p className="font-semibold text-gray-700">
                    No applications found
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Add an application to start tracking your progress.
                  </p>
                </td>
              </tr>
            ) : (
              applications.map((application) => (
                <tr
                  key={application._id}
                  className="transition hover:bg-gray-50"
                >
                  <td className="px-6 py-4">
                    <span className="font-semibold text-gray-800">
                      {application.companyName}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {application.position}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    <span className="flex items-center gap-2">
                      <CalendarDays size={15} className="text-gray-400" />
                      {formatDate(application.applicationDate)}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(application.status)}`}
                    >
                      {application.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => onEdit?.(application)}
                        aria-label={`Edit ${application.companyName}`}
                        className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete?.(application._id)}
                        aria-label={`Delete ${application.companyName}`}
                        className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ApplicationTable;
