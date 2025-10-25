import "keen-slider/keen-slider.min.css";
import "react-lazy-load-image-component/src/effects/blur.css";

import Slide_1 from "../../../../_components/slide_1/Slide_1";
import Slide_2 from "../../../../_components/slide_2/Slide_2";
import Slide_3 from "../../../../_components/slide_3/Slide_3";
import Slide_4 from "../../../../_components/slide_4/Slides_4";

import Banner1 from "../../../../assets/banner/banner-1.webp";
import Banner2 from "../../../../assets/banner/banner-2.webp";
import Banner3 from "../../../../assets/banner/banner-3.jpg";



const Banner = () => {
  // Mock data
const allBanners = [
    {
      _id: "1",
      layout: "layout-1",
      imageUrl: `${Banner1},${Banner2},${Banner3}`,
      title: "Slide 1 Title",
      categoryUrl: "electronics",
    },
    {
      _id: "2",
      layout: "layout-2",
      imageUrl: `${Banner3},${Banner1},${Banner2}`,
      title: "Slide 2 Title",
      categoryUrl: "fashion",
    },
    {
      _id: "3",
      layout: "layout-3",
      imageUrl: `${Banner2},${Banner3},${Banner1}`,
      title: "Slide 3 Title",
      categoryUrl: "home-decor",
    },
    {
      _id: "4",
      layout: "layout-4",
      imageUrl: `${Banner3},${Banner2},${Banner1}`,
      title: "Slide 4 Title",
      categoryUrl: "sports",
    },
  ];

  return (
    <div className="">
      {allBanners.map((banner) => (
        <div key={banner._id}>
          {banner.layout === "layout-1" && <Slide_1 banner={banner} />}
          {banner.layout === "layout-2" && <Slide_2 banner={banner} />}
          {banner.layout === "layout-3" && <Slide_3 banner={banner} />}
          {banner.layout === "layout-4" && <Slide_4 banner={banner} />}
        </div>
      ))}
    </div>
  );
};

export default Banner;
