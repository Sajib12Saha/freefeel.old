import { FaCircleUser } from "react-icons/fa6";
import { MdOutlineClose } from "react-icons/md";
import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { Helmet } from "react-helmet-async";
import Loader from "../../../../components/Loader/Loader";

const ViewUser = () => {
  const { id } = useParams();
  const [isEmployeeLoading, setIsEmployeeLoading] = useState(false);
  const [isAdminLoading, setIsAdminLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // MOCK DATA
  const mockUsers = [
    {
      _id: "1",
      uid: "USR001",
      name: "Sajib Chandra Saha",
      email: "sajib@example.com",
      phone: "+880123456789",
      gender: "Male",
      dateOfBirth: "1995-05-21",
      address: "Dhaka, Bangladesh",
      country: "Bangladesh",
      role: "Customer",
      image: "",
      addedAt: "2025-01-01T12:30:00Z",
    },
    {
      _id: "2",
      uid: "USR002",
      name: "Jane Doe",
      email: "jane@example.com",
      phone: "+880987654321",
      gender: "Female",
      dateOfBirth: "1990-08-15",
      address: "Chittagong, Bangladesh",
      country: "Bangladesh",
      role: "Employee",
      image: "",
      addedAt: "2025-02-10T09:15:00Z",
    },
  ];

  useEffect(() => {
    setIsLoading(true);
    const foundUser = mockUsers.find((u) => u._id === id);
    // simulate API delay
    setTimeout(() => {
      setUser(foundUser || mockUsers[0]);
      setIsLoading(false);
    }, 300);
  }, [id]);

  const handleUserEmployeeRole = () => {
    setIsEmployeeLoading(true);
    setTimeout(() => {
      setUser((prev) => ({
        ...prev,
        role: prev.role === "Employee" ? "Customer" : "Employee",
      }));
      toast.success("User role updated successfully!");
      setIsEmployeeLoading(false);
    }, 300);
  };

  const handleUserAdminRole = () => {
    setIsAdminLoading(true);
    setTimeout(() => {
      setUser((prev) => ({
        ...prev,
        role: prev.role === "Admin" ? "Customer" : "Admin",
      }));
      toast.success("User role updated successfully!");
      setIsAdminLoading(false);
    }, 300);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const months = ["01","02","03","04","05","06","07","08","09","10","11","12"];
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const ampm = hours >= 12 ? "pm" : "am";
    hours = hours % 12 || 12;
    return `${day}-${month}-${year} at ${hours}:${minutes}${ampm}`;
  };

  if (isLoading || !user) return <Loader />;

  return (
    <div className="w-full h-full relative">
      <Helmet>
        <title>FreeFeel | Dashboard | User - {user?.name}</title>
        <meta name="description" content="Explore a user profile on the FreeFeel Dashboard." />
      </Helmet>

      {/* Page Title */}
      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5 mb-5 bg-gray-100 dark:bg-gray-800 rounded flex justify-between items-center">
        <h3 className="font-primary text-lg font-semibold">View Profile</h3>
        <Link to="/dashboard/admin">
          <MdOutlineClose size={24} className="text-red-500" />
        </Link>
      </div>

      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5 mb-5 bg-gray-100 dark:bg-dark rounded">
        {/* User Image and Name */}
        <div className="flex flex-col justify-center items-center gap-2.5 mb-5 lg:mb-7 2xl:mb-10">
          {user.image ? (
            <img
              src={user.image}
              className="w-[100px] h-[100px] rounded-full object-cover"
              alt={user.name}
            />
          ) : (
            <FaCircleUser size={100} />
          )}
          <h1 className="text-2xl font-bold">{user.name || <span className="text-gray-600">User Name</span>}</h1>
        </div>

        {/* User Basic Info */}
        <div className="flex flex-col lg:flex-row justify-center items-start gap-5">
          <div className="w-full lg:w-2/3 space-y-5">
            <div className="info-field">{user.email || "Email Address"}</div>
            <div className="info-field">{user.phone || "Phone Number"}</div>
            <div className="info-field">{user.gender || "Gender"}</div>
            <div className="info-field">{user.dateOfBirth || "Date Of Birth"}</div>
            <div className="info-field">{user.address || "Address"}</div>
            <div className="info-field">{user.country || "Country"}</div>
          </div>

          <div className="w-full lg:w-1/3 space-y-5">
            <div className="info-field">Joining Date: {formatDate(user.addedAt)}</div>
            <div className="info-field">UID: {user.uid}</div>
            <div className="info-field">DB _ID: {user._id}</div>
            <div className="info-field">Role: {user.role}</div>

            <button
              onClick={handleUserEmployeeRole}
              className={`w-full h-12 rounded transition-colors duration-300 text-white flex justify-center items-center font-primary text-[15px] font-medium ${
                user.role === "Employee"
                  ? "bg-red-500 hover:bg-red-600"
                  : "bg-yellow-500 hover:bg-yellow-600"
              }`}
            >
              {isEmployeeLoading
                ? "Loading... Please Wait!"
                : user.role === "Employee"
                ? "Remove From Employee"
                : "Make Employee"}
            </button>

            <button
              onClick={handleUserAdminRole}
              className={`w-full h-12 rounded transition-colors duration-300 text-white flex justify-center items-center font-primary text-[15px] font-medium ${
                user.role === "Admin"
                  ? "bg-red-500 hover:bg-red-600"
                  : "bg-green-500 hover:bg-green-600"
              }`}
            >
              {isAdminLoading
                ? "Loading... Please Wait!"
                : user.role === "Admin"
                ? "Remove From Admin"
                : "Make Admin"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewUser;
