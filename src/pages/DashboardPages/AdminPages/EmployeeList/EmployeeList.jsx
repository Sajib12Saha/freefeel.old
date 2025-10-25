import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { TfiReload } from "react-icons/tfi";
import { IoEyeOutline } from "react-icons/io5";
import Loader from "../../../../components/Loader/Loader";
import { RiDeleteBin6Line } from "react-icons/ri";
import Swal from "sweetalert2";
import { FaCircleUser } from "react-icons/fa6";
import { Helmet } from "react-helmet-async";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";

// MOCK DATA
const MOCK_EMPLOYEES = [
  {
    _id: "1",
    name: "John Doe",
    email: "john@example.com",
    mobileNumber: "123456789",
    points: 100,
    referralCode: "REF123",
    role: "Employee",
    imageUrl: "",
  },
  {
    _id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    mobileNumber: "987654321",
    points: 200,
    referralCode: "REF456",
    role: "Employee",
    imageUrl: "",
  },
  {
    _id: "3",
    name: "Mike Johnson",
    email: "mike@example.com",
    mobileNumber: "555555555",
    points: 150,
    referralCode: "REF789",
    role: "Employee",
    imageUrl: "",
  },
];

const EmployeeList = () => {
  const [isResetQueryLoading, setIsResetQueryLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [limitPerPage, setLimitPerPage] = useState(5);
  const [allEmployee, setAllEmployee] = useState(MOCK_EMPLOYEES);
  const [totalUsers, setTotalUsers] = useState(MOCK_EMPLOYEES.length);
  const [hasMore, setHasMore] = useState(false);

  useEffect(() => {
    // Simulate filtering & pagination with mock data
    const filtered = MOCK_EMPLOYEES.filter((user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setTotalUsers(filtered.length);

    const start = currentPage * limitPerPage;
    const end = start + limitPerPage;
    setAllEmployee(filtered.slice(start, end));
    setHasMore(end < filtered.length);
  }, [currentPage, limitPerPage, searchQuery]);

  const handleResetAllQuery = () => {
    setIsResetQueryLoading(true);
    setSearchQuery("");
    setLimitPerPage(5);
    setCurrentPage(0);
    setTimeout(() => {
      setIsResetQueryLoading(false);
    }, 500);
  };

  const handleDeleteUser = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire("Deleted!", "User deleted successfully", "success");
        // Remove user from mock data
        const updated = allEmployee.filter((user) => user._id !== id);
        setAllEmployee(updated);
        setTotalUsers((prev) => prev - 1);
      }
    });
  };

  if (!allEmployee) {
    return <Loader />;
  }

  return (
    <div className="w-full h-full relative bg-gray-100 dark:bg-gray-800 rounded">
      <Helmet>
        <title>FreeFeel | Dashboard - Employee List</title>
        <meta name="description" content="Explore all employee on the FreeFeel Dashboard." />
      </Helmet>

      {/* Search & Reset */}
      <div className="px-4 py-3 border-b border-dashed border-gray-300 dark:border-gray-600 flex justify-between items-center">
        <div className="w-full lg:w-auto flex justify-between items-center">
          <h3 className="w-full font-primary text-lg font-medium text-start">
            Total - Employee {totalUsers}
          </h3>
          <div className="w- flex items-center gap-2.5 lg:hidden">
            <label htmlFor="limitPerPage" className="font-primary text-[15px] font-medium">
              Show
            </label>
            <select
              id="limitPerPage"
              value={limitPerPage}
              onChange={(e) => setLimitPerPage(Number(e.target.value))}
              className="w-16 h-9 bg-gray-100 dark:bg-gray-800 text-light dark:text-dark border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 px-2.5 font-primary text-[15px]"
            >
              {[5, 10, 20, 50, 100].map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex justify-between items-center gap-2.5">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search an user..."
            className="w-full h-9 bg-gray-100 dark:bg-gray-800 text-light dark:text-dark border border-gray-300 dark:border-gray-600 rounded px-2.5 font-primary text-[15px]"
          />
          <button
            onClick={handleResetAllQuery}
            className="w-12 h-9 bg-blue-500 hover:bg-blue-600 transition-colors duration-300 flex justify-center items-center rounded"
          >
            <TfiReload
              size={15}
              className={isResetQueryLoading ? "text-white animate-spin" : "text-white"}
            />
          </button>
        </div>
      </div>

      {/* Employees Table */}
      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5">
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr className="bg-white dark:bg-black border-none">
                <th className="text-[15px] font-primary font-medium text-light dark:text-dark text-center">
                  #
                </th>
                <th className="text-[15px] font-primary font-medium text-light dark:text-dark text-center">
                  Image
                </th>
                <th className="text-[15px] font-primary font-medium text-light dark:text-dark text-center">
                  User
                </th>
                <th className="text-[15px] font-primary font-medium text-light dark:text-dark text-center">
                  Email
                </th>
                <th className="text-[15px] font-primary font-medium text-light dark:text-dark text-center">
                  Number
                </th>
                <th className="text-[15px] font-primary font-medium text-light dark:text-dark text-center">
                  Points
                </th>
                <th className="text-[15px] font-primary font-medium text-light dark:text-dark text-center">
                  Refer Code
                </th>
                <th className="text-[15px] font-primary font-medium text-light dark:text-dark text-center">
                  Role
                </th>
                <th className="text-[15px] font-primary font-medium text-light dark:text-dark text-center">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {allEmployee.map((user, index) => (
                <tr key={user._id} className="border-b border-gray-300 dark:border-gray-600">
                  <th className="text-[15px] font-primary font-medium text-light dark:text-dark text-center">
                    {currentPage * limitPerPage + index + 1}
                  </th>
                  <td className="text-[15px] font-primary font-medium text-light dark:text-dark text-center">
                    <div className="flex justify-center items-center">
                      {user.imageUrl ? (
                        <LazyLoadImage
                          src={user.imageUrl}
                          alt={user.name}
                          effect="blur"
                          className="w-[30px] h-[30px] object-cover rounded-full"
                        />
                      ) : (
                        <FaCircleUser size={30} />
                      )}
                    </div>
                  </td>
                  <td className="text-[15px] font-primary font-medium text-light dark:text-dark text-center">
                    {user.name}
                  </td>
                  <td className="text-sm font-primary font-medium text-light dark:text-dark text-center">
                    {user.email}
                  </td>
                  <td className="text-sm font-primary font-medium text-light dark:text-dark text-center">
                    {user.mobileNumber}
                  </td>
                  <td className="text-sm font-primary font-medium text-light dark:text-dark text-center">
                    {user.points}
                  </td>
                  <td className="text-sm font-primary font-medium text-light dark:text-dark text-center">
                    {user.referralCode}
                  </td>
                  <td className="text-sm font-primary font-medium text-light dark:text-dark text-center">
                    {user.role}
                  </td>
                  <td className="text-[15px] font-primary font-medium text-light dark:text-dark text-center">
                    <div className="flex justify-center items-center gap-2.5">
                      <Link to={`/dashboard/view-employee/${user._id}`} title="View">
                        <IoEyeOutline className="text-light dark:text-dark" size={22} />
                      </Link>
                      <button title="Delete" onClick={() => handleDeleteUser(user._id)}>
                        <RiDeleteBin6Line className="text-red-500" size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5 flex justify-center lg:justify-end items-center gap-2.5">
        <button
          className={currentPage === 0 ? "text-gray-300 dark:text-gray-600" : "text-black"}
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 0))}
          disabled={currentPage === 0}
        >
          <IoIosArrowBack size={20} />
        </button>
        <span className="text-[15px] font-medium font-primary">{currentPage + 1}</span>
        <button
          className={!hasMore ? "text-gray-300 dark:text-gray-600" : "text-black dark:text-black"}
          onClick={() => {
            if (hasMore) setCurrentPage((prev) => prev + 1);
          }}
          disabled={!hasMore}
        >
          <IoIosArrowForward size={20} />
        </button>
      </div>
    </div>
  );
};

export default EmployeeList;
