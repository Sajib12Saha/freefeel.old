import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { LuMessageSquareText } from "react-icons/lu";
import { TbDeviceMobileMessage } from "react-icons/tb";
import { useLocation, useNavigate } from "react-router-dom";

//  Import public Axios instance
import useAxiosPublic from "../../hooks/useAxiosPublic/useAxiosPublic";
import { useTranslation } from "../../hooks/useTranslation/useTranslation";
import { useNotify } from "../../hooks/NotificationProvider/NotificationProvider";

const OtpVerification = () => {
  const { t } = useTranslation();

  const { register, handleSubmit } = useForm();
  const axiosPublic = useAxiosPublic();
  const location = useLocation();
  const navigate = useNavigate();

  const [phone, setPhone] = useState(null);
  const [orderInfo, setOrderInfo] = useState(null);
  const [formData, setFormData] = useState(null);

  const [countdown, setCountdown] = useState(60);
  const [isLoading, setIsLoading] = useState(false);
  const { notify } = useNotify();

  // Load data from location.state or localStorage
  useEffect(() => {
    if (location.state?.phone && location.state?.formData) {
      setPhone(location.state.phone);
      setOrderInfo(location.state.orderInfo);
      setFormData(location.state.formData);

      // Save to localStorage for reload fallback
      localStorage.setItem(
        "orderData",
        JSON.stringify({
          phone: location.state.phone,
          orderInfo: location.state.orderInfo,
          formData: location.state.formData,
        })
      );
    } else {
      // fallback to localStorage if reload or direct access
      const saved = localStorage.getItem("orderData");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setPhone(parsed.phone);
          setOrderInfo(parsed.orderInfo);
          setFormData(parsed.formData);
        } catch {
          notify("error", "Failed to load saved order data.");
          navigate("/checkout"); // fallback redirect
        }
      } else {
        notify("warning", "No order data found. Please start again.");
        navigate("/checkout"); // fallback redirect
      }
    }
  }, [location.state, navigate]);

  //  Countdown logic
  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown > 0]);

  //  Handle OTP verification
 //  Handle OTP verification
const onSubmit = async (data) => {
  if (!data.otp || !phone) {
    notify("error","OTP or phone number is missing.");
    return;
  }
  if (data.otp ==='') {
    notify("warning","OTP required.");
    return;
  }

  setIsLoading(true);
  try {
    const verifyRes = await axiosPublic.post("/verify-otp", {
      phone,
      otp: data.otp,
    });

    notify("success", verifyRes.data?.message || "OTP verified!");

    // Update orderInfo state and localStorage
    const updatedOrderInfo = { ...orderInfo, otpStatus: true }; // <-- mark OTP verified
    setOrderInfo(updatedOrderInfo);

    const saved = localStorage.getItem("orderData");
    if (saved) {
      const parsed = JSON.parse(saved);
      parsed.orderInfo = updatedOrderInfo;
      localStorage.setItem("orderData", JSON.stringify(parsed));
    }

    // Pass the updated orderInfo to the next page
    navigate("/payment-method", {
      state: {
        orderInfo: updatedOrderInfo,
        formData,
        phone,
      },
    });
  } catch (err) {
    notify("error",
      err?.response?.data?.error || "OTP verification or order failed"
    );
  } finally {
    setIsLoading(false);
  }
};


  //  Resend OTP
  const handleResend = async () => {
    if (!phone) {
      notify("error", "Phone number is missing.");
      return;
    }

    try {
      await axiosPublic.post("/send-otp", { phone });

      notify("success", "OTP resent successfully");
      setCountdown(60);
    } catch (err) {
      notify("error", "Failed to resend OTP", err);
    }
  };

  // debug
  //   useEffect(() => {
  //   console.log({ phone, orderInfo, formData });
  // }, [phone, orderInfo, formData]);

  return (
    <div className="bg-gray-100 dark:bg-dark text-light dark:text-dark min-h-screen">
      <Helmet>
        <title>FreeFeel | Verify Your Phone</title>
      </Helmet>

      <div className="w-full max-w-xl mx-auto px-4 py-10">
        {/*  Title & Icon */}
        <div className="flex flex-col justify-center items-center gap-2 mb-6 px-4 text-center">
          <TbDeviceMobileMessage className="text-6xl" />
          <h1 className="text-2xl font-bold font-primary">{t("otp.otpIns")}</h1>
          <p className="text-sm text-gray-700 dark:text-gray-300 font-primary">
            {t("otp.otpSnt")} {phone}
          </p>
        </div>

        {/* OTP Input Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="relative">
            <input
              {...register("otp", { required: true })}
              type="password"
              inputMode="numeric"
              maxLength={4}
              placeholder={t("otp.otpPlc")}
              className="w-full h-12 rounded pl-14 pr-4 bg-gray-200 dark:bg-gray-800 placeholder:opacity-60 text-light dark:text-dark text-base font-medium font-primary focus:outline-none"
            />
            <div className="absolute top-0 left-0 bg-black dark:bg-black w-12 h-12 flex justify-center items-center rounded-l">
              <LuMessageSquareText className="text-2xl text-white" />
            </div>
          </div>

          {/*  Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 bg-black text-white text-lg font-semibold hover:bg-green-600 dark:hover:bg-green-600 rounded  transition-all duration-300"
          >
            {isLoading ? t("otp.otpBtn2") : t("otp.otpBtn1")}
          </button>
        </form>

        {/*  Resend Section */}
        <div className="mt-4 text-center text-sm">
          {countdown > 0 ? (
            <p className="text-gray-500">
              {t("otp.Rsnd1")} {countdown}s
            </p>
          ) : (
            <button
              onClick={handleResend}
              disabled={isLoading}
              className="text-red-500 hover:underline"
            >
              {t("otp.Rsnd2")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OtpVerification;
