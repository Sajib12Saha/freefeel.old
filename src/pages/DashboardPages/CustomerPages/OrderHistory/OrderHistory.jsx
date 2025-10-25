import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Loader from "../../../../components/Loader/Loader";
import { TfiReload } from "react-icons/tfi";
import { IoEyeOutline } from "react-icons/io5";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "../../../../hooks/useTranslation/useTranslation";

const OrderHistory = () => {
  const [isResetQueryLoading, setIsResetQueryLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [deliveryStatus, setDeliveryStatus] = useState("");
  const [limitPerPage, setLimitPerPage] = useState("5");
  const [isLoading, setIsLoading] = useState(true);
  const { t } = useTranslation();

  const profileData = { name: "John Doe" };

  // Mock orders data
  const mockOrders = Array.from({ length: 23 }).map((_, idx) => ({
    _id: `order${idx + 1}`,
    orderId: `ORD${1000 + idx}`,
    addedAt: new Date(Date.now() - idx * 86400000).toISOString(),
    products: Array.from({ length: Math.floor(Math.random() * 5) + 1 }),
    totalCost: (Math.floor(Math.random() * 1000) + 500),
    deliveryStatus: ["Pending", "Confirmed", "Delivered", "Cancelled"][idx % 4],
    paymentStatus: ["Paid", "Unpaid"][idx % 2],
  }));

  const [orders, setOrders] = useState([]);
  const [totalOrders, setTotalOrders] = useState(0);
  const [hasMore, setHasMore] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      let filtered = mockOrders;

      if (searchQuery) {
        filtered = filtered.filter(o =>
          o.orderId.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      if (deliveryStatus) {
        filtered = filtered.filter(o => o.deliveryStatus === deliveryStatus);
      }

      const start = currentPage * parseInt(limitPerPage);
      const end = start + parseInt(limitPerPage);

      setOrders(filtered.slice(start, end));
      setTotalOrders(filtered.length);
      setHasMore(end < filtered.length);
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [currentPage, limitPerPage, searchQuery, deliveryStatus]);

  const handleResetAllQuery = () => {
    setIsResetQueryLoading(true);
    setSearchQuery("");
    setDeliveryStatus("");
    setLimitPerPage("5");
    setCurrentPage(0);
    setTimeout(() => setIsResetQueryLoading(false), 500);
  };

  const formatDate = (dateString) => {
    const months = ["01","02","03","04","05","06","07","08","09","10","11","12"];
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2,"0");
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2,"0");
    const ampm = hours >= 12 ? "pm" : "am";
    hours = hours % 12 || 12;
    return `${day}-${month}-${year} at ${hours}:${minutes}${ampm}`;
  };

  if (isLoading) return <Loader />;

  return (
    <div className="w-full h-screen relative bg-gray-100 dark:bg-gray-800 rounded">
      <Helmet>
        <title>FreeFeel | Order History - {profileData?.name}</title>
      </Helmet>

      {/* Search and reset */}
      <div className="px-4 py-3 border-b border-dashed border-gray-300 dark:border-gray-600 flex justify-between items-center">
        <h3 className="font-primary text-lg font-medium text-start">
          {t("orderHistory.yourOrders")} ({totalOrders})
        </h3>

        <div className="w-full lg:w-1/3 flex justify-between items-center gap-2.5">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("orderHistory.searchPlaceholder")}
            className="w-full h-9 bg-gray-100 dark:bg-gray-800 text-light dark:text-dark border border-gray-300 dark:border-gray-600 rounded px-2.5 font-primary text-[15px] font-medium"
          />
          <button
            onClick={handleResetAllQuery}
            className="w-9 h-9 bg-blue-500 hover:bg-blue-600 flex justify-center items-center rounded transition-colors duration-300"
          >
            <TfiReload size={15} className={isResetQueryLoading ? "text-white animate-spin" : "text-white"} />
          </button>
        </div>
      </div>

      {/* Filter and limit */}
      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5 flex justify-between items-center">
        <select
          value={deliveryStatus}
          onChange={(e) => setDeliveryStatus(e.target.value)}
          className="w-full max-w-[150px] h-9 bg-gray-100 dark:bg-gray-800 text-light dark:text-dark border border-gray-300 dark:border-gray-600 rounded px-2.5 font-primary text-[15px] font-medium"
        >
          <option value="">{t("orderHistory.allOrders")}</option>
          {["Pending", "Confirmed", "Delivered", "Cancelled"].map((status, idx) => (
            <option key={idx} value={status}>{status}</option>
          ))}
        </select>

        <div className="flex items-center gap-2.5">
          <label htmlFor="limitPerPage" className="font-primary text-[15px] font-medium">
            {t("orderHistory.show")}
          </label>
          <select
            id="limitPerPage"
            value={limitPerPage}
            onChange={(e) => setLimitPerPage(e.target.value)}
            className="w-20 h-9 bg-gray-100 dark:bg-gray-800 text-light dark:text-dark border border-gray-300 dark:border-gray-600 rounded px-2.5 font-primary text-[15px] font-medium"
          >
            {["5","10","20","50","100"].map((val, idx) => (
              <option key={idx} value={val}>{val}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Orders table */}
      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5 overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr className="bg-white dark:bg-black border-none">
              <th className="text-[15px] font-primary font-medium text-light dark:text-dark text-center">#</th>
              <th className="text-[15px] font-dynamic font-medium text-light dark:text-dark text-center">{t("orderHistory.orderId")}</th>
              <th className="text-[15px] font-dynamic font-medium text-light dark:text-dark text-center">{t("orderHistory.date")}</th>
              <th className="text-[15px] font-dynamic font-medium text-light dark:text-dark text-center">{t("orderHistory.products")}</th>
              <th className="text-[15px] font-dynamic font-medium text-light dark:text-dark text-center">{t("orderHistory.amount")}</th>
              <th className="text-[15px] font-dynamic font-medium text-light dark:text-dark text-center">{t("orderHistory.deliveryStatus")}</th>
              <th className="text-[15px] font-dynamic font-medium text-light dark:text-dark text-center">{t("orderHistory.paymentStatus")}</th>
              <th className="text-[15px] font-dynamic font-medium text-light dark:text-dark text-center">{t("orderHistory.action")}</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={order._id} className="border-b border-gray-300 dark:border-gray-600">
                <th className="text-center">{currentPage * parseInt(limitPerPage) + index + 1}</th>
                <td className="text-center underline">#{order.orderId}</td>
                <td className="text-center">{formatDate(order.addedAt)}</td>
                <td className="text-center">{order.products.length}</td>
                <td className="text-center">৳ {order.totalCost}</td>
                <td className="text-center">
                  <span className={`rounded-full px-2.5 py-1 ${
                    order.deliveryStatus === "Pending" ? "bg-yellow-600 text-white" :
                    order.deliveryStatus === "Delivered" ? "bg-green-500 text-white" :
                    order.deliveryStatus === "Cancelled" ? "bg-red-500 text-white" :
                    "bg-gray-300 text-dark"
                  }`}>{order.deliveryStatus}</span>
                </td>
                <td className="text-center">
                  <span className={`rounded-full px-2.5 py-1 ${
                    order.paymentStatus === "Paid" ? "text-green-500" :
                    "text-red-500"
                  }`}>{order.paymentStatus}</span>
                </td>
                <td className="text-center">
                  <Link to={`/dashboard/order-details/${order._id}`} title="View">
                    <IoEyeOutline size={22} className="text-light dark:text-dark"/>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5 flex justify-center lg:justify-end items-center gap-2.5">
        <button
          className={currentPage === 0 ? "text-gray-300 dark:text-gray-600" : "text-black"}
          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 0))}
          disabled={currentPage === 0}
        >
          <IoIosArrowBack size={20}/>
        </button>
        <span className="text-[15px] font-medium font-primary">{currentPage + 1}</span>
        <button
          className={!hasMore ? "text-gray-300 dark:text-gray-600" : "text-black dark:text-black"}
          onClick={() => { if(hasMore) setCurrentPage(prev => prev + 1); }}
          disabled={!hasMore}
        >
          <IoIosArrowForward size={20}/>
        </button>
      </div>
    </div>
  );
};

export default OrderHistory;
