import ActiveSmallNav from "../../../components/ActiveSmallNav/ActiveSmallNav";
import useLanguage from "../../../hooks/useLanguage/useLanguage";
import { useTranslation } from "../../../hooks/useTranslation/useTranslation";
import Loader from "../../../components/Loader/Loader";
import { useState, useEffect } from "react";

const NavSidebar = ({ isNavSidebarOpen, setIsNavSidebarOpen }) => {
  const handleSidebar = () => setIsNavSidebarOpen(!isNavSidebarOpen);
  const { language } = useLanguage();
  const { t } = useTranslation();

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

  // Simulate API fetch
  useEffect(() => {
    setIsCategoriesLoading(true);
    setTimeout(() => {
      setCategories(mockCategories[language] || []);
      setIsCategoriesLoading(false);
    }, 200); // simulate loading delay
  }, [language]);

  return (
    <div
      className={`fixed top-[90px] bottom-[50px] left-0 z-[1000] h-auto overflow-hidden overflow-y-auto w-7/12 bg-white dark:bg-black text-base text-light dark:text-dark border-b border-gray-400 dark:border-gray-600 mb-1 py-2.5 shadow-lg transition-all ease-out duration-300 ${
        isNavSidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div>
        {/* Navigation Links */}
        <nav>
          <ul>
            <li
              onClick={handleSidebar}
              className="border-b border-gray-400 dark:border-gray-600 mb-1 py-2.5"
            >
              <ActiveSmallNav to="/">{t("navOptions.home")}</ActiveSmallNav>
            </li>

            {isCategoriesLoading ? (
              <li>
                <Loader />
              </li>
            ) : (
              categories.map((category) => (
                <li
                  key={category._id}
                  onClick={handleSidebar}
                  className="border-b border-gray-400 dark:border-gray-600 mb-1 py-2.5"
                >
                  <ActiveSmallNav to={`/category/${category.categoryUrl}`}>
                    {category.category}
                  </ActiveSmallNav>
                </li>
              ))
            )}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default NavSidebar;
