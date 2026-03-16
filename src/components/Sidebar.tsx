import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  HomeIcon, 
  BuildingOfficeIcon, 
  UserGroupIcon, 
  UsersIcon, 
  DocumentTextIcon, 
  UserIcon 
} from '@heroicons/react/24/outline';
import peakLogo from '../assets/peaklogo.jpg';

interface SidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, isCollapsed, onClose }) => {
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: HomeIcon },
    { name: 'Chapters', href: '/admin/chapters', icon: BuildingOfficeIcon },
    { name: 'Wings', href: '/admin/wings', icon: UserGroupIcon },
    { name: 'Teams', href: '/admin/teams', icon: UsersIcon },
    { name: 'Programs', href: '/admin/programs', icon: DocumentTextIcon },
    { name: 'Members', href: '/admin/members', icon: UserIcon }
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 bg-white shadow-lg transform transition-all duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0 lg:static lg:inset-0 ${
        isCollapsed ? 'w-16' : 'w-64'
      } flex flex-col h-screen`}>
        
        {/* Logo */}
        <div className="flex items-center justify-center h-16 px-4 bg-indigo-600 flex-shrink-0">
          <img src={peakLogo} alt="Peak Logo" className="h-10 w-10 rounded-lg" />
          {!isCollapsed && (
            <span className="ml-3 text-xl font-bold text-white">Peak</span>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-2 py-4">
          <ul className="space-y-2">
            {navigation.map((item) => {
              const IconComponent = item.icon;
              return (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    onClick={onClose}
                    className={`flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-colors group ${
                      location.pathname === item.href
                        ? 'bg-indigo-100 text-indigo-700 border-r-4 border-indigo-700'
                        : 'text-gray-700 hover:bg-gray-100'
                    } ${isCollapsed ? 'justify-center' : ''}`}
                    title={isCollapsed ? item.name : ''}
                  >
                    <IconComponent className="h-6 w-6 flex-shrink-0" />
                    {!isCollapsed && (
                      <span className="ml-3">{item.name}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;