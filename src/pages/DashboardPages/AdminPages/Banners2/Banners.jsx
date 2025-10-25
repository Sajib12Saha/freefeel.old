import { Helmet } from "react-helmet-async";
import "react-lazy-load-image-component/src/effects/blur.css";
import EditSlide2 from "../../../../_components/edit_slide2/EditSlide";
import Banner from "../../../HomePage/HomeSections/SecondBanner/SecondBanner";

const Banners = () => {


  return (
    <div className="w-full h-full relative">
      <Helmet>
        <title>FreeFeel | Dashboard - All Banners</title>
        <meta name="description" content="Explore all banners on the FreeFeel Dashboard." />
      </Helmet>
      <div>
        {/* Time Zone code  */}
        <EditSlide2></EditSlide2>
        <Banner></Banner>
      </div>
    </div>
  );
};

export default Banners;
