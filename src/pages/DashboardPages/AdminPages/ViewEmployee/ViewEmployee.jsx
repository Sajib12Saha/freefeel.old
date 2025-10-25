import { FaCircleUser } from "react-icons/fa6";
import { MdOutlineClose } from "react-icons/md";
import { Link, useNavigate, useParams } from "react-router-dom";
import useAxiosPublic from "../../../../hooks/useAxiosPublic/useAxiosPublic";
import { useState } from "react";
import { toast } from "react-toastify";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";

const ViewEmployee = () => {
  const { id } = useParams();
  const axiosPublic = useAxiosPublic();
  const [isEmployeeLoading, setIsEmployeeLoading] = useState(false);
  const [isAdminLoading, setIsAdminLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm();


  const user = {
  _id: "mock-id-1",
  uid: "UID12345",
  name: "John Doe",
  email: "johndoe@example.com",
  phone: "+880123456789",
  gender: "Male",
  dateOfBirth: "1990-05-15",
  address: "123 Street, Dhaka",
  country: "Bangladesh",
  role: "Employee",
  image: "", // Leave empty to show placeholder
  addedAt: "2023-06-01T10:30:00Z",
  components: [
    "/dashboard/products",
    "/dashboard/add-new-product",
    "/dashboard/categories",
  ],
};


  //   Handle user "Employee" role
  const handleUserEmployeeRole = async (id) => {
console.log(id, "user id")
  };

  //   Handle user "Admin" role
  const handleUserAdminRole = async (id) => {
    setIsAdminLoading(true);

    let role = user?.role === "Admin" ? "Customer" : "Admin";

    try {
      const res = await axiosPublic.put(`/updateUserRole/${id}`, {
        role,
      });

      const successMessage = res?.data?.message || "Success";
      toast.success(successMessage);

    } catch (error) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong!";
      toast.error(errorMessage);
    } finally {
      setIsAdminLoading(false);
    }
  };

  // Permission Component List
  const permissionComponents = [
    {
      key: "Products",
      value: "/dashboard/products",
    },
    {
      key: "Add Product",
      value: "/dashboard/add-new-product",
    },
    {
      key: "Analytics",
      value: "/dashboard/analytics",
    },
    {
      key: "Gallery",
      value: "/dashboard/file-upload",
    },
    {
      key: "Notifications",
      value: "/dashboard/notifications",
    },
    {
      key: "Update Product",
      value: "/dashboard/update-product/:id",
    },
    {
      key: "All Orders",
      value: "/dashboard/all-order",
    },
    {
      key: "Preview Order",
      value: "/dashboard/view-order/:id",
    },
    {
      key: "Categories",
      value: "/dashboard/categories",
    },
    {
      key: "Top Banners",
      value: "/dashboard/top-banners",
    },
    {
      key: "Second Banners",
      value: "/dashboard/second-banners",
    },
    {
      key: "Promo Codes",
      value: "/dashboard/promo-codes",
    },
    {
      key: "Contact Info",
      value: "/dashboard/contact-info",
    },
    {
      key: "Features",
      value: "/dashboard/features",
    },
    {
      key: "Video Player",
      value: "/dashboard/video-player",
    },
    {
      key: "Discount Offer",
      value: "/dashboard/discount-offer",
    },
  ];

  // Handle the form submission
  const onSubmit = async (data) => {
    setIsLoading(true);

    try {
      const res = await axiosPublic.put(
        `/updateEmployeePermission/${id}`,
        data
      );
      const successMessage = res?.data?.message || "Success";
      toast.success(successMessage);

      reset();
      navigate("/dashboard/employee-list");
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong!";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // console.log(user);

  const formatDate = (dateString) => {
    const months = [
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
      "09",
      "10",
      "11",
      "12",
    ];

    const date = new Date(dateString);

    const day = String(date.getDate()).padStart(2, "0");
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const ampm = hours >= 12 ? "pm" : "am";

    hours = hours % 12 || 12; // Convert 24-hour format to 12-hour
    const formattedTime = `${hours}:${minutes}${ampm}`;

    return `${day}-${month}-${year} at ${formattedTime}`;
  };


  // -----------------------------
  const colorPalette = [
    "bg-lime-500",
    "bg-orange-400",
    "bg-pink-500",
    "bg-cyan-500",
    "bg-sky-400",
    "bg-purple-500",
    "bg-rose-500",
    "bg-teal-500",
    "bg-blue-600",
    "bg-amber-400",
    "bg-fuchsia-500",
    "bg-green-600",
    "bg-violet-500",
    "bg-red-500",
    "bg-indigo-500",
  ];

  return (
    <div className="w-full h-full relative">
      <Helmet>
        <title>FreeFeel | Dashboard | User - {user?.name} </title>
        <meta
          name="description"
          content="Explore a user profile on the FreeFeel Dashboard."
        />
      </Helmet>

      {/* Page Title */}
      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5 mb-5 bg-gray-100 dark:bg-gray-800 rounded flex justify-between items-center">
        <h3 className="font-primary text-lg font-semibold">View Profile</h3>

        {/* Back Icon */}
        <Link to="/dashboard/employee-list">
          <MdOutlineClose size={24} className="text-red-500"></MdOutlineClose>
        </Link>
      </div>

      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5 mb-5 bg-gray-100 dark:bg-dark rounded">
        {/* View User Image and Name */}
        <div className="flex flex-col justify-center items-center gap-2.5 mb-5 lg:mb-7 2xl:mb-10">
          {user?.image ? (
            <>
              <img
                src={user?.image}
                className="w-[100px] h-[100px] rounded-full object-cover"
                alt={user?.name ? user?.name : "User Name"}
              />
            </>
          ) : (
            <>
              <FaCircleUser size={100}></FaCircleUser>
            </>
          )}

          <h1 className="text-2xl font-bold">
            {user?.name ? (
              user?.name
            ) : (
              <span className="text-gray-600">User Name</span>
            )}
          </h1>
        </div>

        {/* View User Basic Info */}
        <div className="flex flex-col lg:flex-row justify-center items-start gap-5">
          <div className="w-full lg:w-2/3 space-y-5">
            <div className="w-full h-12 rounded bg-light dark:bg-gray-800 flex items-center pl-2.5 md:pl-3 lg:pl-5 font-dynamic text-[15px] font-medium">
              <p>
                {user?.email ? (
                  user?.email
                ) : (
                  <span className="text-gray-600">Email Address</span>
                )}
              </p>
            </div>

            <div className="w-full h-12 rounded bg-light dark:bg-gray-800 flex items-center pl-2.5 md:pl-3 lg:pl-5 font-dynamic text-[15px] font-medium">
              <p>
                {user?.phone ? (
                  user?.phone
                ) : (
                  <span className="text-gray-600">Phone Number</span>
                )}
              </p>
            </div>

            <div className="w-full h-12 rounded bg-light dark:bg-gray-800 flex items-center pl-2.5 md:pl-3 lg:pl-5 font-dynamic text-[15px] font-medium">
              <p>
                {user?.gender ? (
                  user?.gender
                ) : (
                  <span className="text-gray-600">Gender</span>
                )}
              </p>
            </div>

            <div className="w-full h-12 rounded bg-light dark:bg-gray-800 flex items-center pl-2.5 md:pl-3 lg:pl-5 font-dynamic text-[15px] font-medium">
              <p>
                {user?.dateOfBirth ? (
                  user?.dateOfBirth
                ) : (
                  <span className="text-gray-600">Date Of Birth</span>
                )}
              </p>
            </div>

            <div className="w-full h-12 rounded bg-light dark:bg-gray-800 flex items-center pl-2.5 md:pl-3 lg:pl-5 font-dynamic text-[15px] font-medium">
              <p>
                {user?.address ? (
                  user?.address
                ) : (
                  <span className="text-gray-600">Address</span>
                )}
              </p>
            </div>

            <div className="w-full h-12 rounded bg-light dark:bg-gray-800 flex items-center pl-2.5 md:pl-3 lg:pl-5 font-dynamic text-[15px] font-medium">
              <p>
                {user?.country ? (
                  user?.country
                ) : (
                  <span className="text-gray-600">Country</span>
                )}
              </p>
            </div>
          </div>

          <div className="w-full lg:w-1/3 space-y-5">
            <div className="w-full h-12 rounded bg-light dark:bg-gray-800 flex items-center pl-2.5 md:pl-3 lg:pl-5 font-primary text-[15px] font-medium">
              <p>Joining Date: {formatDate(user?.addedAt)}</p>
            </div>

            <div className="w-full h-12 rounded bg-light dark:bg-gray-800 flex items-center pl-2.5 md:pl-3 lg:pl-5 font-primary text-[15px] font-medium">
              <p>UID: {user?.uid}</p>
            </div>

            <div className="w-full h-12 rounded bg-light dark:bg-gray-800 flex items-center pl-2.5 md:pl-3 lg:pl-5 font-primary text-[15px] font-medium">
              <p>DB _ID: {user?._id}</p>
            </div>

            <div className="w-full h-12 rounded bg-light dark:bg-gray-800 flex items-center pl-2.5 md:pl-3 lg:pl-5 font-primary text-[15px] font-medium">
              <p>Role: {user?.role}</p>
            </div>

            <button
              onClick={() => handleUserEmployeeRole(user?._id)}
              className={
                user?.role === "Employee"
                  ? "w-full h-12 rounded bg-red-500 dark:bg-red-500 hover:bg-red-600 dark:hover:bg-red-600 transition-colors duration-300 text-white dark:text-white flex justify-center items-center pl-2.5 md:pl-3 lg:pl-5 font-primary text-center text-[15px] font-medium"
                  : "w-full h-12 rounded bg-yellow-500 dark:bg-yellow-500 hover:bg-yellow-600 dark:hover:bg-yellow-600 transition-colors duration-300 text-white dark:text-white flex justify-center items-center pl-2.5 md:pl-3 lg:pl-5 font-primary text-center text-[15px] font-medium"
              }
            >
              {user?.role === "Employee" ? (
                <p>
                  {isEmployeeLoading
                    ? "Loading... Please Wait!"
                    : "Remove From Employee"}
                </p>
              ) : (
                <p>
                  {isEmployeeLoading
                    ? "Loading... Please Wait!"
                    : "Make Employee"}
                </p>
              )}
            </button>

            <button
              onClick={() => handleUserAdminRole(user?._id)}
              className={
                user?.role === "Admin"
                  ? "w-full h-12 rounded bg-red-500 dark:bg-red-500 hover:bg-red-600 dark:hover:bg-red-600 transition-colors duration-300 text-white dark:text-white flex justify-center items-center pl-2.5 md:pl-3 lg:pl-5 font-primary text-center text-[15px] font-medium"
                  : "w-full h-12 rounded bg-green-500 dark:bg-green-500 hover:bg-green-600 dark:hover:bg-green-600 transition-colors duration-300 text-white dark:text-white flex justify-center items-center pl-2.5 md:pl-3 lg:pl-5 font-primary text-center text-[15px] font-medium"
              }
            >
              {user?.role === "Admin" ? (
                <p>
                  {isAdminLoading
                    ? "Loading... Please Wait!"
                    : "Remove From Admin"}
                </p>
              ) : (
                <p>
                  {isAdminLoading ? "Loading... Please Wait!" : "Make Admin"}
                </p>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Set Employee Role */}     
      <div className="w-full bg-light dark:bg-dark p-4">
        <h3 className="font-bold text-light dark:text-dark text-lg text-center mb-4 border-b border-dashed border-gray-600 pb-2">
          Employee Permission
        </h3>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {permissionComponents.map((option, index) => {
              const colorClass = colorPalette[index % colorPalette.length];
              const isChecked = user?.components?.includes(option.value);

              return (
                <label
                  key={index}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-white font-medium text-sm ${colorClass} transition-all  cursor-pointer`}
                >
                  <span>{option.key}</span>

                  {/* Working styled checkbox */}
                  <input
                    type="checkbox"
                    value={option.value}
                    defaultChecked={isChecked}
                    {...register("components", { required: true })}
                    className="w-5 h-5 appearance-none rounded-sm border-2 border-white checked:bg-white checked:border-white relative 
                  after:content-['✓'] after:absolute after:top-0 after:left-[2px] after:text-black after:text-sm after:font-bold after:hidden 
                  checked:after:block transition-all duration-200"
                  />
                </label>
              );
            })}
          </div>

          {errors.components?.type === "required" && (
            <p className="text-red-500 font-medium mt-2 text-sm text-center">
              Please select at least one option
            </p>
          )}

          <div className="flex justify-end items-center mt-5">
            <button
              type="submit"
              className="bg-blue-400 text-white font-semibold px-8 py-3"
            >
              {isLoading ? "Processing..." : "Update"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ViewEmployee;
