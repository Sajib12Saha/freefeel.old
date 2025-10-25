
import { useState } from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import { FaRegEdit } from "react-icons/fa";
import AddCategory from "../AddCategory/AddCategory";
import UpdateCategory from "../UpdateCategory/UpdateCategory";
import { IoClose } from "react-icons/io5";
import { Helmet } from "react-helmet-async";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";

// ✅ Mock category data
const mockCategories = [
  {
    _id: "1",
    imageUrl: "https://via.placeholder.com/80",
    categoryUrl: "electronics",
    categoryEng: "Electronics",
    categoryBan: "ইলেকট্রনিক্স",
    status: "Active",
  },
  {
    _id: "2",
    imageUrl: "https://via.placeholder.com/80",
    categoryUrl: "fashion",
    categoryEng: "Fashion",
    categoryBan: "ফ্যাশন",
    status: "Active",
  },
  {
    _id: "3",
    imageUrl: "https://via.placeholder.com/80",
    categoryUrl: "groceries",
    categoryEng: "Groceries",
    categoryBan: "মুদির জিনিস",
    status: "Inactive",
  },
];

const Categories = () => {
  const [isUpdateCategory, setIsUpdateCategory] = useState(false);
  const [categoryId, setCategoryId] = useState(null);
  const [allCategory, setAllCategory] = useState(mockCategories);

  // ✅ Delete Category (from mock data)
  const handleDeleteCategory = (id) => {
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
        const updatedCategories = allCategory.filter((c) => c._id !== id);
        setAllCategory(updatedCategories);
        Swal.fire({
          title: "Deleted!",
          text: "Category deleted successfully!",
          icon: "success",
        });
      }
    });
  };

  // ✅ Update Category (mock)
  const handleOpenUpdateCategory = (id) => {
    setCategoryId(id);
    setIsUpdateCategory(true);
  };

  const handleCloseUpdateCategory = () => {
    setCategoryId(null);
    setIsUpdateCategory(false);
  };

  return (
    <div className="w-full h-full relative">
      <Helmet>
        <title>FreeFeel | Dashboard - All Categories</title>
        <meta name="description" content="Explore all categories on the FreeFeel Dashboard." />
      </Helmet>

      <div className="flex flex-col lg:flex-row justify-center gap-2.5 lg:gap-5">
        {/* Add or Update Category */}
        <div className="w-full lg:w-1/3 bg-gray-100 dark:bg-gray-800 rounded">
          {isUpdateCategory ? (
            <UpdateCategory
              id={categoryId}
              refetch={() => {}}
              setIsUpdateCategory={setIsUpdateCategory}
              setCategoryId={setCategoryId}
            />
          ) : (
            <AddCategory refetch={() => {}} />
          )}
        </div>

        {/* Category List */}
        <div className="w-full lg:w-2/3 bg-gray-100 dark:bg-gray-800 rounded">
          <h3 className="font-primary text-lg font-medium px-2.5 py-1.5 lg:px-5 lg:py-2.5 border-b border-dashed border-gray-300 dark:border-gray-600">
            All Categories
          </h3>

          <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5">
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr className="bg-white dark:bg-black border-none">
                    <th>#</th>
                    <th>Category Image</th>
                    <th>Category (English)</th>
                    <th>Category (Bangla)</th>
                    <th>Status</th>
                    <th className="text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {allCategory.map((category, index) => (
                    <tr key={category._id} className="border-b border-gray-300 dark:border-gray-600">
                      <th>{index + 1}</th>
                      <td>
                        <div className="w-[80px] h-[80px] overflow-hidden">
                          <LazyLoadImage
                            src={category.imageUrl}
                            alt={category.categoryUrl}
                            effect="blur"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </td>
                      <td>
                        <Link
                          to={`/category/${category.categoryUrl}`}
                          className="hover:text-blue-500 dark:hover:text-blue-500 transition-colors duration-300"
                        >
                          {category.categoryEng}
                        </Link>
                      </td>
                      <td>{category.categoryBan}</td>
                      <td>{category.status}</td>
                      <td>
                        <div className="flex justify-center items-center gap-2.5">
                          {isUpdateCategory ? (
                            <>
                              {category._id === categoryId ? (
                                <button title="Cancel" onClick={handleCloseUpdateCategory}>
                                  <IoClose className="text-light dark:text-dark" size={18} />
                                </button>
                              ) : (
                                <FaRegEdit className="text-gray-300 dark:text-gray-600" size={18} />
                              )}
                            </>
                          ) : (
                            <button title="Update" onClick={() => handleOpenUpdateCategory(category._id)}>
                              <FaRegEdit className="text-light dark:text-dark" size={18} />
                            </button>
                          )}
                          <button title="Delete" onClick={() => handleDeleteCategory(category._id)}>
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
        </div>
      </div>
    </div>
  );
};

export default Categories;

