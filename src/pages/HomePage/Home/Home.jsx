import AllProducts from "../HomeSections/AllProducts/AllProducts";
import TopBanner from "../HomeSections/TopBanner/TopBanner";
import DiscountCode from "../HomeSections/DiscountCode/DiscountCode";
import MostPopularSlide from "../HomeSections/MostPopularSlide/MostPopularSlide";
import NewArrivalSlide from "../HomeSections/NewArrivalSlide/NewArrivalSlide";
import YoutubeAddVideo from "../HomeSections/YoutubeAddVideo/YoutubeAddVideo";
import FeaturesSection from "../HomeSections/FeaturesSection/FeaturesSection";
import { Helmet } from "react-helmet-async";
import PopularCategories from "../HomeSections/PopularCategories/PopularCategories";
// import SecondBanner from "../HomeSections/SecondBanner/SecondBanner";
import useWebsiteInfo from "../../../hooks/useWebsiteInfo/useWebsiteInfo";
import Loader from "../../../components/Loader/Loader";
import ReactGA from "react-ga4";
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
// import { useState } from "react";
// // import Fab from "@mui/material/Fab";
// // import AddIcon from "@mui/icons-material/Add";
// // import FacebookIcon from "@mui/icons-material/Facebook";
// // import WhatsAppIcon from "@mui/icons-material/WhatsApp";
// // import EmailIcon from "@mui/icons-material/Email";
import "./home.css";
import { FaFacebook, FaWhatsapp, FaFacebookMessenger } from "react-icons/fa";
import { MdMarkEmailUnread } from "react-icons/md";
import { BiSolidPhoneCall } from "react-icons/bi";

const Home = () => {
  const location = useLocation();
  // const [open, setOpen] = useState(false);
  useEffect(() => {
    // Initialize Google Analytics
    ReactGA.initialize(import.meta.env.VITE_REACT_APP_GA_MEASUREMENT_ID);

    ReactGA.send({
      hitType: "pageview",
      page: location.pathname,
      title: document.title,
    });

    ReactGA.event({
      category: "Page View",
      action: "Home Page",
    });
  }, [location.pathname]);

  const { websiteInfo, isWebsiteInfoLoading } = useWebsiteInfo();

  if (isWebsiteInfoLoading) {
    return (
      <div>
        <Loader />
      </div>
    );
  }
  if (localStorage.getItem("bkashSession")) {
    localStorage.removeItem("bkashSession");
  }
  if (localStorage.getItem("orderData")) {
    localStorage.removeItem("orderData");
  }

  // console.log("All Local Storage Data:", { ...localStorage });
  const sections = websiteInfo?.sections || [];

  return (
    <div>
      <Helmet>
        <title>FREEFEEL - LUXURY IN REACH, A FIT FOR EACH</title>
      </Helmet>
   
      {/* Dynamically Render Sections Based on `sections` Array */}
      {sections.includes("Top Banner") && <TopBanner />}
      {sections.includes("Categories") && <PopularCategories />}
      {sections.includes("All Products") && <AllProducts />}
      {sections.includes("New Arrival") && <NewArrivalSlide />}
      {sections.includes("Second Banner") && <TopBanner />}
      {sections.includes("Most Popular") && <MostPopularSlide />}
      {sections.includes("Video Ads") && <YoutubeAddVideo />}
      {sections.includes("Discount Offer") && <DiscountCode />}
      {sections.includes("Features") && <FeaturesSection />}
      {/* chat float btn */}
      <div className="fab-wrapper hidden lg:block">
        <input id="fabCheckbox" type="checkbox" className="fab-checkbox" />
        <label className="fab" htmlFor="fabCheckbox">
          <span className="fab-dots fab-dots-1"></span>
          <span className="fab-dots fab-dots-2"></span>
          <span className="fab-dots fab-dots-3"></span>
        </label>
        <div className="fab-wheel">
          <Link
            to={`https://m.me/${websiteInfo.facebook.split("/").pop()}`}
            target="_blank"
            className="fab-action fab-action-2"
          >
            <FaFacebookMessenger size={30} />
          </Link>
          <Link
            to={`tel:${websiteInfo.contactNumber}`}
            target="_blank"
            className="fab-action fab-action-1"
          >
            <BiSolidPhoneCall size={30} />
          </Link>
          <Link
            to={`https://wa.me/${websiteInfo?.whatsappNumber.replace(
              /\D/g,
              ""
            )}`}
            target="_blank"
            className="fab-action fab-action-3"
          >
            <FaWhatsapp size={30} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
