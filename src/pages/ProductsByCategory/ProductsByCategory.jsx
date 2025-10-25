import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import "keen-slider/keen-slider.min.css";
import Loader from "../../components/Loader/Loader";
import { Helmet } from "react-helmet-async";
import ProductCardTwo from "../../components/ProductCards/ProductCardTwo/ProductCardTwo";
import { useTranslation } from "../../hooks/useTranslation/useTranslation";
import CategoryBreadcrumb from "../../components/CategoryBreadcrumb/CategoryBreadcrumb";
import { PiSlidersHorizontalFill } from "react-icons/pi";
import BlurText from "../../animation/BlurText";
import { motion } from "framer-motion";
import NotFoundMini from "../../_components/NotFoundMini";

const ProductsByCategory = () => {
  const { categoryUrl } = useParams();
  const { t } = useTranslation();
  const [selectedSort, setSelectedSort] = useState("default");
  const [productType, setProductType] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [visibleProducts, setVisibleProducts] = useState(8);
  const [productsByCategory, setProductsByCategory] = useState([]);
  const [category, setCategory] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  // ===== MOCK CATEGORY =====
  const mockCategory = {
    category: "Electronics",
    offer: "Limited time offer: 10% off all items!",
  };

  // ===== MOCK PRODUCTS =====
  const mockProducts = [
    {
      _id: "1",
      title: "Mock Product 1",
      thumbnail: "https://via.placeholder.com/300x300",
      regularPrice: 120,
      discountPercentage: 10,
      images: ["https://via.placeholder.com/300x300", "https://via.placeholder.com/300x300"],
    },
    {
      _id: "2",
      title: "Mock Product 2",
      thumbnail: "https://via.placeholder.com/300x300",
      regularPrice: 250,
      discountPercentage: 15,
      images: ["https://via.placeholder.com/300x300", "https://via.placeholder.com/300x300"],
    },
    {
      _id: "3",
      title: "Mock Product 3",
      thumbnail: "https://via.placeholder.com/300x300",
      regularPrice: 400,
      discountPercentage: 5,
      images: ["https://via.placeholder.com/300x300", "https://via.placeholder.com/300x300"],
    },
    {
      _id: "4",
      title: "Mock Product 4",
      thumbnail: "https://via.placeholder.com/300x300",
      regularPrice: 150,
      discountPercentage: 20,
      images: ["https://via.placeholder.com/300x300", "https://via.placeholder.com/300x300"],
    },
    {
      _id: "5",
      title: "Mock Product 5",
      thumbnail: "https://via.placeholder.com/300x300",
      regularPrice: 300,
      discountPercentage: 12,
      images: ["https://via.placeholder.com/300x300", "https://via.placeholder.com/300x300"],
    },
  ];

  useEffect(() => {
    // Simulate API delay
    setTimeout(() => {
      setCategory(mockCategory);
      setProductsByCategory(mockProducts);
      setIsLoading(false);
    }, 300);
  }, []);

  const handleSortChange = (type) => {
    setSelectedSort(type);
    setIsDropdownOpen(false);
  };

  const handleProductTypeChange = (type) => {
    setProductType(type);
    setIsDropdownOpen(false);
  };

  const handleLoadMore = () => {
    setVisibleProducts((prev) => prev + 4);
  };

  const handleScrollToTop = () => {
    setVisibleProducts(8);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const crumbs = [
    { path: "/", label: t("productsByCategory.home") },
    { path: "location", label: category?.category },
  ];

  if (isLoading) return <Loader />;

  return (
    <div className="bg-light dark:bg-dark text-light dark:text-dark">
      <Helmet>
        <title>FreeFeel | {category?.category}</title>
        <meta
          name="description"
          content={`Discover the best products in the ${category?.category} category at FreeFeel. Browse a wide selection of high-quality items available for purchase. Shop now!`}
        />
      </Helmet>

      {category?.offer && (
        <h3 className="text-[15px] font-dynamic font-medium text-center w-full py-2.5 bg-black dark:bg-gray-800 text-white dark:text-white">
          {category?.offer}
        </h3>
      )}

      <div className="relative w-full max-w-[1536px] mx-auto px-2.5 md:px-5 lg:px-0 py-2.5 md:py-3.5 lg:py-5 2xl:py-10">
        <div className="flex justify-between items-center pb-2.5 md:pb-3.5 lg:pb-5 2xl:pb-10">
          <CategoryBreadcrumb crumbs={crumbs} />

          <div className="tittle w-full px-4 flex justify-center items-center gap-5 z-20">
            <motion.div
              className="tittleLine h-[4px] w-full bg-red-500"
              initial={{ x: "-100%", opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
            />
            <BlurText
              text={category?.category}
              delay={150}
              animateBy="words"
              direction="top"
              className="text-xl md:text-2xl lg:text-3xl font-bold text-nowrap lg:mt-1.5"
            />
            <motion.div
              className="tittleLine h-[4px] w-full bg-red-500"
              initial={{ x: "100%", opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
            />
          </div>

          <div className="flex justify-end items-center text-nowrap bg-light dark:bg-dark z-30">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center justify-end rounded-md"
            >
              <PiSlidersHorizontalFill className="mr-0.5 lg:mr-1 text-black dark:text-white" />
              <span className="w-max text-sm md:text-[15px] font-dynamic font-medium">
                {t("productsByCategory.filtersAndSort")}
              </span>
            </button>
          </div>
        </div>

        {isDropdownOpen && (
          <div className="absolute top-14 right-0 z-[55]">
            <div className="relative bg-white dark:bg-black shadow-lg rounded-md w-44 h-full py-1.5">
              <button
                onClick={() => handleSortChange("default")}
                className="w-full h-full text-start text-[15px] font-dynamic font-medium hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer px-5 py-1.5"
              >
                {t("productsByCategory.default")}
              </button>
              <button
                onClick={() => handleSortChange("price-high-to-low")}
                className="w-full h-full text-start text-[15px] font-dynamic font-medium hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer px-5 py-1.5"
              >
                {t("productsByCategory.priceHighToLow")}
              </button>
              <button
                onClick={() => handleSortChange("price-low-to-high")}
                className="w-full h-full text-start text-[15px] font-dynamic font-medium hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer px-5 py-1.5"
              >
                {t("productsByCategory.priceLowToHigh")}
              </button>
              <button
                onClick={() => handleProductTypeChange("New Arrivals")}
                className="w-full h-full text-start text-[15px] font-dynamic font-medium hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer px-5 py-1.5"
              >
                {t("productsByCategory.newArrivals")}
              </button>
              <button
                onClick={() => handleProductTypeChange("Most Popular")}
                className="w-full h-full text-start text-[15px] font-dynamic font-medium hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer px-5 py-1.5"
              >
                {t("productsByCategory.mostPopular")}
              </button>
            </div>
          </div>
        )}

        <div className="relative w-full h-full">
          {productsByCategory?.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 md:gap-3 lg:gap-4 2xl:gap-5">
              {productsByCategory.slice(0, visibleProducts).map((product, index) => (
                <div key={product._id} className="keen-slider__slide flex items-end">
                  <ProductCardTwo product={product} index={index} />
                </div>
              ))}
            </div>
          ) : (
            <NotFoundMini />
          )}

          <div className="flex justify-center items-center">
            {visibleProducts < productsByCategory?.length && (
              <button
                onClick={handleLoadMore}
                className="w-auto h-auto px-5 py-2.5 rounded bg-black dark:bg-black text-white mt-5 lg:mt-10"
              >
                {t("allProductsHome.showMoreProducts")}
              </button>
            )}
            {productsByCategory?.length > 8 && visibleProducts >= productsByCategory.length && (
              <button
                onClick={handleScrollToTop}
                className="w-auto h-auto px-5 py-2.5 rounded bg-black dark:bg-black text-white mt-5 lg:mt-10"
              >
                {t("allProductsHome.seePreviousProducts")}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsByCategory;
