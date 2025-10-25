import { useState } from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaRegEdit } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import AddPromoCode from "../AddPromoCode/AddPromoCode";
import UpdatePromoCode from "../UpdatePromoCode/UpdatePromoCode";
import { Helmet } from "react-helmet-async";

// Mock data
const mockPromoCodes = [
  {
    _id: "1",
    promoCode: "DISCOUNT10",
    discountPercentage: 10,
    startDate: "2025-10-01",
    expiryDate: "2025-10-31",
    categories: ["Electronics", "Fashion"],
  },
  {
    _id: "2",
    promoCode: "FREESHIP",
    discountPercentage: 0,
    startDate: "2025-09-01",
    expiryDate: "2025-12-31",
    categories: ["All"],
  },
  {
    _id: "3",
    promoCode: "BLACKFRIDAY50",
    discountPercentage: 50,
    startDate: "2025-11-25",
    expiryDate: "2025-11-30",
    categories: ["Electronics"],
  },
];

const PromoCodes = () => {
  const [isUpdatePromoCode, setIsUpdatePromoCode] = useState(false);
  const [promoCodeId, setPromoCodeId] = useState(null);
  const [allPromoCode, setAllPromoCode] = useState(mockPromoCodes);

  // Delete PromoCode
  const handleDeletePromoCode = (id) => {
    if (window.confirm("Are you sure you want to delete this promo code?")) {
      setAllPromoCode(allPromoCode.filter((code) => code._id !== id));
    }
  };

  // Update PromoCode Component Open
  const handleOpenUpdatePromoCode = (id) => {
    setPromoCodeId(id);
    setIsUpdatePromoCode(true);
  };

  // Update PromoCode Component Close
  const handleCloseUpdatePromoCode = () => {
    setPromoCodeId(null);
    setIsUpdatePromoCode(false);
  };

  return (
    <div className="w-full h-full relative">
      <Helmet>
        <title>FreeFeel | Dashboard - All Promo Codes</title>
        <meta
          name="description"
          content="Explore all promo codes on the FreeFeel Dashboard."
        />
      </Helmet>

      <div className="flex flex-col lg:flex-row justify-center gap-2.5 lg:gap-5">
        {/* Add / Update PromoCode */}
        <div className="w-full lg:w-1/3 bg-gray-100 dark:bg-gray-800 rounded">
          {isUpdatePromoCode ? (
            <UpdatePromoCode
              id={promoCodeId}
              setIsUpdatePromoCode={setIsUpdatePromoCode}
              setPromoCodeId={setPromoCodeId}
            />
          ) : (
            <AddPromoCode />
          )}
        </div>

        {/* All Promo Codes Table */}
        <div className="w-full lg:w-2/3 bg-gray-100 dark:bg-gray-800 rounded">
          <h3 className="font-primary text-lg font-medium px-2.5 py-1.5 lg:px-5 lg:py-2.5 border-b border-dashed border-gray-300 dark:border-gray-600">
            All Promo Codes
          </h3>

          <div className="px-2.5 py-1.5 lg:px-5 lg:py-2.5">
            <div className="overflow-x-auto">
              <table className="table w-full text-center">
                <thead>
                  <tr className="bg-white dark:bg-black border-none">
                    <th className="text-[15px] font-primary font-medium text-light dark:text-dark">#</th>
                    <th className="text-[15px] font-primary font-medium text-light dark:text-dark">Code</th>
                    <th className="text-[15px] font-primary font-medium text-light dark:text-dark">Discount</th>
                    <th className="text-[15px] font-primary font-medium text-light dark:text-dark">Start / Expiry Date</th>
                    <th className="text-[15px] font-primary font-medium text-light dark:text-dark">Categories</th>
                    <th className="text-[15px] font-primary font-medium text-light dark:text-dark">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {allPromoCode.map((code, index) => (
                    <tr key={code._id} className="border-b border-gray-300 dark:border-gray-600">
                      <th className="text-[15px] font-primary font-medium text-light dark:text-dark">{index + 1}</th>
                      <td className="text-[15px] font-primary font-medium text-light dark:text-dark">{code.promoCode}</td>
                      <td className="text-[15px] font-primary font-medium text-light dark:text-dark">{code.discountPercentage}%</td>
                      <td className="text-[15px] font-primary font-medium text-light dark:text-dark">
                        <div className="space-y-1">
                          <p>{code.startDate}</p>
                          <p className="text-red-500 dark:text-red-500">{code.expiryDate}</p>
                        </div>
                      </td>
                      <td className="text-[15px] font-primary font-medium text-light dark:text-dark">
                        {Array.isArray(code.categories) && code.categories.length > 0 ? (
                          <div className="flex flex-wrap gap-2.5 justify-center">
                            {code.categories.map((category, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-1 bg-blue-100 text-blue-700 dark:bg-blue-800 dark:text-blue-200 rounded-full text-sm"
                              >
                                {category}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p className="text-gray-500 dark:text-gray-400">N/A</p>
                        )}
                      </td>
                      <td className="flex justify-center items-center gap-2.5">
                        {isUpdatePromoCode && code._id === promoCodeId ? (
                          <button title="Cancel" onClick={handleCloseUpdatePromoCode}>
                            <IoClose className="text-light dark:text-dark" size={18} />
                          </button>
                        ) : (
                          <button title="Update" onClick={() => handleOpenUpdatePromoCode(code._id)}>
                            <FaRegEdit className="text-light dark:text-dark" size={18} />
                          </button>
                        )}

                        <button title="Delete" onClick={() => handleDeletePromoCode(code._id)}>
                          <RiDeleteBin6Line className="text-red-500" size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {allPromoCode.length === 0 && <p className="text-center py-4">No promo codes available.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromoCodes;
