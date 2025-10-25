import { useEffect, useState } from "react";
import ProductCardTwo from "../../../../components/ProductCards/ProductCardTwo/ProductCardTwo";
import { useTranslation } from "../../../../hooks/useTranslation/useTranslation";
import useLanguage from "../../../../hooks/useLanguage/useLanguage";
import Loader from "../../../../components/Loader/Loader";
import { SlideUp } from "../../../../animation/animation";
import BlurText from "../../../../animation/BlurText";
import { motion } from "framer-motion";
import NotFoundMini from "../../../../_components/NotFoundMini";

const mockProducts = [
  {
    _id: "1",
    title: "Red T-Shirt",
    productUrl: "red-tshirt",
    images: [
      "https://via.placeholder.com/300x400.png?text=Red+Tshirt+1",
      "https://via.placeholder.com/300x400.png?text=Red+Tshirt+2",
    ],
    regularPrice: 500,
    discountPercentage: 10,
    productType: "New Arrivals",
    styleNumber: "TS-001",
  },
  {
    _id: "2",
    title: "Blue Jeans",
    productUrl: "blue-jeans",
    images: [
      "https://via.placeholder.com/300x400.png?text=Blue+Jeans+1",
      "https://via.placeholder.com/300x400.png?text=Blue+Jeans+2",
    ],
    regularPrice: 1200,
    discountPercentage: 20,
    productType: "Most Popular",
    styleNumber: "JN-002",
  },
  // add more mock products as needed
];

const AllProducts = () => {
  const [visibleProducts, setVisibleProducts] = useState(8);
  const { t } = useTranslation();
  const { language } = useLanguage();

  const allProducts = mockProducts; 
  const isAllProductsLoading = false; // no loading needed

  // Preload product images
  useEffect(() => {
    if (allProducts.length > 0) {
      allProducts.forEach((product) => {
        product?.images?.forEach((url) => {
          const img = new Image();
          img.src = url;
        });
      });
    }
  }, [allProducts]);

  const handleLoadMore = () => {
    setVisibleProducts((prev) => prev + 4);
  };

  const handleScrollToTop = () => {
    setVisibleProducts(8);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const randomProducts = [...allProducts].sort(() => Math.random() - 0.5);

  if (isAllProductsLoading) {
    return <Loader />;
  }

  return (
    <div
      id="all-Products"
      className="bg-light dark:bg-dark text-light dark:text-dark"
    >
      <div className="container-2 h-full px-2.5 md:px-5 lg:px-0 pb-5 lg:pb-10">
        {/* Section Title */}
        <div className="tittle flex justify-center items-center gap-5 py-4">
          <motion.div
            className="tittleLine h-[4px] w-full bg-red-500"
            initial={{ x: "-100%", opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          />
          <BlurText
            text={t("allProductsHome.title")}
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

        {/* Product Grid */}
        <div className="relative w-full h-full">
          {randomProducts?.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 md:gap-3 lg:gap-6 2xl:gap-5">
              {randomProducts
                .slice(0, visibleProducts)
                .map((product, index) => (
                  <div
                    key={product?._id}
                    className="keen-slider__slide flex items-start lg:items-end justify-center"
                  >
                    <ProductCardTwo product={product} index={index} />
                  </div>
                ))}
            </div>
          ) : (
            <NotFoundMini />
          )}

          {/* Buttons */}
          <motion.div
            variants={SlideUp(0.2)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="flex justify-center items-center"
          >
            {visibleProducts < allProducts?.length && (
              <button
                onClick={handleLoadMore}
                className="w-auto h-auto px-2.5 md:px-3.5 lg:px-5 2xl:px-6 py-1.5 md:py-2.5 lg:py-2.5 2xl:py-3 rounded bg-black dark:bg-black hover:bg-red-500 dark:hover:bg-red-500 text-base text-white dark:text-white mt-5 lg:mt-10"
              >
                {t("allProductsHome.showMoreProducts")}
              </button>
            )}

            {allProducts?.length > 8 &&
              visibleProducts >= allProducts.length && (
                <button
                  onClick={handleScrollToTop}
                  className="w-auto h-auto px-2.5 md:px-3.5 lg:px-5 2xl:px-6 py-1.5 md:py-2.5 lg:py-2.5 2xl:py-3 rounded bg-black dark:bg-black text-base text-white dark:text-white mt-5 lg:mt-10"
                >
                  {t("allProductsHome.seePreviousProducts")}
                </button>
              )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AllProducts;
