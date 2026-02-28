
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function ViewDailyResult() {
  const { studentId } = useParams();

  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const startYear = 2023;

  const [results, setResults] = useState([]);
  const [month, setMonth] = useState(currentMonth);
  const [year, setYear] = useState(currentYear);
  const [loading, setLoading] = useState(false);

  const years = Array.from(
    { length: currentYear - startYear + 1 },
    (_, i) => startYear + i
  );

  useEffect(() => {
    if (!studentId) return;

    setLoading(true);

    axios
      .get(
        `http://localhost:5000/api/results/${studentId}?month=${month}&year=${year}`
      )
      .then((res) => setResults(res.data))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, [studentId, month, year]);

  // 📊 Stats
  const avg =
    results.length > 0
      ? Math.round(
          results.reduce((sum, r) => sum + (r.percentage || 0), 0) /
            results.length
        )
      : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eef2ff] via-[#fdf2f8] to-[#ecfeff] p-6">

      {/* 🔝 HEADER */}
      <div className="sticky top-0 z-10 backdrop-blur-xl bg-white/60 border border-white/40 shadow-md rounded-2xl px-6 py-4 flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold tracking-tight text-gray-800">
          📊 Performance Dashboard
        </h2>

        <div className="flex gap-3">
          {/* Month */}
          <select
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
            className="px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-purple-400 outline-none bg-white shadow-sm"
          >
            {[...Array(12).keys()].map((m) => {
              const isFuture =
                year === currentYear && m > currentMonth;

              return (
                <option key={m} value={m} disabled={isFuture}>
                  {new Date(0, m).toLocaleString("default", {
                    month: "long",
                  })}
                </option>
              );
            })}
          </select>

          {/* Year */}
          <select
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-400 outline-none bg-white shadow-sm"
          >
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 📊 STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        <div className="p-5 rounded-2xl bg-white/60 backdrop-blur-lg shadow hover:scale-105 transition">
          <p className="text-gray-500 text-sm">Total Days</p>
          <h3 className="text-2xl font-bold text-indigo-600">
            {results.length}
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-white/60 backdrop-blur-lg shadow hover:scale-105 transition">
          <p className="text-gray-500 text-sm">Average Score</p>
          <h3 className="text-2xl font-bold text-purple-600">
            {avg}%
          </h3>
        </div>

        <div className="p-5 rounded-2xl bg-white/60 backdrop-blur-lg shadow hover:scale-105 transition">
          <p className="text-gray-500 text-sm">Best Score</p>
          <h3 className="text-2xl font-bold text-green-600">
            {results.length
              ? Math.max(...results.map((r) => r.percentage || 0))
              : 0}
            %
          </h3>
        </div>
      </div>

      {/* ⏳ LOADING */}
      {loading ? (
        <div className="flex justify-center items-center h-40">
          <div className="h-10 w-10 border-4 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : results.length === 0 ? (
        /* ❌ EMPTY */
        <div className="text-center bg-white/60 backdrop-blur-lg p-10 rounded-2xl shadow">
          <p className="text-gray-600 text-lg font-medium">
            No results found
          </p>
        </div>
      ) : (
        /* 📋 TABLE */
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-lg overflow-hidden">

          <table className="w-full">
            <thead className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
              <tr>
                <th className="p-4 text-sm">Date</th>
                <th className="p-4 text-sm">Homework</th>
                <th className="p-4 text-sm">Guardian</th>
                <th className="p-4 text-sm">Teacher</th>
                <th className="p-4 text-sm">Performance</th>
              </tr>
            </thead>

            <tbody>
              {results.map((r) => (
                <tr
                  key={r._id}
                  className="text-center border-t hover:bg-indigo-50 transition-all"
                >
                  <td className="p-4 text-gray-700">
                    {new Date(r.date).toLocaleDateString()}
                  </td>

                  <td className="p-4 font-semibold text-blue-600">
                    {r.homeworkScore ?? 0}
                  </td>

                  <td className="p-4 font-semibold text-pink-600">
                    {r.guardianScore ?? 0}
                  </td>

                  <td className="p-4 font-semibold text-green-600">
                    {r.teacherScore ?? 0}
                  </td>

                  {/* 🔥 PROGRESS BAR */}
                  <td className="p-4">
                    <div className="w-full bg-gray-200 rounded-full h-3 relative overflow-hidden">
                      <div
                        className="h-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-700"
                        style={{ width: `${r.percentage || 0}%` }}
                      ></div>
                    </div>
                    <p className="text-xs mt-1 font-medium text-gray-600">
                      {r.percentage ?? 0}%
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}



// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useParams } from "react-router-dom";

// export default function ViewDailyResult() {
//   const { studentId } = useParams();

//   const currentDate = new Date();
//   const currentMonth = currentDate.getMonth();
//   const currentYear = currentDate.getFullYear();

//   const startYear = 2023; // change if your project started earlier

//   const [results, setResults] = useState([]);
//   const [month, setMonth] = useState(currentMonth);
//   const [year, setYear] = useState(currentYear);

//   // 🔥 Dynamic Year List
//   const years = Array.from(
//     { length: currentYear - startYear + 1 },
//     (_, i) => startYear + i
//   );

//   // 📡 Fetch Results
//   useEffect(() => {
//     if (!studentId) return;

//     axios
//       .get(
//         `http://localhost:5000/api/results/${studentId}?month=${month}&year=${year}`
//       )
//       .then(res => setResults(res.data))
//       .catch(err => console.log(err));

//   }, [studentId, month, year]);

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       <h2 className="text-2xl font-bold mb-6 text-gray-800">
//         Daily Results
//       </h2>

//       {/* 🔽 Filters */}
//       <div className="mb-6 flex gap-4">

//         {/* Month Dropdown */}
//         <select
//           value={month}
//           onChange={(e) => setMonth(Number(e.target.value))}
//           className="border p-2 rounded"
//         >
//           {[...Array(12).keys()].map(m => {
//             const isFuture =
//               year === currentYear && m > currentMonth;

//             return (
//               <option
//                 key={m}
//                 value={m}
//                 disabled={isFuture}
//               >
//                 {new Date(0, m).toLocaleString("default", {
//                   month: "long"
//                 })}
//               </option>
//             );
//           })}
//         </select>

//         {/* Year Dropdown */}
//         <select
//           value={year}
//           onChange={(e) => setYear(Number(e.target.value))}
//           className="border p-2 rounded"
//         >
//           {years.map(y => (
//             <option key={y} value={y}>{y}</option>
//           ))}
//         </select>

//       </div>

//       {/* 📊 Table */}
//       {results.length === 0 ? (
//         <p className="text-gray-600">No results found.</p>
//       ) : (
//         <table className="w-full bg-white rounded shadow">
//           <thead className="bg-blue-100">
//             <tr>
//               <th className="p-2">Date</th>
//               <th className="p-2">Homework</th>
//               <th className="p-2">Guardian</th>
//               <th className="p-2">Teacher</th>
//               <th className="p-2">%</th>
//             </tr>
//           </thead>
//           <tbody>
//             {results.map(r => (
//               <tr key={r._id} className="border-t text-center">
//                 <td className="p-2">
//                   {new Date(r.date).toLocaleDateString()}
//                 </td>
//                 <td className="p-2">{r.homeworkScore ?? 0}</td>
//                 <td className="p-2">{r.guardianScore ?? 0}</td>
//                 <td className="p-2">{r.teacherScore ?? 0}</td>
//                 <td className="p-2 font-semibold">
//                   {r.percentage ?? 0}%
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// }
