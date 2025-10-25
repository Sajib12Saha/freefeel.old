import { Link } from "react-router-dom";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SlideUp } from "../../../animation/animation";
import "./Two.css";

const ProductCardTwo = ({ product, index }) => {
  // console.log(product);

  const [imageUrl, setImageUrl] = useState("");
  const [preloadedImages, setPreloadedImages] = useState({});

  useEffect(() => {
    if (product?.images?.length) {
      const img1 = new Image();
      const img2 = new Image();

      img1.src = product.images[0];
      img2.src = product.images[1] || product.images[0];

      setPreloadedImages({
        first: img1.src,
        second: img2.src,
      });

      // Default to first image
      setImageUrl(img1.src);
    }
  }, [product]);

  const handleShowImage = (productId) => {
    if (productId === product?._id) {
      setImageUrl(preloadedImages.second);
    }
  };

  const handleResetImage = () => {
    setImageUrl(preloadedImages.first);
  };


  const delay = index * 0.2;
  const discountedPrice =
    product?.regularPrice -
    product?.regularPrice * product?.discountPercentage * 0.01;

  return (
    <motion.div
      variants={SlideUp(delay)}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      className="relative w-full rounded-md text-light dark:text-dark"
    >
      <div className="card-wrapper">
        <Link to={`/product-details/${product?.productUrl}`}>
          {/* Product Image */}
          <button
            onMouseEnter={() => handleShowImage(product?._id)}
            onMouseLeave={handleResetImage}
            className=" group relative overflow-hidden cardImg"
          >
            <LazyLoadImage
              effect="blur"
              delayTime={300}
              src={imageUrl}
              className="w-full"
              alt={product?.title}
            />
          </button>

          {/* badge */}
          <div className="absolute top-0 flex">
            {product?.productType === "New Arrivals" && (
              <span className="bg-red-600 text-white w-auto px-2 py-1 text-[15px] font-primary font-medium text-center">
                New
              </span>
            )}
            {product?.productType === "Most Popular" && (
              <span className="bg-emerald-500 text-white w-auto px-2 py-1 text-[15px] font-primary font-medium text-center">
                Popular
              </span>
            )}
            {product?.discountPercentage > 0 && (
              <span className="bg-black text-white w-auto px-2 py-1 text-[15px] font-primary font-medium text-center">
                {product?.discountPercentage}%
              </span>
            )}
          </div>
          {/* product info */}
          <div>
            <p className="text-sm text-center lg:text-left font-primary font-normal text-black dark:text-gray-300">
              {product?.title}
            </p>

            <div className="flex justify-center lg:justify-start items-center">
              <span className="text-sm font-primary font-extralight text-center text-[#998a8a] dark:text-gray-400">
                Style No: {product?.styleNumber}
              </span>
            </div>

            <div className="flex justify-center lg:justify-start items-center gap-2.5">
              {product?.discountPercentage > 0 && (
                <div className="line-through">
                  <span className="text-sm font-primary font-light text-[#998a8a] dark:text-gray-300 text-center">
                    ৳<span>{product?.regularPrice}</span>
                  </span>
                </div>
              )}
              <div>
                <span className="text-sm font-primary font-bold text-black dark:text-gray-200 text-center">
                  ৳
                  {product?.discountPercentage !== ""
                    ? discountedPrice
                    : product?.regularPrice}
                </span>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </motion.div>
  );
};

export default ProductCardTwo;
