import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";
import CustomerInvoice from "../CustomerInvoice/CustomerInvoice";
import { useState, useEffect } from "react";
import Loader from "../../../../components/Loader/Loader";

const OrderDetails = () => {
  const { id } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [order, setOrder] = useState({});

  const profileData = {
    name: "John Doe",
    email: "johndoe@example.com",
  };

  useEffect(() => {
    setIsLoading(true);

    const mockOrder = {
      orderId: `ORD-${id}`,
      addedAt: "2025-10-07T12:30:00Z",
      totalCost: 350,
      totalPrice: 320,
      paymentMethod: "Credit Card",
      deliveryArea: "Dhaka, Bangladesh",
      deliveryCharge: 30,
      products: [
        {
          thumbnail: "https://via.placeholder.com/150",
          title: "Red T-Shirt",
          productUrl: "red-tshirt",
          selectedSize: "M",
          selectedColor: "Red",
          selectedQuantity: 2,
          calculatedPrice: 100,
        },
        {
          thumbnail: "https://via.placeholder.com/150",
          title: "Blue Jeans",
          productUrl: "blue-jeans",
          selectedSize: "32",
          selectedColor: "Blue",
          selectedQuantity: 1,
          calculatedPrice: 120,
        },
      ],
    };

    setTimeout(() => {
      setOrder(mockOrder);
      setIsLoading(false);
    }, 500);
  }, [id]);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="w-full h-full relative bg-white dark:bg-black">
      <Helmet>
        <title>
          FreeFeel | Order History - {profileData?.name || "Your Name"}
        </title>
      </Helmet>

      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5">
        <CustomerInvoice order={order} />
      </div>
    </div>
  );
};

export default OrderDetails;
