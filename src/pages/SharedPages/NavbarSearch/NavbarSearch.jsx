import { IoSearchOutline } from "react-icons/io5";
import ActiveBottomNavbar from "../../../components/ActiveBottomNavbar/ActiveBottomNavbar";
import { BsCart3 } from "react-icons/bs";
import { FiSun } from "react-icons/fi";
import { FaMoon } from "react-icons/fa";
import useTheme from "../../../hooks/useTheme/useTheme";
import { BiSolidPhoneCall } from "react-icons/bi";
import { TbWorld } from "react-icons/tb";
import { useTranslation } from "../../../hooks/useTranslation/useTranslation";
import useWebsiteInfo from "../../../hooks/useWebsiteInfo/useWebsiteInfo";
import { Link } from "react-router-dom";
import Loader from "../../../components/Loader/Loader";
import { useEffect, useState } from "react";

const NavbarSearch = () => {
  const [theme, toggleTheme] = useTheme();
  const { t } = useTranslation();
  const { isWebsiteInfoLoading, websiteInfo } = useWebsiteInfo();
  const [searchQuery, setSearchQuery] = useState("");

  // Mock language for demonstration
  const [language, setLanguage] = useState("eng");

  // -------------------------
  // MOCK CART DATA
  const cartData = [
    { id: "cart-1", name: "Red T-Shirt", quantity: 1 },
    { id: "cart-2", name: "Blue Jeans", quantity: 2 },
  ];

  // MOCK PRODUCTS
  const allProducts = [
    { _id: "1", title: "Red T-Shirt", productUrl: "red-tshirt" },
    { _id: "2", title: "Blue Jeans", productUrl: "blue-jeans" },
    { _id: "3", title: "Green Jacket", productUrl: "green-jacket" },
    { _id: "4", title: "Black Shoes", productUrl: "black-shoes" },
    { _id: "5", title: "White Hat", productUrl: "white-hat" },
  ];

  // Filter products based on search query
  const [matchingProducts, setMatchingProducts] = useState([]);
  const [isMatchingProductsLoading, setIsMatchingProductsLoading] = useState(true);

  useEffect(() => {
    setIsMatchingProductsLoading(true);
    const filteredProducts = allProducts.filter((product) =>
      product.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Simulate loading delay
    setTimeout(() => {
      setMatchingProducts(filteredProducts);
      setIsMatchingProductsLoading(false);
    }, 200);
  }, [searchQuery]);

  const handleClickProductName = () => setSearchQuery("");

  if (isWebsiteInfoLoading || isMatchingProductsLoading) {
    return <Loader />;
  }

  return (
    <div className="bg-white dark:bg-black text-light dark:text-dark max-h-9">
      <div className="w-full h-full max-w-[1536px] mx-auto lg:px-0 pb-1">
        <div className="w-full mx-auto flex justify-center items-center gap-5">
          <div className="relative hidden lg:flex justify-center items-center gap-2.5">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="h-9 flex justify-center items-center gap-1 border border-gray-200 dark:border-gray-600 hover:text-red-500 dark:hover:text-red-500 transition-colors duration-300 rounded-md py-1 px-2"
            >
              {theme === "dark" ? <FiSun className="text-xl" /> : <FaMoon className="text-lg" />}
              <p className="text-[15px]">{t("navbarSearch.theme")}</p>
            </button>

            {/* Language Switch */}
            {language === "eng" ? (
              <button
                onClick={() => setLanguage("ban")}
                className="h-9 flex justify-center items-center gap-0.5 border border-gray-200 dark:border-gray-600 hover:text-red-500 dark:hover:text-red-500 transition-colors duration-300 rounded-md py-1 px-2"
              >
                <TbWorld className="text-xl" />
                <p className="text-[15px]">বাংলা</p>
              </button>
            ) : (
              <button
                onClick={() => setLanguage("eng")}
                className="h-9 flex justify-center items-center gap-0.5 border border-gray-200 dark:border-gray-600 hover:text-red-500 dark:hover:text-red-500 transition-colors duration-300 rounded-md py-1 px-2"
              >
                <TbWorld className="text-xl" />
                <p className="text-[15px]">ENG</p>
              </button>
            )}

            {/* Customer Care */}
            <Link
              to={`tel:${websiteInfo?.customerCareNumber || "0123456789"}`}
              className="h-9 flex justify-center items-center border border-gray-200 dark:border-gray-600 hover:text-red-500 dark:hover:text-red-500 transition-colors duration-300 rounded-md py-1 px-2"
            >
              <BiSolidPhoneCall className="text-2xl" />
            </Link>
          </div>

          {/* Search Field */}
          <div className="relative flex justify-center items-center w-full h-full">
            <input
              type="text"
              placeholder={t("navbarSearch.placeholder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-9 px-4 text-[15px] bg-white dark:bg-black text-light dark:text-dark rounded border border-gray-200 dark:border-gray-600 shadow-sm focus:outline-none transition duration-200"
            />
            <button className="absolute top-0 right-0 w-12 h-9 bg-black dark:bg-gray-800 flex justify-center items-center rounded-r border border-gray-200 dark:border-gray-600">
              <IoSearchOutline className="text-2xl text-gray-300 dark:text-gray-600" />
            </button>
          </div>

          {/* Cart & Profile */}
          <div className="relative hidden lg:flex justify-center items-center gap-2.5">
            <div className="relative">
              <ActiveBottomNavbar to="/shopping-cart" Icon={BsCart3}></ActiveBottomNavbar>
              {cartData?.length > 0 && (
                <span className="absolute -top-2 right-0 bg-green-500 text-white text-sm font-medium font-primary px-1.5 rounded py-0">
                  {cartData?.length}
                </span>
              )}
            </div>

            <ActiveBottomNavbar to="/sign-in-with-email-address">{t("navbarSearch.logIn")}</ActiveBottomNavbar>
            <ActiveBottomNavbar to="/sign-up-with-email-address">{t("navbarSearch.signUp")}</ActiveBottomNavbar>
          </div>
        </div>
      </div>

      {/* Search results */}
      <div className="w-full h-full flex justify-center items-center">
        {matchingProducts.length > 0 && searchQuery && (
          <div className="w-auto lg:max-w-[752px] mx-auto bg-white dark:bg-black absolute z-[1001] top-[112px] lg:top-[136px] left-2.5 right-2.5 lg:-left-[88px] rounded-b p-1.5 md:p-2.5 space-y-2.5">
            {matchingProducts.map((product) => (
              <div
                key={product._id}
                className="text-[15px] font-primary font-medium text-light dark:text-dark hover:underline hover:text-blue-500 transition-colors duration-300"
                onClick={handleClickProductName}
              >
                <Link to={`/product-details/${product.productUrl}`}>{product.title}</Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NavbarSearch;
