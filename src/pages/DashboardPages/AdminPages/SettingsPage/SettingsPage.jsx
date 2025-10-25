import { FaRegEdit } from "react-icons/fa";
import UpdateSettings from "../UpdateSettings/UpdateSettings";
import { useState } from "react";
import useWebsiteInfo from "../../../../hooks/useWebsiteInfo/useWebsiteInfo";
import Loader from "../../../../components/Loader/Loader";
import { Helmet } from "react-helmet-async";
import { SiTemporal } from "react-icons/si";
import { HiTemplate } from "react-icons/hi";
import BlurText from "../../../../animation/BlurText";
import { motion } from "framer-motion";

const SettingsPage = () => {
  const [isUpdateInfo, setIsUpdateInfo] = useState("");

  const { websiteInfo, isWebsiteInfoLoading } = useWebsiteInfo();

  // Home page preview sections list
  const previewSections = [
    "All Products",
    "New Arrival",
    "Most Popular",
    "Top Banner",
    "Second Banner",
    "Categories",
    "Video Ads",
    "Discount Offer",
    "Features",
    // "Offer Ads",
  ];
  const colorPalette = [
    "bg-blue-600 hover:bg-blue-700",
    "bg-green-600 hover:bg-green-700",
    "bg-purple-600 hover:bg-purple-700",
    "bg-yellow-500 hover:bg-yellow-600 text-black",
    "bg-pink-600 hover:bg-pink-700",
    "bg-teal-600 hover:bg-teal-700",
    "bg-indigo-600 hover:bg-indigo-700",
  ];

  if (isWebsiteInfoLoading) {
    return (
      <div>
        <Loader></Loader>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative bg-gray-100 dark:bg-gray-800 rounded">
      <Helmet>
        <title>FreeFeel | Dashboard - Settings</title>
        <meta
          name="description"
          content="Explore settings on the FreeFeel Dashboard."
        />
      </Helmet>
      {isUpdateInfo ? (
        <div>
          <UpdateSettings
            isUpdateInfo={isUpdateInfo}
            setIsUpdateInfo={setIsUpdateInfo}
          ></UpdateSettings>
        </div>
      ) : (
        <>
          <div className="px-4 py-3 border-b border-dashed border-gray-300 dark:border-gray-600 flex justify-between items-center">
            <h3 className="font-primary text-lg font-medium">Settings</h3>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setIsUpdateInfo("Settings")}
                className="w-auto h-9 flex justify-center items-center gap-1.5 bg-blue-500 hover:bg-blue-600 transition-colors duration-300 px-2.5 rounded text-white dark:text-white"
              >
                <FaRegEdit size={16}></FaRegEdit>
                <span className="text-[15px] font-primary font-medium">
                  Update
                </span>
              </button>
            </div>
          </div>

          <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5 space-y-5">
            <div className="bg-white dark:bg-black rounded-lg shadow p-5 flex justify-around items-center flex-wrap gap-5">
              <div>
                <p className="font-primary text-lg font-medium mb-2.5 text-center">
                  Logo Light
                </p>
                <div className="w-[200px] h-[100px]">
                  <img
                    src={websiteInfo?.logoLight}
                    alt="Selected"
                    className="w-full h-full object-cover rounded"
                  />
                </div>
              </div>
              <div>
                <p className="font-primary text-lg font-medium mb-2.5 text-center">
                  Logo Dark
                </p>
                <div className="w-[200px] h-[100px]">
                  <img
                    src={websiteInfo?.logoDark}
                    alt="Selected"
                    className="w-full h-full object-cover rounded"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-black rounded-lg shadow p-5 flex flex-col items-start">
              {/* Section Title */}
              <div className="tittle flex justify-center items-center gap-5 mb-8 w-full">
                <motion.div
                  className="tittleLine h-[3px] w-full mt-1.5 bg-red-500"
                  initial={{ x: "-100%", opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
                />
                <BlurText
                  text={"Preview Sections"}
                  delay={150}
                  animateBy="words"
                  direction="top"
                  className="text-xl md:text-2xl lg:text-3xl font-bold"
                />
                <motion.div
                  className="tittleLine h-[3px] w-full mt-1.5 bg-red-500"
                  initial={{ x: "100%", opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
                />
              </div>
              {/* PREVIEW  */}
              <div className="preveiw_wrapper flex items-center justify-center w-full py-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 lg:gap-4 w-full">
                  {previewSections.map((section, index) => {
                    const isActive = websiteInfo?.sections?.includes(section);
                    const colorClass =
                      colorPalette[index % colorPalette.length]; // Loop through colors

                    return (
                      <div
                        key={index}
                        className="flex justify-start items-center gap-2.5"
                      >
                        <button
                          disabled
                          className={`flex w-full items-center gap-2 text-white font-medium px-5 py-6 rounded-lg transition ${
                            isActive ? colorClass : "bg-zinc-400 opacity-50"
                          } `}
                        >
                          {isActive ? (
                            <SiTemporal size={20} />
                          ) : (
                            <HiTemplate size={20} />
                          )}
                          <span className="font-primary text-[20px] font-medium text-nowrap">
                            {section}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default SettingsPage;
