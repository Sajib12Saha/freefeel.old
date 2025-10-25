import { useEffect, useState } from "react";
import { FaTrashAlt } from "react-icons/fa";
import { TfiCommentsSmiley, TfiFaceSad } from "react-icons/tfi";
import { MdCategory, MdNotificationsActive } from "react-icons/md";
import { AiOutlineStock } from "react-icons/ai";
import { motion } from "framer-motion";
import Loader from "../components/Loader/Loader";

// ✅ Mock Data
const mockNotifications = [
  { _id: "1", type: "order-placed", message: "New order placed successfully!" },
  { _id: "2", type: "order-cancelled", message: "An order was cancelled by user." },
  { _id: "3", title: "Low stock alert", message: "Product XYZ stock is below 5 units." },
  { _id: "4", category: "Electronics", message: "Electronics category has 2 low-stock products." },
  { _id: "5", type: "order-placed", message: "New order from user #239 received." },
];

const mockProducts = [
  { id: 1, name: "Product A" },
  { id: 2, name: "Product B" },
  { id: 3, name: "Product C" },
];

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Simulate fetching mock data
  useEffect(() => {
    const timer = setTimeout(() => {
      setNotifications(mockNotifications);
      setAllProducts(mockProducts);
      setLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  // ✅ Delete notification
  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((note) => note._id !== id));
  };

  if (loading) {
    return (
      <div>
        <Loader />
      </div>
    );
  }

  return (
    <div className="py-6 px-8 capitalize">
      {/* 🧩 Title */}
      <div className="tittle overflow-hidden">
        <motion.div
          className="tittleLine h-[3px] w-[85%] mx-auto bg-red-500"
          initial={{ x: "-100%", opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
        />
        <h2 className="font-primary text-lg font-medium text-center py-2">
          All Products Length: {allProducts.length}
        </h2>
        <motion.div
          className="tittleLine h-[3px] w-[85%] mx-auto bg-red-500"
          initial={{ x: "100%", opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
        />
      </div>

      {/* 📦 Order Notifications */}
      <div className="bg-gray-400/30 dark:bg-green-900/30 flex flex-col gap-2 p-10 mt-8 rounded shadow-md">
        <h3 className="text-light dark:text-dark font-primary text-lg font-normal flex justify-center items-center gap-1">
          <MdNotificationsActive />
          <span>Order Notifications</span>
        </h3>

        {notifications.filter(
          (note) => note.type === "order-placed" || note.type === "order-cancelled"
        ).length === 0 ? (
          <div className="flex justify-center items-center gap-2 text-dark mt-6">
            <TfiFaceSad />
            <p className="text-md text-center font-thin">No order Placed or Cancelled</p>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row justify-center gap-x-6 gap-y-2">
            {/* 🛒 New Orders */}
            {notifications.some((note) => note.type === "order-placed") && (
              <div className="newOrderWrapper flex flex-col gap-2">
                <div className="flex justify-between items-center py-3 px-10 mt-6 rounded bg-gray-50 dark:bg-gray-800 duration-300 hover:shadow-md w-full mx-auto">
                  <p className="text-lg w-full text-center py-6">
                    Total New order placed:
                    <span className="text-2xl font-bold ml-3 text-lime-700">
                      {notifications.filter((n) => n.type === "order-placed").length}
                    </span>
                  </p>
                </div>
              </div>
            )}

            {/* ❌ Cancelled Orders */}
            {notifications.some((note) => note.type === "order-cancelled") && (
              <div className="cancelledOrderWrapper flex flex-col gap-2">
                <div className="flex justify-between items-center py-3 px-10 mt-6 rounded bg-gray-50 dark:bg-gray-800 duration-300 hover:shadow-md w-full mx-auto">
                  <p className="text-lg w-full text-center py-6">
                    Total New Order cancelled:
                    <span className="text-2xl font-bold ml-3 text-red-700">
                      {notifications.filter((n) => n.type === "order-cancelled").length}
                    </span>
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ⚠️ Stock Alerts */}
      <div className="flex flex-col lg:flex-row justify-center gap-2 mt-6">
        {/* 🔹 Product Stock Alerts */}
        <div className="bg-red-400/40 dark:bg-rose-900/20 flex flex-col gap-2 p-10 w-full rounded shadow-lg">
          <h3 className="font-primary text-lg font-medium flex items-center gap-1">
            <AiOutlineStock />
            <span>Product Stock Alerts</span>
          </h3>

          {notifications.filter((note) => note.title).length === 0 && (
            <div className="flex items-center gap-2 text-dark mt-6">
              <TfiCommentsSmiley />
              <p className="text-md text-center font-thin">
                Wow! You have sufficient Product
              </p>
            </div>
          )}

          {notifications
            .filter((note) => note.title)
            .map((note) => (
              <ul
                key={note._id}
                className="flex justify-between items-center py-3 px-5 rounded bg-gray-50 hover:bg-zinc-200 dark:hover:bg-zinc-700 dark:bg-gray-800 duration-300 hover:shadow-md"
              >
                <li className="text-sm">{note.message}</li>
                <button
                  onClick={() => deleteNotification(note._id)}
                  className="p-3 bg-red-600 rounded-full text-dark hover:bg-red-700"
                >
                  <FaTrashAlt />
                </button>
              </ul>
            ))}
        </div>

        {/* 🔸 Category Stock Alerts */}
        <div className="bg-blue-400/30 dark:bg-blue-900/20 flex flex-col gap-2 p-10 w-full rounded shadow-lg">
          <h3 className="font-primary text-lg font-medium flex items-center gap-1">
            <MdCategory />
            <span>Category Stock Alerts</span>
          </h3>

          {notifications.filter((note) => note.category).length === 0 && (
            <div className="flex items-center gap-2 text-dark mt-6">
              <TfiCommentsSmiley />
              <p className="text-md text-center font-thin">
                Wow! Your category has sufficient Product.
              </p>
            </div>
          )}

          {notifications
            .filter((note) => note.category)
            .map((note) => (
              <ul
                key={note._id}
                className="flex justify-between items-center border py-3 px-5 rounded bg-gray-50 hover:bg-zinc-200 dark:hover:bg-zinc-700 dark:bg-gray-800 dark:border-none duration-300 hover:shadow-md"
              >
                <li className="text-sm">{note.message}</li>
                <button
                  onClick={() => deleteNotification(note._id)}
                  className="p-3 bg-red-600 rounded-full text-dark hover:bg-red-700"
                >
                  <FaTrashAlt />
                </button>
              </ul>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Notifications;
