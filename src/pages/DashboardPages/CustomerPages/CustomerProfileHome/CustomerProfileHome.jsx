import { FaCircleUser } from "react-icons/fa6";
import { useTranslation } from "../../../../hooks/useTranslation/useTranslation";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import profileImg from "../../../../assets/profile/Profile.png";

const CustomerProfileHome = () => {
  const { t } = useTranslation();

  // Mock user data
  const profileData = {
    name: "John Doe",
    imageUrl: profileImg,
  };

  return (
    <div className="px-5 md:px-10 lg:px-20 2xl:px-24 py-5 relative w-full h-full">
      <Helmet>
        <title>
          FreeFeel | Dashboard - {profileData?.name || "Your Name"}
        </title>
      </Helmet>

      <div className="flex flex-col justify-center items-center gap-2.5 mb-5 lg:mb-7 2xl:mb-10">
        {profileData?.imageUrl ? (
          <LazyLoadImage
            src={profileData?.imageUrl}
            alt={profileData?.name}
            effect="blur"
            className="w-[100px] h-[100px] object-cover rounded-full"
          />
        ) : (
          <FaCircleUser size={100} />
        )}

        <h1 className="text-2xl font-bold">{profileData?.name}</h1>
      </div>

      <div className="space-y-5">
        <Link
          to="/profile/customer-account-details"
          className="w-full h-12 rounded bg-black dark:bg-black text-white dark:text-white flex justify-center items-center font-dynamic text-[15px] font-medium"
        >
          {t("customerDashboard.accountDetails")}
        </Link>

        <Link
          to="/profile/saved-products-list"
          className="w-full h-12 rounded bg-black dark:bg-black text-white dark:text-white flex justify-center items-center font-dynamic text-[15px] font-medium"
        >
          {t("customerDashboard.saveProductList")}
        </Link>

        <Link
          to="/profile/order-history"
          className="w-full h-12 rounded bg-black dark:bg-black text-white dark:text-white flex justify-center items-center font-dynamic text-[15px] font-medium"
        >
          {t("customerDashboard.orderHistory")}
        </Link>

        <Link
          to="/profile/my-refer"
          className="w-full h-12 rounded bg-black dark:bg-black text-white dark:text-white flex justify-center items-center font-dynamic text-[15px] font-medium"
        >
          {t("customerDashboard.myRefer")}
        </Link>

        <Link
          to="/profile/your-points"
          className="w-full h-12 rounded bg-black dark:bg-black text-white dark:text-white flex justify-center items-center font-dynamic text-[15px] font-medium"
        >
          {t("customerDashboard.yourPoints")}
        </Link>
      </div>
    </div>
  );
};

export default CustomerProfileHome;
