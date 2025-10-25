import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { MdArrowForwardIos, MdOutlineArrowBackIosNew } from "react-icons/md";
import { useTranslation } from "../../../../hooks/useTranslation/useTranslation";
import useLanguage from "../../../../hooks/useLanguage/useLanguage";
import Loader from "../../../../components/Loader/Loader";
import BlurText from "../../../../animation/BlurText";
import { motion } from "framer-motion";
import ProductCardTwo from "../../../../components/ProductCards/ProductCardTwo/ProductCardTwo";
import NotFoundMini from "../../../../_components/NotFoundMini";
import { useEffect, useRef, useState } from "react";

import Banner1 from "../../../../assets/banner/banner-1.webp";
import Banner2 from "../../../../assets/banner/banner-2.webp";
import Banner3 from "../../../../assets/banner/banner-3.jpg";

const NewArrivalSlide = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const sliderContainerRef = useRef(null);

  // MOCK DATA for New Arrivals
  const mockNewArrivals = [
    {
      _id: "1",
      title: "Wireless Headphones",
      productUrl: "wireless-headphones",
      images: [
        Banner1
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
        Banner2
      ],
      regularPrice: 2500,
      discountPercentage: 15,
      productType: "New Arrivals",
      styleNumber: "SW-002",
    },
    {
      _id: "3",
      title: "Running Shoes",
      productUrl: "running-shoes",
      images: [
        Banner3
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
        Banner1
      ],
      regularPrice: 4500,
      discountPercentage: 20,
      productType: "New Arrivals",
      styleNumber: "LB-004",
    },
    {
      _id: "5",
      title: "Bluetooth Speaker",
      productUrl: "bluetooth-speaker",
      images: [
        Banner2
      ],
      regularPrice: 1800,
      discountPercentage: 5,
      productType: "New Arrivals",
      styleNumber: "BS-005",
    },
  ];

  const [newArrivalsProducts, setNewArrivalsProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    // simulate loading
    setTimeout(() => {
      setNewArrivalsProducts(mockNewArrivals);
      setIsLoading(false);
    }, 300);
  }, [language]);

  const randomProducts = [...newArrivalsProducts].sort(() => Math.random() - 0.5);

  const [sliderRef, slider] = useKeenSlider({
    loop: true,
    mode: "free-snap",
    breakpoints: {
      "(min-width: 390px)": { slides: { perView: 2, spacing: 10 } },
      "(min-width: 601px)": { slides: { perView: 3, spacing: 12 } },
      "(min-width: 1280px)": { slides: { perView: 4, spacing: 16 } },
      "(min-width: 1536px)": { slides: { perView: 4, spacing: 20 } },
    },
  });

  useEffect(() => {
    if (!slider.current) return;

    const autoplayDelay = 4000;
    let intervalId = setInterval(() => slider.current?.next(), autoplayDelay);

    const container = sliderContainerRef.current;
    const pause = () => clearInterval(intervalId);
    const resume = () => {
      clearInterval(intervalId);
      intervalId = setInterval(() => slider.current?.next(), autoplayDelay);
    };

    container?.addEventListener("mouseenter", pause);
    container?.addEventListener("mouseleave", resume);

    return () => {
      clearInterval(intervalId);
      container?.removeEventListener("mouseenter", pause);
      container?.removeEventListener("mouseleave", resume);
    };
  }, [slider, randomProducts]);

  if (isLoading) return <Loader />;

  return (
    <div className="bg-light dark:bg-dark text-light dark:text-dark">
      <div className="container-2 px-2.5 md:px-5 lg:px-0 pb-5 lg:pb-10">
        <div className="tittle flex justify-center items-center gap-5 mb-8">
          <motion.div
            className="tittleLine h-[4px] w-full bg-red-500"
            initial={{ x: "-100%", opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          />
          <BlurText
            text={t("newArrivalSlideHome.title")}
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
          {randomProducts.length > 0 ? (
            <div
              ref={(el) => {
                sliderRef(el);
                sliderContainerRef.current = el;
              }}
              className="keen-slider"
            >
              {randomProducts.map((product, index) => (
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

          <div
            className={`${
              newArrivalsProducts.length > 2 ? "block" : "hidden"
            } ${newArrivalsProducts.length > 4 ? "lg:block" : "lg:hidden"} ${
              newArrivalsProducts.length > 4 ? "2xl:block" : "2xl:hidden"
            }`}
          >
            <button
              onClick={() => slider.current?.prev()}
              className="absolute top-[113px] md:top-[168px] lg:top-[232px] 2xl:top-[222px] left-0 py-1 px-0.5 bg-black bg-opacity-50 hover:bg-opacity-75 dark:bg-black dark:bg-opacity-50 dark:hover:bg-opacity-75 transition-colors duration-300 rounded-r"
            >
              <MdOutlineArrowBackIosNew className="text-lg md:text-xl lg:text-2xl text-white" />
            </button>

            <button
              onClick={() => slider.current?.next()}
              className="absolute top-[113px] md:top-[168px] lg:top-[232px] 2xl:top-[222px] right-0 py-1 px-0.5 bg-black bg-opacity-50 hover:bg-opacity-75 dark:bg-black dark:bg-opacity-50 dark:hover:bg-opacity-75 transition-colors duration-300 rounded-l"
            >
              <MdArrowForwardIos className="text-lg md:text-xl lg:text-2xl text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewArrivalSlide;
