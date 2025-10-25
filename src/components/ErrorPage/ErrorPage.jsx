import { GoHome } from "react-icons/go";
import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-tr from-white via-zinc-100 to-white dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 text-center px-4">
      <div className="max-w-md w-full">
        <h1 className="text-[100px] leading-none font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-zinc-600 to-red-600 drop-shadow-lg">
          404
        </h1>
        <p className="text-lg md:text-xl font-semibold text-gray-700 dark:text-gray-200 mb-6">
          Oops! The page you're looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-red-500 via-pink-500 to-red-600 bg-[length:200%_auto] hover:bg-right transition-all duration-500 rounded-md shadow-md hover:shadow-lg"
        >
          <GoHome size={18} />
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
