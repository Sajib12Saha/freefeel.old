import "keen-slider/keen-slider.min.css";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "../../hooks/useTranslation/useTranslation";
import useLanguage from "../../hooks/useLanguage/useLanguage";
import ProductCardTwo from "../../components/ProductCards/ProductCardTwo/ProductCardTwo";
import Loader from "../../components/Loader/Loader";
import BlurText from "../../animation/BlurText";
import NotFoundMini from "../../_components/NotFoundMini";

const RelatedProducts = ({ selectedCategory }) => {
  const { language } = useLanguage();
  const { t } = useTranslation();
  const [visibleProducts, setVisibleProducts] = useState(8);

  // MOCK PRODUCTS
  const mockProducts = [
    {
      _id: "1",
      title: "Wireless Headphones",
      productUrl: "wireless-headphones",
      images: [
        "https://via.placeholder.com/300x300?text=Product+1a",
        "https://via.placeholder.com/300x300?text=Product+1b",
      ],
      regularPrice: 1200,
      discountPercentage: 10,
      productType: "New Arrivals",
      styleNumber: "WH-001",
    },
    {
      _id: "2",
      title: "Smart Watch",
      productUrl: "smart-watch",
      images: [
        "https://via.placeholder.com/300x300?text=Product+2a",
        "https://via.placeholder.com/300x300?text=Product+2b",
      ],
      regularPrice: 2500,
      discountPercentage: 15,
      productType: "Most Popular",
      styleNumber: "SW-002",
    },
    {
      _id: "3",
      title: "Running Shoes",
      productUrl: "running-shoes",
      images: [
        "https://via.placeholder.com/300x300?text=Product+3a",
        "https://via.placeholder.com/300x300?text=Product+3b",
      ],
      regularPrice: 3000,
      discountPercentage: 0,
      productType: "New Arrivals",
      styleNumber: "RS-003",
    },
    {
      _id: "4",
      title: "Leather Bag",
      productUrl: "leather-bag",
      images: [
        "https://via.placeholder.com/300x300?text=Product+4a",
        "https://via.placeholder.com/300x300?text=Product+4b",
      ],
      regularPrice: 4500,
      discountPercentage: 20,
      productType: "Most Popular",
      styleNumber: "LB-004",
    },
    {
      _id: "5",
      title: "Bluetooth Speaker",
      productUrl: "bluetooth-speaker",
      images: [
        "https://via.placeholder.com/300x300?text=Product+5a",
        "https://via.placeholder.com/300x300?text=Product+5b",
      ],
      regularPrice: 1800,
      discountPercentage: 5,
      productType: "New Arrivals",
      styleNumber: "BS-005",
    },
  ];

  const [productsByRelatedCategory, setProductsByRelatedCategory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    // Simulate loading delay
    setTimeout(() => {
      setProductsByRelatedCategory(mockProducts); // could filter by selectedCategory if needed
      setIsLoading(false);
    }, 300);
  }, [selectedCategory, language]);

  const handleLoadMore = () => setVisibleProducts((prev) => prev + 4);
  const handleScrollToTop = () => {
    setVisibleProducts(8);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (isLoading) return <Loader />;

  return (
    <div>
      <div className="w-full h-full max-w-[100%] sm:max-w-[640px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1280px] 2xl:max-w-[1536px] mx-auto px-2.5 md:px-5 lg:px-0 py-2.5 md:py-5 lg:py-10 2xl:py-12 text-light dark:text-dark">
        <div className="tittle flex justify-center items-center gap-5 mb-8">
          <motion.div
            className="tittleLine h-[4px] w-full bg-red-500"
            initial={{ x: "-100%", opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          />
          <BlurText
            text={t("relatedProducts.relatedProducts")}
            delay={150}
            animateBy="words"
            direction="top"
            className="text-xl md:text-2xl lg:text-3xl font-bold"
          />
          <motion.div
            className="tittleLine h-[4px] w-full bg-red-500"
            initial={{ x: "100%", opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          />
        </div>

        <div className="relative w-full h-full">
          {productsByRelatedCategory?.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 md:gap-3 lg:gap-4 2xl:gap-5">
              {productsByRelatedCategory
                .slice(0, visibleProducts)
                .map((product, index) => (
                  <div
                    key={product._id}
                    className="keen-slider__slide flex items-start lg:items-end justify-center"
                  >
                    <ProductCardTwo product={product} index={index} />
                  </div>
                ))}
            </div>
          ) : (
            <NotFoundMini />
          )}

          <div className="flex justify-center items-center">
            {visibleProducts < productsByRelatedCategory?.length && (
              <button
                onClick={handleLoadMore}
                className="w-auto h-auto px-2.5 md:px-3.5 lg:px-5 2xl:px-6 py-1.5 md:py-2.5 lg:py-2.5 2xl:py-3 rounded bg-black dark:bg-black text-base text-white dark:text-white mt-5 lg:mt-10"
              >
                {t("allProductsHome.showMoreProducts")}
              </button>
            )}

            {productsByRelatedCategory?.length > 8 &&
              visibleProducts >= productsByRelatedCategory.length && (
                <button
                  onClick={handleScrollToTop}
                  className="w-auto h-auto px-2.5 md:px-3.5 lg:px-5 2xl:px-6 py-1.5 md:py-2.5 lg:py-2.5 2xl:py-3 rounded bg-black dark:bg-black text-base text-white dark:text-white mt-5 lg:mt-10"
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

export default RelatedProducts;
