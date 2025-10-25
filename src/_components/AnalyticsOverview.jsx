import { useState, useEffect } from "react";

const mockActiveUsers = [
  { metricValues: [{ value: 125 }] }
];

const mockDeviceStats = [
  { dimensionValues: [{ value: "Desktop" }], metricValues: [{ value: 80 }] },
  { dimensionValues: [{ value: "Mobile" }], metricValues: [{ value: 40 }] },
  { dimensionValues: [{ value: "Tablet" }], metricValues: [{ value: 5 }] },
];

const mockTopCountries = [
  { dimensionValues: [{ value: "USA" }], metricValues: [{ value: 60 }] },
  { dimensionValues: [{ value: "UK" }], metricValues: [{ value: 25 }] },
  { dimensionValues: [{ value: "India" }], metricValues: [{ value: 40 }] },
];

const AnalyticsOverview = () => {
  const [activeUsers, setActiveUsers] = useState([]);
  const [deviceStats, setDeviceStats] = useState([]);
  const [topCountries, setTopCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  // Simulate loading data
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveUsers(mockActiveUsers);
      setDeviceStats(mockDeviceStats);
      setTopCountries(mockTopCountries);
      setLoading(false);
    }, 500); // simulate 500ms network delay

    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ padding: "2rem", maxWidth: 600 }}>
      <h2>📊 FreeFeel Analytics Snapshot</h2>

      {/* Active Users */}
      <section style={{ marginBottom: "1rem" }}>
        <h4>👥 Active Users (7 Days)</h4>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <strong>{activeUsers[0]?.metricValues?.[0]?.value || "0"}</strong>
        )}
      </section>

      {/* Devices */}
      <section style={{ marginBottom: "1rem" }}>
        <h4>📱 Device Category Breakdown</h4>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <ul>
            {deviceStats.map((row, idx) => (
              <li key={idx}>
                {row.dimensionValues?.[0]?.value}: {row.metricValues?.[0]?.value}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Top Countries */}
      <section>
        <h4>🌍 Top Countries</h4>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <ul>
            {topCountries.map((row, idx) => (
              <li key={idx}>
                {row.dimensionValues?.[0]?.value}: {row.metricValues?.[0]?.value}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

export default AnalyticsOverview;
