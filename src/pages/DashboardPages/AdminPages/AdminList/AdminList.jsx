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

// ✅ Mock Admin Data
const mockAdmins = [
  {
    _id: "1",
    name: "Sajib Chandra Saha",
    email: "sajib@freefeel.com",
    mobileNumber: "+8801712345678",
    points: 1500,
    referralCode: "FREE123",
    role: "Admin",
    imageUrl: "https://i.pravatar.cc/100?img=1",
  },
  {
    _id: "2",
    name: "Anika Rahman",
    email: "anika@freefeel.com",
    mobileNumber: "+8801898765432",
    points: 1220,
    referralCode: "ADMIN789",
    role: "Admin",
    imageUrl: "https://i.pravatar.cc/100?img=2",
  },
  {
    _id: "3",
    name: "Mahmud Hasan",
    email: "mahmud@freefeel.com",
    mobileNumber: "+8801755555555",
    points: 980,
    referralCode: "REF555",
    role: "Admin",
    imageUrl: "https://i.pravatar.cc/100?img=3",
  },
  {
    _id: "4",
    name: "Tania Akter",
    email: "tania@freefeel.com",
    mobileNumber: "+8801888888888",
    points: 830,
    referralCode: "TANIA22",
    role: "Admin",
    imageUrl: "https://i.pravatar.cc/100?img=4",
  },
];

const AdminList = () => {
  const [isResetQueryLoading, setIsResetQueryLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [limitPerPage, setLimitPerPage] = useState("5");
  const [filteredAdmins, setFilteredAdmins] = useState(mockAdmins);

  // ✅ Simulate loading
  const [isAllAdminLoading, setIsAllAdminLoading] = useState(false);

  // ✅ Filtering logic
  useEffect(() => {
    let filtered = mockAdmins.filter((admin) =>
      admin.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredAdmins(filtered);
  }, [searchQuery]);

  const totalUsers = filteredAdmins.length;
  const startIdx = currentPage * parseInt(limitPerPage);
  const paginatedAdmins = filteredAdmins.slice(
    startIdx,
    startIdx + parseInt(limitPerPage)
  );
  const hasMore = startIdx + parseInt(limitPerPage) < totalUsers;

  const handleResetAllQuery = () => {
    setIsResetQueryLoading(true);
    setTimeout(() => {
      setSearchQuery("");
      setLimitPerPage("5");
      setCurrentPage(0);
      setIsResetQueryLoading(false);
    }, 500);
  };

  const handleDeleteUser = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this admin!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        const updated = filteredAdmins.filter((user) => user._id !== id);
        setFilteredAdmins(updated);
        Swal.fire({
          title: "Deleted!",
          text: "Admin deleted successfully.",
          icon: "success",
        });
      }
    });
  };

  if (isAllAdminLoading) {
    return <Loader />;
  }

  return (
    <div className="w-full h-full relative bg-gray-100 dark:bg-gray-800 rounded">
      <Helmet>
        <title>FreeFeel | Dashboard - Admin List</title>
        <meta
          name="description"
          content="Explore all users on the FreeFeel Dashboard."
        />
      </Helmet>

      {/* Search, reset and pagination */}
      <div className="px-4 py-3 border-b border-dashed border-gray-300 dark:border-gray-600 flex justify-between items-center">
        <div className="w-full lg:w-auto flex justify-between items-center">
          <h3 className="font-primary text-lg font-medium text-start">
            Total Admin - {totalUsers}
          </h3>

          {/* Limit (mobile) */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <label htmlFor="limitPerPage" className="font-medium text-[15px]">
              Show
            </label>
            <select
              id="limitPerPage"
              value={limitPerPage}
              onChange={(e) => setLimitPerPage(e.target.value)}
              className="w-16 h-9 bg-gray-100 dark:bg-gray-800 text-light dark:text-dark border rounded px-2.5"
            >
              {["5", "10", "20", "50", "100"].map((option, i) => (
                <option key={i} value={option}>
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
            placeholder="Search an admin..."
            className="w-full h-9 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded px-2.5"
          />

          <button
            onClick={handleResetAllQuery}
            className="w-12 h-9 bg-blue-500 hover:bg-blue-600 transition-colors flex justify-center items-center rounded"
          >
            <TfiReload
              size={15}
              className={isResetQueryLoading ? "text-white animate-spin" : "text-white"}
            />
          </button>

          {/* Limit (desktop) */}
          <div className="hidden lg:flex items-center gap-2.5">
            <label htmlFor="limitPerPage" className="font-medium text-[15px]">
              Show
            </label>
            <select
              id="limitPerPage"
              value={limitPerPage}
              onChange={(e) => setLimitPerPage(e.target.value)}
              className="w-16 h-9 bg-gray-100 dark:bg-gray-800 border rounded px-2.5"
            >
              {["5", "10", "20", "50", "100"].map((option, i) => (
                <option key={i} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Admin Table */}
      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5">
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr className="bg-white dark:bg-black border-none">
                <th>#</th>
                <th>Image</th>
                <th>User</th>
                <th>Email</th>
                <th>Number</th>
                <th>Points</th>
                <th>Refer Code</th>
                <th>Role</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedAdmins.map((user, index) => (
                <tr key={user._id}>
                  <td>{currentPage * limitPerPage + index + 1}</td>
                  <td>
                    {user.imageUrl ? (
                      <LazyLoadImage
                        src={user.imageUrl}
                        effect="blur"
                        className="w-[30px] h-[30px] rounded-full object-cover"
                      />
                    ) : (
                      <FaCircleUser size={30} />
                    )}
                  </td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.mobileNumber}</td>
                  <td>{user.points}</td>
                  <td>{user.referralCode}</td>
                  <td>{user.role}</td>
                  <td>
                    <div className="flex justify-center items-center gap-2.5">
                      <Link to={`/dashboard/view-user/${user._id}`} title="View">
                        <IoEyeOutline size={22} />
                      </Link>
                      <button title="Delete" onClick={() => handleDeleteUser(user._id)}>
                        <RiDeleteBin6Line className="text-red-500" size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginatedAdmins.length === 0 && (
                <tr>
                  <td colSpan="9" className="text-center py-5 text-gray-500">
                    No Admins Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5 flex justify-center lg:justify-end items-center gap-2.5">
        <button
          className={currentPage === 0 ? "text-gray-300" : "text-black"}
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 0))}
          disabled={currentPage === 0}
        >
          <IoIosArrowBack size={20} />
        </button>

        <span className="text-[15px] font-medium">{currentPage + 1}</span>

        <button
          className={!hasMore ? "text-gray-300" : "text-black"}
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

export default AdminList;
