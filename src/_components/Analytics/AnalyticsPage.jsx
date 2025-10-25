import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Download, Eye, Clock, TrendingUp } from "lucide-react";
import CustomPieChart from "./charts/PieChart";
import StatsCard from "./StatsCard";
import { CiUser } from "react-icons/ci";
import Flag from "react-world-flags";

const dateRanges = [
  { value: "1d", label: "Last 24 hours" },
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
];

// ✅ Mock Data for testing
const mockAnalyticsData = {
  activeUsers: [{ metricValues: [{ value: "512" }] }],
  pageViews: [{ metricValues: [{ value: "1450" }] }],
  bounceRate: [{ metricValues: [{ value: "38.6" }] }],
  sessionDuration: [{ metricValues: [{ value: "243" }] }], // seconds
  deviceStats: [
    { dimensionValues: [{ value: "Desktop" }], metricValues: [{ value: "65" }] },
    { dimensionValues: [{ value: "Mobile" }], metricValues: [{ value: "25" }] },
    { dimensionValues: [{ value: "Tablet" }], metricValues: [{ value: "10" }] },
  ],
  trafficSources: [
    { name: "Organic Search", value: 40 },
    { name: "Direct", value: 35 },
    { name: "Referral", value: 15 },
    { name: "Social", value: 10 },
  ],
  topPages: [
    { page: "/home", views: "540" },
    { page: "/products", views: "320" },
    { page: "/contact", views: "200" },
  ],
  topCountries: [
    { dimensionValues: [{ value: "Bangladesh" }], metricValues: [{ value: "150" }] },
    { dimensionValues: [{ value: "India" }], metricValues: [{ value: "100" }] },
    { dimensionValues: [{ value: "USA" }], metricValues: [{ value: "80" }] },
  ],
};

const COUNTRY_CODES = { Bangladesh: "BD", India: "IN", USA: "US" };

const AnalyticsPage = () => {
  const [dateRange, setDateRange] = useState("7d");

  // Mock data extraction
  const activeUsersData = mockAnalyticsData.activeUsers;
  const pageViewsData = mockAnalyticsData.pageViews;
  const bounceRateData = mockAnalyticsData.bounceRate;
  const sessionData = mockAnalyticsData.sessionDuration;
  const deviceStats = mockAnalyticsData.deviceStats;
  const trafficSources = mockAnalyticsData.trafficSources;
  const topPages = mockAnalyticsData.topPages;
  const topCountriesData = mockAnalyticsData.topCountries;

  const trafficSourceData = trafficSources.map((item) => ({
    name: item.name,
    value: item.value,
  }));

  const totalVisitors = activeUsersData[0]?.metricValues[0]?.value || "0";
  const pageViews = pageViewsData[0]?.metricValues[0]?.value || "0";
  const bounceRateRaw = bounceRateData[0]?.metricValues[0]?.value || "0";
  const bounceRate = parseFloat(bounceRateRaw).toFixed(2);
  const sessionDurationRaw = sessionData[0]?.metricValues[0]?.value || "0";
  const sessionDuration = `${Math.floor(sessionDurationRaw / 60)}m ${Math.floor(
    sessionDurationRaw % 60
  )}s`;

  const deviceData = deviceStats.map((row) => ({
    name: row.dimensionValues[0]?.value,
    value: parseInt(row.metricValues[0]?.value),
  }));

  const topCountries = topCountriesData.map((row) => {
    const countryName = row.dimensionValues[0]?.value || "Unknown";
    const visitors = parseInt(row.metricValues[0]?.value || "0");
    const countryCode = COUNTRY_CODES[countryName] || "US";
    return { country: countryName, visitors, code: countryCode };
  });

  return (
    <div title="Analytics Dashboard">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div className="flex items-center space-x-4">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 bg-white dark:bg-[#1f2937] border border-gray-200 dark:border-dark-700 rounded-lg"
          >
            {dateRanges.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Live</span>
          </div>
        </div>
        <motion.button
          onClick={() => window.print()}
          className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-rose-700 hover:bg-gray-200 dark:hover:bg-dark-600 rounded-lg"
        >
          <Download className="w-4 h-4" />
          <span>Export</span>
        </motion.button>
      </div>

      {/* Stat Cards */}
      <div className="grid print:grid-cols-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard title="Total Visitors" value={totalVisitors} icon={CiUser} color="primary" />
        <StatsCard title="Page Views" value={pageViews} icon={Eye} color="blue" />
        <StatsCard title="Avg. Session Duration" value={sessionDuration} icon={Clock} color="green" />
        <StatsCard title="Bounce Rate" value={bounceRate + "%"} icon={TrendingUp} color="purple" />
      </div>

      {/* Charts */}
      <div className="grid print:grid-cols-2 grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <CustomPieChart title="Device Types" data={deviceData} />
        <CustomPieChart title="Traffic Sources" data={trafficSourceData} />
      </div>

      {/* Top Pages */}
      <div className="bg-white dark:bg-dark rounded-xl shadow-lg border border-gray-200 dark:border-dark-700 p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-800 dark:text-white">
          <Eye className="w-5 h-5 mr-2" /> Top Pages
        </h3>
        <div className="space-y-4">
          {topPages.map((page, idx) => (
            <div key={idx} className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-2">
              <div className="flex flex-col">
                <span className="font-medium text-gray-800 dark:text-gray-200">{page.page}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">{page.views} views</span>
              </div>
              <span className="text-sm px-3 py-1 bg-gray-100 dark:bg-rose-700 rounded-full">#{idx + 1}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Top Countries */}
      <div className="bg-white dark:bg-dark rounded-xl shadow-lg border border-gray-200 dark:border-dark-700 p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-800 dark:text-white">
          <MapPin className="w-5 h-5 mr-2" /> Top Countries
        </h3>
        <div className="space-y-4">
          {topCountries.map((country, index) => {
            const total = topCountries.reduce((sum, c) => sum + c.visitors, 0);
            const percentage = ((country.visitors / total) * 100).toFixed(1);
            return (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Flag code={country.code} style={{ width: 22, height: 16, borderRadius: 3 }} />
                  <span className="font-medium text-gray-800 dark:text-gray-200">{country.country}</span>
                </div>
                <div className="flex items-center gap-4">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {country.visitors.toLocaleString()}
                  </p>
                  <div className="w-24 h-2 bg-gray-200 rounded-full">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
