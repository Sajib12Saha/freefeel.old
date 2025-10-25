import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";

import {
  FaBoxOpen,
  FaCheckCircle,
  FaTimesCircle,
  FaHourglassHalf,
} from "react-icons/fa";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
  AreaChart,
  Area,
} from "recharts";

import moment from "moment";

const COLORS = ["#FACC15", "#60A5FA", "#4ADE80", "#F87171", "#A78BFA"];

const StatCard = ({ icon, title, count, amount }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className="bg-white dark:bg-zinc-900 p-5 rounded-xl shadow hover:shadow-lg transition-all hover:scale-[1.02]"
  >
    <div className="flex items-center gap-4">
      <div className="bg-gray-200 dark:bg-gray-800 p-3 rounded-full text-xl text-blue-600 dark:text-blue-400">
        {icon}
      </div>
      <div>
        <h3 className="text-3xl font-bold">{count ?? 0}</h3>
        <p className="text-gray-600 dark:text-gray-400">{title}</p>
        {amount !== undefined && (
          <p className="mt-1 font-semibold text-lg text-green-600 dark:text-green-400">
            ৳ {amount.toLocaleString()}
          </p>
        )}
      </div>
    </div>
  </motion.div>
);

const DashboardChartCard = ({ title, children }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.4 }}
    className="bg-white dark:bg-zinc-900 p-5 rounded-xl shadow w-full"
  >
    <h3 className="text-xl font-semibold mb-4">{title}</h3>
    <div className="w-full h-64">{children}</div>
  </motion.div>
);

const EmployeeHome = () => {
  // Mock order statistics
  const [orderStats] = useState({
    totalOrders: 120,
    pendingOrders: 20,
    deliveredOrders: 90,
    cancelledOrders: 10,
    totalOrderPrice: 150000,
    pendingOrderPrice: 20000,
    deliveredOrderPrice: 120000,
    cancelledOrderPrice: 10000,
  });

  // Mock weekly sales
  const [weeklySales] = useState({
    reports: Array.from({ length: 7 }).map((_, i) => ({
      day: moment().subtract(i, "days").format("ddd"),
      totalCost: Math.floor(Math.random() * 5000),
      totalOrders: Math.floor(Math.random() * 20),
    })).reverse(),
  });

  // Mock monthly sales
  const [selectedMonth, setSelectedMonth] = useState(moment().month() + 1);
  const [selectedYear, setSelectedYear] = useState(moment().year());
  const [monthlySales] = useState({
    reports: Array.from({ length: 30 }).map((_, i) => ({
      date: moment().date(i + 1).format("DD MMM"),
      totalCost: Math.floor(Math.random() * 5000),
      totalOrders: Math.floor(Math.random() * 20),
    })),
  });

  // Mock yearly sales
  const [yearlySales] = useState({
    reports: Array.from({ length: 12 }).map((_, i) => ({
      month: moment().month(i).format("MMM"),
      totalSalesCost: Math.floor(Math.random() * 50000),
      totalDeliveredOrdersCost: Math.floor(Math.random() * 40000),
      totalCanceledOrdersCost: Math.floor(Math.random() * 10000),
    })),
  });

  // Pie chart data
  const orderStatusData = [
    { name: "Pending", value: orderStats.pendingOrders, color: COLORS[0] },
    { name: "Delivered", value: orderStats.deliveredOrders, color: COLORS[2] },
    { name: "Cancelled", value: orderStats.cancelledOrders, color: COLORS[3] },
  ];

  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    return (
      percent > 0.05 && (
        <text
          x={x}
          y={y}
          fill="white"
          textAnchor={x > cx ? "start" : "end"}
          dominantBaseline="central"
          fontSize={12}
        >
          {`${(percent * 100).toFixed(0)}%`}
        </text>
      )
    );
  };

  return (
    <div className="w-full h-full bg-light dark:bg-dark p-5 space-y-6">
      <Helmet>
        <title>Employee Dashboard | FreeFeel</title>
      </Helmet>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
        <StatCard
          icon={<FaBoxOpen />}
          title="Total Orders"
          count={orderStats.totalOrders}
          amount={orderStats.totalOrderPrice}
        />
        <StatCard
          icon={<FaHourglassHalf />}
          title="Pending Orders"
          count={orderStats.pendingOrders}
          amount={orderStats.pendingOrderPrice}
        />
        <StatCard
          icon={<FaCheckCircle />}
          title="Delivered Orders"
          count={orderStats.deliveredOrders}
          amount={orderStats.deliveredOrderPrice}
        />
        <StatCard
          icon={<FaTimesCircle />}
          title="Cancelled Orders"
          count={orderStats.cancelledOrders}
          amount={orderStats.cancelledOrderPrice}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Pie Chart */}
        <DashboardChartCard title="Order Status Distribution">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={orderStatusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={renderCustomizedLabel}
                labelLine={false}
                fill="#8884d8"
              >
                {orderStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </DashboardChartCard>

        {/* Weekly Line Chart */}
        <DashboardChartCard title="Weekly Sales & Orders">
          <ResponsiveContainer>
            <LineChart data={weeklySales.reports}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="totalCost"
                stroke={COLORS[2]}
                name="Total Sales (৳)"
              />
              <Line
                type="monotone"
                dataKey="totalOrders"
                stroke={COLORS[1]}
                name="Total Orders"
              />
            </LineChart>
          </ResponsiveContainer>
        </DashboardChartCard>
      </div>

      {/* Monthly & Yearly */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Monthly */}
        <DashboardChartCard title="Monthly Sales Report">
          <div className="flex gap-3 mb-3 items-center">
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
              className="p-2 bg-white dark:bg-gray-800 rounded text-light dark:text-dark border border-gray-400"
            >
              {moment.months().map((month, i) => (
                <option key={i} value={i + 1}>
                  {month}
                </option>
              ))}
            </select>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              className="p-2 bg-white dark:bg-gray-800 rounded text-light dark:text-dark border border-gray-400"
            >
              {[...Array(10)].map((_, i) => {
                const year = moment().year() - i;
                return (
                  <option key={year} value={year}>
                    {year}
                  </option>
                );
              })}
            </select>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={monthlySales.reports}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="totalCost"
                stroke={COLORS[2]}
                fill={COLORS[2]}
              />
              <Area
                type="monotone"
                dataKey="totalOrders"
                stroke={COLORS[1]}
                fill={COLORS[1]}
              />
            </AreaChart>
          </ResponsiveContainer>
        </DashboardChartCard>

        {/* Yearly */}
        <DashboardChartCard title="Yearly Sales Report">
          <div className="mb-3">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              className="p-2 bg-white dark:bg-gray-800 rounded text-light dark:text-dark border border-gray-400"
            >
              {[...Array(10)].map((_, i) => {
                const year = moment().year() - i;
                return (
                  <option key={year} value={year}>
                    {year}
                  </option>
                );
              })}
            </select>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={yearlySales.reports}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="totalSalesCost" fill={COLORS[2]} name="Total Sales" />
              <Bar
                dataKey="totalDeliveredOrdersCost"
                fill={COLORS[3]}
                name="Delivered Sales"
              />
              <Bar
                dataKey="totalCanceledOrdersCost"
                fill={COLORS[4]}
                name="Cancelled Sales"
              />
            </BarChart>
          </ResponsiveContainer>
        </DashboardChartCard>
      </div>
    </div>
  );
};

export default EmployeeHome;
