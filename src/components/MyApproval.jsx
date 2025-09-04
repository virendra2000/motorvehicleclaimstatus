import React, { useState } from "react";
import Navbar from "./Navbar";
const MyApproval = () => {
  const [selectedClaim, setSelectedClaim] = useState(null);
  // Sample claim data
  const approvals = [
    {
      id: 1,
      claimRegNo: "1122XXXXX",
      name: "Virendra Kalwar",
      email: "virendra@email.com",
      mobile: "9876543210",
      vehicleNo: "MH-01-AB-1234",
      rcNo: "RC9876543210",
      policyNo: "POL1234567890",
      dlNo: "DL5432109876",
      incidentDate: "2023-10-27",
      incidentDetails: "Minor fender bender in a parking lot. No injuries reported.",
      incidentLocation: "123 Main Street, Mumbai",
      claimAmount: "₹20,000.75",
      documents: [
        { name: "DL", link: "#" },
        { name: "Vehicle Image", link: "#" },
        { name: "RC Copy", link: "#" },
      ],
    },
    {
      id: 2,
      claimRegNo: "3456XXXXX",
      name: "Rohit Sharma",
      email: "rohit@email.com",
      mobile: "9998887777",
      vehicleNo: "MH-02-XY-5678",
      rcNo: "RC1234567890",
      policyNo: "POL9876543210",
      dlNo: "DL1234567890",
      incidentDate: "2023-11-02",
      incidentDetails: "Rear-end collision, no injuries.",
      incidentLocation: "Bandra West, Mumbai",
      claimAmount: "₹15,500.00",
      documents: [
        { name: "DL", link: "#" },
        { name: "Vehicle Image", link: "#" },
        { name: "RC Copy", link: "#" },
      ],
    },
  ];

  return (
    <div className="dashboard h-screen flex flex-col bg-slate-100">
        <Navbar/>
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-6">My Approval</h2>

      {/* Table */}
      <table className="w-full border-collapse rounded-lg overflow-hidden">
        <thead>
          <tr className="bg-blue-600 text-white text-left">
            <th className="p-3">Claim Reg No</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {approvals.map((approval, index) => (
            <tr
              key={approval.id}
            >
              <td className="p-3 font-semibold">{approval.claimRegNo}</td>
              <td className="p-3 flex flex-wrap gap-3">
                <button
                  className="bg-blue-600 cursor-pointer text-white px-4 py-2 rounded-md hover:bg-blue-700"
                  onClick={() => setSelectedClaim(approval)}
                >
                  View Details
                </button>
                <button className="bg-green-600 text-white px-4 py-2 cursor-pointer rounded-md hover:bg-green-700">
                  Approve
                </button>
                <button className="bg-red-600 text-white px-4 py-2 cursor-pointer rounded-md hover:bg-red-700">
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      {selectedClaim && (
        <div className="fixed inset-0 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-3/4 max-w-4xl shadow-lg relative">
            <h3 className="text-xl font-bold mb-4">Claim Details</h3>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <p><strong>Name of Person:</strong> {selectedClaim.name}</p>
              <p><strong>Policy Details:</strong> {selectedClaim.policyNo}</p>
              <p><strong>User Email:</strong> {selectedClaim.email}</p>
              <p><strong>DL Number:</strong> {selectedClaim.dlNo}</p>
              <p><strong>Mobile Number:</strong> {selectedClaim.mobile}</p>
              <p><strong>Incident Date:</strong> {selectedClaim.incidentDate}</p>
              <p><strong>Vehicle No:</strong> {selectedClaim.vehicleNo}</p>
              <p><strong>Incident Details:</strong> {selectedClaim.incidentDetails}</p>
              <p><strong>RC Number:</strong> {selectedClaim.rcNo}</p>
              <p><strong>Incident Location:</strong> {selectedClaim.incidentLocation}</p>
              <p><strong>Claim Amount:</strong> {selectedClaim.claimAmount}</p>
            </div>

            <h4 className="font-semibold mb-2">View Uploaded Documents:</h4>
            <div className="space-y-3">
              {selectedClaim.documents.map((doc, i) => (
                <div key={i} className="flex justify-between items-center border rounded-lg p-3">
                  <span>{doc.name}</span>
                  <a
                    href={doc.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                  >
                    View
                  </a>
                </div>
              ))}
            </div>

            <button
              className="absolute top-3 right-3 text-gray-600 hover:text-red-600 text-xl"
              onClick={() => setSelectedClaim(null)}
            >
              ✖
            </button>
          </div>
        </div>
      )}
    </div>
    </div>
  );
};

export default MyApproval;