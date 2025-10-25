import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { MdArrowForwardIos, MdOutlineArrowBackIosNew } from "react-icons/md";
import { useTranslation } from "../../../hooks/useTranslation/useTranslation";
import { useState, useEffect, useRef } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import Breadcrumb from "../../../components/Breadcrumb/Breadcrumb";
import ImageMagnifier from "../../../_components/ImageMagnifier";
import { HiVolumeUp, HiVolumeOff } from "react-icons/hi";
import { FaRegPlayCircle } from "react-icons/fa";

const ProductDetailsImagesSlide = ({ product }) => {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(""); // State to track the selected image


  const [sliderRefOne, slider1] = useKeenSlider({
    loop: true,
    mode: "free-snap",
    slides: { perView: 1, spacing: 0 },
  });

  const [sliderRefTwo, slider2] = useKeenSlider({
    loop: true,
    mode: "free-snap",
    breakpoints: {
      "(min-width: 390px)": {
        slides: { perView: 5, spacing: 5 },
      },
      "(min-width: 601px)": {
        slides: { perView: 5, spacing: 17 },
      },
      "(min-width: 1280px)": {
        slides: { perView: 5, spacing: 17 },
      },
      "(min-width: 1536px)": {
        slides: { perView: 5, spacing: 17 },
      },
    },
  });

  useEffect(() => {
    if (product?.images?.length > 0) {
      // If there are images, set the initial image for the first slider
      slider1.current?.moveToIdx(currentIndex);
    }
  }, [currentIndex, product?.images?.length, slider1]);

  const handleImageSelect = (index) => {
    setCurrentIndex(index); // Update the current index when an image is selected from the second slider
    slider1.current?.moveToIdx(index); // Move the first slider to the selected image
  };

  const crumbs = [
    {
      path: "/",
      label: t("productDetails.home"),
    },
    {
      path: `/category/${product?.categoryEng}`,
      label: product?.categoryEng,
    },
    {
      path: `/product-details/${product?.productUrl}`,
      label: `Code: ${product?.styleNumber}`,
    },
    {
      path: "location",
      label:
        product?.quantity === "0"
          ? "Out Of Stock"
          : product?.quantity === "3"
          ? "Limited Stock"
          : product?.stockStatus,
    },
    {
      path: "location",
      label: product?.stockStatus === "Out Of Stock" ? "0" : product?.quantity,
    },
  ];
  // for video
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);

  const toggleMute = () => {
    const video = videoRef.current;
    if (video) {
      video.muted = !video.muted;
      setMuted(video.muted);
    }
  };

  return (
    <div className="w-full h-full relative">
      <div className="hidden lg:block mb-5">
        <Breadcrumb crumbs={crumbs}></Breadcrumb>
      </div>

      {/* main image or video */}
      <div className="relative">
        {product?.images?.length > 0 ? (
          <div ref={sliderRefOne} className="keen-slider w-full">
            {product.images.map((mediaUrl, index) => {
              const isVideo = /\.(mp4|webm|ogg)$/i.test(mediaUrl);
              return (
                <div
                  key={index}
                  className="keen-slider__slide w-full flex justify-center items-center"
                >
                  {isVideo ? (
                    <>
                      <div className="relative w-full">
                        <video
                          ref={videoRef}
                          src={mediaUrl}
                          autoPlay
                          muted
                          loop
                          playsInline
                          disablePictureInPicture
                          controlsList="nodownload nofullscreen noremoteplayback"
                          className="h- [22rem] lg:h -[40rem] w-full  object-cover mx-auto"
                        />
                        <button
                          onClick={toggleMute}
                          className="absolute bottom-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition"
                        >
                          {muted ? (
                            <HiVolumeOff size={20} />
                          ) : (
                            <HiVolumeUp size={20} />
                          )}
                        </button>
                      </div>
                    </>
                  ) : (
                    <ImageMagnifier
                      src={mediaUrl}
                      width={`100%`}
                      height={`100%`}
                      magnifierHeight={400}
                      magnifierWidth={400}
                      zoomLevel={2}
                      alt={`media-${index}`}
                      className="h- [22rem] lg:h- [40rem] w-full object-cover"
                    />
                  )}
                </div>
              );
            })}

            {/* Navigator */}
            <div>
              <button
                onClick={() => slider1.current?.prev()}
                className="absolute top-1/2 left-0 -translate-y-1/2 py-1 px-0.5 bg-black bg-opacity-50 hover:bg-opacity-75 dark:bg-black dark:bg-opacity-50 dark:hover:bg-opacity-75 transition-colors duration-300 rounded-r"
              >
                <MdOutlineArrowBackIosNew className="text-xl md:text-xl lg:text-2xl text-white" />
              </button>

              <button
                onClick={() => slider1.current?.next()}
                className="absolute top-1/2 right-0 -translate-y-1/2 py-1 px-0.5 bg-black bg-opacity-50 hover:bg-opacity-75 dark:bg-black dark:bg-opacity-50 dark:hover:bg-opacity-75 transition-colors duration-300 rounded-l"
              >
                <MdArrowForwardIos className="text-xl md:text-xl lg:text-2xl text-white" />
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-center text-gray-500 dark:text-gray-400 font-medium py-4">
              We are sorry, but there are no media!
            </p>
          </div>
        )}
      </div>

      {/* bottom gallery */}
      <div className="relative mt-[5px] lg:mt-[10px]">
        {product?.images?.length > 0 ? (
          <div ref={sliderRefTwo} className="keen-slider w-full">
            {product.images.map((mediaUrl, index) => {
              const isVideo = /\.(mp4|webm|ogg)$/i.test(mediaUrl);
              return (
                <div
                  key={index}
                  className="keen-slider__slide w-full mx-auto flex justify-center"
                >
                  {isVideo ? (
                    <div className="videoWrapper relative">
                      <video
                        src={mediaUrl}
                        // controls
                        // autoPlay
                        // loop
                        // playsInline
                        muted
                        disablePictureInPicture
                        controlsList="nodownload nofullscreen noremoteplayback"
                        className={`w-full h-[130px] object-cover rounded border transition-all duration-300 ${
                          currentIndex === index
                            ? "border-red-500"
                            : "border-transparent"
                        } hover:cursor-pointer`}
                        onClick={() => handleImageSelect(index)}
                      />
                      {/* icon */}
                      <FaRegPlayCircle className="rounded-full h-16 lg:w-20 w-16 lg:h-20 text-black absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"/>
                    </div>
                  ) : (
                    <LazyLoadImage
                      src={mediaUrl}
                      alt={`media-${index}`}
                      effect="blur"
                      className={`h-[134px] object-cover rounded border transition-all duration-300 ${
                        currentIndex === index
                          ? "border-red-500"
                          : "border-transparent"
                      } hover:cursor-pointer`}
                      onClick={() => handleImageSelect(index)}
                    />
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-4">
            {/* <p className="text-gray-500 dark:text-gray-400 font-medium">
              We are sorry, but there are no media!
            </p> */}
          </div>
        )}

        {product?.images?.length > 4 && (
          <>
            <button
              onClick={() => slider2.current?.prev()}
              aria-label="Previous Slide"
              className="absolute top-1/2 -translate-y-1/2 left-0 py-1 px-1.5 bg-black/50 hover:bg-black/70 dark:bg-black/50 dark:hover:bg-black/70 transition rounded-r"
            >
              <MdOutlineArrowBackIosNew className="text-white text-lg md:text-xl" />
            </button>

            <button
              onClick={() => slider2.current?.next()}
              aria-label="Next Slide"
              className="absolute top-1/2 -translate-y-1/2 right-0 py-1 px-1.5 bg-black/50 hover:bg-black/70 dark:bg-black/50 dark:hover:bg-black/70 transition rounded-l"
            >
              <MdArrowForwardIos className="text-white text-lg md:text-xl" />
            </button>
          </>
        )}
      </div>

      {/* How to order a product video */}
      {/* <Link
        to="https://www.youtube.com/watch?v=FXflfh5jdIc"
        target="_blank"
        className="font-dynamic text-[15px] font-medium text-center bg-gray-200 dark:bg-gray-800 text-light dark:text-dark hover:bg-red-500 dark:hover:bg-red-600 hover:text-white dark:hover:text-white transition-colors duration-300 w-full h-10 lg:h-12 rounded mt-2.5 flex justify-center items-center"
      >
        {t("productDetails.howToOrder")}
      </Link> */}
    </div>
  );
};

export default ProductDetailsImagesSlide;
