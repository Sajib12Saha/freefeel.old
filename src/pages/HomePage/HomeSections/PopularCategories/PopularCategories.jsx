import { MdArrowForwardIos, MdOutlineArrowBackIosNew } from "react-icons/md";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import { Link } from "react-router-dom";
import BlurText from "../../../../animation/BlurText";
import { motion } from "framer-motion";
import NotFoundMini from "../../../../_components/NotFoundMini";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "../../../../hooks/useTranslation/useTranslation";
import useLanguage from "../../../../hooks/useLanguage/useLanguage";
import Loader from "../../../../components/Loader/Loader";
import Banner1 from "../../../../assets/banner/banner-1.webp";
import Banner2 from "../../../../assets/banner/banner-2.webp";
import Banner3 from "../../../../assets/banner/banner-3.jpg";

const PopularCategories = () => {
  const { language } = useLanguage();
  const { t } = useTranslation();
  const sliderContainerRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);

  // MOCK DATA
  const mockCategories = [
    { _id: "1", category: "Electronics", categoryUrl: "electronics", imageUrl: Banner1 },
    { _id: "2", category: "Fashion", categoryUrl: "fashion", imageUrl: Banner2 },
    { _id: "3", category: "Home Decor", categoryUrl: "home-decor", imageUrl: Banner3 },
    { _id: "4", category: "Books", categoryUrl: "books", imageUrl: Banner1 },
    { _id: "5", category: "Sports", categoryUrl: "sports", imageUrl: Banner2 },
    { _id: "6", category: "Toys", categoryUrl: "toys", imageUrl:  Banner3},
  ];

  const [popularCategories, setPopularCategories] = useState([]);

  useEffect(() => {
    // simulate API delay
    setTimeout(() => {
      setPopularCategories(mockCategories);
      setIsLoading(false);
    }, 300);
  }, []);

  const [sliderRef, slider] = useKeenSlider({
    loop: true,
    mode: "free-snap",
    slides: { perView: 2, spacing: 4 },
    breakpoints: {
      "(min-width: 390px)": { slides: { perView: 3, spacing: 8 } },
      "(min-width: 601px)": { slides: { perView: 4, spacing: 10 } },
      "(min-width: 1280px)": { slides: { perView: 6, spacing: 12 } },
      "(min-width: 1536px)": { slides: { perView: 6, spacing: 20 } },
    },
  });

  useEffect(() => {
    if (!slider.current) return;

    const autoplayDelay = 5000;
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
  }, [slider]);

  if (isLoading) return <Loader />;

  return (
    <div className="container-2 bg-light dark:bg-dark text-light dark:text-dark pt-6">
      <div className="pb-5 lg:pb-10">
        {/* Heading */}
        <div className="tittle flex justify-center items-center gap-5 mb-8">
          <motion.div
            className="tittleLine h-[4px] w-full bg-red-500"
            initial={{ x: "-100%", opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          />
          <BlurText
            text={t("popularCategoriesHome.title")}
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

        {/* Carousel */}
        <div className="relative w-full h-full">
          {popularCategories?.length > 0 ? (
            <div
              ref={(el) => {
                sliderRef(el);
                sliderContainerRef.current = el;
              }}
              className="keen-slider"
            >
              {popularCategories.map((category) => (
                <Link
                  key={category._id}
                  to={`/category/${category.categoryUrl}`}
                  className="keen-slider__slide bg-wnpm run fullhite dark:bg-black rounded w-full h-full relative"
                >
                  <LazyLoadImage
                    src={category.imageUrl}
                    effect="blur"
                    className="w-full h-full object-cover object-center rounded-t"
                    alt={category.category}
                  />
                  <p className="font-dynamic text-[15px] font-medium text-center lg:pt-1.5">{category.category}</p>
                </Link>
              ))}
            </div>
          ) : (
            <NotFoundMini />
          )}

          <div
            className={`${popularCategories?.length > 3 ? "block" : "hidden"} ${
              popularCategories?.length > 4 ? "lg:block" : "lg:hidden"
            } ${popularCategories?.length > 6 ? "2xl:block" : "2xl:hidden"}`}
          >
            <button
              onClick={() => slider.current?.prev()}
              className="absolute top-[40%] left-0 py-1 px-0.5 bg-black dark:bg-black border border-black dark:border-black hover:bg-transparent dark:hover:bg-transparent text-white hover:text-black dark:hover:text-white transition-colors duration-300 rounded-r"
            >
              <MdOutlineArrowBackIosNew size={15} />
            </button>

            <button
              onClick={() => slider.current?.next()}
              className="absolute top-[40%] right-0 py-1 px-0.5 bg-black dark:bg-black border border-black dark:border-black hover:bg-transparent dark:hover:bg-transparent text-white hover:text-black dark:hover:text-white transition-colors duration-300 rounded-l"
            >
              <MdArrowForwardIos size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopularCategories;
