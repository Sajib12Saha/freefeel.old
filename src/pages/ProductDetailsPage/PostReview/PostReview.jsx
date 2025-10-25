import { useForm } from "react-hook-form";
import { useTranslation } from "../../../hooks/useTranslation/useTranslation";
import useAxiosPublic from "../../../hooks/useAxiosPublic/useAxiosPublic";
import { useState } from "react";
import { IoImageOutline } from "react-icons/io5";
import { MdDeleteForever } from "react-icons/md";
import { IoIosStarOutline, IoIosStar } from "react-icons/io";
import { useNotify } from "../../../hooks/NotificationProvider/NotificationProvider";

const PostReview = ({ id }) => {
  const { t } = useTranslation();
  const axiosPublic = useAxiosPublic();
  const { notify } = useNotify();

  const [ratings, setRatings] = useState(0);
  const [isRatingWarning, setIsRatingWarning] = useState(false);
  const [selectedPhotos, setSelectedPhotos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset, trigger } = useForm();

  const handleRatingClick = (newRating) => {
    setRatings(newRating);
    setIsRatingWarning(false);
  };

  const photosImageChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedPhotos(prev => [...prev, ...Array.from(e.target.files)]);
      trigger("photos");
    }
  };

  const removeSelectedPhoto = (index) => {
    setSelectedPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (data) => {
    if (ratings <= 0) {
      setIsRatingWarning(true);
      return;
    }

    setIsLoading(true);

    // Use mock profile
    const mockProfile = {
      email: data.yourName?.toLowerCase().replace(/\s+/g, "") + "@example.com",
      imageUrl: "https://via.placeholder.com/150",
    };

    const formData = new FormData();
    selectedPhotos.forEach(photo => formData.append("photos", photo));
    for (const key in data) formData.append(key, data[key]);
    formData.append("ratings", ratings);
    formData.append("email", mockProfile.email);
    formData.append("profileImage", mockProfile.imageUrl);

    try {
      const res = await axiosPublic.put(`/postReview/${id}`, formData);
      notify("success", res?.data?.message || "Review posted successfully!");
      reset();
      setSelectedPhotos([]);
      setRatings(0);
    } catch (err) {
      notify("error", err?.response?.data?.message || "Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full h-full">
      <h1 className="font-dynamic text-xl font-semibold text-center my-2.5">{t("postReview.title")}</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-2.5">

        {/* Ratings */}
        <div className="flex justify-center items-center space-x-1">
          {[1,2,3,4,5].map(star => (
            <div key={star} onClick={() => handleRatingClick(star)}>
              {ratings >= star ? (
                <IoIosStar size={20} className="text-yellow-500 cursor-pointer transition-all" />
              ) : (
                <IoIosStarOutline size={20} className="text-black dark:text-white cursor-pointer transition-all" />
              )}
            </div>
          ))}
        </div>
        {isRatingWarning && <p className="text-red-500 text-center mt-1">This Field is Required</p>}

        {/* Name & Order ID */}
        <div className="flex flex-col lg:flex-row gap-2.5">
          <input
            {...register("yourName", { required: true })}
            placeholder={t("postReview.yourName")}
            className="w-full h-10 bg-gray-100 dark:bg-dark text-light dark:text-dark rounded px-2.5"
          />
          {errors.yourName && <p className="text-red-500 text-sm">This Field is Required</p>}

          <input
            {...register("orderId", { required: true })}
            placeholder={t("postReview.orderId")}
            className="w-full h-10 bg-gray-100 dark:bg-dark text-light dark:text-dark rounded px-2.5"
          />
          {errors.orderId && <p className="text-red-500 text-sm">This Field is Required</p>}
        </div>

        {/* Comment */}
        <textarea
          {...register("comment", { required: true })}
          placeholder={t("postReview.comment")}
          className="w-full h-20 bg-gray-100 dark:bg-dark text-light dark:text-dark rounded px-2.5 pt-1.5"
        />
        {errors.comment && <p className="text-red-500 text-sm">This Field is Required</p>}

        {/* File Upload */}
        <div className="border-2 border-dashed rounded p-2.5 flex flex-col items-center cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition">
          <label htmlFor="photos" className="flex flex-col items-center cursor-pointer">
            <IoImageOutline size={25} className="text-gray-500 dark:text-gray-300 mb-1" />
            <span className="text-sm text-gray-600 dark:text-gray-400">Click to select images</span>
            <input
              {...register("photos", { required: true })}
              id="photos"
              type="file"
              multiple
              onChange={photosImageChange}
              accept="image/jpg, image/jpeg, image/png, image/webp"
              className="hidden"
            />
          </label>
        </div>
        {errors.photos && <p className="text-red-500 text-sm mt-2">This field is required</p>}

        {/* Selected Photos Preview */}
        {selectedPhotos.length > 0 && (
          <div className="grid grid-cols-4 lg:grid-cols-8 gap-2.5 mt-2.5">
            {selectedPhotos.map((photo, index) => (
              <div key={index} className="relative">
                <img src={URL.createObjectURL(photo)} alt="Selected" className="h-28 lg:h-16 w-full object-cover" />
                <button type="button" onClick={() => removeSelectedPhoto(index)} className="absolute top-0.5 right-0.5 bg-red-500 text-white p-1 rounded-full">
                  <MdDeleteForever size={12} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full h-10 lg:h-12 bg-black dark:bg-black text-white dark:text-white rounded"
        >
          {isLoading ? "Processing..." : t("postReview.submit")}
        </button>
      </form>
    </div>
  );
};

export default PostReview;
