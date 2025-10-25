import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FaCircleUser } from "react-icons/fa6";
import { IoEye, IoEyeOff } from "react-icons/io5";
import { MdOutlineEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { Link, useLocation, useNavigate } from "react-router-dom";
import GoogleSignUp from "../GoogleSignUp/GoogleSignUp";
import FacebookSignUp from "../FacebookSignUp/FacebookSignUp";
import { CgSpinner } from "react-icons/cg";
import { useTranslation } from "../../../hooks/useTranslation/useTranslation";
import { Helmet } from "react-helmet-async";
import BlurText from "../../../animation/BlurText";
import { motion } from "framer-motion";
import { useNotify } from "../../../hooks/NotificationProvider/NotificationProvider";

const EmailSignIn = () => {
  const [showPass, setShowPass] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const { notify } = useNotify();

  const from = location.state?.from?.pathname || "/";

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm();

  // Prefill email/password if "Remember Me" was previously checked
  useEffect(() => {
    const rememberedEmail = localStorage.getItem("rememberedEmail");
    const rememberedPassword = localStorage.getItem("rememberedPassword");

    if (rememberedEmail && rememberedPassword) {
      reset({ email: rememberedEmail, password: rememberedPassword });
    }
  }, [reset]);

  const mockEmailSignIn = async (email, password) => {
    // Simulate delay
    await new Promise((res) => setTimeout(res, 1000));

    // Mock login logic
    if (email === "test@example.com" && password === "password123") {
      return { user: { email, emailVerified: true } };
    } else {
      const error = new Error("Invalid credentials");
      error.code = "auth/wrong-password";
      throw error;
    }
  };

  const mockEmailVerification = async (user) => {
    console.log("Mock email verification sent to", user.email);
    return true;
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const res = await mockEmailSignIn(data.email, data.password);
      const user = res?.user;

      if (!user?.emailVerified) {
        await mockEmailVerification(user);
        notify(
          "warning",
          "Your email is not verified. We've sent a verification link."
        );
        return;
      }

      if (data.remember) {
        localStorage.setItem("rememberedEmail", data.email);
        localStorage.setItem("rememberedPassword", data.password);
      } else {
        localStorage.removeItem("rememberedEmail");
        localStorage.removeItem("rememberedPassword");
      }

      notify("success", "Login successful!");
      navigate(from, { replace: true });
    } catch (error) {
      console.error("Login Error:", error);

      switch (error.code) {
        case "auth/invalid-email":
          notify("error", "Invalid email format.");
          break;
        case "auth/user-not-found":
          notify(
            "error",
            "No account found with this email. Please sign up first."
          );
          navigate("/sign-up-with-email-address");
          break;
        case "auth/wrong-password":
          notify("error", "Incorrect password. Please try again.");
          break;
        default:
          notify("error", "Login failed. Please try again later.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 dark:bg-dark text-light dark:text-dark">
      <Helmet>
        <title>FreeFeel | Sign In</title>
      </Helmet>
      <div className="w-full h-full lg:max-w-2xl lg:mx-auto px-2.5 lg:px-0 py-10 lg:py-5 2xl:py-10">
        <div className="flex flex-col justify-center items-center gap-2.5 mb-5">
          <FaCircleUser className="text-7xl"></FaCircleUser>
          <h1 className="text-2xl font-bold">{t("emailSignIn.title")}</h1>
        </div>

        <div>
          {/* social login */}
          <div className="flex gap-x-4 justify-center items-center">
            <GoogleSignUp btnTxt={t("googleSignUp.buttonText")} />
            <FacebookSignUp btnTxt={t("fbSignUp.buttonText")} />
          </div>

          {/* divider */}
          <div className="tittle flex justify-center items-center gap-5 mb-8">
            <motion.div
              className="tittleLine h-[2px] w-full bg-red-500"
              initial={{ x: "-100%", opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
            />
            <BlurText
              text={"or"}
              delay={150}
              animateBy="words"
              direction="bottom"
              className="text-xl md:text-2xl lg:text-3xl font-bold"
            />
            <motion.div
              className="tittleLine h-[2px] w-full bg-red-500"
              initial={{ x: "100%", opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
            />
          </div>

          {/* email login */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-3">
            <div className="relative w-full h-full">
              <input
                {...register("email", {
                  required: "Email Address is required",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Invalid email address",
                  },
                })}
                type="email"
                placeholder={t("emailSignIn.emailPlaceholder")}
                className="w-full h-12 rounded pl-14 bg-gray-200 dark:bg-gray-800 text-light dark:text-dark text-base font-medium focus:outline-none"
                aria-invalid={errors.email ? "true" : "false"}
              />
              <div className="absolute top-0 left-0 bg-black dark:bg-black w-12 h-12 flex justify-center items-center rounded-l">
                <MdOutlineEmail className="text-2xl lg:text-3xl text-gray-200 dark:text-gray-800" />
              </div>
              {errors.email && (
                <p role="alert" className="text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="relative w-full h-full">
              <input
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                type={showPass ? "text" : "password"}
                placeholder={t("emailSignIn.passwordPlaceholder")}
                className="w-full h-12 rounded pl-14 bg-gray-200 dark:bg-gray-800 text-light dark:text-dark text-base font-medium focus:outline-none"
                aria-invalid={errors.password ? "true" : "false"}
              />
              <div className="absolute top-0 left-0 bg-black dark:bg-black w-12 h-12 flex justify-center items-center rounded-l">
                <RiLockPasswordFill className="text-2xl lg:text-3xl text-gray-200 dark:text-gray-800" />
              </div>
              <span
                onClick={() => setShowPass(!showPass)}
                className="text-2xl text-black absolute top-3.5 right-2.5 cursor-pointer"
              >
                {showPass ? <IoEye /> : <IoEyeOff />}
              </span>
              {errors.password && (
                <p role="alert" className="text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="relative flex items-center gap-2">
                <input
                  type="checkbox"
                  id="remember"
                  {...register("remember")}
                  className="w-4 h-4 hover:cursor-pointer"
                />
                <label
                  htmlFor="remember"
                  className="text-[15px] font-medium font-dynamic"
                >
                  {t("emailSignIn.rememberMe")}
                </label>
              </div>

              <Link
                to="/forgot-password"
                className="underline hover:text-red-500 transition-all ease-linear duration-300"
              >
                {t("emailSignIn.forgotPasswordPageNavigateInstruction")}
              </Link>
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded bg-black dark:bg-black text-white dark:text-white text-xl font-semibold flex justify-center items-center gap-2.5"
            >
              {isLoading && <CgSpinner size={24} className="animate-spin" />}
              <span>{t("emailSignIn.signInButton")}</span>
            </button>

            <p className="text-center lg:text-center text-[15px] font-medium">
              {t("emailSignIn.emailSignUpPageNavigateInstruction")}{" "}
              <Link
                to="/sign-up-with-email-address"
                className="underline text-blue-400"
              >
                {t("emailSignIn.clickHere")}
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EmailSignIn;
