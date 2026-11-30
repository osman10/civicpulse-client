import React from "react";
import { FiArrowUpRight, FiClock, FiCheckCircle, FiLayers, FiUsers } from "react-icons/fi";

interface StatCard {
  title: string;
  value: string;
  change: string;
  icon: React.ReactNode;
}

interface RequestRow {
  id: string;
  applicant: string;
  service: string;
  submitted: string;
  status: "Approved" | "Pending" | "In Review";
}

const STATS: StatCard[] = [
  {
    title: "Total Requests",
    value: "4,820",
    change: "+12.4% vs last month",
    icon: <FiLayers className="h-5 w-5 text-[#102454]" />,
  },
  {
    title: "Pending Approval",
    value: "184",
    change: "-6.2% vs last month",
    icon: <FiClock className="h-5 w-5 text-amber-600" />,
  },
  {
    title: "Completed Today",
    value: "96",
    change: "+8.1% vs yesterday",
    icon: <FiCheckCircle className="h-5 w-5 text-emerald-600" />,
  },
  {
    title: "Active Citizens",
    value: "19,340",
    change: "+4.9% vs last month",
    icon: <FiUsers className="h-5 w-5 text-[#e03a2f]" />,
  },
];

const RECENT_REQUESTS: RequestRow[] = [
  {
    id: "REQ-1042",
    applicant: "Tariq Mahmud",
    service: "Trade License Renewal",
    submitted: "Nov 30, 2026",
    status: "Approved",
  },
  {
    id: "REQ-1041",
    applicant: "Nadia Rahman",
    service: "Parking Permit",
    submitted: "Nov 30, 2026",
    status: "In Review",
  },
  {
    id: "REQ-1040",
    applicant: "Sajid Hasan",
    service: "311 Streetlight Repair",
    submitted: "Nov 29, 2026",
    status: "Pending",
  },
  {
    id: "REQ-1039",
    applicant: "Farhana Akter",
    service: "Online Birth Certificate",
    submitted: "Nov 29, 2026",
    status: "Approved",
  },
];

const STATUS_STYLES: Record<RequestRow["status"], string> = {
  Approved: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20",
  "In Review": "bg-blue-50 text-blue-700 ring-1 ring-blue-600/20",
  Pending: "bg-amber-50 text-amber-700 ring-1 ring-amber-600/20",
};

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Page Title */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Dashboard Overview
          </h1>
          <p className="text-sm text-slate-500">
            Monitor incoming service requests, approvals, and daily operations.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#e03a2f] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#c52e24]"
        >
          <span>New Request</span>
          <FiArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      {/* KPI Grid */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STATS.map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">{stat.title}</span>
              <div className="rounded-lg bg-slate-100 p-2">{stat.icon}</div>
            </div>
            <p className="mt-3 text-2xl font-bold text-slate-900">{stat.value}</p>
            <p className="mt-1 text-xs text-slate-500">{stat.change}</p>
          </div>
        ))}
      </section>

      {/* Recent Requests Table */}
      <section className="rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="text-base font-semibold text-slate-900">Recent Service Requests</h2>
          <a href="#all-requests" className="text-sm font-medium text-[#102454] hover:underline">
            View all
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3 font-semibold">ID</th>
                <th className="px-5 py-3 font-semibold">Applicant</th>
                <th className="px-5 py-3 font-semibold">Service</th>
                <th className="px-5 py-3 font-semibold">Date</th>
                <th className="px-5 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {RECENT_REQUESTS.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/80">
                  <td className="whitespace-nowrap px-5 py-3.5 font-medium text-slate-900">
                    {row.id}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-slate-700">
                    {row.applicant}
                  </td>
                  <td className="px-5 py-3.5 text-slate-700">{row.service}</td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-slate-500">
                    {row.submitted}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        STATUS_STYLES[row.status]
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}