import Loader from "../../../../../components/Loader/Loader";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import moment from "moment";
import { useState, useEffect } from "react";

const DailySalesReport = () => {
  const [dailySales, setDailySales] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data
  const mockDailySales = Array.from({ length: 24 }, (_, i) => ({
    hour: i,
    totalOrders: Math.floor(Math.random() * 20),
    totalCost: Math.floor(Math.random() * 5000),
  }));

  useEffect(() => {
    // Simulate API fetch delay
    const timer = setTimeout(() => {
      setDailySales(mockDailySales);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Format data for recharts (12-hour format)
  const formattedData = dailySales.map((item) => {
    const hour24 = item.hour.toString().padStart(2, "0");
    return {
      hourLabel: moment(`${hour24}:00`, "HH:mm").format("h A"),
      totalOrders: item.totalOrders,
      totalCost: item.totalCost,
    };
  });

  // Custom tooltip
  const customTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const { hourLabel, totalOrders, totalCost } = payload[0].payload;
      return (
        <div className="bg-white text-light dark:bg-black dark:text-dark p-2.5 rounded font-primary text-[15px] font-medium space-y-1">
          <p><strong>Hour:</strong> {hourLabel}</p>
          <p><strong>Total Orders:</strong> {totalOrders}</p>
          <p><strong>Total Sales:</strong> ৳{totalCost}</p>
        </div>
      );
    }
    return null;
  };

  if (isLoading) return <Loader />;

  return (
    <div className="relative w-full h-full p-2.5 lg:p-5">
      <h2 className="text-xl font-bold mb-4 text-red-600">
        Daily Sales Report (24 Hours)
      </h2>

      <ResponsiveContainer width="100%" height={400}>
        <LineChart
          data={formattedData}
          margin={{ top: 10, right: 20, left: 0, bottom: 60 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="hourLabel"
            angle={-45}
            textAnchor="end"
            height={60}
            interval={1}
            tick={{ fill: "#dc2626", fontWeight: "600", fontSize: 12 }}
            axisLine={{ stroke: "#dc2626" }}
            tickLine={{ stroke: "#f87171" }}
          />
          <YAxis
            tick={{ fill: "#dc2626", fontSize: 12 }}
            axisLine={{ stroke: "#dc2626" }}
            tickLine={{ stroke: "#f87171" }}
          />
          <Tooltip content={customTooltip} />
          <Line
            type="monotone"
            dataKey="totalCost"
            stroke="#dc2626"
            strokeWidth={2.5}
            dot={{ r: 3 }}
            activeDot={{ r: 6 }}
            name="Total Sales"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DailySalesReport;
