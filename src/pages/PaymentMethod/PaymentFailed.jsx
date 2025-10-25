import { motion } from "framer-motion";
import { XCircle } from "lucide-react";
import { Link } from "react-router-dom";

const PaymentFailed = () => {
  return (
    <motion.div
      className="py-10 flex items-center justify-center bg-light dark:bg-dark px-4"
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      <div className="bg-white dark:bg-black shadow-lg rounded-2xl p-8 max-w-md text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1 }}
          className="flex justify-center mb-4"
        >
          <XCircle className="text-red-600" size={64} />
        </motion.div>
        <h2 className="text-2xl font-bold text-red-700 mb-2">Payment Failed</h2>
        <p className="text-gray-600 mb-6">
          Your payment could not be completed. Please try again later or use a
          different payment method.
        </p>
        <Link
          to="/"
          className="inline-block bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-6 rounded-lg transition"
        >
          Home
        </Link>
      </div>
    </motion.div>
  );
};

export default PaymentFailed;
