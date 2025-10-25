import { Helmet } from "react-helmet-async";
import SalesAnalytics from "../SalesAnalyticsPages/SalesAnalytics/SalesAnalytics";
import Loader from "../../../../components/Loader/Loader";
import {
  FaBox,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";
import Notifications from "../../../../_components/Notifications";

// ✅ Mock Data for testing
const mockOrderStatistics = {
  totalOrders: 245,
  totalOrderPrice: 152340,
  pendingOrders: 36,
  pendingOrderPrice: 22800,
  deliveredOrders: 180,
  deliveredOrderPrice: 120540,
  cancelledOrders: 29,
  cancelledOrderPrice: 9000,
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
  }).format(amount ?? 0);

const AdminHome = () => {
  // Simulate loading delay (optional)
  const isOrderStatisticsLoading = false;
  const orderStatistics = mockOrderStatistics;

  if (isOrderStatisticsLoading) {
    return <Loader />;
  }

  return (
    <div className="relative w-full h-full bg-light dark:bg-gray-800">
      <Helmet>
        <title>FreeFeel | Dashboard Home</title>
      </Helmet>

      {/* Notification section (optional placeholder) */}
      <div className="p-5">
        <Notifications />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 p-5">
        {/* Total Orders */}
        <StatCard
          icon={<FaBox size={22} className="text-blue-600 dark:text-blue-300" />}
          title="Orders"
          count={orderStatistics.totalOrders}
          amount={orderStatistics.totalOrderPrice}
        />

        {/* Pending Orders */}
        <StatCard
          icon={<FaClock size={22} className="text-yellow-600 dark:text-yellow-300" />}
          title="Pending"
          count={orderStatistics.pendingOrders}
          amount={orderStatistics.pendingOrderPrice}
        />

        {/* Delivered Orders */}
        <StatCard
          icon={<FaCheckCircle size={22} className="text-green-600 dark:text-green-300" />}
          title="Delivered"
          count={orderStatistics.deliveredOrders}
          amount={orderStatistics.deliveredOrderPrice}
        />

        {/* Cancelled Orders */}
        <StatCard
          icon={<FaTimesCircle size={22} className="text-red-600 dark:text-red-300" />}
          title="Cancelled"
          count={orderStatistics.cancelledOrders}
          amount={orderStatistics.cancelledOrderPrice}
        />
      </div>

      {/* Sales Analytics (you can also mock its data) */}
      <SalesAnalytics />
    </div>
  );
};

const StatCard = ({ icon, title, count = 0, amount = 0 }) => (
  <div className="bg-gray-100 dark:bg-gray-900 rounded-lg shadow-md p-5 transition-all duration-300 hover:shadow-lg">
    <div className="flex items-center gap-3 mb-2">
      <div className="p-2 rounded-full bg-opacity-20">{icon}</div>
      <h3 className="text-base font-semibold text-gray-800 dark:text-gray-100">
        {title}
      </h3>
    </div>
    <div className="text-center space-y-2.5">
      <p className="text-3xl font-bold text-gray-900 dark:text-white">
        {count ?? 0}
      </p>
      <p className="text-lg font-medium font-primary text-gray-500 dark:text-gray-400 mt-1">
        {formatCurrency(amount)}
      </p>
    </div>
  </div>
);

export default AdminHome;
