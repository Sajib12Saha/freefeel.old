import { useState } from "react";
import { FaFacebook } from "react-icons/fa6";
import { CgSpinner } from "react-icons/cg";


const FacebookSignUp = ({ btnTxt }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleFacebookSignUp = async () => {
    setIsLoading(true);

console.log("submit")
  };

  return (
    <div className="w-full">
      <button
        onClick={handleFacebookSignUp}
        className="relative w-full h-12 mt-2.5 md:mt-3 lg:mt-5 rounded bg-gray-200 dark:bg-gray-800 text-light dark:text-dark text-lg font-semibold flex justify-center items-center gap-2.5"
      >
        {isLoading ? (
          <>
            <CgSpinner size={30} className="animate-spin" />
            <span>কিছুক্ষণ আপেক্ষা করুন</span>
          </>
        ) : (
          <div className="px-4 flex items-center justify-center gap-3">
            <FaFacebook size={30} className="text-blue-500" />
            <span className="hidden md:inline-block">{btnTxt}</span>
          </div>
        )}
      </button>
    </div>
  );
};

export default FacebookSignUp;
