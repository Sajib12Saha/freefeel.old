import { motion } from "framer-motion";
import { FaBoxOpen } from "react-icons/fa";
import { useTranslation } from "../hooks/useTranslation/useTranslation";
const NotFoundMini = () => {
  const {t} = useTranslation();
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full py-12 flex flex-col items-center justify-center text-center"
      >
        <div className="bg-light dark:bg-dark p-6 rounded-full mb-5">
          <FaBoxOpen className="text-red-500 dark:text-red-300 text-4xl animate-bounce" />
        </div>
        <p className="font-primary text-[16px] md:text-[18px] font-medium text-gray-600 dark:text-gray-300 max-w-md">
          {t("notFound.product")}
        </p>
      </motion.div>
    </>
  );
};

export default NotFoundMini;
