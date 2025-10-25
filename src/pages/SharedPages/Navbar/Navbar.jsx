import useTheme from "../../../hooks/useTheme/useTheme";
import { useState, useEffect } from "react";
import NavSidebar from "../NavSidebar/NavSidebar";
import ActiveLargeNav from "../../../components/ActiveLargeNav/ActiveLargeNav";
import { TiThMenu } from "react-icons/ti";
import { IoIosArrowBack } from "react-icons/io";
import useLanguage from "../../../hooks/useLanguage/useLanguage";
import { useTranslation } from "../../../hooks/useTranslation/useTranslation";
import Loader from "../../../components/Loader/Loader";
import useWebsiteInfo from "../../../hooks/useWebsiteInfo/useWebsiteInfo";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isNavSidebarOpen, setIsNavSidebarOpen] = useState(false);
  const [theme, toggleTheme] = useTheme();
  const { language, setLanguage } = useLanguage();
  const { t } = useTranslation();
  const { isWebsiteInfoLoading, websiteInfo } = useWebsiteInfo();

  // MOCK CATEGORIES
  const mockCategories = {
    eng: [
      { _id: "1", category: "Electronics", categoryUrl: "electronics" },
      { _id: "2", category: "Fashion", categoryUrl: "fashion" },
      { _id: "3", category: "Home & Kitchen", categoryUrl: "home-kitchen" },
      { _id: "4", category: "Sports", categoryUrl: "sports" },
    ],
    ban: [
      { _id: "1", category: "ইলেকট্রনিক্স", categoryUrl: "electronics" },
      { _id: "2", category: "ফ্যাশন", categoryUrl: "fashion" },
      { _id: "3", category: "হোম & কিচেন", categoryUrl: "home-kitchen" },
      { _id: "4", category: "খেলাধুলা", categoryUrl: "sports" },
    ],
  };

  const [categories, setCategories] = useState([]);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);

  useEffect(() => {
    setIsCategoriesLoading(true);
    setTimeout(() => {
      setCategories(mockCategories[language] || []);
      setIsCategoriesLoading(false);
    }, 200); // simulate loading delay
  }, [language]);

  if (isCategoriesLoading || isWebsiteInfoLoading) {
    return <Loader />;
  }

  return (
    <div className="bg-white dark:bg-black text-light dark:text-dark">
      <div className="w-full h-full max-w-[100%] sm:max-w-[640px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1280px] 2xl:max-w-[1536px] mx-auto px-2.5 lg:px-0 lg:pb-2.5">
        <div>
          {/* Logo Section */}
          <div className="relative flex justify-between lg:justify-center items-center lg:w-full lg:mb-3">
            <div className="lg:hidden flex justify-start items-center">
              <button onClick={() => setIsNavSidebarOpen(!isNavSidebarOpen)}>
                {isNavSidebarOpen ? (
                  <IoIosArrowBack
                    size={30}
                    className="text-red-500 dark:text-red-500 font-extrabold"
                  />
                ) : (
                  <TiThMenu size={25} className="text-light dark:text-dark" />
                )}
              </button>
            </div>

            <Link to="/">
              <img
                src={
                  theme === "light"
                    ? websiteInfo?.logoLight
                    : websiteInfo?.logoDark
                }
                className="w-[100px] h-[50px] 2xl:w-[120px] 2xl:h-[60px] object-cover my-2"
                alt="FreeFeel Logo"
              />
            </Link>

            <div className="flex justify-end items-center gap-4 lg:hidden ">
              <div>
                {language === "eng" ? (
                  <button
                    onClick={() => setLanguage("ban")}
                    className="flex justify-center items-center gap-0.5 bg-white text-black dark:bg-black dark:text-white border-2 border-black dark:border-white w-[22px] h-[22px] text-[10px] font-primary font-medium text-center"
                  >
                    বাং
                  </button>
                ) : (
                  <button
                    onClick={() => setLanguage("eng")}
                    className="flex justify-center items-center gap-0.5 bg-white text-black dark:bg-black dark:text-white border-2 border-black dark:border-white w-[22px] h-[22px] text-[10px] font-primary font-medium text-center"
                  >
                    EN
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Nav Options */}
          <nav className="hidden lg:block">
            <ul className="flex justify-center items-center gap-2.5">
              <li className="block">
                <ActiveLargeNav to="/">{t("navOptions.home")}</ActiveLargeNav>
              </li>

              {categories.map((category) => (
                <li
                  key={category._id}
                  className="pl-2.5 border-l border-red-950 block"
                >
                  <ActiveLargeNav to={`/category/${category.categoryUrl}`}>
                    {category.category}
                  </ActiveLargeNav>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <NavSidebar
        isNavSidebarOpen={isNavSidebarOpen}
        setIsNavSidebarOpen={setIsNavSidebarOpen}
      />
    </div>
  );
};

export default Navbar;
