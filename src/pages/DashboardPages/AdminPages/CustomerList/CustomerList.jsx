
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { TfiReload } from "react-icons/tfi";
import { IoEyeOutline } from "react-icons/io5";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaCircleUser } from "react-icons/fa6";
import { Helmet } from "react-helmet-async";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import Swal from "sweetalert2";
import Loader from "../../../../components/Loader/Loader";

// Mock data
const MOCK_USERS = [
  {
    _id: "1",
    name: "Sajib Chandra",
    email: "sajib@example.com",
    mobileNumber: "01712345678",
    points: 120,
    referralCode: "REF1234",
    role: "Customer",
    imageUrl: "https://i.pravatar.cc/150?img=1",
  },
  {
    _id: "2",
    name: "Ariana Rahman",
    email: "ariana@example.com",
    mobileNumber: "01887654321",
    points: 85,
    referralCode: "REF5678",
    role: "Customer",
    imageUrl: "https://i.pravatar.cc/150?img=2",
  },
  {
    _id: "3",
    name: "Tanvir Ahmed",
    email: "tanvir@example.com",
    mobileNumber: "01998765432",
    points: 65,
    referralCode: "REF9101",
    role: "Customer",
    imageUrl: "https://i.pravatar.cc/150?img=3",
  },
];

const CustomerList = () => {
  const [isResetQueryLoading, setIsResetQueryLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [limitPerPage, setLimitPerPage] = useState("5");
  const [filteredUsers, setFilteredUsers] = useState(MOCK_USERS);

  useEffect(() => {
    const filtered = MOCK_USERS.filter((user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [searchQuery]);

  const handleResetAllQuery = () => {
    setIsResetQueryLoading(true);
    try {
      setSearchQuery("");
      setLimitPerPage("5");
      setCurrentPage(0);
      setFilteredUsers(MOCK_USERS);
    } catch (error) {
      console.error(error);
    } finally {
      setTimeout(() => setIsResetQueryLoading(false), 500);
    }
  };

  const handleDeleteUser = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this user!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedUsers = filteredUsers.filter((u) => u._id !== id);
        setFilteredUsers(updatedUsers);
        Swal.fire("Deleted!", "User has been deleted.", "success");
      }
    });
  };

  if (!filteredUsers) {
    return <Loader />;
  }

  const totalUsers = filteredUsers.length;
  const paginatedUsers = filteredUsers.slice(
    currentPage * limitPerPage,
    currentPage * limitPerPage + parseInt(limitPerPage)
  );

  const hasMore = (currentPage + 1) * limitPerPage < filteredUsers.length;

  return (
    <div className="w-full h-full relative bg-gray-100 dark:bg-gray-800 rounded">
      <Helmet>
        <title>FreeFeel | Dashboard - Customer List</title>
        <meta
          name="description"
          content="Explore all users on the FreeFeel Dashboard."
        />
      </Helmet>

      {/* Search & Controls */}
      <div className="px-4 py-3 border-b border-dashed border-gray-300 dark:border-gray-600 flex justify-between items-center">
        <div className="flex items-center justify-between w-full">
          <h3 className="font-primary text-lg font-medium">
            Total Customer - {totalUsers}
          </h3>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search a user..."
              className="h-9 px-3 rounded border border-gray-400 dark:border-gray-600 bg-gray-100 dark:bg-gray-900"
            />
            <button
              onClick={handleResetAllQuery}
              className="w-10 h-9 bg-blue-500 hover:bg-blue-600 flex justify-center items-center rounded"
            >
              <TfiReload
                size={15}
                className={isResetQueryLoading ? "text-white animate-spin" : "text-white"}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="px-3 py-2">
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr className="bg-white dark:bg-black">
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
              {paginatedUsers.map((user, index) => (
                <tr key={user._id} className="border-b dark:border-gray-700">
                  <td>{currentPage * limitPerPage + index + 1}</td>
                  <td className="text-center">
                    {user.imageUrl ? (
                      <LazyLoadImage
                        src={user.imageUrl}
                        alt={user.name}
                        effect="blur"
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : (
                      <FaCircleUser size={25} />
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
                        <IoEyeOutline size={20} />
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
      <div className="flex justify-center lg:justify-end items-center gap-2 py-2">
        <button
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 0))}
          disabled={currentPage === 0}
          className={currentPage === 0 ? "text-gray-400" : "text-black"}
        >
          <IoIosArrowBack size={20} />
        </button>

        <span className="text-sm font-medium">{currentPage + 1}</span>

        <button
          onClick={() => hasMore && setCurrentPage((p) => p + 1)}
          disabled={!hasMore}
          className={!hasMore ? "text-gray-400" : "text-black"}
        >
          <IoIosArrowForward size={20} />
        </button>
      </div>
    </div>
  );
};

export default CustomerList;

