import { Helmet } from "react-helmet-async";
import "react-lazy-load-image-component/src/effects/blur.css";
import EditSlide from "../../../../_components/edit_slide/EditSlide";
import Banner from "../../../HomePage/HomeSections/TopBanner/TopBanner";

const Banners = () => {


  return (
    <div className="w-full h-full relative">
      <Helmet>
        <title>FreeFeel | Dashboard - All Banners</title>
        <meta name="description" content="Explore all banners on the FreeFeel Dashboard." />
      </Helmet>
      <div>
        {/* Time Zone code  */}
        <EditSlide></EditSlide>
        <Banner></Banner>
      </div>
    </div>
  );
};

export default Banners;
