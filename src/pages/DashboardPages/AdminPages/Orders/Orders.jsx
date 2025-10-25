import { Link } from "react-router-dom";
import { RiDeleteBin6Line } from "react-icons/ri";
import Swal from "sweetalert2";
import { useEffect, useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { TfiReload } from "react-icons/tfi";
import { IoEyeOutline } from "react-icons/io5";
import Loader from "../../../../components/Loader/Loader";
import { Helmet } from "react-helmet-async";
import { toast } from "react-toastify";

// MOCK DATA
const MOCK_ORDERS = [
  {
    _id: "1",
    orderId: "ORD001",
    addedAt: "2025-10-01T12:00:00Z",
    name: "John Doe",
    number: "123456789",
    products: [{ name: "Product A" }, { name: "Product B" }],
    totalCost: 500,
    deliveryStatus: "Pending",
    paymentStatus: "Unpaid",
  },
  {
    _id: "2",
    orderId: "ORD002",
    addedAt: "2025-10-02T10:30:00Z",
    name: "Jane Smith",
    number: "987654321",
    products: [{ name: "Product C" }],
    totalCost: 300,
    deliveryStatus: "Confirmed",
    paymentStatus: "Paid",
  },
  {
    _id: "3",
    orderId: "ORD003",
    addedAt: "2025-10-03T14:15:00Z",
    name: "Mike Johnson",
    number: "555555555",
    products: [{ name: "Product D" }],
    totalCost: 200,
    deliveryStatus: "Delivered",
    paymentStatus: "Paid",
  },
];

const Orders = () => {
  const [isResetQueryLoading, setIsResetQueryLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [limitPerPage, setLimitPerPage] = useState(5);
  const [searchQuery, setSearchQuery] = useState("");
  const [deliveryStatus, setDeliveryStatus] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");

  const [allOrder, setAllOrder] = useState([]);
  const [totalOrders, setTotalOrders] = useState(0);
  const [hasMore, setHasMore] = useState(false);

  // Filter & paginate mock data
  useEffect(() => {
    let filtered = MOCK_ORDERS.filter(
      (order) =>
        order.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        (deliveryStatus ? order.deliveryStatus === deliveryStatus : true) &&
        (paymentStatus ? order.paymentStatus === paymentStatus : true)
    );

    setTotalOrders(filtered.length);

    const start = currentPage * limitPerPage;
    const end = start + limitPerPage;
    setAllOrder(filtered.slice(start, end));
    setHasMore(end < filtered.length);
  }, [currentPage, limitPerPage, searchQuery, deliveryStatus, paymentStatus]);

  const handleResetAllQuery = () => {
    setIsResetQueryLoading(true);
    setSearchQuery("");
    setDeliveryStatus("");
    setPaymentStatus("");
    setLimitPerPage(5);
    setCurrentPage(0);
    setTimeout(() => setIsResetQueryLoading(false), 500);
  };

  const handleDeleteOrder = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        const updated = allOrder.filter((order) => order._id !== id);
        setAllOrder(updated);
        setTotalOrders((prev) => prev - 1);
        toast.success("Order deleted successfully!");
      }
    });
  };

  const handleUpdateDeliveryStatus = (status, orderId) => {
    setAllOrder((prev) =>
      prev.map((order) =>
        order._id === orderId ? { ...order, deliveryStatus: status } : order
      )
    );
    toast.success("Delivery status updated!");
  };

  const handleUpdatePaymentStatus = (status, orderId) => {
    setAllOrder((prev) =>
      prev.map((order) =>
        order._id === orderId ? { ...order, paymentStatus: status } : order
      )
    );
    toast.success("Payment status updated!");
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  if (!allOrder) return <Loader />;

  return (
    <div className="w-full h-full relative bg-gray-100 dark:bg-gray-800 rounded">
      <Helmet>
        <title>FreeFeel | Dashboard - All Orders</title>
        <meta name="description" content="Explore all orders on the FreeFeel Dashboard." />
      </Helmet>

      {/* Search & Reset */}
      <div className="px-4 py-3 border-b border-dashed border-gray-300 dark:border-gray-600 flex justify-between items-center">
        <h3 className="font-primary text-lg font-medium text-start">Your Orders {totalOrders}</h3>
        <div className="w-full lg:w-1/3 flex justify-between items-center gap-2.5">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search an order..."
            className="w-full h-9 bg-gray-100 dark:bg-gray-800 text-light dark:text-dark border border-gray-300 dark:border-gray-600 rounded px-2.5 font-primary text-[15px]"
          />
          <button
            onClick={handleResetAllQuery}
            className="w-9 h-9 bg-blue-500 hover:bg-blue-600 flex justify-center items-center rounded"
          >
            <TfiReload size={15} className={isResetQueryLoading ? "text-white animate-spin" : "text-white"} />
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5 flex justify-between items-center gap-2.5">
        <select
          value={deliveryStatus}
          onChange={(e) => setDeliveryStatus(e.target.value)}
          className="h-9 bg-gray-100 dark:bg-gray-800 text-light dark:text-dark border border-gray-300 dark:border-gray-600 rounded px-2.5 font-primary text-[15px]"
        >
          <option value="">All Delivery</option>
          {["Pending", "Confirmed", "Delivered", "Cancelled"].map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>

        <select
          value={paymentStatus}
          onChange={(e) => setPaymentStatus(e.target.value)}
          className="h-9 bg-gray-100 dark:bg-gray-800 text-light dark:text-dark border border-gray-300 dark:border-gray-600 rounded px-2.5 font-primary text-[15px]"
        >
          <option value="">All Payment</option>
          {["Paid", "Unpaid"].map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>

        <select
          value={limitPerPage}
          onChange={(e) => setLimitPerPage(Number(e.target.value))}
          className="h-9 bg-gray-100 dark:bg-gray-800 text-light dark:text-dark border border-gray-300 dark:border-gray-600 rounded px-2.5 font-primary text-[15px]"
        >
          {[5, 10, 20, 50, 100].map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      {/* Orders Table */}
      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5 overflow-x-auto">
        <table className="table">
          <thead>
            <tr className="bg-white dark:bg-black">
              {["#", "Order ID", "Date", "Customer", "Phone", "Products", "Amount", "Delivery Status", "Payment Status", "Action"].map((th) => (
                <th key={th} className="text-[15px] font-primary font-medium text-light dark:text-dark text-center">{th}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {allOrder.map((order, index) => (
              <tr key={order._id} className="border-b border-gray-300 dark:border-gray-600">
                <td className="text-center">{currentPage * limitPerPage + index + 1}</td>
                <td className="text-center underline">#{order.orderId}</td>
                <td className="text-center">{formatDate(order.addedAt)}</td>
                <td className="text-center">{order.name}</td>
                <td className="text-center">{order.number}</td>
                <td className="text-center">{order.products.length}</td>
                <td className="text-center">৳ {order.totalCost}</td>
                <td className="text-center">
                  <select
                    value={order.deliveryStatus}
                    onChange={(e) => handleUpdateDeliveryStatus(e.target.value, order._id)}
                    className="h-9 bg-gray-100 dark:bg-gray-800 rounded px-2.5"
                  >
                    {["Pending", "Confirmed", "Delivered", "Cancelled"].map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </td>
                <td className="text-center">
                  <select
                    value={order.paymentStatus}
                    onChange={(e) => handleUpdatePaymentStatus(e.target.value, order._id)}
                    className="h-9 bg-gray-100 dark:bg-gray-800 rounded px-2.5"
                  >
                    {["Paid", "Unpaid"].map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </td>
                <td className="text-center flex justify-center items-center gap-2.5">
                  <Link to={`/dashboard/view-order/${order._id}`}>
                    <IoEyeOutline size={22} />
                  </Link>
                  <button onClick={() => handleDeleteOrder(order._id)}>
                    <RiDeleteBin6Line className="text-red-500" size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5 flex justify-center lg:justify-end items-center gap-2.5">
        <button
          className={currentPage === 0 ? "text-gray-300" : "text-black"}
          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 0))}
          disabled={currentPage === 0}
        >
          <IoIosArrowBack size={20} />
        </button>
        <span className="text-[15px] font-primary">{currentPage + 1}</span>
        <button
          className={!hasMore ? "text-gray-300" : "text-black"}
          onClick={() => { if (hasMore) setCurrentPage(prev => prev + 1); }}
          disabled={!hasMore}
        >
          <IoIosArrowForward size={20} />
        </button>
      </div>
    </div>
  );
};

export default Orders;
