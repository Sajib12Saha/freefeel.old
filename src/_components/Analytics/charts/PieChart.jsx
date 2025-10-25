
// import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

// const CustomPieChart = ({ data, title, loading = false }) => {
//   const isDarkMode = false;
  
//   // const COLORS = ['#dc2626', '#ef4444', '#f87171', '#fca5a5', '#fecaca'];
//   const COLORS = [
//   '#111827', // deep gray (replaces black)
//   '#7f1d1d', // deep red (red-900)
//   '#1e3a8a', // deep blue (blue-800)
//   '#dc2626', // red-600
//   '#1d4ed8', // blue-700
//   '#2563eb', // blue-600
//   '#b91c1c', // red-700
//   '#e11d48'  // rose-600 (rich deep red variant)
// ];



//   if (loading) {
//     return (
//       <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
//         <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
//           {title}
//         </h3>
//         <div className="h-[300px] flex items-center justify-center">
//           <div className="animate-pulse">
//             <div className="w-32 h-32 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-4"></div>
//             <div className="space-y-2">
//               <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded w-20 mx-auto"></div>
//               <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded w-16 mx-auto"></div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
//       <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
//         {title}
//       </h3>
//       <ResponsiveContainer width="100%" height={300}>
//         <PieChart>
//           <Pie
//             data={data}
//             cx="50%"
//             cy="50%"
//             labelLine={false}
//             outerRadius={80}
//             fill="#8884d8"
//             dataKey="value"
//             label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
//           >
//             {data.map((entry, index) => (
//               <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//             ))}
//           </Pie>
//           <Tooltip 
//             contentStyle={{
//               backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
//               border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
//               borderRadius: '8px',
//               color: isDarkMode ? '#ffffff' : '#000000'
//             }}
//           />
//           <Legend 
//             wrapperStyle={{
//               color: isDarkMode ? '#ffffff' : '#000000'
//             }}
//           />
//         </PieChart>
//       </ResponsiveContainer>
//     </div>
//   );
// };

// export default CustomPieChart;




import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';
import { useEffect, useState } from 'react';

const CustomPieChart = ({ data, title, loading = false }) => {
  // ✅ Detect dark mode using matchMedia
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const match = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDarkMode(match.matches);

    const handler = (e) => setIsDarkMode(e.matches);
    match.addEventListener('change', handler);
    return () => match.removeEventListener('change', handler);
  }, []);

const COLORS = [
  '#f87171', // light red
  '#60a5fa', // blue-400
  '#34d399', // green-400
  '#fbbf24', // amber-400
  '#a78bfa', // violet-400
  '#fb7185', // rose-400
  '#facc15', // yellow-400
  '#38bdf8', // sky-400
];


  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {title}
        </h3>
        <div className="h-[300px] flex items-center justify-center">
          <div className="animate-pulse">
            <div className="w-32 h-32 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-4"></div>
            <div className="space-y-2">
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded w-20 mx-auto"></div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded w-16 mx-auto"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-dark rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        {title}
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            label={({ name, percent }) =>
              `${name} ${(percent * 100).toFixed(0)}%`
            }
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{
              backgroundColor: isDarkMode ? '#1f2937' : '#ffffff', // gray-800 : white
              border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`, // gray-700 : gray-200
              borderRadius: '8px',
              color: isDarkMode ? '#ffffff' : '#000000',
            }}
            labelStyle={{
              color: isDarkMode ? '#d1d5db' : '#111827', // gray-300 : gray-900
            }}
          />

          <Legend
            wrapperStyle={{
              color: isDarkMode ? '#f9fafb' : '#111827', // gray-50 : gray-900
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomPieChart;
