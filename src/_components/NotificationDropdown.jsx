import { useState, useRef, useEffect } from "react";
import { BellIcon, Trash2Icon, XIcon } from "lucide-react";

// ✅ Mock notification data
const mockNotifications = [
  {
    _id: "1",
    message: "🎉 Welcome to FreeFeel! Your account was created successfully.",
    timestamp: new Date().toISOString(),
  },
  {
    _id: "2",
    message: "📦 Your latest order has been shipped.",
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
  },
  {
    _id: "3",
    message: "💬 You received a new message from customer support.",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
];

const NotificationDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const dropdownRef = useRef();

  // ✅ Simulate fetching data
  useEffect(() => {
    const timer = setTimeout(() => {
      setNotifications(mockNotifications);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ Delete a mock notification
  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n._id !== id));
  };

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* 🔔 Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
      >
        <BellIcon className="w-6 h-6 text-black dark:text-white" />
        {notifications.length > 0 && (
          <span className="absolute -top-0 -right-0 bg-rose-500 text-white text-[10px] font-semibold w-5 h-5 flex items-center justify-center rounded-full shadow-sm ring-2 ring-white dark:ring-black">
            {notifications.length > 50 ? "50+" : notifications.length}
          </span>
        )}
      </button>

      {/* 🔽 Dropdown Panel */}
      <div
        className={`origin-top-right absolute right-0 mt-4 min-w-72 lg:min-w-96 rounded-xl shadow-lg border border-black/10 dark:border-white/10 bg-white dark:bg-black transition-all duration-300 ease-out transform ${
          isOpen
            ? "scale-100 opacity-100"
            : "scale-95 opacity-0 pointer-events-none"
        }`}
      >
        <div className="p-4">
          <div className="flex items-center justify-between pb-2 mb-2">
            <h3 className="text-sm font-semibold text-black dark:text-white">
              Notifications
            </h3>
            <button onClick={() => setIsOpen(false)}>
              <XIcon className="w-4 h-4 text-black dark:text-white" />
            </button>
          </div>

          {/* ✅ Notification List */}
          <ul className="divide-y divide-black/10 dark:divide-white/10 max-h-96 overflow-y-auto">
            {loading ? (
              <li className="py-4 text-center text-gray-400 dark:text-gray-500 text-sm">
                Loading notifications...
              </li>
            ) : notifications.length > 0 ? (
              notifications.map((item) => (
                <li
                  key={item._id}
                  className="flex items-start justify-between gap-3 py-3 text-sm text-black dark:text-white animate-fade-in"
                >
                  <div className="flex-1">
                    <p className="leading-snug">{item.message}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {new Date(item.timestamp).toLocaleString("en-US", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </p>
                  </div>

                  <button
                    onClick={() => deleteNotification(item._id)}
                    className="text-gray-500 hover:text-red-600 transition-all duration-200"
                    title="Delete notification"
                  >
                    <Trash2Icon size={18} />
                  </button>
                </li>
              ))
            ) : (
              <li className="py-4 text-center text-gray-400 dark:text-gray-500 text-sm">
                No new notifications
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default NotificationDropdown;
