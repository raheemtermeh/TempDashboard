import React from "react";
import NeumorphicCard from "../core/NeumorphicCard";
import { Download, FileText, Sheet, Server } from "lucide-react"; // نیاز به نصب lucide-react

const mockFiles = [
  {
    id: 1,
    name: "Initial_Scan_Report_Q3.pdf",
    type: "PDF",
    size: "2.4 MB",
    date: "2025-10-25",
  },
  {
    id: 2,
    name: "Vulnerability_List.xlsx",
    type: "Excel",
    size: "0.8 MB",
    date: "2025-10-25",
  },
  {
    id: 3,
    name: "Server_Logs_Analysis.zip",
    type: "Zip",
    size: "12.1 MB",
    date: "2025-10-26",
  },
];

const DataFiles = () => {
  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <h2 className="text-3xl font-extrabold text-green-400 mb-8 neon-text">
        SCAN REPORTS
      </h2>

      <NeumorphicCard className="p-4 sm:p-6 overflow-x-auto">
        <div className="min-w-full inline-block align-middle">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-700">
              <tr>
                {["File Name", "Type", "Size", "Date", "Action"].map(
                  (header) => (
                    <th
                      key={header}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                    >
                      {header}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {mockFiles.map((file) => (
                <tr
                  key={file.id}
                  className="hover:bg-gray-700/50 transition-colors duration-200"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-100 flex items-center">
                    {file.type === "PDF" && (
                      <FileText className="w-5 h-5 mr-2 text-red-400" />
                    )}
                    {file.type === "Excel" && (
                      <Sheet className="w-5 h-5 mr-2 text-green-400" />
                    )}
                    {file.type === "Zip" && (
                      <Server className="w-5 h-5 mr-2 text-blue-400" />
                    )}
                    {file.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                    {file.type}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                    {file.size}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                    {file.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="flex items-center text-cyan-400 hover:text-cyan-300 transition-colors duration-200">
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </NeumorphicCard>

      {/* دکمه‌های خروجی */}
      <div className="mt-8 flex flex-wrap gap-4 justify-end">
        <button className="flex items-center px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold transition-colors duration-300 shadow-md hover:shadow-red-500/50">
          <FileText className="w-5 h-5 mr-2" /> Export All to PDF
        </button>
        <button className="flex items-center px-4 py-2 rounded-xl bg-green-600 hover:bg-green-500 text-white font-bold transition-colors duration-300 shadow-md hover:shadow-green-500/50">
          <Sheet className="w-5 h-5 mr-2" /> Export All to Excel
        </button>
      </div>
    </div>
  );
};

export default DataFiles;
