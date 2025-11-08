import React from "react";
import NeumorphicCard from "../core/NeumorphicCard";
import NeonButton from "../core/NeonButton";
import MetricCard from "./Dashboard/MetricCard"; // استفاده مجدد از MetricCard
import { Server, Zap, ShieldOff, CheckCircle, Globe, List } from "lucide-react";

const mockAssets = [
  {
    id: "SVR-001",
    type: "Server",
    ip: "192.168.1.10",
    status: "Online",
    vulns: 5,
    critical: 1,
    color: "red",
  },
  {
    id: "WEB-003",
    type: "Domain",
    ip: "www.corp.com",
    status: "Online",
    vulns: 0,
    critical: 0,
    color: "green",
  },
  {
    id: "API-GW",
    type: "Service",
    ip: "api.corp.com",
    status: "Warning",
    vulns: 12,
    critical: 0,
    color: "yellow",
  },
  {
    id: "SVR-DB",
    type: "Server",
    ip: "10.0.0.5",
    status: "Offline",
    vulns: 0,
    critical: 0,
    color: "cyan",
  },
];

const AssetInventory = () => {
  const totalAssets = mockAssets.length;
  const vulnerableAssets = mockAssets.filter((a) => a.vulns > 0).length;
  const criticalAssets = mockAssets.filter((a) => a.critical > 0).length;

  return (
    <div className="p-8">
      <h2 className="text-4xl font-extrabold text-cyan-400 mb-8 neon-text flex items-center">
        <Globe className="w-8 h-8 mr-3" />
        ASSET INVENTORY & NETWORK MAP
      </h2>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <MetricCard
          title="Total Assets"
          value={totalAssets}
          icon={List}
          color="cyan"
        />
        <MetricCard
          title="Vulnerable Assets"
          value={vulnerableAssets}
          icon={ShieldOff}
          color="yellow"
        />
        <MetricCard
          title="Critical Assets"
          value={criticalAssets}
          icon={Zap}
          color="red"
        />
        <MetricCard
          title="Online Status"
          value={mockAssets.filter((a) => a.status === "Online").length}
          icon={CheckCircle}
          color="green"
        />
      </div>

      {/* Asset List Table */}
      <NeumorphicCard className="p-6 overflow-x-auto">
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
          <Server className="w-6 h-6 mr-2 text-cyan-400" />
          REGISTERED TARGETS ({totalAssets})
        </h3>

        <table className="min-w-full divide-y divide-gray-800">
          <thead className="bg-gray-800/50">
            <tr>
              {[
                "ID",
                "Type",
                "IP / Domain",
                "Status",
                "Total Bugs",
                "Critical",
              ].map((header) => (
                <th
                  key={header}
                  className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
                >
                  {header}
                </th>
              ))}
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">
                ACTIONS
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {mockAssets.map((asset) => (
              <tr
                key={asset.id}
                className="hover:bg-gray-800/70 transition-colors duration-200"
              >
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-100">
                  {asset.id}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-400">
                  {asset.type}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-cyan-400 font-mono">
                  {asset.ip}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      asset.status === "Online"
                        ? "bg-green-100/20 text-green-400 border border-green-700"
                        : asset.status === "Warning"
                        ? "bg-yellow-100/20 text-yellow-400 border border-yellow-700"
                        : "bg-gray-100/20 text-gray-400 border border-gray-700"
                    }`}
                  >
                    {asset.status.toUpperCase()}
                  </span>
                </td>
                <td
                  className={`px-4 py-4 whitespace-nowrap text-sm ${
                    asset.vulns > 0 ? "text-red-400 font-bold" : "text-gray-400"
                  }`}
                >
                  {asset.vulns}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-red-500 font-bold">
                  {asset.critical}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <NeonButton
                    color="cyan"
                    className="text-xs px-3 py-1 mr-2"
                    onClick={() => alert(`Running quick scan on ${asset.id}`)}
                  >
                    Quick Scan
                  </NeonButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </NeumorphicCard>
    </div>
  );
};

export default AssetInventory;
