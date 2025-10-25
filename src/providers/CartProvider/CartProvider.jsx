import { createContext } from "react";
import ReactGA from "react-ga4";
import { useTranslation } from "../../hooks/useTranslation/useTranslation";
import { useNotify } from "../../hooks/NotificationProvider/NotificationProvider";

export const CartContext = createContext(null);

const CartProvider = ({ children }) => {
  const { t } = useTranslation();
  const { notify } = useNotify();



  const cartData = [
  {
    id: "prod-1",
    name: "Product 1",
    variant: "Red",
    category: "Electronics",
    price: 99.99,
    quantity: 1,
    image: "/images/product1.jpg",
  },
  {
    id: "prod-2",
    name: "Product 2",
    variant: "Blue",
    category: "Fashion",
    price: 49.99,
    quantity: 2,
    image: "/images/product2.jpg",
  },
];

  const handleAddToCart = (product) => {
    ReactGA.event({
      action: "Product Added to Cart",
      label: product.id,
      value: {
        name: product.name,
        id: product.id,
        variant: product.variant,
        category: product.category,
      },
    });

    try {
      const cart = JSON.parse(localStorage.getItem("FreeFeel")) || [];
      cart.push(product);
      localStorage.setItem("FreeFeel", JSON.stringify(cart));

      notify("success", t("productDetails.productAddToCartConfirmationTittle"));
  
    } catch (err) {
      console.error(err);
      notify("error", t("productDetails.productAddToCartFailedTittle"));
    }
  };

  return (
    <CartContext.Provider value={{ handleAddToCart, cartData }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
