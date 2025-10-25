import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import useAxiosPublic from "../../hooks/useAxiosPublic/useAxiosPublic";
import { useTranslation } from "../../hooks/useTranslation/useTranslation";
import "./pSuccess.css";
import { CheckCircle } from "lucide-react";
import png1 from "../../assets/order/11504087.png";
import png2 from "../../assets/order/PIC-1.png";
import { useNotify } from "../../hooks/NotificationProvider/NotificationProvider";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { PDFDownloadLink } from "@react-pdf/renderer";
import OrderPdf from "./OrderPdf";

const PaymentSuccess = () => {
  const axiosPublic = useAxiosPublic();
  const location = useLocation();
  const navigate = useNavigate();
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState({ products: [] });
  const { t } = useTranslation();
  const { notify } = useNotify();

  useEffect(() => {
    const state = location?.state;
    if (typeof state === "string") {
      setOrderId(state);
    } else if (state?.data?.insertedId) {
      setOrderId(state.data.insertedId);
    }
  }, [location?.state]);

  useEffect(() => {
    if (orderId) {
      axiosPublic
        .get(`/getOrderById/${orderId}`)
        .then((res) => {
          setOrder(res.data.data);
        })
        .catch((err) => {
          notify("error", "অর্ডারের তথ্য আনা যায়নি!");
          console.error(err);
        });
    }
  }, [orderId]);

  const addedAt = order?.addedAt;
  const dateObj = new Date(addedAt);
  const orderDate = dateObj.toLocaleDateString("en-GB");

  // ---------- Download PDF Function ----------
  const contentRef = useRef();

  return (
    <div
      style={{ whiteSpace: "pre-line" }}
      className="text-light dark:text-dark px-4 pb-20 pt-10 rounded-lg animate-fadeIn relative z-20"
    >
      {/* Background PNGs */}
      <img
        src={png2}
        alt="background"
        className="absolute top-0 right-0 -z-20 opacity-40 w-1/2 pointer-events-none"
      />
      <img
        src={png1}
        alt="background"
        className="absolute bottom-0 left-0 -z-20 opacity-40 w-1/2 pointer-events-none"
      />

      <main ref={contentRef} className="container-2">
        {/* Success Icon + Heading */}
        <div className="flex flex-col items-center text-center mb-4">
          <div className="flex items-center justify-center">
            <CheckCircle size={70} />
          </div>
          <h2 className="text-3xl font-bold mt-2">{t("orderDetails.title")}</h2>
          <p className="text-xl">{t("orderDetails.subTitle")}</p>
        </div>

        {/* Customer Info */}
        <div className="space-y-2 mb-4 text-sm">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex gap-2 bg-black text-dark py-2.5 pl-3">
              <span>{t("orderDetails.date")}:</span>
              <span>{orderDate}</span>
            </div>
            <div className="flex gap-2 bg-black text-dark py-2.5 pl-3">
              <span>{t("orderDetails.orderNo")}:</span>
              <span>{order.orderId}</span>
            </div>
            <div className="flex gap-2 bg-black text-dark py-2.5 pl-3">
              <span>{t("orderDetails.paymentMethod")}:</span>
              <span>
                {order.paymentMethod === "Cash on Delivery"
                  ? "COD"
                  : order.paymentMethod}
              </span>
            </div>
            <div className="flex gap-2 bg-black text-dark py-2.5 pl-3">
              <span>{t("orderDetails.mobile")}:</span>
              <span>{order.phone}</span>
            </div>
          </div>
          <div className="flex gap-2 bg-black text-dark py-2.5 pl-3">
            <span>{t("orderDetails.custm")}:</span>
            <span>{order.name}</span>
          </div>
          <div className="flex gap-2 bg-black text-dark py-2.5 pl-3">
            <span>{t("orderDetails.address")}:</span>
            <span>{order.address}</span>
          </div>
        </div>

        <hr className="border-red-500 h-2.5 mb-4" />

        {/* Products */}
        <div className="space-y-3 mb-4">
          {order?.products.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between border-b-4 border-red-500 p-2 lg:pr-6 rounded-md animate-slideUp"
            >
              <img
                src={item.thumbnail}
                alt={item.thumbnail}
                className="w-16 rounded"
              />
              <div className="flex-1 px-2">
                <h3 className="font-semibold text-sm">{item.title}</h3>
                <p className="text-xs">
                  {t("orderDetails.size")}: {item.selectedSize}
                </p>
                <p className="text-xs">
                  {t("orderDetails.color")}: {item.selectedColor}
                </p>
                <p className="text-xs">
                  {t("orderDetails.discount")}: {t("cart.tk")}
                  {item?.totalDiscountedPrice}
                </p>
              </div>
              <div className="text-right text-sm">
                <p>
                  {item.selectedQuantity} {t("cart.pcs")}
                </p>
                <p className="font-bold">
                  {t("cart.tk")}
                  {item.selectedQuantity * item.finalPricePerUnit}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className="bg-light dark:bg-dark2 rounded-md mb-4 text-sm">
          <div className="flex justify-between p-3">
            <span>{t("orderDetails.subTotal")}:</span>
            <span>
              {t("cart.tk")}
              {order.totalPrice || 0}
            </span>
          </div>
          <div className="flex justify-between p-3">
            <span>{t("orderDetails.discount")}:</span>
            <span>
              {t("cart.tk")}
              {order.products.reduce(
                (sum, item) => sum + item.totalDiscountedPrice,
                0
              )}
            </span>
          </div>
          <div className="flex justify-between p-3">
            <span>{t("orderDetails.dlv")}:</span>
            <span>
              {t("cart.tk")}
              {order.deliveryCharge || 0}
            </span>
          </div>
          <div className="flex justify-between font-bold border-t border-gray-500 mt-2 px-3 py-4">
            <span>{t("orderDetails.total")}:</span>
            <span>
              {t("cart.tk")}
              {order.totalCost || 0}
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-center items-center gap-3">
          <Link
            to={"/"}
            className="bg-black hover:bg-black py-2 w-full text-dark rounded-md text-center transition-all"
          >
            {t("orderDetails.cSpng")}
          </Link>
          {/* <button
            onClick={downloadPDF}
            className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-md transition-all"
          >
            {t("orderDetails.dwnld")}
          </button> */}
          <PDFDownloadLink
            document={<OrderPdf order={order} />}
            fileName={`Order_${order?.orderId || "Invoice"}.pdf`}
            className="bg-gray-700 hover:bg-gray-600 text-white py-2 w-full rounded-md transition-all flex justify-center items-center"
          >
            {({ loading }) =>
              loading ? t("orderDetails.dwnld2") : t("orderDetails.dwnld")
            }
          </PDFDownloadLink>
        </div>
      </main>
    </div>
  );
};

export default PaymentSuccess;
