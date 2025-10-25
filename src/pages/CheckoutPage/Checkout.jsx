import { IoClose } from "react-icons/io5";
// import { LuPlus } from "react-icons/lu";
// import { HiOutlineMinusSm } from "react-icons/hi";
import { IoMdArrowForward } from "react-icons/io";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "../../hooks/useTranslation/useTranslation";
import Swal from "sweetalert2";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import useWebsiteInfo from "../../hooks/useWebsiteInfo/useWebsiteInfo";
import Loader from "../../components/Loader/Loader";
import { Helmet } from "react-helmet-async";
import { LuPlus } from "react-icons/lu";
import { HiOutlineMinusSm } from "react-icons/hi";
import { useNotify } from "../../hooks/NotificationProvider/NotificationProvider";

// import Nagad from "../../assets/paymentOptionImage/Nagad.jpg"; // Assuming you have a nagad
// import Rocket from "../../assets/paymentOptionImage/roket.png"; // Assuming you have a rocket

// import BkashPayment from "../../_components/Payment/BkashPayment";

//  image in your assets

// ---------- MOCKS (only UI / UX testing) ----------
const mockCheckoutData = [
  {
    id: "P001",
    title: "Men’s Casual Shirt",
    thumbnail:
      "https://images.unsplash.com/photo-1600181952020-7e3d31a9d80d?auto=format&fit=crop&w=400&q=80",
    category: "Clothing",
    selectedSize: "M",
    selectedColor: "Blue",
    regularPrice: 1200,
    discountPercentage: 10,
    selectedQuantity: 2,
    quantity: 10,
    deliveryStatus: "Inside Dhaka",
    productUrl: "mens-casual-shirt",
  },
  {
    id: "P002",
    title: "Wireless Bluetooth Headphones",
    thumbnail:
      "https://images.unsplash.com/photo-1585386959984-a41552231693?auto=format&fit=crop&w=400&q=80",
    category: "Electronics",
    selectedSize: null,
    selectedColor: "Black",
    regularPrice: 2500,
    discountPercentage: 15,
    selectedQuantity: 1,
    quantity: 8,
    deliveryStatus: "Outside Dhaka",
    productUrl: "wireless-bluetooth-headphones",
  },
  {
    id: "P003",
    title: "Women’s Running Shoes",
    thumbnail:
      "https://images.unsplash.com/photo-1606813909024-7c9e56c1d69f?auto=format&fit=crop&w=400&q=80",
    category: "Shoes",
    selectedSize: "38",
    selectedColor: "White",
    regularPrice: 3200,
    discountPercentage: 20,
    selectedQuantity: 1,
    quantity: 5,
    deliveryStatus: "Free Delivery",
    productUrl: "womens-running-shoes",
  },
];

const mockWebsiteInfo = {
  freeDelivery: 0,
  insideDhaka: 80,
  outsideDhaka: 150,
};

const promoPercentage = [
  {
    promoCode: "DISCOUNT10",
    discountPercentage: 10,
    categories: ["Clothing", "Electronics"],
  },
  {
    promoCode: "SUMMER20",
    discountPercentage: 20,
    categories: ["Shoes", "Accessories"],
  },
];
// -------------------------------------------------

const Checkout = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  // Use location.state.data if provided, otherwise fallback to mockCheckoutData
  const initialData =
    Array.isArray(location?.state?.data) && location.state.data.length
      ? location.state.data
      : mockCheckoutData;

  const [data, setData] = useState(initialData);
  const [code, setCode] = useState(null);
  const { isWebsiteInfoLoading, websiteInfo } = useWebsiteInfo();
  const [disableConfirmButton, setDisableConfirmButton] = useState(true);
  const [showWarning, setShowWarning] = useState(false);
  const { notify } = useNotify();
  const [deliveryInfo, setDeliveryInfo] = useState({
    deliveryArea: "",
    deliveryCharge: 0,
    paymentMethod: "",
  });

  // Ensure we always have a safe website info to use (fallback to mock)
  const _websiteInfo = websiteInfo ?? mockWebsiteInfo;

  // Safety: only run if data exists and has at least one item
  useEffect(() => {
    if (Array.isArray(data) && data.length > 0) {
      if (data[0]?.deliveryStatus === "Free Delivery") {
        setDeliveryInfo((prevData) => ({
          ...prevData,
          deliveryArea: "Free Delivery",
        }));
        setDisableConfirmButton(false);
      }
    }
  }, [data]);

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm();

  const onSubmit = (formData) => {
    if (!formData?.codeSmall && !formData?.codeLarge) return; // Prevent empty submission

    if (formData?.codeSmall) {
      setCode(formData.codeSmall.trim());
    } else if (formData?.codeLarge) {
      setCode(formData.codeLarge.trim());
    } else {
      setCode(null);
    }
  };

  // Handle quantity increase
  const increaseQuantity = (index) => {
    if (!Array.isArray(data)) return;
    const updatedProducts = [...data];
    // guard: index exists
    if (!updatedProducts[index]) return;
    // enforce max quantity
    const maxQty = parseInt(updatedProducts[index].quantity || 9999, 10);
    const current = parseInt(updatedProducts[index].selectedQuantity || 0, 10);
    if (current < maxQty) {
      updatedProducts[index] = {
        ...updatedProducts[index],
        selectedQuantity: current + 1,
      };
      setData(updatedProducts);
    }
  };

  // Handle quantity decrease
  const decreaseQuantity = (index) => {
    if (!Array.isArray(data)) return;
    const updatedProducts = [...data];
    if (!updatedProducts[index]) return;
    const current = parseInt(updatedProducts[index].selectedQuantity || 0, 10);
    if (current > 1) {
      updatedProducts[index] = {
        ...updatedProducts[index],
        selectedQuantity: current - 1,
      };
      setData(updatedProducts);
    }
  };

  // Calculate totals and enriched product list
  const calculateTotals = () => {
    let totalQuantity = 0;
    let totalPrice = 0;
    let priceIncludeQuantity = 0;
    let totalDiscountedPrice = 0;

    const updatedProducts = (Array.isArray(data) ? data : []).map(
      (product) => {
        const regularPrice = parseFloat(product?.regularPrice) || 0;
        const selectedQuantity = parseFloat(product?.selectedQuantity) || 0;
        const productDiscount = parseFloat(product?.discountPercentage || 0);

        // Apply product discount first
        const discountedPrice = regularPrice * (1 - productDiscount / 100);

        // Find applicable promo (from promoPercentage array) based on category
        const applicablePromo = promoPercentage.find((p) =>
          Array.isArray(p.categories) ? p.categories.includes(product?.category) : false
        );

        const promoDiscount = parseFloat(applicablePromo?.discountPercentage || 0);

        // Apply promo discount only on the already discounted price
        const finalPricePerUnit = promoDiscount
          ? discountedPrice * (1 - promoDiscount / 100)
          : discountedPrice;

        // Total price for selected quantity
        const calculatedPrice = finalPricePerUnit * selectedQuantity;

        // Promo saving for this product
        const totalPromoForProduct = promoDiscount
          ? selectedQuantity * (discountedPrice - finalPricePerUnit)
          : 0;

        // Add to totals
        totalQuantity += selectedQuantity;
        totalPrice += calculatedPrice;
        const mainPrice = discountedPrice * selectedQuantity;
        priceIncludeQuantity += mainPrice;
        totalDiscountedPrice += totalPromoForProduct;

        return {
          ...product,
          mainPrice: Number(mainPrice.toFixed(2)),
          totalDiscount: promoDiscount ? promoDiscount + productDiscount : productDiscount || 0,
          priceIncludeQuantity: Number(priceIncludeQuantity.toFixed(2)),
          totalDiscountedPrice: Number(totalDiscountedPrice.toFixed(2)),
          calculatedPrice: Number(calculatedPrice.toFixed(2)),
          finalPricePerUnit: Number(finalPricePerUnit.toFixed(2)),
          promoCode: applicablePromo ? applicablePromo.promoCode : null,
          promoDiscountPercentage: applicablePromo ? applicablePromo.discountPercentage : null,
        };
      }
    );

    return {
      updatedProducts,
      totalQuantity,
      totalPrice,
      priceIncludeQuantity,
      totalDiscountedPrice,
    };
  };

  const {
    updatedProducts,
    totalQuantity,
    totalPrice,
    priceIncludeQuantity,
    totalDiscountedPrice,
  } = calculateTotals();

  // Delivery Location charge (uses fallback _websiteInfo)
  const handleDeliveryLocationChange = (value) => {
    let deliveryCharge = 0;

    if (value === "Free Delivery") {
      deliveryCharge = _websiteInfo?.freeDelivery ?? 0;
    } else if (value === "Inside Dhaka") {
      deliveryCharge = _websiteInfo?.insideDhaka ?? 0;
    } else if (value === "Outside Dhaka") {
      deliveryCharge = _websiteInfo?.outsideDhaka ?? 0;
    }

    setDeliveryInfo((prevData) => ({
      ...prevData,
      deliveryArea: value,
      deliveryCharge: parseFloat(deliveryCharge),
    }));

    setDisableConfirmButton(false);

    return deliveryCharge;
  };

  // Calculate Total Cost
  const totalCost = Number(totalPrice || 0) + parseFloat(deliveryInfo?.deliveryCharge || 0);

  // Handle product cancelled
  const cancelledProduct = (index) => {
    try {
      const updatedProducts = (data || []).filter((_, i) => i !== index);
      setData(updatedProducts);

      notify("success", t("cart.productCancelConfirmationText"));

      if (updatedProducts.length === 0) {
        notify("info", t("checkout.allProductsCancellingText"));
        navigate("/");
      }
    } catch (error) {
      console.error(error);
      notify("error", t("checkout.productCancelErrorText"));
    }
  };

  const generateOrderId = () =>
    Array(6)
      .fill()
      .map(() =>
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789".charAt(
          Math.floor(Math.random() * 36)
        )
      )
      .join("");

  const orderInfo = {
    products: updatedProducts,
    totalPrice: totalPrice,
    totalCost: totalCost,
    discountUsingPoints: 0,
    ...deliveryInfo,
    otpStatus: false,
    orderId: generateOrderId(),
  };

  // Show loader if website info hook is still loading
  if (isWebsiteInfoLoading) {
    return (
      <div>
        <Loader></Loader>
      </div>
    );
  }

  // ------------------------
  // UI (kept exactly as provided)
  // ------------------------
  return (
    <div className="bg-white dark:bg-dark text-light dark:text-dark">
      <Helmet>
        <title>FreeFeel | Checkout</title>
      </Helmet>
      <div className="w-full h-full max-w-[100%] sm:max-w-[640px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1280px] 2xl:max-w-[1536px] mx-auto px-2.5 md:px-5 lg:px-0 py-5 lg:py-5 2xl:py-10">
        <h1 className="bg-black dark:bg-black text-white dark:text-white py-2.5 lg:py-5 font-dynamic text-xl md:text-2xl lg:text-3xl font-bold text-center mb-5 lg:mb-5 2xl:mb-10">
          {t("checkout.title")}
        </h1>

        {/* Checkout Desktop Version */}
        <div className="hidden lg:block">
          {/* Checkout Products Table */}
          <div className="overflow-x-auto">
            <div>
              <table className="table table-pin-rows table-pin-cols border-separate border-spacing-y-5">
                <thead className="mb-10">
                  <tr className="border-none">
                    <td className="w-32 lg:w-[5%] text-nowrap lg:text-wrap text-center text-[15px] font-dynamic font-bold bg-white dark:bg-dark text-black dark:text-white border-r-2 border-black lg:px-0 lg:mx-0">
                      {t("checkout.image")}
                    </td>
                    <td className="w-full lg:w-[35%] text-nowrap lg:text-wrap text-center text-[15px] font-dynamic font-bold bg-white dark:bg-dark text-black dark:text-white border-r-2 border-black">
                      {t("checkout.productName")}
                    </td>
                    <td className="w-full lg:w-[12%] text-nowrap lg:text-wrap text-center text-[15px] font-dynamic font-bold bg-white dark:bg-dark text-black dark:text-white border-r-2 border-black">
                      {t("checkout.size")}
                    </td>
                    <td className="w-full lg:w-[12%] text-nowrap lg:text-wrap text-center text-[15px] font-dynamic font-bold bg-white dark:bg-dark text-black dark:text-white border-r-2 border-black">
                      {t("checkout.color")}
                    </td>
                    <td className="w-full lg:w-[12%] text-nowrap lg:text-wrap text-center text-[15px] font-dynamic font-bold bg-white dark:bg-dark text-black dark:text-white border-r-2 border-black">
                      {t("checkout.quantity")}
                    </td>
                    <td className="w-full lg:w-[12%] text-nowrap lg:text-wrap text-center text-[15px] font-dynamic font-bold bg-white dark:bg-dark text-black dark:text-white border-r-2 border-black">
                      {t("checkout.price")}
                    </td>
                    <td className="w-full lg:w-[12%] text-nowrap lg:text-wrap text-center text-[15px] font-dynamic font-bold bg-white dark:bg-dark text-black dark:text-white">
                      {t("checkout.cancel")}
                    </td>
                  </tr>
                </thead>

                {updatedProducts?.length > 0 && (
                  <>
                    {updatedProducts?.map((product, index) => (
                      <tbody key={index} className="bg-light dark:bg-gray-800">
                        <tr className="border-none h-20">
                          <td className="w-32 lg:w-[5%] p-0 pr-1 m-0">
                            <img
                              src={product?.thumbnail}
                              className="w-32 lg:w-full h-20"
                              alt="Product Name"
                            />
                          </td>
                          <td className="w-full lg:w-[35%] text-nowrap lg:text-wrap text-center text-[15px] font-dynamic font-medium">
                            <Link
                              to={`/product-details/${product?.productUrl}`}
                              className="hover:text-blue-500 transition-colors duration-300"
                            >
                              {product?.title}
                            </Link>
                          </td>
                          <td className="w-full lg:w-[12%] text-nowrap lg:text-wrap text-center text-[15px] font-dynamic font-medium">
                            {product?.selectedSize}
                          </td>
                          <td className="w-full lg:w-[12%] text-nowrap lg:text-wrap text-center text-[15px] font-dynamic font-medium">
                            {product?.selectedColor}
                          </td>
                          <td className="w-full lg:w-[12%] text-nowrap lg:text-wrap text-center text-[15px] font-primary font-medium">
                            <div className="flex items-center justify-between border border-black dark:border-black">
                              <button
                                className=" bg-black dark:bg-black text-white dark:text-white h-full px-4 hover:bg-gray-500 dark:hover:bg-gray-500 h-full ease-linear transition-all duration-300"
                                onClick={() => decreaseQuantity(index)}
                              >
                                <HiOutlineMinusSm size={20} />
                              </button>
                              <span className="mx-5">
                                {product.selectedQuantity}
                              </span>
                              <button
                                className=" bg-black dark:bg-black text-white dark:text-white h-full px-4 hover:bg-gray-500 dark:hover:bg-gray-500 h-full ease-linear transition-all duration-300"
                                onClick={() => increaseQuantity(index)}
                                disabled={
                                  product?.selectedQuantity >= product?.quantity
                                }
                              >
                                <LuPlus size={20} />
                              </button>
                            </div>
                          </td>
                          <td className="w-full lg:w-[12%] text-nowrap lg:text-wrap text-center text-[15px] font-primary font-medium">
                            {t("checkout.tk")}
                            {product?.mainPrice}
                          </td>
                          <td className="w-full lg:w-[12%] text-center">
                            <button onClick={() => cancelledProduct(index)}>
                              <IoClose size={24} className="text-red-500" />
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    ))}
                  </>
                )}
              </table>
            </div>
          </div>

          {/* Price including total quantity */}
          <div className="w-full h-14 relative bg-light dark:bg-gray-800 text-light dark:text-dark px-2.5 lg:ps-5 lg:flex items-center mb-5">
            <div className="w-[83%] lg:w-[66%] flex justify-center items-center">
              <h3 className="w-auto block font-dynamic font-bold text-[15px] flex-grow-0">
                {t("checkout.priceIncludeQuantity")}
              </h3>
              <span className="ml-4 border-[1.2px] border-red-500 w-[24px] flex-grow inline-block"></span>
              <IoMdArrowForward
                className="text-red-500 ml-[-5px] p-0"
                size={24}
              />
            </div>

            <div className="w-auto lg:w-[12%] lg:h-14 absolute right-2.5 top-2.5 lg:top-0 lg:right-[24%] flex justify-center items-center">
              <p className="text-[15px] font-primary font-medium">
                {totalQuantity} {t("checkout.pcs")}
              </p>
            </div>

            <div className="w-full lg:w-[12%] lg:h-14 lg:absolute lg:right-[12%] flex justify-center items-center gap-2.5 lg:gap-0 mt-2">
              <p className="text-[15px] font-primary font-medium">
                {t("checkout.tk")}
                {priceIncludeQuantity}
              </p>
              <p className="block lg:hidden text-[15px] font-dynamic font-medium">
                {t("checkout.only")}
              </p>
            </div>

            <div className="hidden w-full lg:w-[12%] h-14 lg:absolute lg:right-[0%] lg:flex justify-center items-center">
              <p className="text-[15px] font-dynamic font-medium">
                {t("checkout.only")}
              </p>
            </div>
          </div>
          {/* Delivery Location */}
          <div className="relative w-full h-[55px] bg-light dark:bg-gray-800 text-light dark:text-dark px-2.5 lg:ps-5 mb-5 grid grid-cols-8">
            <h3 className="font-dynamic col-span-2 leading-[55px] font-bold text-[15px] mb-2.5 lg:mb-2.5 text-nowrap h-full">
              {t("checkout.deliveryLocation")}
            </h3>

            <div className=" w-full col-span-3">
              <div className="  lg:h-14 flex justify-start items-center">
                {updatedProducts[0]?.deliveryStatus === "Free Delivery" ? (
                  <>
                    {/* Free Delivery */}
                    <div className="flex justify-center items-center gap-2.5">
                      <input
                        type="checkbox"
                        name="deliveryArea"
                        value="Free Delivery"
                        checked={
                          deliveryInfo.deliveryArea === "Free Delivery" ||
                          updatedProducts[0]?.deliveryStatus === "Free Delivery"
                        }
                        onChange={() =>
                          handleDeliveryLocationChange("Free Delivery")
                        }
                        className="checkbox  border border-black dark:border-white"
                      />
                      <p className="text-[15px] font-primary font-medium">
                        {t("checkout.freeDelivery")}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="location-wrapper flex items-center justify-start  w-full">
                      {/* Inside of Dhaka */}
                      <div className="flex justify-start items-center gap-2.5 w-full">
                        <input
                          type="checkbox"
                          name="deliveryArea"
                          value="Inside Dhaka"
                          checked={deliveryInfo.deliveryArea === "Inside Dhaka"}
                          onChange={() =>
                            handleDeliveryLocationChange("Inside Dhaka")
                          }
                          className="checkbox border border-black dark:border-white "
                        />
                        <p className="text-[15px] font-primary font-medium text-nowrap">
                          {t("checkout.insideOfDhaka")}
                        </p>
                      </div>

                      {/* Outside of Dhaka */}
                      <div className=" flex justify-start items-center gap-2.5 w-full">
                        <input
                          type="checkbox"
                          name="deliveryArea"
                          value="Outside Dhaka"
                          checked={
                            deliveryInfo.deliveryArea === "Outside Dhaka"
                          }
                          onChange={() =>
                            handleDeliveryLocationChange("Outside Dhaka")
                          }
                          className="checkbox border border-black dark:border-white"
                        />
                        <p className="text-[15px] font-primary font-medium text-nowrap">
                          {t("checkout.outsideOfDhaka")}
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
            <div className="p-4 col-span-1"></div>
            <div className="p-4 col-span-1 flex gap-1 justify-center pl-10">
              <p className="text-[15px] font-primary font-medium">
                {t("checkout.tk")}
                {parseFloat(deliveryInfo?.deliveryCharge)}
              </p>
            </div>
            <div className="p-4 col-span-1 flex gap-1 justify-center pl-10">
              <p className="text-[15px] font-dynamic font-medium">
                {t("checkout.only")}
              </p>
            </div>
          </div>

          {/* Discount Code */}
          <div className="relative w-full  bg-light dark:bg-gray-800 text-light dark:text-dark px-2.5 lg:ps-5 grid grid-cols-8 mb-5">
            <h3 className="font-dynamic  col-span-2 h-[67px] leading-[55px] font-bold text-[15px] mb-2.5 lg:mb-2.5">
              {t("checkout.discountCode")}
            </h3>

            <div className="wrapper col-span-3 flex items-center">
              <form onSubmit={handleSubmit(onSubmit)} className="flex w-full">
                <div className=" w-full">
                  <input
                    type="code"
                    {...register("codeLarge")}
                    placeholder={t("checkout.placeholder")}
                    className="w-full lg:w-[60%] h-10 rounded pl-8 bg-gray-200 dark:bg-dark text-light dark:text-dark font-dynamic font-bold text-[15px] focus:outline-none"
                    aria-invalid={errors.code ? "true" : "false"}
                  />
                </div>

                <div className=" btn-wrapper w-full">
                  <button
                    type="submit"
                    className=" rounded bg-black dark:bg-black text-white dark:text-white font-dynamic font-bold text-[15px] lg:px-10 h-full"
                  >
                    {t("checkout.button")}
                  </button>
                </div>
              </form>
            </div>

            <div className="w-auto lg:w-[12%] lg:h-14 absolute right-2.5 top-2.5 lg:top-1/2 -translate-y-1/2 lg:right-[24%] flex justify-center items-center">
              <p className="text-[15px] font-primary font-medium">
                {totalQuantity} {t("checkout.pcs")}
              </p>
            </div>

            <div className="w-full lg:w-[12%] lg:h-14 lg:absolute lg:right-[12%] flex justify-center items-center gap-2.5 lg:gap-0 mt-2.5">
              <p className="text-[15px] font-primary font-medium">
                -{t("checkout.tk")}
                {totalDiscountedPrice}
              </p>
              <p className="text-[15px] font-dynamic font-medium lg:hidden">
                {t("checkout.only")}
              </p>
            </div>

            <div className="hidden lg:w-[12%] lg:h-14 lg:absolute lg:right-[0%] lg:top-1/2 -translate-y-[45%] lg:flex justify-center items-center">
              <p className="text-[15px] font-dynamic font-medium">
                {t("checkout.only")}
              </p>
            </div>
          </div>

          {/* Total Cost */}
          <div className="w-full h-14 relative bg-light dark:bg-gray-800 text-light dark:text-dark px-2.5 lg:ps-5 lg:flex items-center mb-5">
            <div className="w-[70%] lg:w-[78%] flex justify-center items-center">
              <h3 className="w-auto block font-dynamic font-bold text-[15px] flex-grow-0">
                {t("checkout.totalCost")}
              </h3>
              <span className="ml-4 border-[1.2px] border-red-500 w-[24px] flex-grow inline-block"></span>
              <IoMdArrowForward
                className="text-red-500 ml-[-5px] p-0"
                size={24}
              />
            </div>

            <div className="w-auto lg:w-[12%] lg:h-14 absolute right-2.5 top-2.5 lg:top-auto lg:right-[12%] flex justify-center items-center gap-2.5 lg:gap-0">
              <p className="text-[15px] font-primary font-extrabold">
                {t("checkout.tk")}
                {totalCost}
              </p>
              <p className="block lg:hidden text-[15px] font-dynamic font-medium">
                {t("checkout.only")}
              </p>
            </div>

            <div className="hidden w-full lg:w-[12%] h-14 lg:absolute lg:right-[0%] lg:flex justify-center items-center">
              <p className="text-[15px] font-dynamic font-medium">
                {t("checkout.only")}
              </p>
            </div>
          </div>
        </div>

        {/* Checkout Mobile Version */}
        <div className="block lg:hidden">
          {/* Checkout Products Card  */}
          {updatedProducts?.length > 0 && (
            <>
              {updatedProducts?.map((product, index) => (
                <div key={index}>
                  <div className="w-full h-full flex justify-between items-center gap-2.5 pb-2.5">
                    <div className="w-1/3 h-full">
                      <img
                        src={product?.thumbnail}
                        alt={product?.title}
                        className="w-full h-[147px] object-cover"
                      />
                    </div>

                    <div className="w-2/3 h-full mx-auto text-center">
                      <h3 className="font-primary font-bold text-lg mb-2.5">
                        {product?.title}
                      </h3>

                      {/* Color and size */}
                      <div className="flex justify-around items-center gap-2.5 mb-2.5">
                        {product?.selectedSize && (
                          <span className="bg-black dark:bg-black py-1 w-1/2 text-center font-primary text-[15px] font-medium text-white dark:text-white">
                            {product?.selectedSize}
                          </span>
                        )}
                        {product?.selectedColor && (
                          <span className="bg-black dark:bg-black py-1 w-1/2 text-center font-primary text-[15px] font-medium text-white dark:text-white">
                            {product?.selectedColor}
                          </span>
                        )}
                      </div>

                      {/* Sub total amount */}
                      <div className="flex justify-between items-center gap-2 mb-2.5">
                        <div className="flex-grow border border-gray-800 dark:border-gray-500"></div>
                        <div className="flex-grow-0">
                          <h3 className="font-primary text-xl md:text-2xl lg:text-3xl font-bold">
                            {t("checkout.tk")}
                            {`${
                              product?.regularPrice *
                              product?.selectedQuantity *
                              (1 - product?.discountPercentage / 100)
                            }`}
                            /-
                          </h3>
                        </div>
                        <div className="flex-grow border border-gray-800 dark:border-gray-500"></div>
                      </div>

                      {/* Quantity and cancel buttons */}
                      <div className="flex justify-around items-center gap-2.5">
                        <div className="flex items-center justify-between border border-black dark:border-black">
                          <button
                            className=" bg-black dark:bg-black text-white dark:text-white h-full px-4 py-1 hover:bg-gray-500 dark:hover:bg-gray-500 h-full ease-linear transition-all duration-300"
                            onClick={() => decreaseQuantity(index)}
                          >
                            <HiOutlineMinusSm size={20} />
                          </button>
                          <span className="mx-5">
                            {product.selectedQuantity}
                          </span>
                          <button
                            className=" bg-black dark:bg-black text-white dark:text-white h-full px-4 py-1 hover:bg-gray-500 dark:hover:bg-gray-500 h-full ease-linear transition-all duration-300"
                            onClick={() => increaseQuantity(index)}
                            disabled={
                              product?.selectedQuantity >= product?.quantity
                            }
                          >
                            <LuPlus size={20} />
                          </button>
                        </div>
                        <button
                          onClick={() => cancelledProduct(index)}
                          className="bg-black dark:bg-black py-1 w-1/2 text-center font-dynamic text-[15px] font-medium text-red-500 dark:text-red-500"
                        >
                          {t("checkout.cancel")}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="w-2/3 mx-auto h-full border-b border-red-500 mb-2.5"></div>
                </div>
              ))}
            </>
          )}

          {/* Delivery Location */}
          <div className="w-full h-full flex justify-between items-center gap-1.5 mb-5">
            <div className="w-1/3 h-full">
              <h3 className="font-dynamic font-bold text-sm">
                {t("checkout.deliveryLocation")}
              </h3>
            </div>

            <div className="w-2/3 h-full">
              {updatedProducts[0]?.deliveryStatus === "Free Delivery" ? (
                <div className="grid grid-cols-2 items-center">
                  {/* Free Delivery */}
                  <div className="flex justify-center items-center gap-1">
                    <input
                      type="checkbox"
                      name="deliveryArea"
                      value="Free Delivery"
                      checked={
                        deliveryInfo.deliveryArea === "Free Delivery" ||
                        updatedProducts[0]?.deliveryStatus === "Free Delivery"
                      }
                      onChange={() =>
                        handleDeliveryLocationChange("Free Delivery")
                      }
                      className="checkbox border border-black dark:border-white"
                    />
                    <p className="text-[15px] font-primary font-medium">
                      {t("checkout.freeDelivery")}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2  gap-1.5 items-center">
                  {/* Inside of Dhaka */}
                  <div className="flex justify-start  items-center gap-1">
                    <input
                      type="checkbox"
                      name="deliveryArea"
                      value="Inside Dhaka"
                      checked={deliveryInfo.deliveryArea === "Inside Dhaka"}
                      onChange={() =>
                        handleDeliveryLocationChange("Inside Dhaka")
                      }
                      className="checkbox border border-black dark:border-white"
                    />
                    <p className="text-[15px] font-primary font-medium">
                      {t("checkout.insideOfDhaka")}
                    </p>
                  </div>

                  {/* Outside of Dhaka */}
                  <div className="flex justify-start items-center gap-1">
                    <input
                      type="checkbox"
                      name="deliveryArea"
                      value="Outside Dhaka"
                      checked={deliveryInfo.deliveryArea === "Outside Dhaka"}
                      onChange={() =>
                        handleDeliveryLocationChange("Outside Dhaka")
                      }
                      className="checkbox border border-black dark:border-white"
                    />
                    <p className="text-[15px] font-primary font-medium">
                      {t("checkout.outsideOfDhaka")}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Discount Code */}
          <div className="w-full h-full flex justify-between items-center gap-1.5 mb-5">
            <div className="w-1/3 h-full">
              <h3 className="font-dynamic font-bold text-sm">
                {t("checkout.discountCode")}:
              </h3>
            </div>

            <div className="w-2/3 h-full">
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="grid grid-cols-2  items-center gap-1.5"
              >
                <div className="w-full">
                  <input
                    type="code"
                    {...register("codeSmall")}
                    placeholder={t("checkout.placeholder")}
                    className="w-full lg:w-1/2 py-1 pl-2.5 bg-gray-200 dark:bg-gray-700 text-light dark:text-dark font-dynamic font-medium text-[15px] focus:outline-none"
                    aria-invalid={errors.code ? "true" : "false"}
                  />
                </div>

                <div className="w-full">
                  <button
                    type="submit"
                    className=" py-1 bg-black dark:bg-black text-white dark:text-white font-dynamic font-medium text-[15px] px-8 w-full"
                  >
                    {t("checkout.button")}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Sub-total, Delivery Fee, Discount, Total Coast */}
          <div className="w-full h-full">
            <div className="w-full h-full flex justify-between items-center gap-2.5 py-2.5 border-b border-gray-300 dark:border-gray-600">
              <div className="w-1/3 h-full">
                <h3 className="font-dynamic font-bold text-sm">
                  {t("checkout.subTotal")}:
                </h3>
              </div>
              <div className="w-2/3 h-full flex justify-end items-center gap-2.5">
                <p className="text-[15px] font-primary font-medium">
                  {t("checkout.tk")}
                  {priceIncludeQuantity}
                </p>
                <p className="text-[15px] font-dynamic font-medium">
                  {t("checkout.only")}
                </p>
              </div>
            </div>
            <div className="w-full h-full flex justify-between items-center gap-2.5 py-2.5 border-b border-gray-300 dark:border-gray-600">
              <div className="w-1/3 h-full">
                <h3 className="font-dynamic font-bold text-sm">
                  {t("checkout.deliveryFee")}:
                </h3>
              </div>
              <div className="w-2/3 h-full flex justify-end items-center gap-2.5">
                <p className="text-[15px] font-primary font-medium">
                  +{t("checkout.tk")}
                  {deliveryInfo?.deliveryCharge}
                </p>
                <p className="text-[15px] font-dynamic font-medium">
                  {t("checkout.only")}
                </p>
              </div>
            </div>
            <div className="w-full h-full flex justify-between items-center gap-2.5 py-2.5 border-b border-gray-300 dark:border-gray-600">
              <div className="w-1/3 h-full">
                <h3 className="font-dynamic font-bold text-sm">
                  {t("checkout.discount")}:
                </h3>
              </div>
              <div className="w-2/3 h-full flex justify-end items-center gap-2.5">
                <p className="text-[15px] font-primary font-medium">
                  -{t("checkout.tk")}
                  {totalDiscountedPrice}
                </p>
                <p className="text-[15px] font-dynamic font-medium">
                  {t("checkout.only")}
                </p>
              </div>
            </div>
            <div className="w-full h-full flex justify-between items-center gap-2.5 pb-5 pt-2.5">
              <div className="w-1/3 h-full">
                <h3 className="font-dynamic font-bold text-sm">
                  {t("checkout.totalCost")}:
                </h3>
              </div>
              <div className="w-2/3 h-full flex justify-end items-center gap-2.5">
                <p className="text-[15px] font-primary font-medium flex gap-1">
                  <span className="text-[18px] font-bold">
                    {t("checkout.tk")}
                  </span>
                  <span className="text-[18px] font-bold">{totalCost}</span>
                </p>
                <p className="text-[15px] font-dynamic font-medium">
                  {t("checkout.only")}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div>
          {disableConfirmButton && showWarning ? (
            <p className="mb-5 font-dynamic font-medium text-[15px] text-red-500">
              {t("checkout.productDeliveryLocationWarningMessage")}
            </p>
          ) : (
            <></>
          )}
        </div>

        {/* Order Now navigate link */}
        {disableConfirmButton ? (
          <button
            onClick={() => setShowWarning(true)}
            className="w-full h-14 lg:h-14 relative bg-black dark:bg-black text-white dark:text-white text-xl lg:text-2xl font-bold flex justify-center items-center mb-5"
          >
            {t("checkout.orderNowLink")}
          </button>
        ) : (
          <Link
            to="/billing-address"
            state={{ data: orderInfo }}
            className="w-full h-14 lg:h-14 relative bg-black dark:bg-black text-white dark:text-white hover:bg-green-600  dark:hover:bg-green-600  rounded text-xl lg:text-2xl font-bold flex justify-center items-center mb-5 transition-all ease-linear duration-300"
          >
            {t("checkout.orderNowLink")}
          </Link>
        )}
      </div>
    </div>
  );
};

export default Checkout;
