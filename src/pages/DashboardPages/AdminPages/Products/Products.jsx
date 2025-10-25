import { FaPlus, FaRegEdit } from "react-icons/fa";
import { Link } from "react-router-dom";
import { RiDeleteBin6Line } from "react-icons/ri";
import Swal from "sweetalert2";
import { useEffect, useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { TfiReload } from "react-icons/tfi";
import Loader from "../../../../components/Loader/Loader";
import { Helmet } from "react-helmet-async";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";

// MOCK DATA
const MOCK_CATEGORIES = ["Electronics", "Fashion", "Books", "Shoes"];

const MOCK_PRODUCTS = [
  {
    _id: "1",
    titleEng: "Smartphone",
    titleBan: "স্মার্টফোন",
    category: "Electronics",
    regularPrice: 15000,
    discountPercentage: 10,
    quantity: 20,
    stockStatus: "In Stock",
    styleNumber: "ST001",
    images: ["https://via.placeholder.com/80"],
    productUrl: "smartphone",
  },
  {
    _id: "2",
    titleEng: "Running Shoes",
    titleBan: "রানিং জুতো",
    category: "Shoes",
    regularPrice: 4000,
    discountPercentage: 5,
    quantity: 15,
    stockStatus: "Limited Stock",
    styleNumber: "ST002",
    images: ["https://via.placeholder.com/80"],
    productUrl: "running-shoes",
  },
  {
    _id: "3",
    titleEng: "Novel Book",
    titleBan: "উপন্যাস বই",
    category: "Books",
    regularPrice: 500,
    discountPercentage: 0,
    quantity: 50,
    stockStatus: "In Stock",
    styleNumber: "ST003",
    images: ["https://via.placeholder.com/80"],
    productUrl: "novel-book",
  },
];

const Products = () => {
  const [isResetQueryLoading, setIsResetQueryLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [limitPerPage, setLimitPerPage] = useState(5);

  const [allProduct, setAllProduct] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [hasMore, setHasMore] = useState(false);

  // Filter and paginate products
  useEffect(() => {
    let filtered = MOCK_PRODUCTS.filter(
      (p) =>
        p.titleEng.toLowerCase().includes(searchQuery.toLowerCase()) &&
        (selectedCategory ? p.category === selectedCategory : true)
    );

    setTotalProducts(filtered.length);

    const start = currentPage * limitPerPage;
    const end = start + limitPerPage;
    setAllProduct(filtered.slice(start, end));
    setHasMore(end < filtered.length);
  }, [currentPage, limitPerPage, searchQuery, selectedCategory]);

  const handleResetAllQuery = () => {
    setIsResetQueryLoading(true);
    setSearchQuery("");
    setSelectedCategory("");
    setLimitPerPage(5);
    setCurrentPage(0);
    setTimeout(() => setIsResetQueryLoading(false), 500);
  };

  const handleDeleteProduct = (id) => {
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
        const updated = MOCK_PRODUCTS.filter((p) => p._id !== id);
        // For demo, update local state
        setAllProduct((prev) => prev.filter((p) => p._id !== id));
        setTotalProducts((prev) => prev - 1);
        Swal.fire("Deleted!", "Product deleted successfully", "success");
      }
    });
  };

  if (!allProduct) return <Loader />;

  return (
    <div className="w-full h-full relative bg-gray-100 dark:bg-gray-800 rounded">
      <Helmet>
        <title>FreeFeel | Dashboard - All Products</title>
        <meta
          name="description"
          content="Explore all products on the FreeFeel Dashboard."
        />
      </Helmet>

      {/* Search and Reset */}
      <div className="px-4 py-3 border-b border-dashed border-gray-300 dark:border-gray-600 flex justify-between items-center">
        <div className="w-full lg:w-1/2 flex justify-between items-center">
          <h3 className="w-full font-primary text-lg font-medium text-start">
            Total Products {totalProducts}
          </h3>
          <Link
            to="/dashboard/add-new-product"
            className="relative w-auto h-9 flex justify-center items-center lg:hidden gap-1.5 bg-blue-500 hover:bg-blue-600 transition-colors duration-300 px-2.5 rounded text-white"
          >
            <FaPlus size={12} />
            <span className="text-[15px] font-primary font-medium">Add New</span>
          </Link>
        </div>

        <div className="w-full lg:w-1/2 flex justify-between items-center gap-2.5">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search a product..."
            className="w-full h-9 bg-gray-100 dark:bg-gray-800 text-light dark:text-dark border border-gray-300 dark:border-gray-600 rounded px-2.5 font-primary text-[15px]"
          />
          <button
            onClick={handleResetAllQuery}
            className="w-12 h-9 bg-blue-500 hover:bg-blue-600 flex justify-center items-center rounded"
          >
            <TfiReload
              size={15}
              className={isResetQueryLoading ? "text-white animate-spin" : "text-white"}
            />
          </button>
          <Link
            to="/dashboard/add-new-product"
            className="hidden lg:flex w-auto h-9 justify-center items-center gap-1.5 bg-blue-500 hover:bg-blue-600 rounded text-white px-2.5"
          >
            <FaPlus size={12} />
            <span className="text-[15px] font-primary font-medium">Add New</span>
          </Link>
        </div>
      </div>

      {/* Filter and Limit */}
      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5 flex justify-between items-center">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="h-9 bg-gray-100 dark:bg-gray-800 text-light dark:text-dark border border-gray-300 dark:border-gray-600 rounded px-2.5"
        >
          <option value="">All Category</option>
          {MOCK_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={limitPerPage}
          onChange={(e) => setLimitPerPage(Number(e.target.value))}
          className="h-9 bg-gray-100 dark:bg-gray-800 text-light dark:text-dark border border-gray-300 dark:border-gray-600 rounded px-2.5"
        >
          {[5, 10, 20, 50, 100].map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>
      </div>

      {/* Products Table */}
      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5 overflow-x-auto">
        <table className="table text-center">
          <thead>
            <tr className="bg-white dark:bg-black">
              {[
                "#",
                "Product",
                "Category",
                "Price",
                "Discount",
                "Quantity",
                "Stock Status",
                "Style Number",
                "Action",
              ].map((th) => (
                <th key={th} className="text-[15px] font-primary font-medium text-light dark:text-dark">
                  {th}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {allProduct.map((product, index) => (
              <tr
                key={product._id}
                className="border-b border-gray-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 dark:border-gray-600"
              >
                <td>{currentPage * limitPerPage + index + 1}</td>
                <td className="flex items-center gap-2.5">
                  <LazyLoadImage
                    src={product.images[0]}
                    alt={product.titleEng}
                    effect="blur"
                    className="w-12 h-14 object-cover"
                  />
                  <div>
                    <Link
                      to={`/product-details/${product.productUrl}`}
                      className="block text-blue-500 hover:underline"
                    >
                      {product.titleEng}
                    </Link>
                    <span className="text-sm text-gray-500">{product.titleBan}</span>
                  </div>
                </td>
                <td>{product.category}</td>
                <td>৳ {product.regularPrice}</td>
                <td>{product.discountPercentage} %</td>
                <td>{product.quantity}</td>
                <td
                  className={
                    product.stockStatus === "In Stock"
                      ? "text-green-500"
                      : product.stockStatus === "Limited Stock"
                      ? "text-yellow-500"
                      : "text-red-500"
                  }
                >
                  {product.stockStatus}
                </td>
                <td>{product.styleNumber}</td>
                <td className="flex justify-center items-center gap-2.5">
                  <Link to={`/dashboard/update-product/${product._id}`} title="Update">
                    <FaRegEdit size={18} />
                  </Link>
                  <button title="Delete" onClick={() => handleDeleteProduct(product._id)}>
                    <RiDeleteBin6Line className="text-red-500" size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5 flex justify-center lg:justify-end items-center gap-2.5">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 0))}
          disabled={currentPage === 0}
          className={currentPage === 0 ? "text-gray-300" : "text-black"}
        >
          <IoIosArrowBack size={20} />
        </button>
        <span className="text-[15px] font-medium">{currentPage + 1}</span>
        <button
          onClick={() => hasMore && setCurrentPage((prev) => prev + 1)}
          disabled={!hasMore}
          className={!hasMore ? "text-gray-300" : "text-black"}
        >
          <IoIosArrowForward size={20} />
        </button>
      </div>
    </div>
  );
};

export default Products;
