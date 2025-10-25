import { Link } from "react-router-dom";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import { useState } from "react";
import { SlideUp } from "../../../animation/animation";
import { motion } from "framer-motion";

const ProductCardThree = ({ product, index }) => {
  // State to manage the image preview on hover
  const [imageUrl, setImageUrl] = useState(product?.thumbnail);

  const delay = index * 0.2;

  // Calculate discounted price
  const discountedPrice =
    product?.regularPrice -
    product?.regularPrice * (product?.discountPercentage * 0.01);

  return (
    <motion.div
      variants={SlideUp(delay)}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      className="relative w-full h-full rounded-md text-light dark:text-dark"
    >
      {/* Product Image Wrapper with Hover Overlay */}
      <Link to={`/product-details/${product?.productUrl}`}>
        {/* .cardImg structure to match the two.css overlay effect */}
        <button className=" group relative overflow-hidden cardImg">
          <LazyLoadImage
            effect="blur"
            delayTime={300}
            src={imageUrl}
            className="w-full"
            alt={product?.title}
          />
        </button>
      </Link>

      {/* product info */}
      <div className="productInfo">
        {/* Product Title */}
        <Link to={`/product-details/${product?.productUrl}`}>
          <p className="text-[15px] font-primary font-medium text-center lg:text-left">
            {product?.title}
          </p>
        </Link>
        {/* Optional Style Number (Product Code) */}
        {product?.styleNumber && (
          <div className="text-gray-500 flex justify-center lg:justify-start items-center">
            <span className="text-sm font-primary font-extralight text-center">
              Code: {product?.styleNumber}
            </span>
          </div>
        )}
        {/* Price Section: Show discounted and regular price */}
        <div className="flex justify-center items-center lg:justify-start gap-2.5 mt-1">
          {/* If discount exists, show old price with line-through */}
          {product?.discountPercentage > 0 && (
            <div className="line-through text-gray-500">
              <span className="text-lg font-primary font-bold text-center">
                ৳{product?.regularPrice}
              </span>
            </div>
          )}

          {/* Final price after discount */}
          <div>
            <span className="text-lg font-primary font-bold text-center">
              ৳
              {product?.discountPercentage
                ? discountedPrice.toFixed(0)
                : product?.regularPrice}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCardThree;
