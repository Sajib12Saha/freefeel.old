import { useState } from "react";
import useAxiosPublic from "../../../../hooks/useAxiosPublic/useAxiosPublic";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { IoImageOutline } from "react-icons/io5";
import Loader from "../../../../components/Loader/Loader";

const AddBanner = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const axiosPublic = useAxiosPublic();

  // Mock categories data
  const categories = [
    { _id: "1", category: "Electronics" },
    { _id: "2", category: "Fashion" },
    { _id: "3", category: "Home & Garden" },
  ];

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm();

  // Preview selected image
  const imageChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedImage(e.target.files[0]);
    }
  };

  const removeSelectedImage = () => setSelectedImage(null);

  const onSubmit = async (data) => {
  console.log(data)
  };

  return (
    <div>
      <h3 className="font-primary text-lg font-medium px-2.5 py-1.5 lg:px-5 lg:py-2.5 border-b border-dashed border-gray-300 dark:border-gray-600 text-green-700">
        Add New Banner
      </h3>

      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          {/* Banner Image */}
          <div className="relative w-full flex flex-col">
            <label htmlFor="image" className="font-primary text-[15px] font-medium mb-1">
              Banner Image (jpg/jpeg/png/webp)
            </label>
            <label
              htmlFor="image"
              className="w-full h-20 2xl:h-28 flex flex-col justify-center items-center gap-2.5 cursor-pointer border"
            >
              <IoImageOutline size={28} />
              <span className="text-[15px] text-gray-500 dark:text-gray-400">
                Recommended Size (1920px × 950px)
              </span>
              <input
                {...register("image", { required: true })}
                id="image"
                type="file"
                onChange={imageChange}
                accept="image/jpg, image/jpeg, image/png, image/webp, image/gif"
                style={{ display: "none" }}
              />
            </label>
            {selectedImage && (
              <div className="mt-2">
                <img
                  src={URL.createObjectURL(selectedImage)}
                  alt="Selected"
                  className="w-full h-40 2xl:h-56 object-cover rounded"
                />
                <button type="button" onClick={removeSelectedImage} className="text-red-500 mt-2 text-sm">
                  Remove Image
                </button>
              </div>
            )}
            {errors.image?.type === "required" && (
              <p className="text-red-500 mt-1 text-[15px] font-medium">This Field is Required</p>
            )}
          </div>

          {/* Category */}
          <div className="relative w-full flex flex-col">
            <label htmlFor="category" className="font-primary text-[15px] font-medium mb-1">
              Category Link
            </label>
            <select
              id="category"
              {...register("category", { required: true })}
              className="w-full h-9 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded px-2.5 font-primary text-[15px] font-medium focus:outline-none focus:border-blue-500 dark:focus:border-blue-500"
            >
              <option value="">Select Category</option>
              {categories.map((category) => (
                <option key={category._id} value={category.category}>
                  {category.category}
                </option>
              ))}
            </select>
            {errors.category?.type === "required" && (
              <p className="text-red-500 mt-1 text-[15px] font-medium">This field is required</p>
            )}
          </div>

          {/* Section */}
          <div className="relative w-full flex flex-col">
            <label htmlFor="section" className="font-primary text-[15px] font-medium mb-1">
              Banner Section
            </label>
            <select
              id="section"
              {...register("section", { required: true })}
              className="w-full h-9 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded px-2.5 font-primary text-[15px] font-medium focus:outline-none focus:border-blue-500 dark:focus:border-blue-500"
            >
              <option value="">Select Section</option>
              <option value="Top Banner">Top Banner</option>
              <option value="Second Banner">Second Banner</option>
            </select>
            {errors.section?.type === "required" && (
              <p className="text-red-500 mt-1 text-[15px] font-medium">This Field is Required</p>
            )}

            <label htmlFor="top_section_layout" className="font-primary text-[15px] font-medium mt-2 mb-1">
              Top Banner Section Layout
            </label>
            <select
              id="top_section_layout"
              {...register("top_section_layout", { required: true })}
              className="w-full h-9 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded px-2.5 font-primary text-[15px] font-medium focus:outline-none focus:border-blue-500 dark:focus:border-blue-500"
            >
              <option value="layout-1">Layout-1</option>
              <option value="layout-2">Layout-2</option>
              <option value="layout-3">Layout-3</option>
              <option value="layout-4">Layout-4</option>
            </select>
            {errors.top_section_layout?.type === "required" && (
              <p className="text-red-500 mt-1 text-[15px] font-medium">This Field is Required</p>
            )}
          </div>

          {/* Submit */}
          <div className="relative w-full flex justify-end">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-primary text-[15px] font-medium py-1.5 px-2.5 rounded"
            >
              {isLoading ? "Processing..." : "Save Banner"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBanner;
