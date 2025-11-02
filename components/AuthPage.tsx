
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';
import { mockUser } from '../data/mockData';

interface AuthPageProps {
  onLogin: (user: User) => void;
}

const GoogleIcon = () => (
    <svg className="w-5 h-5 mr-2" viewBox="0 0 48 48">
        <path fill="#4285F4" d="M24 9.5c3.23 0 5.45.98 7.14 2.6l5.5-5.5C33.32 3.53 29.21 2 24 2 14.53 2 6.83 7.37 3.86 15.5l6.52 5.03C11.93 13.93 17.5 9.5 24 9.5z"></path>
        <path fill="#34A853" d="M46.14 24.5c0-1.56-.14-3.09-.4-4.5H24v8.5h12.44c-.54 2.77-2.03 5.12-4.3 6.62l6.14 4.73c3.58-3.28 5.66-8.03 5.66-13.85z"></path>
        <path fill="#FBBC05" d="M10.38 29.53c-.3-.9-.47-1.85-.47-2.82s.17-1.92.47-2.82l-6.52-5.03c-1.33 2.56-2.1 5.48-2.1 8.64s.77 6.08 2.1 8.64l6.52-5.03z"></path>
        <path fill="#EA4335" d="M24 46c5.21 0 9.53-1.7 12.68-4.59l-6.14-4.73c-1.73 1.17-3.95 1.86-6.54 1.86-6.5 0-12.07-4.43-13.62-10.47L3.86 33.5c2.97 8.13 10.67 13.5 19.14 13.5z"></path>
    </svg>
);


const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const navigate = useNavigate();

  const handleLogin = () => {
    // Simulate a successful login
    onLogin(mockUser);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white p-12 rounded-2xl shadow-lg text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">InspiraFlow</h1>
        <p className="text-gray-500 mb-8">Your next-generation creative platform.</p>
        <button
          onClick={handleLogin}
          className="w-full flex items-center justify-center py-3 px-4 bg-white border border-gray-300 rounded-lg shadow-sm text-gray-700 font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
        >
          <GoogleIcon />
          Sign in with Google
        </button>
        <p className="text-xs text-gray-400 mt-8">
          This is a demo. Clicking the button will log you in with a mock user.
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
