import React from "react";
import Navbar from "./Navbar";

const ApprovalHistory = () => {
  // Dummy data (baad mein API se laa sakte ho)
  const historyData = [
    { claimRegNo: "1122XXXX", status: "Approved" },
    { claimRegNo: "2233XXXX", status: "Rejected" },
    { claimRegNo: "3344XXXX", status: "Approved" },
  ];

  return (
    <>
      <div className="dashboard h-screen flex flex-col bg-slate-100">
        <Navbar />
        <div className="p-5">
          <h2 className="text-2xl font-bold mb-6">Approval History</h2>

          <div className="bg-white shadow-md rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="py-3 px-4">Claim Reg No</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {historyData.map((item, index) => (
                  <tr
                    key={index}
                    className={`${
                      index % 2 === 0 ? "bg-gray-50" : "bg-gray-100"
                    }`}
                  >
                    <td className="py-3 px-4 font-medium">
                      {item.claimRegNo}
                    </td>
                    <td
                      className={`py-3 px-4 font-semibold ${
                        item.status === "Approved"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {item.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default ApprovalHistory;