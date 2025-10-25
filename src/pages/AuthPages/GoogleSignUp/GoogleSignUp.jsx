import { useState } from "react";
import { CgSpinner } from "react-icons/cg";
import { useTranslation } from "../../../hooks/useTranslation/useTranslation";


const GoogleSignUp = ({ btnTxt }) => {
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation();

  const handleGoogleSignUp = async () => {
 console.log("Form with google")
  };

  return (
    <div className="w-full">
      <button
        onClick={handleGoogleSignUp}
        className="w-full h-12 mt-2.5 md:mt-3 lg:mt-5 rounded bg-gray-200 dark:bg-gray-800 text-light dark:text-dark text-lg font-semibold flex justify-center items-center gap-2.5"
      >
        {isLoading ? (
          <>
            <CgSpinner size={30} className="animate-spin" />
            <span>{t("googleSignUp.loadingText")}</span>
          </>
        ) : (
          <span>{btnTxt}</span>
        )}
      </button>
    </div>
  );
};

export default GoogleSignUp;
