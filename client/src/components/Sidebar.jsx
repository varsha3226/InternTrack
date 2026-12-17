
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BriefcaseBusiness,
} from 'lucide-react';

function Sidebar() {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-4 py-3 font-medium transition ${
      isActive
        ? 'bg-blue-600 text-white'
        : 'text-gray-600 hover:bg-gray-100'
    }`;

  return (
    <aside className="w-full bg-white p-5 shadow-sm md:min-h-screen md:w-64">
      <h2 className="mb-6 text-2xl font-bold text-blue-600">
        InternTrack
      </h2>

      <nav className="flex gap-2 md:flex-col">
        <NavLink to="/" end className={linkClass}>
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink to="/applications" className={linkClass}>
          <BriefcaseBusiness size={20} />
          Applications
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
