import { BiMenuAltLeft } from "react-icons/bi";
import { IoIosMoon } from "react-icons/io";
import { IoSunnyOutline } from "react-icons/io5";
import { HiHome } from "react-icons/hi2";
import { Link } from "react-router-dom";
import useTheme from "../../../../hooks/useTheme/useTheme";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import Loader from "../../../../components/Loader/Loader";
import useWebsiteInfo from "../../../../hooks/useWebsiteInfo/useWebsiteInfo";
import useLanguage from "../../../../hooks/useLanguage/useLanguage";
import NotificationDropdown from "../../../../_components/NotificationDropdown.jsx";

const DashboardNavbar = ({ handleFullWidth, handleSidebar, isFullWidth }) => {
  const [theme, toggleTheme] = useTheme();

  // MOCK: replace useAdmin & useEmployee
  const isAdmin = false; // change to true to test admin view
  const isAdminLoading = false;
  const isEmployee = false; // mock employee
  const isEmployeeLoading = false;

  const { isWebsiteInfoLoading, websiteInfo } = useWebsiteInfo();
  const { language, setLanguage } = useLanguage();

  if (isAdminLoading || isEmployeeLoading || isWebsiteInfoLoading) {
    return (
      <div>
        <Loader />
      </div>
    );
  }

  return (
    <div className="w-full h-full border-b border-gray-300 dark:border-gray-600 flex items-center justify-between relative">
      {/* Logo Part - All Device */}
      <div
        className={
          isFullWidth
            ? "hidden"
            : "order-2 lg:order-1 lg:w-[17%] 2xl:w-[20%] h-16 lg:border-r border-dashed border-gray-300 dark:border-gray-600 flex justify-center items-center"
        }
      >
        <Link
          to={
            isAdmin
              ? "/dashboard/admin"
              : isEmployee
              ? "/dashboard/employee"
              : "/"
          }
        >
          <LazyLoadImage
            src={theme === "light" ? websiteInfo?.logoLight : websiteInfo?.logoDark}
            className="w-[80px] h-[40px] object-cover"
            effect="blur"
            alt="FreeFeel Logo"
          />
        </Link>
      </div>

      <div
        className={
          isFullWidth
            ? "order-1 lg:order-2 w-full px-2.5 lg:px-5 flex justify-between items-center"
            : "order-1 lg:order-2 lg:w-[83%] 2xl:w-[80%] px-2.5 lg:px-5 flex justify-between items-center"
        }
      >
        {/* Left side nav options - All Device */}
        <div className="h-16 flex items-center gap-5 lg:gap-3">
          <button onClick={handleFullWidth} className="hidden lg:block">
            <BiMenuAltLeft size={40} />
          </button>

          <button onClick={handleSidebar} className="lg:hidden">
            <BiMenuAltLeft size={30} />
          </button>

          <Link
            to="/"
            className="lg:flex justify-start items-center lg:gap-1.5 lg:py-1 lg:px-2.5 lg:bg-red-500 lg:hover:bg-red-600 transition-colors duration-300 text-black lg:text-white dark:text-white lg:rounded"
          >
            <HiHome size={28} className="lg:hidden" />
            <HiHome size={15} className="hidden lg:block" />
            <p className="hidden lg:flex text-[15px] font-primary font-medium">
              Home Page
            </p>
          </Link>
        </div>

        {/* Right side nav options - Large Device */}
        <div className="h-16 hidden lg:flex items-center gap-3 lg:gap-5 px-2.5 lg:px-5">
          <NotificationDropdown />
          <button onClick={toggleTheme}>
            {theme === "light" ? <IoIosMoon size={25} /> : <IoSunnyOutline size={25} />}
          </button>
        </div>
      </div>

      {/* Right side nav options - Small Device */}
      <div className="order-3 h-16 flex items-center gap-1.5 lg:gap-2.5 px-2.5 lg:px-5 lg:hidden">
        <NotificationDropdown />
        <button onClick={toggleTheme}>
          {theme === "light" ? <IoIosMoon size={25} /> : <IoSunnyOutline size={25} />}
        </button>
      </div>
    </div>
  );
};

export default DashboardNavbar;
