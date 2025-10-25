import { useEffect, useRef, useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { MdArrowForwardIos, MdOutlineArrowBackIosNew } from "react-icons/md";
import { useTranslation } from "../../../../hooks/useTranslation/useTranslation";
import Loader from "../../../../components/Loader/Loader";
import BlurText from "../../../../animation/BlurText";
import { motion } from "framer-motion";
import ProductCardTwo from "../../../../components/ProductCards/ProductCardTwo/ProductCardTwo";
import NotFoundMini from "../../../../_components/NotFoundMini";
import Banner1 from "../../../../assets/banner/banner-1.webp";
import Banner2 from "../../../../assets/banner/banner-2.webp";
import Banner3 from "../../../../assets/banner/banner-3.jpg";

const MostPopularSlide = () => {
  const { t } = useTranslation();
  const { language } = { language: "en" }; // mock language
  const sliderContainerRef = useRef(null);
  const [mostPopularProducts, setMostPopularProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // ===== MOCK DATA =====
  const mockProducts = [
    {
      _id: "1",
      title: "Mock Product 1",
      thumbnail: Banner1,
      regularPrice: 120,
      discountPercentage: 10,
      images: [Banner1],
    },
    {
      _id: "2",
      title: "Mock Product 2",
      thumbnail: Banner2,
      regularPrice: 250,
      discountPercentage: 15,
      images: [Banner2],
    },
    {
      _id: "3",
      title: "Mock Product 3",
      thumbnail: Banner3,
      regularPrice: 400,
      discountPercentage: 5,
      images: [Banner3],
    },
    {
      _id: "4",
      title: "Mock Product 4",
      thumbnail: Banner1,
      regularPrice: 150,
      discountPercentage: 20,
      images: [Banner3],
    },
  ];

  useEffect(() => {
    // Simulate API delay
    setTimeout(() => {
      setMostPopularProducts(mockProducts);
      setIsLoading(false);
    }, 300);
  }, []);

  const randomProducts = [...mostPopularProducts].sort(() => Math.random() - 0.5);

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

    const autoplayDelay = 3000;
    let intervalId = setInterval(() => slider.current?.prev(), autoplayDelay);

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

  // Preload product images
  useEffect(() => {
    mostPopularProducts.forEach((product) => {
      product?.images?.forEach((url) => {
        const img = new Image();
        img.src = url;
      });
    });
  }, [mostPopularProducts]);

  if (isLoading) return <Loader />;

  return (
    <div className="bg-light dark:bg-dark text-light dark:text-dark mt-8">
      <div className="container-2 px-2.5 md:px-5 lg:px-0 pb-5 lg:pb-10">
        {/* Section title */}
        <div className="tittle flex justify-center items-center gap-5 mb-8">
          <motion.div
            className="tittleLine h-[4px] w-full bg-red-500"
            initial={{ x: "-100%", opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          />
          <BlurText
            text={t("mostPopularSlideHome.title")}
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

        {/* Slider */}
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

          {/* Arrows */}
          <div
            className={`${
              mostPopularProducts.length > 2 ? "block" : "hidden"
            } ${mostPopularProducts.length > 4 ? "lg:block" : "lg:hidden"} ${
              mostPopularProducts.length > 4 ? "2xl:block" : "2xl:hidden"
            }`}
          >
            <button
              onClick={() => slider.current?.prev()}
              className="absolute top-[232px] left-0 py-1 px-0.5 bg-black bg-opacity-50 hover:bg-opacity-75 dark:bg-black dark:bg-opacity-50 dark:hover:bg-opacity-75 transition-colors duration-300 rounded-r"
            >
              <MdOutlineArrowBackIosNew className="text-2xl text-white" />
            </button>

            <button
              onClick={() => slider.current?.next()}
              className="absolute top-[232px] right-0 py-1 px-0.5 bg-black bg-opacity-50 hover:bg-opacity-75 dark:bg-black dark:bg-opacity-50 dark:hover:bg-opacity-75 transition-colors duration-300 rounded-l"
            >
              <MdArrowForwardIos className="text-2xl text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MostPopularSlide;
