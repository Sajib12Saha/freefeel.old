import { Link, useParams } from "react-router-dom";
import { LuPrinter } from "react-icons/lu";
import { MdOutlineClose } from "react-icons/md";
import { Helmet } from "react-helmet-async";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import { useForm } from "react-hook-form";
import { useRef, useState, useEffect } from "react";
import { useReactToPrint } from "react-to-print";
import Loader from "../../../../components/Loader/Loader";
import Logo from "../../../../assets/order/Logo.png";

const ViewOrder = () => {
  const { id } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [order, setOrder] = useState(null);

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm();

  const contentRef = useRef(null);
  const reactToPrintFn = useReactToPrint({ contentRef });

  // Mock order data
  const mockOrderData = {
    orderId: "ORD12345",
    name: "John Doe",
    email: "john@example.com",
    number: "0123456789",
    address: "123 Main Street",
    zilla: "Dhaka",
    thana: "Gulshan",
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Unpaid",
    addedAt: new Date().toISOString(),
    totalPrice: 1200,
    deliveryCharge: 50,
    discountUsingPoints: 0,
    totalCost: 1250,
    comment: "Please deliver between 9am-5pm",
    products: [
      {
        thumbnail: "https://via.placeholder.com/80",
        title: "Product 1",
        productUrl: "product-1",
        selectedColor: "Red",
        selectedSize: "M",
        selectedQuantity: 2,
        regularPrice: 500,
        promoCode: "SUMMER10",
        totalDiscount: 10,
        calculatedPrice: 450,
      },
      {
        thumbnail: "https://via.placeholder.com/80",
        title: "Product 2",
        productUrl: "product-2",
        selectedColor: "Blue",
        selectedSize: "L",
        selectedQuantity: 1,
        regularPrice: 500,
        promoCode: "",
        totalDiscount: 0,
        calculatedPrice: 500,
      },
    ],
  };

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setOrder(mockOrderData);
      setIsLoading(false);
    }, 1000); // simulate loading

    return () => clearTimeout(timer);
  }, [id]);

  const formatDate = (dateString) => {
    const months = [
      "01","02","03","04","05","06","07","08","09","10","11","12"
    ];
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const ampm = hours >= 12 ? "pm" : "am";
    hours = hours % 12 || 12;
    return `${day}-${month}-${year} at ${hours}:${minutes}${ampm}`;
  };

  const onSubmit = (data) => {
    console.log("Apply Discount:", data);
    alert(`Applied discount points: ${data.discountedPoints}`);
  };

  if (isLoading || !order) return <Loader />;

  return (
    <div className="w-full h-full relative">
      <Helmet>
        <title>FreeFeel | Dashboard | Order - {order.name}</title>
        <meta
          name="description"
          content="Explore order details on the FreeFeel Dashboard."
        />
      </Helmet>

      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5 mb-5 bg-gray-100 dark:bg-gray-800 rounded flex justify-between items-center">
        <h3 className="font-primary font-semibold text-xl">Order Overview</h3>
        <Link to="/dashboard/all-order">
          <MdOutlineClose size={24} className="text-red-500" />
        </Link>
      </div>

      <div
        ref={contentRef}
        className="printContent bg-white dark:bg-gray-800 rounded border-b border-dashed border-gray-300 dark:border-gray-600 p-10"
      >
        {/* Company Info */}
        <div className="border-b border-dashed border-gray-300 dark:border-gray-600 pb-10 text-center">
          <LazyLoadImage src={Logo} className="h-[80px] object-cover" effect="blur" alt="Logo" />
          <div className="flex items-center justify-center gap-3 bg-red-500 text-white">
            <p className="text-sm">Phone: 0123456789</p> | <p className="text-sm">Email: info@example.com</p>
          </div>
          <p className="text-sm">Address: 123 Main Street, Dhaka</p>
        </div>

        {/* Customer & Shipping & Invoice */}
        <div className="w-full h-full flex flex-col lg:flex-row justify-between mt-5 gap-5">
          <div className="flex-1 text-center border-b border-r border-gray-300 dark:border-gray-600 border-dashed p-5">
            <h3 className="text-xl font-semibold mb-2.5">Customer Details:</h3>
            <p>Name: {order.name}</p>
            {order.email && <p>Email: {order.email}</p>}
            <p>Phone: {order.number}</p>
            <p>Address: {order.address}</p>
          </div>

          <div className="flex-1 text-center border-b border-r border-gray-300 dark:border-gray-600 border-dashed p-5">
            <h3 className="text-xl font-semibold mb-2.5">Shipping Address:</h3>
            <p>Name: {order.name}</p>
            <p>Phone: {order.number}</p>
            <p>Zilla: {order.zilla}</p>
            <p>Thana: {order.thana}</p>
            <p>Address: {order.address}</p>
          </div>

          <div className="flex-1 text-center border-b border-gray-300 dark:border-gray-600 border-dashed p-5">
            <h3 className="text-xl font-semibold mb-2.5">Invoice Details:</h3>
            <p>Invoice No: {order.orderId}</p>
            <p>Order Date: {formatDate(order.addedAt)}</p>
            <p>Payment Type: {order.paymentMethod}</p>
            <p>
              Payment Status:{" "}
              <span className={order.paymentStatus === "Paid" ? "text-green-500" : "text-red-500"}>
                {order.paymentStatus}
              </span>
            </p>
          </div>
        </div>

        {/* Products Table */}
        <div className="overflow-x-auto mt-5">
          <table className="table table-xs w-full">
            <thead>
              <tr>
                <th>No</th>
                <th>Images</th>
                <th>Products</th>
                <th>Color</th>
                <th>Size</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Promo</th>
                <th>Discount</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {order.products.map((p, idx) => (
                <tr key={idx}>
                  <td>{idx + 1}</td>
                  <td className="w-14 h-16 p-0">
                    <LazyLoadImage src={p.thumbnail} alt={p.title} className="w-full h-full object-cover" effect="blur" />
                  </td>
                  <td>
                    <Link to={`/product-details/${p.productUrl}`} className="hover:text-blue-500">{p.title}</Link>
                  </td>
                  <td>{p.selectedColor}</td>
                  <td>{p.selectedSize}</td>
                  <td>{p.selectedQuantity}</td>
                  <td>৳ {p.regularPrice}</td>
                  <td>{p.promoCode}</td>
                  <td>{p.totalDiscount} %</td>
                  <td>৳ {p.calculatedPrice}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="pt-5 flex flex-col lg:flex-row justify-between gap-5">
          <div className="flex-1 hidden lg:block">{order.comment}</div>
          <div className="flex-1">
            <p>Net Total: ৳ {order.totalPrice}</p>
            <p>Delivery Charge: ৳ {order.deliveryCharge}</p>
            <p>Points Discount: - ৳ {order.discountUsingPoints}</p>
            <p>Total: ৳ {order.totalCost}</p>
          </div>
        </div>
      </div>

      {/* Discount Form & Print Button */}
      <div className="p-5 flex justify-between items-center bg-gray-100 dark:bg-gray-800 rounded mt-5 gap-5">
        {order.discountUsingPoints > 0 ? (
          <p className="text-red-500">Points Already Used!</p>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2.5">
            <input
              type="number"
              min={0}
              placeholder="Discount Using Points"
              {...register("discountedPoints", { required: true })}
              className="px-2.5 py-1.5 border rounded bg-gray-100 dark:bg-gray-800"
            />
            <button type="submit" className="bg-blue-600 text-white px-3 py-1.5 rounded">
              Apply
            </button>
          </form>
        )}

        <button
          onClick={reactToPrintFn}
          className="bg-blue-600 text-white px-3 py-1.5 rounded flex items-center gap-1"
        >
          <LuPrinter /> Print
        </button>
      </div>
    </div>
  );
};

export default ViewOrder;
