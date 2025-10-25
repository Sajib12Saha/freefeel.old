import { BiCategory, BiSolidOffer } from "react-icons/bi";
import ActiveDashboardLink from "../../../../components/ActiveDashboardLink/ActiveDashboardLink";
import {
  MdContactSupport,
  MdOutlineFeaturedPlayList,
  MdOutlineLocalShipping,
  MdOutlineNotificationsActive,
  MdOutlineProductionQuantityLimits,
} from "react-icons/md";
import { FiChevronDown, FiShoppingBag } from "react-icons/fi";
import { LiaSlidersHSolid } from "react-icons/lia";
import {
  TbCreditCardRefund,
  TbPhotoSquareRounded,
  TbTruckDelivery,
} from "react-icons/tb";
import { CiDiscount1 } from "react-icons/ci";
import { IoMdVideocam } from "react-icons/io";
import { GrServices, GrUserSettings } from "react-icons/gr";
import Loader from "../../../../components/Loader/Loader";
import { SiGnuprivacyguard } from "react-icons/si";
import { GiPapers } from "react-icons/gi";
import { FaRegUser, FaShop, FaUserShield } from "react-icons/fa6";
import {
  IoAnalyticsSharp,
  IoSettingsOutline,
  IoShareSocial,
} from "react-icons/io5";
import { BsCash } from "react-icons/bs";
import { Link } from "react-router-dom";
import { useState } from "react";
import profileImg from "../../../../assets/profile/Profile.png";
import { HiUserGroup } from "react-icons/hi";
import { FaUser } from "react-icons/fa";
import "./DashboardSidebar.css";

const DashboardSidebar = ({ handleSidebar }) => {
  // Mock user data
const profileData = {
  name: "John Doe",
  imageUrl: profileImg,
  components: [
    "/dashboard/products",
    "/dashboard/all-order",
    "/dashboard/admin-list",
    "/dashboard/employee-list",
    "/dashboard/customer-list",
    "/dashboard/categories",
    "/dashboard/top-banners",
    "/dashboard/second-banners",
    "/dashboard/analytics",
    "/dashboard/file-upload",
    "/dashboard/notifications",
    "/dashboard/promo-codes",
    "/dashboard/contact-info",
    "/dashboard/features",
    "/dashboard/delivery-charge",
    "/dashboard/discount-offer",
    "/dashboard/video-player",
    "/dashboard/social-media",
    "/dashboard/settings",
    "/dashboard/about-us",
    "/dashboard/privacy-policy",
    "/dashboard/shipping-policy",
    "/dashboard/refund-policy",
    "/dashboard/payment-policy",
    "/dashboard/terms-of-service",
    "/dashboard/intellectual-property",
    "/dashboard/profile",
  ],
};

  // MOCK: remove useAdmin/useEmployee
  const isAdmin = true; // change to false to test non-admin view
  const isAdminLoading = false;
  const isEmployee = true; // mock employee
  const isEmployeeLoading = false;

  const [showPolicyPages, setShowPolicyPages] = useState(false);
  const availableRoutes = profileData?.components || [];

  const sidebarLinks = [
    { to: "/dashboard/products", Icon: MdOutlineProductionQuantityLimits, label: "Products" },
    { to: "/dashboard/all-order", Icon: FiShoppingBag, label: "All Order" },
    { to: "/dashboard/admin-list", Icon: FaUserShield, label: "Admin List" },
    { to: "/dashboard/employee-list", Icon: GrUserSettings, label: "Employee List" },
    { to: "/dashboard/customer-list", Icon: FaRegUser, label: "Customer List" },
    { to: "/dashboard/categories", Icon: BiCategory, label: "Categories" },
    { to: "/dashboard/top-banners", Icon: LiaSlidersHSolid, label: "Top Banners" },
    { to: "/dashboard/second-banners", Icon: LiaSlidersHSolid, label: "Second Banners" },
    { to: "/dashboard/analytics", Icon: IoAnalyticsSharp, label: "Analytics" },
    { to: "/dashboard/file-upload", Icon: TbPhotoSquareRounded, label: "Gallery" },
    { to: "/dashboard/notifications", Icon: MdOutlineNotificationsActive, label: "Notifications" },
    { to: "/dashboard/promo-codes", Icon: BiSolidOffer, label: "Promo Codes" },
    { to: "/dashboard/contact-info", Icon: MdContactSupport, label: "Contact Info" },
    { to: "/dashboard/features", Icon: MdOutlineFeaturedPlayList, label: "Features" },
    { to: "/dashboard/delivery-charge", Icon: TbTruckDelivery, label: "Delivery Charge" },
    { to: "/dashboard/discount-offer", Icon: CiDiscount1, label: "Discount Offer" },
    { to: "/dashboard/video-player", Icon: IoMdVideocam, label: "Video Player" },
    { to: "/dashboard/social-media", Icon: IoShareSocial, label: "Social Media" },
    { to: "/dashboard/settings", Icon: IoSettingsOutline, label: "Settings" },
  ];

  const policyLinks = [
    { to: "/dashboard/about-us", Icon: FaShop, label: "About Us" },
    { to: "/dashboard/privacy-policy", Icon: SiGnuprivacyguard, label: "Privacy Policy" },
    { to: "/dashboard/shipping-policy", Icon: MdOutlineLocalShipping, label: "Shipping Policy" },
    { to: "/dashboard/refund-policy", Icon: TbCreditCardRefund, label: "Refund Policy" },
    { to: "/dashboard/payment-policy", Icon: BsCash, label: "Payment Policy" },
    { to: "/dashboard/terms-of-service", Icon: GrServices, label: "Terms Of Service" },
    { to: "/dashboard/intellectual-property", Icon: GiPapers, label: "Intellectual Property" },
  ];

  if (isAdminLoading || isEmployeeLoading) {
    return <Loader />;
  }

  return (
    <div className="overflow-y-scroll h-screen">
      <div className="w-full h-full border-r border-gray-300 dark:border-gray-600">
        <div className="h-full overflow-y-auto px-2.5 pb-16">
          <ul>
            {sidebarLinks
              ?.filter((link) => availableRoutes?.includes(link?.to))
              ?.map((link, index) => (
                <li key={index} onClick={handleSidebar}>
                  <ActiveDashboardLink to={link?.to} Icon={link?.Icon}>
                    {link?.label}
                  </ActiveDashboardLink>
                </li>
              ))}

            {isAdmin && (
              <li className="bg-light dark:bg-dark text-[15px] font-primary text-medium p-2.5 flex items-center gap-2.5 hover:text-blue-500 transition-colors duration-300 rounded">
                <button
                  onClick={() => setShowPolicyPages(!showPolicyPages)}
                  className="w-full h-full text-start flex justify-between items-center gap-1"
                >
                  Policy Pages{" "}
                  <FiChevronDown
                    className={`w-4 h-4 ${showPolicyPages ? "transform rotate-180" : ""}`}
                  />
                </button>
              </li>
            )}

            {showPolicyPages &&
              policyLinks
                ?.filter((link) => availableRoutes?.includes(link?.to))
                ?.map((link) => (
                  <li key={link?.to} onClick={handleSidebar}>
                    <ActiveDashboardLink to={link?.to} Icon={link?.Icon}>
                      {link?.label}
                    </ActiveDashboardLink>
                  </li>
                ))}

            <li>
              <Link
                to="/dashboard/profile"
                className="text-[15px] font-primary text-medium p-2.5 flex items-start gap-2.5 hover:text-blue-500 transition-colors duration-300"
              >
                <img
                  src={profileData?.imageUrl}
                  className="w-5 h-5 rounded-full object-cover"
                  alt={profileData?.name}
                />
                <div className="flex justify-end gap-2 flex-wrap ">
                  <span className="text-nowrap">{profileData?.name}</span>
                  {isAdmin ? (
                    <span className="inline-flex items-center gap-1 px-3 py-0.5 text-xs font-semibold text-white bg-rose-500 rounded-full shadow-sm">
                      <FaUserShield className="text-sm" /> Admin
                    </span>
                  ) : isEmployee ? (
                    <span className="inline-flex items-center gap-1 px-3 py-0.5 text-xs font-semibold text-white bg-blue-500 rounded-full shadow-sm">
                      <HiUserGroup className="text-sm" /> Employee
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-3 py-0.5 text-xs font-semibold text-white bg-emerald-600 rounded-full shadow-sm">
                      <FaUser className="text-sm" /> User
                    </span>
                  )}
                </div>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DashboardSidebar;
