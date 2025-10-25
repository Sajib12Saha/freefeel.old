import { useState } from "react";
import { Helmet } from "react-helmet-async";
import COD from "../../assets/Payment/COD.png";
import BKASH from "../../assets/Payment/bKash-logo.png";
import NAGAD from "../../assets/Payment/Nagad_Icon.png";
import { useTranslation } from "../../hooks/useTranslation/useTranslation";

const PaymentMethod = () => {
  const [selectedMethod, setSelectedMethod] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  const { t } = useTranslation();

  // Mock order data
  const mockOrderInfo = {
    orderId: `Order_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    totalCost: 2500,
    products: [
      { _id: 1, name: "Laptop", price: 1500, quantity: 1 },
      { _id: 2, name: "Headphones", price: 1000, quantity: 1 },
    ],
    otpStatus: true,
  };
  const mockFormData = { name: "Sajib Chandra", address: "Dhaka, Bangladesh" };
  const mockPhone = "+8801234567890";

  const fullOrder = {
    orderId: mockOrderInfo.orderId,
    ...mockOrderInfo,
    ...mockFormData,
    phone: mockPhone,
    paymentMethod:
      selectedMethod === "cash"
        ? "Cash on Delivery"
        : selectedMethod === "bkash"
        ? "Bkash"
        : "Nagad",
    paymentStatus: selectedMethod === "cash" ? "Unpaid" : "Paid",
  };

  const handlePayment = (e) => {
    e.preventDefault();
    if (isOrderPlaced) return;

    if (!selectedMethod) {
      alert("Please select a payment method.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      // Mock order placement
      console.log("Order placed:", fullOrder);
      alert(`Order placed successfully! Payment method: ${fullOrder.paymentMethod}`);
      setIsLoading(false);
      setIsOrderPlaced(true);
    }, 1000);
  };

  return (
    <div className="pt-16 bg-gray-100 dark:bg-dark text-dark dark:text-light flex items-center justify-center px-4 min-h-screen">
      <Helmet>
        <title>FreeFeel | Payment Method (Mock)</title>
      </Helmet>

      <div className="container-2 px-3 py-12 bg-white dark:bg-zinc-900 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6 text-light dark:text-dark font-primary">
          {t("paymentMethod.title")}
        </h2>

        <form onSubmit={handlePayment} className="space-y-6">
          {[
            { label: t("paymentMethod.cod"), value: "cash", img: COD },
            { label: t("paymentMethod.bks"), value: "bkash", img: BKASH },
            { label: t("paymentMethod.ngd"), value: "nagad", img: NAGAD },
          ].map((method) => (
            <label
              key={method.value}
              className={`flex items-center w-full lg:w-[75%] mx-auto justify-start gap-3 p-4 border rounded-lg cursor-pointer transition font-primary text-light dark:text-dark ${
                selectedMethod === method.value
                  ? "border-black dark:border-white bg-gray-100 dark:bg-zinc-800"
                  : "border-gray-300 dark:border-gray-600"
              }`}
            >
              <input
                type="radio"
                name="payment"
                value={method.value}
                checked={selectedMethod === method.value}
                onChange={() => setSelectedMethod(method.value)}
                className="form-radio h-5 w-5 text-black mr-4"
              />
              <img src={method.img} className="object-cover w-12 h-12 pointer-events-none" alt={method.label} />
              <span className="text-lg font-medium text-light dark:text-dark font-primary">{method.label}</span>
            </label>
          ))}

          <div className="w-full flex items-center justify-center">
            <button
              type="submit"
              disabled={isLoading}
              className="mx-auto px-24 h-12 bg-black text-white text-lg font-semibold rounded hover:bg-opacity-90 transition"
            >
              {isLoading ? t("paymentMethod.cnf2") : t("paymentMethod.cnf")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentMethod;
