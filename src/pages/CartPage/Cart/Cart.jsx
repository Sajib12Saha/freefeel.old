import { IoClose } from "react-icons/io5";
import { LuPlus } from "react-icons/lu";
import { HiOutlineMinusSm } from "react-icons/hi";
import { IoMdArrowForward } from "react-icons/io";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";

// Mock translation hook
const useTranslation = () => {
  const t = (key) => {
    const translations = {
      "cart.noItemMessage": "Your cart is empty",
      "cart.continueShoppingLink": "Continue Shopping",
      "cart.title": "Shopping Cart",
      "cart.image": "Image",
      "cart.productName": "Product",
      "cart.size": "Size",
      "cart.color": "Color",
      "cart.quantity": "Quantity",
      "cart.price": "Price",
      "cart.cancel": "Cancel",
      "cart.productCancelConfirmationText": "Product removed successfully!",
      "cart.productCancelErrorText": "Failed to remove product",
      "cart.priceIncludeQuantity": "Total Items in Cart",
      "cart.pcs": "pcs",
      "checkout.tk": "Tk ",
      "cart.tk": "Tk ",
      "cart.only": "only",
      "cart.checkOutLink": "Proceed to Checkout",
    };
    return translations[key] || key;
  };
  return { t };
};

// Mock notification hook
const useNotify = () => {
  const notify = (type, message) => alert(`${type.toUpperCase()}: ${message}`);
  return { notify };
};

const Cart = () => {
  const { t } = useTranslation();
  const { notify } = useNotify();
  const [cartProducts, setCartProducts] = useState([]);

  // Mock cart data
  const mockCartData = [
    {
      title: "Casual T-Shirt",
      productUrl: "casual-tshirt",
      thumbnail: "https://via.placeholder.com/150",
      selectedSize: "M",
      selectedColor: "Red",
      selectedQuantity: 2,
      quantity: 10,
      regularPrice: 500,
      discountPercentage: 10,
    },
    {
      title: "Blue Jeans",
      productUrl: "blue-jeans",
      thumbnail: "https://via.placeholder.com/150",
      selectedSize: "32",
      selectedColor: "Blue",
      selectedQuantity: 1,
      quantity: 5,
      regularPrice: 1200,
      discountPercentage: 20,
    },
    {
      title: "White Sneakers",
      productUrl: "white-sneakers",
      thumbnail: "https://via.placeholder.com/150",
      selectedSize: "9",
      selectedColor: "White",
      selectedQuantity: 3,
      quantity: 8,
      regularPrice: 3000,
      discountPercentage: 15,
    },
  ];

  // Load cart from localStorage or use mock data
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("FreeFeel"));
    if (storedCart && storedCart.length > 0) {
      setCartProducts(storedCart);
    } else {
      setCartProducts(mockCartData);
    }
  }, []);

  const updateCart = (updatedCart) => {
    setCartProducts(updatedCart);
    localStorage.setItem("FreeFeel", JSON.stringify(updatedCart));
  };

  const increaseQuantity = (index) => {
    const updatedCart = [...cartProducts];
    if (updatedCart[index].selectedQuantity < updatedCart[index].quantity) {
      updatedCart[index].selectedQuantity += 1;
      updateCart(updatedCart);
    }
  };

  const decreaseQuantity = (index) => {
    const updatedCart = [...cartProducts];
    if (updatedCart[index].selectedQuantity > 1) {
      updatedCart[index].selectedQuantity -= 1;
      updateCart(updatedCart);
    }
  };

  const cancelledProduct = (index) => {
    try {
      const updatedCart = cartProducts.filter((_, i) => i !== index);
      setCartProducts(updatedCart);
      localStorage.setItem("FreeFeel", JSON.stringify(updatedCart));
      notify("success", t("cart.productCancelConfirmationText"));
    } catch (error) {
      console.error(error);
      notify("error", t("cart.productCancelErrorText"));
    }
  };

  const calculateTotals = () =>
    cartProducts.reduce(
      (totals, product) => {
        totals.totalQuantity += product.selectedQuantity;
        totals.totalPrice +=
          product.regularPrice *
          product.selectedQuantity *
          (1 - product.discountPercentage / 100);
        return totals;
      },
      { totalQuantity: 0, totalPrice: 0 }
    );

  const { totalQuantity, totalPrice } = calculateTotals();

  // No items in cart view
  if (!cartProducts || cartProducts.length === 0) {
    return (
      <div className="bg-white dark:bg-dark text-light dark:text-dark">
        <Helmet>
          <title>FreeFeel | {t("cart.noItemMessage")}</title>
        </Helmet>
        <div className="w-full max-w-[1536px] mx-auto px-5 py-10 text-center">
          <h1 className="text-3xl font-bold mb-10">{t("cart.noItemMessage")}</h1>
          <Link
            to="/"
            className="w-1/3 mx-auto h-14 bg-black text-white text-xl font-bold flex justify-center items-center rounded"
          >
            {t("cart.continueShoppingLink")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-dark text-light dark:text-dark">
      <Helmet>
        <title>FreeFeel | Cart</title>
      </Helmet>

      <div className="w-full max-w-[1536px] mx-auto px-5 py-10">
        <h1 className="bg-black text-white py-5 text-3xl font-bold text-center mb-10">
          {t("cart.title")}
        </h1>

        {/* Desktop Cart */}
        <div className="hidden lg:block">
          <div className="overflow-x-auto">
            <table className="table table-cart table-pin-rows table-pin-cols border-separate border-spacing-y-5 w-full text-center">
              <thead className="mb-10">
                <tr className="border-none">
                  <td className="font-bold">{t("cart.image")}</td>
                  <td className="font-bold">{t("cart.productName")}</td>
                  <td className="font-bold">{t("cart.size")}</td>
                  <td className="font-bold">{t("cart.color")}</td>
                  <td className="font-bold">{t("cart.quantity")}</td>
                  <td className="font-bold">{t("cart.price")}</td>
                  <td className="font-bold">{t("cart.cancel")}</td>
                </tr>
              </thead>
              <tbody>
                {cartProducts.map((product, index) => (
                  <tr key={index} className="bg-light dark:bg-gray-800 h-20">
                    <td>
                      <img src={product.thumbnail} alt={product.title} className="w-32 h-20" />
                    </td>
                    <td>
                      <Link to={`/product-details/${product.productUrl}`} className="hover:text-blue-500">
                        {product.title}
                      </Link>
                    </td>
                    <td>{product.selectedSize}</td>
                    <td>{product.selectedColor}</td>
                    <td>
                      <div className="flex items-center justify-center border-2 border-black">
                        <button
                          className="px-4 border-r-2 border-black bg-black text-white hover:bg-gray-500"
                          onClick={() => decreaseQuantity(index)}
                        >
                          <HiOutlineMinusSm size={20} />
                        </button>
                        <span className="mx-2 px-4">{product.selectedQuantity}</span>
                        <button
                          className="px-4 border-l-2 border-black bg-black text-white hover:bg-gray-500"
                          onClick={() => increaseQuantity(index)}
                          disabled={product.selectedQuantity >= product.quantity}
                        >
                          <LuPlus size={20} />
                        </button>
                      </div>
                    </td>
                    <td>
                      {t("cart.tk")}
                      {Math.round(
                        product.regularPrice *
                          product.selectedQuantity *
                          (1 - product.discountPercentage / 100)
                      )}
                    </td>
                    <td>
                      <button onClick={() => cancelledProduct(index)}>
                        <IoClose size={24} className="text-red-500" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals Desktop */}
          <div className="flex items-center justify-between mt-5">
            <p>
              {t("cart.priceIncludeQuantity")}: {totalQuantity} {t("cart.pcs")}
            </p>
            <p>
              {t("checkout.tk")}
              {Math.round(totalPrice)} {t("cart.only")}
            </p>
          </div>
        </div>

        {/* Mobile Cart */}
        <div className="lg:hidden">
          {cartProducts.map((product, index) => (
            <div key={index} className="w-full flex justify-between items-center gap-2.5 pb-2.5 mb-5 border-b border-red-500">
              <div className="w-1/3">
                <img src={product.thumbnail} alt={product.title} className="w-full h-[147px] object-cover" />
              </div>
              <div className="w-2/3">
                <h3 className="font-bold text-lg mb-2.5 text-center">{product.title}</h3>
                <div className="flex justify-around gap-2.5 mb-2.5">
                  {product.selectedSize && (
                    <span className="bg-black py-1 w-1/2 text-center text-white">{product.selectedSize}</span>
                  )}
                  {product.selectedColor && (
                    <span className="bg-black py-1 w-1/2 text-center text-white">{product.selectedColor}</span>
                  )}
                </div>
                <div className="flex justify-between items-center mb-2.5">
                  <div className="flex items-center border-2 border-gray-800">
                    <button
                      onClick={() => decreaseQuantity(index)}
                      className="w-1/3 border-r bg-black text-white flex justify-center items-center py-1"
                    >
                      <HiOutlineMinusSm size={20} />
                    </button>
                    <span className="mx-2">{product.selectedQuantity}</span>
                    <button
                      onClick={() => increaseQuantity(index)}
                      disabled={product.selectedQuantity >= product.quantity}
                      className="w-1/3 border-l bg-black text-white flex justify-center items-center py-1"
                    >
                      <LuPlus size={20} />
                    </button>
                  </div>
                  <button
                    onClick={() => cancelledProduct(index)}
                    className="bg-black py-1 w-1/2 text-center text-red-500"
                  >
                    {t("cart.cancel")}
                  </button>
                </div>
                <p>
                  {t("cart.tk")}
                  {Math.round(
                    product.regularPrice *
                      product.selectedQuantity *
                      (1 - product.discountPercentage / 100)
                  )}
                  /-
                </p>
              </div>
            </div>
          ))}
          <div className="flex justify-between items-center mt-5">
            <p>
              {t("cart.priceIncludeQuantity")}: {totalQuantity} {t("cart.pcs")}
            </p>
            <p>
              {t("checkout.tk")}
              {Math.round(totalPrice)} {t("cart.only")}
            </p>
          </div>
        </div>

        {/* Checkout & Continue */}
        <div className="flex justify-center items-center gap-4 mt-5">
          <Link
            to="/"
            state={{ data: cartProducts }}
            className="py-2 w-1/2 bg-gray-500 text-white text-center rounded"
          >
            {t("cart.continueShoppingLink")}
          </Link>
          <Link
            to="/checkout"
            state={{ data: cartProducts }}
            className="py-2 w-1/2 bg-black text-white text-center rounded"
          >
            {t("cart.checkOutLink")}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
