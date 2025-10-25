import { FaFacebookMessenger, FaHome, FaMoon } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { BsCart3 } from "react-icons/bs";
import { FiSun } from "react-icons/fi";
import useTheme from "../../../hooks/useTheme/useTheme";
import ActiveBottomNavbar from "../../../components/ActiveBottomNavbar/ActiveBottomNavbar";
import { BiSolidPhoneCall } from "react-icons/bi";
import { useTranslation } from "../../../hooks/useTranslation/useTranslation";
import useWebsiteInfo from "../../../hooks/useWebsiteInfo/useWebsiteInfo";
import { Link } from "react-router-dom";
import Loader from "../../../components/Loader/Loader";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

const BottomNavbar = () => {
  const [theme, toggleTheme] = useTheme();
  const { t } = useTranslation();
  const { isWebsiteInfoLoading, websiteInfo } = useWebsiteInfo();
  const [isChatModal, setIsChatModal] = useState(false);

  // -------------------------
  // MOCK CART DATA
  const cartData = [
    { id: "cart-1", name: "Red T-Shirt", quantity: 1 },
    { id: "cart-2", name: "Blue Jeans", quantity: 2 },
  ];

  // MOCK WEBSITE INFO
  const mockWebsiteInfo = {
    contactNumber: "0123456789",
    whatsappNumber: "0123456789",
    facebook: "https://www.facebook.com/yourpage",
  };
  const website = websiteInfo || mockWebsiteInfo;

  if (isWebsiteInfoLoading) {
    return <Loader />;
  }

  return (
    <>
      <div className="relative w-full h-full">
        <div className="block lg:hidden fixed bottom-0 left-0 right-0 z-[10001] w-full h-auto bg-white dark:bg-black text-light dark:text-dark py-1.5">
          <div className="grid grid-cols-5 items-end">
            {/* chat/call */}
            <div className="bottom-fab-wrapper lg:hidden text-center z-50">
              <label
                className="hover:text-red-500 hover:dark:text-red-500"
                onClick={() => setIsChatModal(!isChatModal)}
                htmlFor="bottomFabCheckbox"
              >
                <BiSolidPhoneCall className="text-2xl text-center mx-auto text-nowrap" />
                <p className="text-sm mt-1">{t("bottomNavbar.chat")}</p>
              </label>
            </div>

            {/* cart */}
            <div className="relative">
              <ActiveBottomNavbar to="/shopping-cart" Icon={BsCart3}>
                {t("bottomNavbar.cart")}
              </ActiveBottomNavbar>

              {cartData?.length > 0 && (
                <span className="absolute -top-1 right-[30%] bg-green-500 text-white text-xs font-medium font-primary h-5 w-5 text-center leading-5 rounded-full pointer-events-none">
                  {cartData?.length}
                </span>
              )}
            </div>

            {/* home */}
            <ActiveBottomNavbar to="/" Icon={FaHome}>
              {t("bottomNavbar.home")}
            </ActiveBottomNavbar>

            {/* theme */}
            <button
              onClick={toggleTheme}
              className="flex flex-col justify-center items-center gap-0.5"
            >
              {theme === "dark" ? (
                <FiSun className="text-xl" />
              ) : (
                <FaMoon className="text-lg" />
              )}
              <p className="text-[15px]">{t("bottomNavbar.theme")}</p>
            </button>

            {/* profile (default to sign-in page) */}
            <Link
              to="/sign-in-with-email-address"
              className="flex flex-col justify-center items-center gap-0.5"
            >
              <CgProfile className="text-lg" />
              <p className="text-[15px]">{t("bottomNavbar.account")}</p>
            </Link>
          </div>
        </div>
      </div>

      {isChatModal && (
        <div
          onClick={() => setIsChatModal(false)}
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
          <div
            className="relative w-full max-w-sm pt-2 rounded-2xl bg-white dark:bg-gray-900 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsChatModal(false)}
              className="absolute right-0 top-0 p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-500"
            >
              <IoClose className="text-red-500 dark:text-red-400 font-bold text-3xl" />
            </button>

            {/* Contact Buttons */}
            <div className="px-6 py-9 flex flex-col gap-2">
              {website.contactNumber && (
                <Link
                  to={`tel:${website.contactNumber}`}
                  onClick={() => setIsChatModal(false)}
                  className="w-full rounded-md px-4 py-3 bg-gray-400 dark:bg-gray-400 flex items-center gap-2 text-gray-900 dark:text-gray-100"
                >
                  <BiSolidPhoneCall /> {t("bottomNavbar.call")}
                </Link>
              )}

              {website.whatsappNumber && (
                <Link
                  to={`https://wa.me/${website.whatsappNumber.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsChatModal(false)}
                  className="w-full rounded-md px-4 py-3 bg-green-400 dark:bg-green-600 flex items-center gap-2 text-gray-900 dark:text-gray-100"
                >
                  <FaWhatsapp /> {t("bottomNavbar.wpp")}
                </Link>
              )}

              {website.facebook && (
                <Link
                  to={`https://m.me/${website.facebook.split("/").pop()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsChatModal(false)}
                  className="w-full rounded-md px-4 py-3 bg-blue-400 dark:bg-blue-500 flex items-center gap-2 text-gray-900 dark:text-gray-100"
                >
                  <FaFacebookMessenger /> {t("bottomNavbar.msng")}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BottomNavbar;
