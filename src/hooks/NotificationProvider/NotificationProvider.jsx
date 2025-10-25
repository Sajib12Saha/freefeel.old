import { useState, useEffect, createContext, useContext } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const NotifyContext = createContext(null);

export const useNotify = () => {
  const context = useContext(NotifyContext);
  if (!context) throw new Error("useNotify must be used within NotificationProvider");
  return context;
};

// Animated SVG Icons (stroke-draw)
const AnimatedIcon = ({ type }) => {
  const commonProps = {
    fill: "none",
    strokeWidth: 2.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeInOut" },
    },
  };

  if (type === "success") {
    return (
      <motion.svg width="32" height="32" viewBox="0 0 24 24" stroke="#059669" {...commonProps}>
        <motion.circle cx="12" cy="12" r="10" variants={variants} initial="hidden" animate="visible" />
        <motion.path d="M8 12l2 2 4-4" variants={variants} initial="hidden" animate="visible" transition={{ delay: 0.3 }} />
      </motion.svg>
    );
  }

  if (type === "warning") {
    return (
      <motion.svg width="32" height="32" viewBox="0 0 24 24" stroke="#d97706" {...commonProps}>
        <motion.circle cx="12" cy="12" r="10" variants={variants} initial="hidden" animate="visible" />
        <motion.line x1="12" y1="8" x2="12" y2="12" variants={variants} initial="hidden" animate="visible" transition={{ delay: 0.3 }} />
        <motion.circle cx="12" cy="16" r="1" variants={variants} initial="hidden" animate="visible" transition={{ delay: 0.5 }} />
      </motion.svg>
    );
  }

  if (type === "error") {
    return (
      <motion.svg width="32" height="32" viewBox="0 0 24 24" stroke="#dc2626" {...commonProps}>
        <motion.circle cx="12" cy="12" r="10" variants={variants} initial="hidden" animate="visible" />
        <motion.line x1="15" y1="9" x2="9" y2="15" variants={variants} initial="hidden" animate="visible" transition={{ delay: 0.3 }} />
        <motion.line x1="9" y1="9" x2="15" y2="15" variants={variants} initial="hidden" animate="visible" transition={{ delay: 0.3 }} />
      </motion.svg>
    );
  }

  return (
    <motion.svg width="32" height="32" viewBox="0 0 24 24" stroke="#2563eb" {...commonProps}>
      <motion.circle cx="12" cy="12" r="10" variants={variants} initial="hidden" animate="visible" />
      <motion.line x1="12" y1="8" x2="12" y2="12" variants={variants} initial="hidden" animate="visible" transition={{ delay: 0.3 }} />
      <motion.circle cx="12" cy="16" r="1" variants={variants} initial="hidden" animate="visible" transition={{ delay: 0.5 }} />
    </motion.svg>
  );
};

const Notification = ({ type, message, onClose, duration = 5000 }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 50, scale: 0.8 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="relative flex items-center gap-4 bg-white border border-gray-200 rounded-3xl shadow-lg w-[95%] sm:w-[480px] p-6 text-gray-800"
    >
      {/* Icon with pulse */}
      <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
        <AnimatedIcon type={type} />
      </motion.div>

      {/* Message */}
      <p className="flex-1 text-sm sm:text-lg font-semibold">{message}</p>

      {/* Close Button */}
      <motion.button
        onClick={onClose}
        className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <X className="text-gray-500" size={20} />
      </motion.button>
    </motion.div>
  );
};

const NotificationProvider = ({ children }) => {
  const [notification, setNotification] = useState(null);

  const notify = (type, message, duration = 5000) => {
    setNotification(null);
    setTimeout(() => setNotification({ id: Date.now(), type, message, duration }), 100);
  };

  return (
    <NotifyContext.Provider value={{ notify }}>
      {children}
      <div className="fixed bottom-16 left-0 right-0 flex justify-center items-center z-[9999] px-4">
        <AnimatePresence mode="wait">
          {notification && (
            <Notification
              key={notification.id}
              type={notification.type}
              message={notification.message}
              duration={notification.duration}
              onClose={() => setNotification(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </NotifyContext.Provider>
  );
};

export default NotificationProvider;
