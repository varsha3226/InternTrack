
import { Bell, UserCircle } from 'lucide-react';

function Navbar() {
  return (
    <header className="flex items-center justify-between border-b bg-white px-4 py-4 sm:px-6">
      <div>
        <h2 className="text-lg font-bold text-gray-800 sm:text-xl">
          InternTrack
        </h2>
        <p className="text-xs text-gray-500 sm:text-sm">
          Internship Application Manager
        </p>
      </div>

      <div className="flex items-center gap-4 text-gray-600">
        <button
          type="button"
          aria-label="Notifications"
          className="hover:text-blue-600"
        >
          <Bell size={22} />
        </button>

        <div className="flex items-center gap-2">
          <UserCircle size={25} />
          <span className="hidden font-medium sm:inline">User</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
