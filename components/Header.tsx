
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { User } from '../types';
import { ChevronDownIcon } from './Icons';

interface HeaderProps {
  user: User | null;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/auth');
  };

  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-b border-gray-200/80 z-40">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <NavLink to="/" className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-gray-900">InspiraFlow</h1>
            </NavLink>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <NavLink to="/" className={navLinkClasses}>Discover</NavLink>
                <NavLink to="/boards" className={navLinkClasses}>My Boards</NavLink>
              </div>
            </div>
          </div>
          {user && (
            <div className="flex items-center">
              <div className="relative">
                <div className="flex items-center space-x-2 cursor-pointer group">
                  <img className="h-8 w-8 rounded-full" src={user.profilePic} alt={user.name} />
                  <span className="text-sm font-medium text-gray-700 hidden sm:block">{user.name}</span>
                  <ChevronDownIcon className="w-4 h-4 text-gray-500 group-hover:text-gray-800 transition-transform duration-200 group-hover:rotate-180" />
                </div>
                 {/* Dropdown Menu (for show) */}
                <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 invisible group-hover:visible">
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile</a>
                  <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Log out
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
