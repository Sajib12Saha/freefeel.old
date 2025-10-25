import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaRegUser } from "react-icons/fa6";
import { IoEye, IoEyeOff } from "react-icons/io5";
import { MdOutlineEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { Link} from "react-router-dom";
import GoogleSignUp from "../GoogleSignUp/GoogleSignUp";
import FacebookSignUp from "../FacebookSignUp/FacebookSignUp";
import { CgSpinner } from "react-icons/cg";
import { Helmet } from "react-helmet-async";
import BlurText from "../../../animation/BlurText";
import { motion } from "framer-motion";

const EmailSignUp = () => {
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [isLoading, setIsLoading] = useState(false);



  const {
    register,
    formState: { errors },
    handleSubmit,
    watch,
  } = useForm();

  const onSubmit = async (data) => {
  console.log(data)
  };

  return (
    <div className="bg-gray-100 dark:bg-dark text-light dark:text-dark">
      <Helmet>
        <title>FreeFeel | Sign Up</title>
      </Helmet>
      <div className="w-full h-full lg:max-w-2xl lg:mx-auto px-2.5 lg:px-0 py-10 lg:py-5 2xl:py-10">
        <div className="flex justify-center items-center mb-5">
          <h1 className="text-2xl font-bold">{t("emailSignUp.title")}</h1>
        </div>

        {/* Social signup */}
        <div className="flex gap-x-4 justify-center items-center mb-5">
          <GoogleSignUp btnTxt={t("googleSignUp.buttonText2")} />
          <FacebookSignUp btnTxt={t("fbSignUp.buttonText2")} />
        </div>

        {/* Divider */}
        <div className="flex justify-center items-center gap-5 mb-8">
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

        {/* Email signup form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-3">
          {/* Name */}
          <div className="relative w-full h-full">
            <input
              {...register("name", { required: "Name is required" })}
              type="text"
              placeholder={t("emailSignUp.namePlaceholder")}
              className="w-full h-12 rounded pl-14 bg-gray-200 dark:bg-gray-800 text-light dark:text-dark text-base font-medium focus:outline-none"
              aria-invalid={errors.name ? "true" : "false"}
            />
            <div className="absolute top-0 left-0 bg-black dark:bg-black w-12 h-12 flex justify-center items-center rounded-l">
              <FaRegUser className="text-2xl lg:text-3xl text-gray-200 dark:text-gray-800" />
            </div>
            {errors.name && <p role="alert" className="text-red-500">{errors.name.message}</p>}
          </div>

          {/* Email */}
          <div className="relative w-full h-full">
            <input
              {...register("email", {
                required: "Email Address is required",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Invalid email address",
                },
              })}
              placeholder={t("emailSignUp.emailPlaceholder")}
              className="w-full h-12 rounded pl-14 bg-gray-200 dark:bg-gray-800 text-light dark:text-dark text-base font-medium focus:outline-none"
              aria-invalid={errors.email ? "true" : "false"}
            />
            <div className="absolute top-0 left-0 bg-black dark:bg-black w-12 h-12 flex justify-center items-center rounded-l">
              <MdOutlineEmail className="text-2xl lg:text-3xl text-gray-200 dark:text-gray-800" />
            </div>
            {errors.email && <p role="alert" className="text-red-500">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div className="relative w-full h-full">
            <input
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Password must be at least 6 characters" },
              })}
              type={showPass ? "text" : "password"}
              placeholder={t("emailSignUp.passwordPlaceholder")}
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
            {errors.password && <p role="alert" className="text-red-500">{errors.password.message}</p>}
          </div>

          {/* Confirm Password */}
          <div className="relative w-full h-full">
            <input
              {...register("confirmPassword", {
                required: "Confirm Password is required",
                validate: (value) => value === watch("password") || "Passwords do not match",
              })}
              type={showConfirmPass ? "text" : "password"}
              placeholder={t("emailSignUp.confirmPasswordPlaceholder")}
              className="w-full h-12 rounded pl-14 bg-gray-200 dark:bg-gray-800 text-light dark:text-dark text-base font-medium focus:outline-none"
              aria-invalid={errors.confirmPassword ? "true" : "false"}
            />
            <div className="absolute top-0 left-0 bg-black dark:bg-black w-12 h-12 flex justify-center items-center rounded-l">
              <RiLockPasswordFill className="text-2xl lg:text-3xl text-gray-200 dark:text-gray-800" />
            </div>
            <span
              onClick={() => setShowConfirmPass(!showConfirmPass)}
              className="text-2xl text-black absolute top-3.5 right-2.5 cursor-pointer"
            >
              {showConfirmPass ? <IoEye /> : <IoEyeOff />}
            </span>
            {errors.confirmPassword && <p role="alert" className="text-red-500">{errors.confirmPassword.message}</p>}
          </div>

          {/* Remember Me */}
          <div className="relative w-full h-full flex items-center gap-2">
            <input type="checkbox" id="remember" {...register("remember")} className="w-4 h-4 hover:cursor-pointer" />
            <label htmlFor="remember" className="text-[15px] font-medium font-dynamic">
              {t("emailSignIn.rememberMe")}
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full h-12 rounded bg-black dark:bg-black text-white dark:text-white text-xl font-semibold flex justify-center items-center gap-2.5"
          >
            {isLoading && <CgSpinner size={24} className="animate-spin" />}
            <span>{t("emailSignUp.signUpButton")}</span>
          </button>

          {/* Sign in link */}
          <p className="text-center lg:text-start text-[15px] font-medium flex items-center justify-center gap-2">
            {t("emailSignUp.emailSignInPageNavigateInstruction")}{" "}
            <Link to="/sign-in-with-email-address" className="underline text-blue-400">
              {t("emailSignUp.clickHere")}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default EmailSignUp;
