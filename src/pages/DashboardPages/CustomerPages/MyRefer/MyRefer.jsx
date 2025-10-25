import { Helmet } from "react-helmet-async";
import { MdOutlineClose } from "react-icons/md";
import { Link } from "react-router-dom";
import { useTranslation } from "../../../../hooks/useTranslation/useTranslation";
import useWebsiteInfo from "../../../../hooks/useWebsiteInfo/useWebsiteInfo";
import { useState } from "react";
import { useForm } from "react-hook-form";

import {
  TelegramShareButton,
  TelegramIcon,
  WhatsappShareButton,
  WhatsappIcon,
  EmailShareButton,
  EmailIcon,
  TwitterShareButton,
  TwitterIcon,
} from "react-share";
import { useNotify } from "../../../../hooks/NotificationProvider/NotificationProvider";

const MyRefer = () => {
  const { t } = useTranslation();
  const { isWebsiteInfoLoading, websiteInfo } = useWebsiteInfo();
  const [isLoading, setIsLoading] = useState(false);

  const [copied, setCopied] = useState(false);
  const { notify } = useNotify();
  const { register, formState: { errors }, handleSubmit, reset } = useForm();

  // Mock profile data
  const profileData = {
    uid: "12345",
    name: "John Doe",
    referralCode: "FREE123",
    referralCodeUsed: false,
  };

  const handleCopy = () => {
    if (!profileData?.referralCode) return;
    navigator.clipboard.writeText(profileData.referralCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const onSubmit = async (data) => {
console.log(data, "update")
  };

  const share = `${import.meta.env.VITE_BASE_URL}/sign-up-with-email-address?ref=${profileData.referralCode}`;

  return (
    <div className="px-5 md:px-10 lg:px-20 2xl:px-24 py-10 lg:py-5 relative w-full h-screen bg-light dark:bg-dark">
      <Helmet>
        <title>FreeFeel | My Refer - {profileData.name}</title>
      </Helmet>

      <Link to="/dashboard/profile" className="absolute right-2.5 top-2.5">
        <MdOutlineClose size={24} className="text-red-500" />
      </Link>

      <h1 className="text-2xl font-bold text-center font-dynamic mb-5 lg:mb-7 2xl:mb-10 select-none flex flex-col items-center justify-center gap-2.5">
        <span>{t("myRefer.yourReferCode")}:</span>
        <article className="flex items-center justify-center">
          <span className="text-red-500 font-primary border-y-2 border-l-2 border-r-0 border-black py-2.5 px-8">
            {profileData.referralCode}
          </span>

          {copied ? (
            <span className="text-dark bg-green-500 font-semibold border-2 border-green-500 py-2.5 w-32" role="alert" aria-live="polite">
              Copied!
            </span>
          ) : (
            <button
              className="text-dark bg-black font-semibold border-2 border-black py-2.5 w-32"
              onClick={handleCopy}
              role="alert"
              aria-live="polite"
            >
              Copy
            </button>
          )}
        </article>
      </h1>

      <h1 className="text-lg font-semibold text-center font-dynamic mb-5 lg:mb-7 2xl:mb-10">
        {t("myRefer.instructionOne")}{" "}
        <span className="text-red-500 font-primary">{websiteInfo?.referrerPoints}</span>{" "}
        {t("myRefer.instructionTwo")}
      </h1>

      <div className="mb-5 lg:mb-7 2xl:mb-10">
        {!profileData.referralCodeUsed ? (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-full max-w-lg mx-auto flex flex-col lg:flex-row items-center gap-4 lg:gap-0"
            noValidate
          >
            <div className="flex items-center -space-x-1 w-full mx-auto">
              <input
                id="referralCode"
                type="text"
                placeholder={t("myRefer.placeholder")}
                {...register("referralCode", { required: true })}
                aria-invalid={errors.referralCode ? "true" : "false"}
                className="
                  w-full h-12 bg-white dark:bg-black text-black dark:text-white
                  text-lg font-extralight font-primary
                  border border-gray-300 dark:border-gray-700
                  rounded-l-lg rounded-r-none
                  px-4 shadow-sm transition focus:outline-none focus:ring-0 focus:border-transparent
                "
              />

              <button
                type="submit"
                disabled={isLoading}
                className="
                  w-full lg:w-40 h-12 bg-black dark:bg-white text-white dark:text-black
                  text-lg font-extralight font-primary
                  rounded-lg rounded-l-none shadow-md
                  hover:bg-gray-900 dark:hover:bg-gray-100
                  transition disabled:opacity-50 disabled:cursor-not-allowed
                  flex items-center justify-center select-none
                "
              >
                {isLoading ? t("myRefer.apply2") : t("myRefer.apply")}
              </button>
            </div>

            {errors.referralCode && (
              <span role="alert" className="block mt-1 text-sm text-red-600 dark:text-red-400 font-semibold">
                {t("myRefer.referralCodeRequired")}
              </span>
            )}
          </form>
        ) : (
          <p className="text-center text-green-600 font-medium">{t("myRefer.alreadyUsed")}</p>
        )}
      </div>

      <div className="flex flex-col justify-start items-center gap-2.5">
        <h3 className="whitespace-nowrap font-dynamic text-base lg:text-lg font-medium">{t("myRefer.shareReferLink")}:</h3>

        <div className="w-full flex justify-center items-center gap-2.5">
          <WhatsappShareButton url={share}>
            <WhatsappIcon size={30} round />
          </WhatsappShareButton>

          <TelegramShareButton url={share}>
            <TelegramIcon size={30} round />
          </TelegramShareButton>

          <EmailShareButton url={share}>
            <EmailIcon size={30} round />
          </EmailShareButton>

          <TwitterShareButton url={share} hashtag="#FreeFeel #E-commerce">
            <TwitterIcon size={30} round />
          </TwitterShareButton>
        </div>
      </div>
    </div>
  );
};

export default MyRefer;
