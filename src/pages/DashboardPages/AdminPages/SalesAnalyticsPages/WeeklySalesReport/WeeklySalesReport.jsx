import Loader from "../../../../../components/Loader/Loader";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useEffect, useState } from "react";
import moment from "moment";

const WeeklySalesReport = () => {
  const [activeTab, setActiveTab] = useState("Sales");
  const [weeklySales, setWeeklySales] = useState({ reports: [] });
  const [isLoading, setIsLoading] = useState(true);

  // Generate mock weekly data (last 7 days)
  const generateMockWeeklyData = () => {
    return Array.from({ length: 7 }, (_, i) => {
      const dateObj = moment().subtract(6 - i, "days");
      return {
        date: dateObj.format("MMM D"), // e.g., Oct 7
        day: dateObj.format("dddd"), // e.g., Monday
        totalOrders: Math.floor(Math.random() * 20),
        totalCost: Math.floor(Math.random() * 5000),
      };
    });
  };

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setWeeklySales({ reports: generateMockWeeklyData() });
      setIsLoading(false);
    }, 1000); // simulate loading

    return () => clearTimeout(timer);
  }, []);

  // Custom tooltip
  const customTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const { day, date, totalOrders, totalCost } = payload[0].payload;
      return (
        <div className="bg-white text-light dark:bg-black dark:text-dark p-2.5 rounded font-primary text-[15px] font-medium space-y-1">
          <p><strong className="text-blue-600">Day:</strong> {day}</p>
          <p><strong className="text-purple-600">Date:</strong> {date}</p>
          <p><strong className="text-red-600">Total Orders:</strong> {totalOrders}</p>
          <p><strong className="text-green-600">Total Sales:</strong> ৳{totalCost}</p>
        </div>
      );
    }
    return null;
  };

  if (isLoading) return <Loader />;

  return (
    <div className="relative w-full h-full p-2.5 lg:p-5">
      {/* Chart */}
      <div className="relative w-full h-[400px] mb-5">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={weeklySales.reports} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip content={customTooltip} />
            <Area
              type="monotone"
              dataKey={activeTab === "Sales" ? "totalCost" : "totalOrders"}
              stackId="1"
              stroke="#82ca9d"
              fill="#82ca9d"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Tab Buttons */}
      <div className="relative w-full h-full flex justify-center items-center gap-2.5">
        <button
          onClick={() => setActiveTab("Sales")}
          className={activeTab === "Sales"
            ? "font-primary text-[15px] font-medium text-blue-500 dark:text-blue-500"
            : "font-primary text-[15px] font-medium text-light dark:text-dark hover:text-blue-500 dark:hover:text-blue-500 transition-colors duration-300"
          }
        >
          Sales
        </button>
        <button
          onClick={() => setActiveTab("Orders")}
          className={activeTab === "Orders"
            ? "font-primary text-[15px] font-medium text-blue-500 dark:text-blue-500"
            : "font-primary text-[15px] font-medium text-light dark:text-dark hover:text-blue-500 dark:hover:text-blue-500 transition-colors duration-300"
          }
        >
          Orders
        </button>
      </div>
    </div>
  );
};

export default WeeklySalesReport;
