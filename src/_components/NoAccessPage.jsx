import React from "react";

const NoAccessPage = () => {
  return (
    <div className="py-12 flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 px-4">
      {/* Animated SVG Vector */}
      <svg
        className="w-16  lg:w-32 h-16  lg:h-32 mb-8 animate-bounce-slow"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 64 64"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="32" cy="32" r="30" className="stroke-red-500" />
        <line x1="20" y1="20" x2="44" y2="44" className="stroke-red-500" />
        <line x1="44" y1="20" x2="20" y2="44" className="stroke-red-500" />
      </svg>

      {/* Text */}
      <h1 className="text-4xl font-bold text-red-600 mb-4">Access Denied</h1>
      <p className="text-lg text-gray-700 dark:text-gray-300 max-w-md text-center mb-6">
        Sorry, you do not have permission to view this page. Please contact the
        administrator if you believe this is an error.
      </p>

      {/* Back Home Button */}
      <a
        href="/"
        className="px-6 py-3 bg-dark text-white rounded-md hover:bg-red-700 transition-colors duration-300 shadow-md"
      >
        Go to Home
      </a>

      {/* Custom Animation */}
      <style>{`
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-15%);
          }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default NoAccessPage;
